import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { stringify } from 'yaml';
import { MIRROR_DOMAINS, embeddedHosts, leastSignificantPlace, rangeStep, significantDigits, validateDataset } from '../../scripts/data/validate';

type Obj = Record<string, unknown>;

const measurement = (value: number, extra: Obj = {}): Obj => ({
  value,
  unit: 'm',
  definition: 'diameter',
  uncertainty: { type: 'plus-minus', amount: value / 100 },
  method: 'test method',
  headline_reason: 'test reason',
  boundary: { type: 'Sharp', explanation: 'test' },
  source: { citation: 'Test source', tier: 1, published: '2024', retrieved: '2026-12-13' },
  check: { last_checked: '2026-12-13', checker: 'test', verification: 'verified-official-page' },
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
      source: { citation: 'x', tier: 1, published: '2024', retrieved: '2026-12-13', url: 'https://en.wikipedia.org/wiki/Earth' },
    });
    expect(errorsOf(o).join()).toMatch(/may not be cited/);
  });

  it('requires a justification for tier 2 sources (D-063)', () => {
    const o = object('a', 1);
    (o.size as { headline: Obj }).headline = measurement(1, {
      source: { citation: 'x', tier: 2, published: '2024', retrieved: '2026-12-13' },
    });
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
    const o = object('a', 1);
    (o.size as { headline: Obj }).headline = measurement(1, {
      uncertainty: { type: 'not-quantified', note: 'tbd' },
      check: { last_checked: '2026-12-13', checker: 't', verification: 'pointer-only' },
    });
    const r = validateDataset(dataset(o));
    expect(r.errors).toEqual([]);
    expect(r.warnings).toHaveLength(2);
  });

  it('warns about missing record details and open issues', () => {
    const o = object('a', 1, { review: { open_issues: ['x'] } });
    (o.size as { headline: Obj }).headline = {
      value: 1,
      unit: 'm',
      definition: 'd',
      uncertainty: { type: 'upper-limit' },
      boundary: { type: 'Unknown' },
      source: { citation: 'A paper', tier: 1 },
      check: { last_checked: '2026-12-13', checker: 't', verification: 'verified-official-page' },
    };
    const r = validateDataset(dataset(o));
    expect(r.errors).toEqual([]);
    const text = r.warnings.map((w) => w.message).join('\n');
    expect(text).toMatch(/method.*source date.*date retrieved.*boundary explanation.*headline reason/);
    expect(text).toMatch(/open issue: x/);
  });

  it('checks other values and dimensions too (D-051, D-052)', () => {
    const o = object('a', 1);
    (o.size as Obj).other_values = [measurement(1.0, { source: { citation: 'Wikipedia', tier: 1 } })];
    (o.size as Obj).dimensions = { polar_diameter: measurement(0.9, { method: undefined }) };
    const r = validateDataset(dataset(o));
    expect(r.errors.map((e) => e.message).join()).toMatch(/other_values\[0\]: the citation names Wikipedia/);
    expect(r.warnings.map((w) => w.message).join()).toMatch(/other_values\[0\] is missing: measurement method|dimensions/);
  });

  it('rejects Wikipedia in citation text and in disguised URLs (D-063)', () => {
    for (const source of [
      { citation: 'Wikipedia, Earth article', tier: 1 },
      { citation: 'x', tier: 1, url: 'https://en.wikipedia.org./wiki/Earth' },
      { citation: 'x', tier: 1, url: 'https://w.wiki/3x' },
      { citation: 'x', tier: 1, url: 'https://web.archive.org/web/2020/https://en.wikipedia.org/wiki/Proton' },
      { citation: 'x', tier: 1, url: 'https://www.google.com/url?q=https%3A%2F%2Fen.wikipedia.org%2Fwiki%2FProton' },
      { citation: 'x', tier: 1, url: 'https://www.wikipedia.com/wiki/Proton' },
      { citation: 'x', tier: 1, url: 'https://www.google.com/url?q=https%3A%2F%2Fen.%2577ikipedia.org%2Fwiki%2FProton' },
      { citation: 'x', tier: 1, url: 'https://web.archive.org/web/2020/https://en.%77ikipedia.org/wiki/Proton?x=%C3%28' },
      { citation: 'x', tier: 1, url: 'https://web.archive.org/web/2020/https://en.wikipedia.org./wiki/Proton' },
      { citation: 'x', tier: 1, url: 'https://web.archive.org/web/2020/https://en.wikipedia.org%5Cwiki/Proton' },
      { citation: 'x', tier: 1, url: 'https://web.archive.org/web/2020/https://en.wikipedia%E3%80%82org/wiki/Proton' },
      { citation: 'x', tier: 1, url: 'https://www.google.com/url?q=https://en.wikipedia.org&sa=D' },
      { citation: 'x', tier: 1, url: 'https://www.google.com/url?q=https://en.wiki%C2%ADpedia.org/wiki/Proton' },
      { citation: 'x', tier: 1, url: 'https://www.google.com/url?q=https://en.wiki%E2%80%8Bpedia.org/wiki/Proton' },
      { citation: 'x', tier: 1, url: 'https://www.google.com/url?q=https://en.wiki%09pedia.org/wiki/Proton' },
      { citation: 'x', tier: 1, url: 'https://www.google.com/url?q=https://en.%EF%BD%97ikipedia.org/wiki/Proton' },
      { citation: 'x', tier: 1, url: 'https://www.google.com/url?q=https://en.%E2%93%A6ikipedia.org/wiki/Proton' },
      // Caught only by the text check (the parsed host ends in "&sa=d").
      { citation: 'x', tier: 1, url: 'https://www.google.com/url?q=https://en.wiki%C2%ADpedia.org&sa=D' },
      { citation: 'x', tier: 1, url: 'https://www.google.com/url?q=https://en.wiki%EF%B8%8Fpedia.org&sa=D' },
      { citation: 'x', tier: 1, url: 'https://www.google.com/url?q=https://en.wiki%F3%A0%84%80pedia.org&sa=D' },
      // Caught by reading the embedded host as a browser does, with no literal "//".
      { citation: 'x', tier: 1, url: 'https://web.archive.org/web/2020/https:en.wiki%EF%B8%8Fpedia.org/wiki/Proton' },
      { citation: 'x', tier: 1, url: 'https://web.archive.org/web/2020/https:%5C%5Cen.wiki%EF%B8%8Fpedia.org/wiki/Proton' },
      { citation: 'x', tier: 1, url: 'https://web.archive.org/web/2020/https:/%09/en.wiki%EF%B8%8Fpedia.org/wiki/Proton' },
      { citation: 'x', tier: 1, url: 'https://www.google.com/url?q=https%3A%2F%2Fen.%25252525252577ikipedia.org%2Fwiki%2FProton' },
    ]) {
      const o = object('a', 1);
      (o.size as { headline: Obj }).headline = measurement(1, { source });
      expect(errorsOf(o).join()).toMatch(/D-063/);
    }
  });

  it('rejects Wikipedia mirrors and chapter sites (D-181, I-037)', () => {
    const sources: { citation: string; tier: number; url?: string }[] = [
      ...MIRROR_DOMAINS.map((d) => ({ citation: 'x', tier: 1, url: `https://${d}/en/Proton` })),
      { citation: 'x', tier: 1, url: 'https://www.wikiwand.com./en/Proton' },
      { citation: 'x', tier: 1, url: 'https://web.archive.org/web/2020/https://www.wikiwand.com/en/Proton' },
      { citation: 'x', tier: 1, url: 'https://www.google.com/url?q=https%3A%2F%2Fdbpedia.org%2Fpage%2FProton' },
      { citation: 'x', tier: 1, url: 'https://www.google.com/url?q=https://wiki%C2%ADwand.com&sa=D' },
      { citation: 'x', tier: 1, url: 'https://sqid.toolforge.org/#/view?id=Q2225' },
      { citation: 'Wikiwand, Proton article', tier: 1 },
      { citation: 'DBpedia resource for Proton', tier: 1 },
      { citation: 'x', tier: 1, url: 'https://WWW.WIKIWAND.COM/en/Proton' },
      { citation: 'x', tier: 1, url: 'https://web.archive.org/web/2020/https://wiki2%2Eorg/x' },
      { citation: 'x', tier: 1, url: 'https://web.archive.org/web/2020/https://wikizero%E3%80%82com/x' },
      { citation: 'x', tier: 1, url: 'https://web.archive.org/web/2020/https://wikimili%EF%BC%8Ecom/x' },
      { citation: 'x', tier: 1, url: 'https://web.archive.org/web/2020/https:%5C%5Cwikimili.com/x' },
      { citation: 'x', tier: 1, url: 'https://web.archive.org/web/2020/https://en.%EF%BD%97ikiwand.com/x' },
      ...['Wiki2', 'Toolforge', 'WMF Labs (wmflabs)', 'wmcloud', 'WikiMili', 'WikiZero', 'encyclopedia.thefreedictionary.com'].map(
        (name) => ({ citation: `${name}, Proton`, tier: 1 }),
      ),
    ];
    for (const source of sources) {
      const o = object('a', 1);
      (o.size as { headline: Obj }).headline = measurement(1, { source });
      expect(errorsOf(o).join(), source.url ?? source.citation).toMatch(/D-181/);
    }
  });

  it('does not mistake look-alike mirror names for mirrors (D-181)', () => {
    const sources: { citation: string; tier: number; url?: string }[] = [
      { citation: 'mywiki2 notes', tier: 1 },
      { citation: 'CODATA 2018 (NIST)', tier: 1 },
      { citation: 'x', tier: 1, url: 'https://www.thefreedictionary.com/proton' },
      // Internationalised names and invisible characters: the host is not the mirror.
      { citation: 'x', tier: 1, url: 'https://%C3%A9wikiwand.com/x' },
      { citation: 'x', tier: 1, url: 'https://web.archive.org/web/2020/https://x%E2%80%8Bwikizero.com' },
    ];
    for (const source of sources) {
      const o = object('a', 1);
      (o.size as { headline: Obj }).headline = measurement(1, { source: { ...source, published: '2024', retrieved: '2026-12-13' } });
      expect(errorsOf(o), source.url ?? source.citation).toEqual([]);
    }
  });

  it('rejects source URLs longer than 2,048 characters', () => {
    const o = object('a', 1);
    (o.size as { headline: Obj }).headline = measurement(1, {
      source: { citation: 'x', tier: 1, url: `https://example.org/${'a'.repeat(2100)}` },
    });
    expect(errorsOf(o).join()).toMatch(/2048|longer/);
  });

  it('does not mistake other URLs for Wikipedia', () => {
    const o = object('a', 1);
    (o.size as { headline: Obj }).headline = measurement(1, {
      source: { citation: 'x', tier: 1, published: '2024', retrieved: '2026-12-13', url: 'https://example.org/data/wikipedia.csv' },
    });
    expect(errorsOf(o)).toEqual([]);
    for (const url of [
      'https://example.org/papers/wikipedia.org-study.pdf',
      'https://doi.org/10.1000/wikipedia.2020',
      'https://new.wikidata.organic.example.com/x',
      'https://w.wiki.example.org/x',
      'https://mywiki2.org/x',
      'https://thefreedictionary.com/proton',
      'https://example.org/notes/wiki2.org-mirrors.txt',
      'https://wikiwand.com.example.org/x',
      'https://example.org/files/wikipedia.org_dump.csv',
      'https://ui.adsabs.harvard.edu/abs/2018A%26A...612L...8L/abstract',
      'https://physics.nist.gov/cgi-bin/cuu/Value?rp%7Csearch_for=proton',
      'https://ssd.jpl.nasa.gov/api/horizons.api?format=text&COMMAND=%27499%27',
    ]) {
      const p = object('p', 1);
      (p.size as { headline: Obj }).headline = measurement(1, {
        source: { citation: 'x', tier: 1, published: '2024', retrieved: '2026-12-13', url },
      });
      expect(errorsOf(p)).toEqual([]);
    }
  });

  it('checks precision against a range and the digits of the uncertainty itself (D-066)', () => {
    const r = object('r', 1.23456789);
    (r.size as { headline: Obj }).headline = measurement(1.23456789, { uncertainty: { type: 'range', min: 1, max: 2 } });
    expect(errorsOf(r).join()).toMatch(/more digits/);
    const u = object('u', 1.2);
    (u.size as { headline: Obj }).headline = measurement(1.2, { uncertainty: { type: 'plus-minus', amount: 0.1234567 } });
    expect(errorsOf(u).join()).toMatch(/more than 2 significant digits/);
    const b = object('b', 1.7e-15);
    (b.size as { headline: Obj }).headline = measurement(1.7e-15, {
      uncertainty: { type: 'range', min: 1.23456789e-15, max: 2.1e-15 },
    });
    expect(errorsOf(b).join()).toMatch(/range min .* more digits/);
    // A half-width of exactly a power of ten (3.3 − 1.3 = 0.99999… in floating point).
    const c = object('c', 2.34);
    (c.size as { headline: Obj }).headline = measurement(2.34, { uncertainty: { type: 'range', min: 1.3, max: 3.3 } });
    expect(errorsOf(c).join()).toMatch(/more digits/);
    // Bounds that agree in their leading digits lose precision when subtracted.
    for (const [value, min, max] of [
      [9.32012e-10, 9.319e-10, 9.321e-10],
      [1.000113e-15, 1e-15, 1.0002e-15],
      [10000.234, 10000.1, 10000.3],
    ]) {
      const f = object('f', value);
      (f.size as { headline: Obj }).headline = measurement(value, { uncertainty: { type: 'range', min, max } });
      expect(errorsOf(f).join()).toMatch(/more digits/);
    }
    // A value exactly at the limit passes.
    const ok = object('ok', 9.3201e-10);
    (ok.size as { headline: Obj }).headline = measurement(9.3201e-10, {
      uncertainty: { type: 'range', min: 9.319e-10, max: 9.321e-10 },
    });
    expect(errorsOf(ok).join()).not.toMatch(/more digits/);
    const z = object('z', 1.5);
    (z.size as { headline: Obj }).headline = measurement(1.5, { uncertainty: { type: 'range', min: 1.5, max: 1.5 } });
    expect(errorsOf(z).join()).toMatch(/min below max/);
  });

  it('warns when a value without a ± figure shows more than 3 digits (I-028)', () => {
    const o = object('a', 4.3123456e-19);
    (o.size as { headline: Obj }).headline = measurement(4.3123456e-19, { uncertainty: { type: 'upper-limit' } });
    const r = validateDataset(dataset(o));
    expect(r.warnings.map((w) => w.message).join()).toMatch(/significant digits with no ± figure/);
  });

  it('rejects dates in the future', () => {
    const o = object('a', 1);
    (o.size as { headline: Obj }).headline = measurement(1, {
      source: { citation: 'x', tier: 1, published: '2024', retrieved: '2099-01-01' },
    });
    expect(errorsOf(o).join()).toMatch(/in the future/);
    const p = object('p', 1);
    (p.size as { headline: Obj }).headline = measurement(1, {
      source: { citation: 'x', tier: 1, published: '2099-01-01', retrieved: '2026-12-13' },
    });
    expect(errorsOf(p).join()).toMatch(/source.published 2099-01-01 is in the future/);
  });

  it('rejects a side trip on a different path from its stop', () => {
    const e = errorsOf(
      object('big', 10),
      object('stop', 1, { part_of: 'big', placement: { path: 'inward', role: 'path-stop' } }),
      object('trip', 0.5, { part_of: 'big', placement: { path: 'outward', role: 'side-trip', attached_to: 'stop' } }),
    );
    expect(e.join()).toMatch(/differs from the path/);
  });

  it('rejects unknown fields', () => {
    expect(errorsOf(object('a', 1, { colour: 'red' })).join()).toMatch(/colour/);
  });
});

