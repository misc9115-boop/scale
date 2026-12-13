import { readFileSync, readdirSync } from 'node:fs';
import { basename, join } from 'node:path';
import { Ajv2020, type ErrorObject } from 'ajv/dist/2020.js';
import addFormatsModule from 'ajv-formats';
import { parse } from 'yaml';
import schema from '../../data/schema/object.schema.json' with { type: 'json' };

/**
 * Dataset validation (D-072, D-113). The JSON Schema checks each file's shape. The
 * checks below cover what a schema cannot: ids that match file names, references that
 * exist, nesting sanity, banned sources and excess precision.
 *
 * Errors block a merge. Warnings list work still to do (for example values not yet
 * verified on an official page) and are reported without failing the check.
 */

export interface Finding {
  file: string;
  message: string;
}

export interface ValidationResult {
  objects: ObjectRecord[];
  errors: Finding[];
  warnings: Finding[];
}

interface Measurement {
  value: number;
  method?: string;
  headline_reason?: string;
  boundary: { type: string; explanation?: string };
  uncertainty: { type: string; amount?: number; plus?: number; minus?: number; min?: number; max?: number };
  variation?: { min: number; max: number };
  source: { url?: string; citation: string; retrieved?: string };
}

export interface ObjectRecord {
  id: string;
  name: string;
  kind: string;
  part_of?: string | null;
  related?: string[];
  placement: { path: string; role: string; attached_to?: string };
  knowledge_status: string;
  size: { headline: Measurement; other_values?: Measurement[] };
  review: { verification: string; open_issues?: string[] };
}

// ajv-formats is published as CommonJS; its default export arrives in either shape.
const addFormats = ((addFormatsModule as unknown as { default?: unknown }).default ?? addFormatsModule) as (
  ajv: Ajv2020,
) => void;

// strictRequired is off because if/then blocks name properties defined one level up.
const ajv = new Ajv2020({ allErrors: true, strict: true, strictRequired: false });
addFormats(ajv);
const validateSchema = ajv.compile(schema);

/** Hosts that may be used to find sources but never cited (D-063). */
const BANNED_SOURCE_HOSTS = /(^|\.)(wikipedia\.org|wikidata\.org|wikimedia\.org)$/i;

