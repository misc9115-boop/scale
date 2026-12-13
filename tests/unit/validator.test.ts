import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { stringify } from 'yaml';
import { leastSignificantPlace, validateDataset } from '../../scripts/data/validate';

type Obj = Record<string, unknown>;

const measurement = (value: number, extra: Obj = {}): Obj => ({
  value,
  unit: 'm',
  definition: 'diameter',
  uncertainty: { type: 'plus-minus', amount: value / 100 },
  method: 'test method',
  headline_reason: 'test reason',
  boundary: { type: 'Sharp', explanation: 'test' },
  source: { citation: 'Test source', tier: 1, retrieved: '2026-12-13' },
  ...extra,
});

const object = (id: string, value: number, extra: Obj = {}): Obj => ({
  id,
  name: id,
  kind: 'individual',
  category: 'test',
  part_of: null,
  placement: { path: 'outward', role: 'path-stop' },
  knowledge_status: 'Observed',
  size: { headline: measurement(value) },
  review: { last_checked: '2026-12-13', checker: 'test', verification: 'verified-official-page' },
  ...extra,
});

let dir = '';
function dataset(...objs: Obj[]): string {
  dir = mkdtempSync(join(tmpdir(), 'cs-data-'));
  for (const o of objs) writeFileSync(join(dir, `${String(o.id)}.yaml`), stringify(o));
  return dir;
}
afterEach(() => {
  if (dir) rmSync(dir, { recursive: true, force: true });
  dir = '';
});

const errorsOf = (...objs: Obj[]) => validateDataset(dataset(...objs)).errors.map((e) => e.message);

describe('dataset validator (D-072)', () => {
  it('accepts a valid nested pair', () => {
    expect(errorsOf(object('big', 10), object('small', 1, { part_of: 'big' }))).toEqual([]);
  });

  it('rejects a part that is not smaller than what contains it', () => {
    expect(errorsOf(object('big', 10), object('small', 20, { part_of: 'big' })).join()).toMatch(/not smaller/);
  });

  it('rejects missing references and more than one root', () => {
    const e = errorsOf(object('a', 10), object('b', 1, { part_of: 'missing', related: ['nope'] }));
    expect(e.join()).toMatch(/part_of "missing" does not exist/);
    expect(e.join()).toMatch(/related "nope" does not exist/);
  });

  it('rejects ids that do not match the file name', () => {
    dir = mkdtempSync(join(tmpdir(), 'cs-data-'));
    writeFileSync(join(dir, 'other.yaml'), stringify(object('thing', 1)));
    expect(validateDataset(dir).errors.map((e) => e.message).join()).toMatch(/must match the file name/);
  });

  it('rejects Wikipedia and Wikidata as cited sources (D-063)', () => {
    const o = object('a', 1);
    (o.size as { headline: Obj }).headline = measurement(1, {
      source: { citation: 'x', tier: 1, retrieved: '2026-12-13', url: 'https://en.wikipedia.org/wiki/Earth' },
    });
    expect(errorsOf(o).join()).toMatch(/may not be cited/);
  });

  it('requires a justification for tier 2 sources (D-063)', () => {
    const o = object('a', 1);
    (o.size as { headline: Obj }).headline = measurement(1, { source: { citation: 'x', tier: 2, retrieved: '2026-12-13' } });
    expect(errorsOf(o).join()).toMatch(/tier_justification/);
  });

  it('rejects more digits than the uncertainty supports (D-066)', () => {
    const o = object('a', 1.2345678);
    (o.size as { headline: Obj }).headline = measurement(1.2345678, {
      uncertainty: { type: 'plus-minus', amount: 0.01 },
    });
    expect(errorsOf(o).join()).toMatch(/more digits/);
    // CODATA-style values with two uncertainty digits pass.
    const p = object('p', 0.84075e-15);
    (p.size as { headline: Obj }).headline = measurement(0.84075e-15, {
      uncertainty: { type: 'plus-minus', amount: 0.00064e-15 },
    });
    expect(errorsOf(p)).toEqual([]);
  });

  it('rejects a value outside its stated range', () => {
    const o = object('a', 5);
    (o.size as { headline: Obj }).headline = measurement(5, { uncertainty: { type: 'range', min: 1, max: 2 } });
    expect(errorsOf(o).join()).toMatch(/outside its range/);
  });

  it('requires scale markers to carry the Theoretical scale status (D-054)', () => {
    expect(errorsOf(object('a', 1, { kind: 'scale-marker' })).join()).toMatch(/scale-marker/);
  });

  it('requires side trips to name the path stop they branch from', () => {
    expect(errorsOf(object('a', 1, { placement: { path: 'outward', role: 'side-trip' } })).join()).toMatch(
      /attached_to/,
    );
  });

  it('warns about unverified values and unquantified uncertainty without failing', () => {
    const o = object('a', 1, {
      review: { last_checked: '2026-12-13', checker: 't', verification: 'pointer-only' },
    });
    (o.size as { headline: Obj }).headline = measurement(1, { uncertainty: { type: 'not-quantified', note: 'tbd' } });
    const r = validateDataset(dataset(o));
    expect(r.errors).toEqual([]);
    expect(r.warnings).toHaveLength(2);
  });

  it('warns about missing record details, Wikipedia in citations and open issues', () => {
    const o = object('a', 1, {
      review: { last_checked: '2026-12-13', checker: 't', verification: 'verified-official-page', open_issues: ['x'] },
    });
    (o.size as { headline: Obj }).headline = {
      value: 1,
      unit: 'm',
      definition: 'd',
      uncertainty: { type: 'upper-limit' },
      boundary: { type: 'Unknown' },
      source: { citation: 'as given on Wikipedia', tier: 1 },
    };
    const r = validateDataset(dataset(o));
    expect(r.errors).toEqual([]);
    const text = r.warnings.map((w) => w.message).join('\n');
    expect(text).toMatch(/method.*date retrieved.*boundary explanation.*headline reason/);
    expect(text).toMatch(/passes through Wikipedia/);
    expect(text).toMatch(/open issue: x/);
  });

  it('rejects unknown fields', () => {
    expect(errorsOf(object('a', 1, { colour: 'red' })).join()).toMatch(/colour/);
  });
});

describe('leastSignificantPlace', () => {
  it('finds the power of ten of the last digit', () => {
    expect(leastSignificantPlace(1.616255e-35)).toBe(-41);
    expect(leastSignificantPlace(94)).toBe(0);
    expect(leastSignificantPlace(1.3e3)).toBe(2);
    expect(leastSignificantPlace(0.84075e-15)).toBe(-20);
  });
});