describe('embeddedHosts', () => {
  it('reads embedded hosts as a browser does, with or without "//"', () => {
    const hosts = (t: string) => embeddedHosts(t);
    expect(hosts('https://web.archive.org/web/2020/https://en.wiki\u00ADpedia.org/x')).toContain('en.wikipedia.org');
    expect(hosts('https://web.archive.org/web/2020/https:en.\uFF57ikipedia.org/x')).toContain('en.wikipedia.org');
    expect(hosts('https://web.archive.org/web/2020/https:\\\\en.wikipedia.org/x')).toContain('en.wikipedia.org');
    expect(hosts('https://a.example/?u=//user@EN.Wikipedia.org:443/x')).toContain('en.wikipedia.org');
    expect(hosts('https://example.org/data/wikipedia.csv')).toEqual(['example.org']);
  });
});

describe('rangeStep', () => {
  it('gives the power of ten of the half-width, exactly', () => {
    expect(rangeStep(1.3, 3.3)).toBe(0);
    expect(rangeStep(9.319e-10, 9.321e-10)).toBe(-13);
    expect(rangeStep(1e-15, 1.0002e-15)).toBe(-19);
    expect(rangeStep(10000.1, 10000.3)).toBe(-1);
    expect(rangeStep(1, 2)).toBe(-1);
    expect(rangeStep(100, 300)).toBe(2);
    expect(rangeStep(2, 2)).toBeNull();
    // Bounds near double resolution, far-apart exponents and large finest digits.
    expect(rangeStep(5029102.930822965, 5029102.930822984)).toBe(-9);
    expect(rangeStep(4.420388487587261e34, 4.420388487587281e34)).toBe(20);
    expect(rangeStep(1e-300, 1e300)).toBe(299);
    expect(rangeStep(1e25, 3e25)).toBe(25);
    expect(rangeStep(1e-35, 8.8e26)).toBe(26);
  });
});

describe('leastSignificantPlace', () => {
  it('finds the power of ten of the last digit', () => {
    expect(leastSignificantPlace(1.616255e-35)).toBe(-41);
    expect(leastSignificantPlace(94)).toBe(0);
    expect(leastSignificantPlace(1.3e3)).toBe(2);
    expect(leastSignificantPlace(0.84075e-15)).toBe(-20);
  });
  it('counts significant digits', () => {
    expect(significantDigits(1391400000)).toBe(5);
    expect(significantDigits(1.3e3)).toBe(2);
    expect(significantDigits(0.2)).toBe(1);
  });
});