export function validateDataset(dir: string): ValidationResult {
  const files = readdirSync(dir)
    .filter((f) => f.endsWith('.yaml'))
    .sort();
  const errors: Finding[] = [];
  const warnings: Finding[] = [];
  const objects: ObjectRecord[] = [];
  const fileOf = new Map<string, string>();

  for (const name of readdirSync(dir)) {
    if (!name.endsWith('.yaml') && name !== 'README.md') {
      errors.push({ file: name, message: 'Object files must use the .yaml extension' });
    }
  }

  for (const file of files) {
    let data: unknown;
    try {
      data = parse(readFileSync(join(dir, file), 'utf8'), { strict: true, uniqueKeys: true });
    } catch (e) {
      errors.push({ file, message: `Not valid YAML: ${(e as Error).message}` });
      continue;
    }
    if (!validateSchema(data)) {
      for (const err of validateSchema.errors ?? []) errors.push({ file, message: describe(err) });
      continue;
    }
    const obj = data as unknown as ObjectRecord;
    if (`${obj.id}.yaml` !== basename(file)) {
      errors.push({ file, message: `id "${obj.id}" must match the file name` });
    }
    if (fileOf.has(obj.id)) {
      errors.push({ file, message: `Duplicate id "${obj.id}" (also in ${fileOf.get(obj.id)})` });
      continue;
    }
    fileOf.set(obj.id, file);
    objects.push(obj);
  }

  const byId = new Map(objects.map((o) => [o.id, o]));
  const roots = objects.filter((o) => o.part_of == null);
  if (objects.length > 0 && roots.length !== 1) {
    errors.push({
      file: '(dataset)',
      message: `Exactly one object must have no part_of; found ${roots.length}: ${roots.map((o) => o.id).join(', ')}`,
    });
  }

  for (const obj of objects) {
    const file = fileOf.get(obj.id) as string;
    const check = (cond: boolean, message: string) => {
      if (!cond) errors.push({ file, message });
    };

    // References (D-049).
    if (obj.part_of != null) check(byId.has(obj.part_of), `part_of "${obj.part_of}" does not exist`);
    for (const r of obj.related ?? []) check(byId.has(r), `related "${r}" does not exist`);
    const attached = obj.placement.attached_to;
    if (attached !== undefined) {
      check(byId.has(attached), `placement.attached_to "${attached}" does not exist`);
      const stop = byId.get(attached);
      if (stop) check(stop.placement.role === 'path-stop', `placement.attached_to "${attached}" is not a path stop`);
    }

    // Containment must not loop.
    const seen = new Set<string>();
    let cur: ObjectRecord | undefined = obj;
    while (cur && cur.part_of != null) {
      if (seen.has(cur.id)) {
        errors.push({ file, message: 'part_of forms a loop' });
        break;
      }
      seen.add(cur.id);
      cur = byId.get(cur.part_of);
    }

    // Nesting sanity (D-072): a part is smaller than what contains it. Scale markers
    // (theoretical lengths) are positions on the scale, not parts, and are exempt.
    const parent = obj.part_of != null ? byId.get(obj.part_of) : undefined;
    if (parent && obj.kind !== 'scale-marker') {
      check(
        obj.size.headline.value < parent.size.headline.value,
        `is not smaller than "${parent.id}", which contains it (${obj.size.headline.value} m ≥ ${parent.size.headline.value} m)`,
      );
    }

    // Knowledge status and kind go together for markers (D-054).
    check(
      (obj.kind === 'scale-marker') === (obj.knowledge_status === 'Theoretical scale'),
      'kind "scale-marker" and knowledge_status "Theoretical scale" must be used together',
    );

    const measurements = [obj.size.headline, ...(obj.size.other_values ?? [])];
    measurements.forEach((m, i) => {
      const where = i === 0 ? 'headline' : `other_values[${i - 1}]`;
      const u = m.uncertainty;
      if (u.type === 'range') {
        check((u.min as number) <= m.value && m.value <= (u.max as number), `${where}: value lies outside its range`);
      }
      if (m.variation) {
        check(m.variation.min <= m.value && m.value <= m.variation.max, `${where}: value lies outside its variation`);
      }
      if (u.type === 'not-quantified') {
        warnings.push({ file, message: `${where}: uncertainty not yet quantified` });
      }
      // D-063: Wikipedia and Wikidata are pointers, never sources.
      if (m.source.url) {
        const host = URL.canParse(m.source.url) ? new URL(m.source.url).hostname : '';
        check(!BANNED_SOURCE_HOSTS.test(host), `${where}: ${host} may not be cited as a source (D-063)`);
      }
      // D-066: no more digits than the uncertainty supports.
      const step = uncertaintyStep(m);
      if (step !== null) {
        const lsd = leastSignificantPlace(m.value);
        check(
          lsd >= step - 1,
          `${where}: ${m.value} has more digits than its uncertainty supports (D-066)`,
        );
      }
    });

    // Details D-050, D-058 and D-064 ask for that are still missing.
    const h = obj.size.headline;
    const missing = [
      h.method ? null : 'measurement method (D-050)',
      h.source.retrieved ? null : 'date retrieved (D-050)',
      h.boundary.explanation ? null : 'boundary explanation (D-058)',
      h.headline_reason ? null : 'headline reason (D-064)',
    ].filter((x): x is string => x !== null);
    if (missing.length > 0) warnings.push({ file, message: `headline is missing: ${missing.join(', ')}` });
    measurements.forEach((m, i) => {
      if (/wikipedia|wikidata/i.test(m.source.citation)) {
        warnings.push({ file, message: `${i === 0 ? 'headline' : `other_values[${i - 1}]`}: citation passes through Wikipedia or Wikidata; cite the primary source (D-063)` });
      }
    });
    for (const issue of obj.review.open_issues ?? []) warnings.push({ file, message: `open issue: ${issue}` });

    if (obj.review.verification !== 'verified-official-page') {
      warnings.push({ file, message: `headline is ${obj.review.verification}; verify before release` });
    }
  }

  return { objects, errors, warnings };
}

/** Power of ten of the uncertainty's leading digit, or null when there is no symmetric figure. */
function uncertaintyStep(m: Measurement): number | null {
  const u = m.uncertainty;
  const amount = u.type === 'plus-minus' ? u.amount : u.type === 'asymmetric' ? Math.min(u.plus ?? 0, u.minus ?? 0) : null;
  if (!amount || !(amount > 0)) return null;
  return Math.floor(Math.log10(amount));
}

/** Power of ten of the last significant digit of a number as written (shortest round-trip form). */
export function leastSignificantPlace(value: number): number {
  const [mantissa = '0', exp = '0'] = value.toExponential().split('e');
  const decimals = mantissa.includes('.') ? (mantissa.split('.')[1] ?? '').length : 0;
  return Number(exp) - decimals;
}

function describe(err: ErrorObject): string {
  const path = err.instancePath || '(root)';
  const extra =
    err.keyword === 'additionalProperties'
      ? ` (${(err.params as { additionalProperty: string }).additionalProperty})`
      : err.keyword === 'enum'
        ? ` (${(err.params as { allowedValues: unknown[] }).allowedValues.join(', ')})`
        : '';
  return `${path} ${err.message ?? 'is invalid'}${extra}`;
}
