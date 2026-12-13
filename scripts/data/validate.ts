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
  source: { url?: string; citation: string; retrieved?: string; published?: string };
  check: { last_checked: string; verification: string };
}

export interface ObjectRecord {
  id: string;
  name: string;
  kind: string;
  part_of?: string | null;
  related?: string[];
  placement: { path: string; role: string; attached_to?: string };
  knowledge_status: string;
  size: { headline: Measurement; other_values?: Measurement[]; dimensions?: Record<string, Measurement> };
  review?: { open_issues?: string[] };
}

// ajv-formats is published as CommonJS; its default export arrives in either shape.
const addFormats = ((addFormatsModule as unknown as { default?: unknown }).default ?? addFormatsModule) as (
  ajv: Ajv2020,
) => void;

// strictRequired is off because if/then blocks name properties defined one level up.
const ajv = new Ajv2020({ allErrors: true, strict: true, strictRequired: false });
addFormats(ajv);
const validateSchema = ajv.compile(schema);

/**
 * Sites that copy or serve Wikipedia and Wikidata content, and Wikipedia chapter sites (D-181).
 * The list is I-037, chosen by the AI and pending owner review; it was not verified online.
 */
export const MIRROR_DOMAINS = [
  'wikiwand.com',
  'wiki2.org',
  'wikizero.com',
  'wikimili.com',
  'encyclopedia.thefreedictionary.com',
  'dbpedia.org',
  'wikipedia.de',
  'toolforge.org',
  'wmflabs.org',
  'wmcloud.org',
] as const;
const escapeDomain = (d: string) => d.replace(/\./g, '\\.');
const MIRRORS = MIRROR_DOMAINS.map(escapeDomain).join('|');

/** Hosts that may be used to find sources but never cited (D-063, D-181), w.wiki short links included. */
const BANNED_SOURCE_HOSTS = new RegExp(`(^|\\.)(wikipedia\\.(org|com)|wikidata\\.org|wikimedia\\.org|w\\.wiki|${MIRRORS})$`, 'i');
/**
 * Banned names anywhere in a decoded URL. A name must end the host: it may not be followed by
 * more host characters (wikipedia.organic.example is fine). Mirror names also may not follow
 * other host characters, so mywiki2.org is fine. Any non-ASCII character counts as a host
 * character here: in an internationalised name it is one, and in the byte-by-byte reading it
 * stands for one. Disguises that a parser drops (invisible characters, full-width dots) are
 * removed or converted before this test, in the UTF-8 reading.
 */
const BANNED_IN_TEXT = new RegExp(
  `(wikipedia\\.(org|com)|wikidata\\.org|wikimedia\\.org|\\bw\\.wiki|(?<![a-z0-9_-]|[^\\x00-\\x7f])(${MIRRORS}))\\.?(?![a-z0-9_-]|\\.[a-z0-9])`,
  'i',
);
const BANNED_SOURCE_WORDS = /wikipedia|wikidata|wikimedia|wikiwand|wikimili|wikizero|dbpedia|encyclopedia\.thefreedictionary|\bwiki2\b|\btoolforge\b|\bwmflabs\b|\bwmcloud\b/i;

/**
 * Host names of every URL embedded in a text, as the WHATWG URL parser reads them. A URL
 * is looked for after every "//" and after every "http:" or "https:", because the parser
 * also accepts "https:host", "https:/host" and "https:\\host". The parser applies the
 * mapping a browser does to each host it finds.
 */
export function embeddedHosts(text: string): string[] {
  const starts = new Set<number>();
  for (const m of text.matchAll(/https?:|\/\//gi)) starts.add(m.index);
  const hosts = new Set<string>();
  for (const i of starts) {
    const rest = text.slice(i);
    const candidate = /^https?:/i.test(rest) ? rest : `https:${rest}`;
    try {
      hosts.add(new URL(candidate).hostname.replace(/\.$/, ''));
    } catch {
      // Not a URL from here on.
    }
  }
  return [...hosts];
}

/** Values with no ± figure may show at most this many significant digits (I-028). */
const MAX_DIGITS_WITHOUT_UNCERTAINTY = 3;

const today = (): string => new Date().toISOString().slice(0, 10);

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

    if (attached !== undefined) {
      const stop = byId.get(attached);
      if (stop) {
        check(
          stop.placement.path === obj.placement.path,
          `placement.path "${obj.placement.path}" differs from the path of "${attached}" (${stop.placement.path})`,
        );
      }
    }

    const measurements: Array<[string, Measurement]> = [
      ['headline', obj.size.headline],
      ...(obj.size.other_values ?? []).map((m, i): [string, Measurement] => [`other_values[${i}]`, m]),
      ...Object.entries(obj.size.dimensions ?? {}).map(([k, m]): [string, Measurement] => [`dimensions.${k}`, m]),
    ];
    for (const [where, m] of measurements) {
      const u = m.uncertainty;
      if (u.type === 'range') {
        check((u.min as number) <= m.value && m.value <= (u.max as number), `${where}: value lies outside its range`);
        check((u.min as number) < (u.max as number), `${where}: a range needs min below max`);
      }
      if (m.variation) {
        check(m.variation.min <= m.value && m.value <= m.variation.max, `${where}: value lies outside its variation`);
        for (const [label, bound] of [['min', m.variation.min], ['max', m.variation.max]] as const) {
          const digits = significantDigits(bound);
          if (digits > MAX_DIGITS_WITHOUT_UNCERTAINTY) {
            warnings.push({ file, message: `${where}: variation ${label} ${bound} shows ${digits} significant digits; check D-066 (I-028)` });
          }
        }
      }
      if (u.type === 'not-quantified') warnings.push({ file, message: `${where}: uncertainty not yet quantified` });

      // D-063: Wikipedia and Wikidata are pointers, never sources; nor are their mirrors (D-181).
      if (m.source.url) {
        const host = URL.canParse(m.source.url) ? new URL(m.source.url).hostname.replace(/\.$/, '') : '';
        check(!BANNED_SOURCE_HOSTS.test(host), `${where}: ${host} may not be cited as a source (D-063, D-181)`);
        // Also catch Wikipedia pages behind archives or redirects (web.archive.org/…/wikipedia.org/…).
        // Decode percent-escapes byte by byte until nothing changes, so any depth of encoding and
        // invalid UTF-8 cannot hide the name. Each pass that changes the text shortens it, so the
        // loop ends.
        // URLs over the schema's 2,048-character limit are already errors; skipping them
        // keeps a crafted URL from making this loop slow (one layer per pass).
        let decoded = m.source.url.length <= 2048 ? m.source.url : '';
        for (let prev = ''; prev !== decoded; ) {
          prev = decoded;
          decoded = decoded.replace(/%([0-9a-f]{2})/gi, (_, hex: string) => String.fromCharCode(parseInt(hex, 16)));
        }
        // Read the decoded bytes as UTF-8 too, so an encoded "。" is seen as that character.
        const readings = [decoded];
        if (![...decoded].some((c) => c.charCodeAt(0) > 0xff)) {
          readings.push(new TextDecoder().decode(Uint8Array.from(decoded, (c) => c.charCodeAt(0))));
        }
        // URL parsers read a backslash as a slash, ideographic and full-width full stops as
        // dots, compatibility characters (ｗ, ⓦ) as their plain forms, and drop tabs, line
        // breaks and invisible characters, so do the same here (see BANNED_IN_TEXT).
        const leadsToWikipedia = readings.some(
          (r) =>
            BANNED_IN_TEXT.test(
              r
                .normalize('NFKC')
                .replace(/[\t\n\r]/g, '')
                .replace(/\p{Default_Ignorable_Code_Point}/gu, '')
                .replace(/\\/g, '/')
                .replace(/[\u3002\uFF0E\uFF61]/g, '.'),
            ) || embeddedHosts(r).some((h) => BANNED_SOURCE_HOSTS.test(h)),
        );
        check(
          !leadsToWikipedia,
          `${where}: the source URL leads to Wikipedia, Wikidata or a mirror of them, which may not be cited (D-063, D-181)`,
        );
      }
      check(
        !BANNED_SOURCE_WORDS.test(m.source.citation),
        `${where}: the citation names Wikipedia, Wikidata or a mirror of them, which may not be cited (D-063, D-181); cite the primary source`,
      );

      // D-066: no more digits than the uncertainty supports (I-025, I-028).
      const step = uncertaintyStep(m);
      const sig = significantDigits(m.value);
      if (step !== null) {
        check(leastSignificantPlace(m.value) >= step - 1, `${where}: ${m.value} has more digits than its uncertainty supports (D-066)`);
      } else if (sig > MAX_DIGITS_WITHOUT_UNCERTAINTY) {
        warnings.push({
          file,
          message: `${where}: ${m.value} shows ${sig} significant digits with no ± figure; check D-066 (I-028)`,
        });
      }
      for (const [label, amount] of uncertaintyAmounts(m)) {
        check(significantDigits(amount) <= 2, `${where}: uncertainty ${label} ${amount} has more than 2 significant digits (D-066)`);
      }
      if (u.type === 'range' && step !== null) {
        for (const [label, bound] of [['min', u.min], ['max', u.max]] as const) {
          check(
            leastSignificantPlace(bound as number) >= step - 1,
            `${where}: range ${label} ${bound} has more digits than the range supports (D-066)`,
          );
        }
      }

      // Dates may not lie in the future.
      for (const [label, date] of [
        ['check.last_checked', m.check.last_checked],
        ['source.retrieved', m.source.retrieved],
        ['source.published', m.source.published],
      ] as const) {
        if (date !== undefined) check(date <= today(), `${where}: ${label} ${date} is in the future`);
      }

      // Details D-050, D-058, D-064 and D-068 ask for that are still missing (I-029).
      const missing = [
        m.method ? null : 'measurement method (D-050)',
        m.source.published ? null : 'source date (D-050)',
        m.source.retrieved ? null : 'date retrieved (D-050)',
        m.boundary.explanation ? null : 'boundary explanation (D-058)',
        where !== 'headline' || m.headline_reason ? null : 'headline reason (D-064)',
      ].filter((x): x is string => x !== null);
      if (missing.length > 0) warnings.push({ file, message: `${where} is missing: ${missing.join(', ')}` });
      if (m.check.verification !== 'verified-official-page') {
        warnings.push({ file, message: `${where} is ${m.check.verification}; verify before release` });
      }
    }
    for (const issue of obj.review?.open_issues ?? []) warnings.push({ file, message: `open issue: ${issue}` });
  }

  return { objects, errors, warnings };
}

/**
 * Power of ten of the uncertainty's leading digit, or null when there is no figure. For a
 * range the figure is its half-width (I-025).
 */
function uncertaintyStep(m: Measurement): number | null {
  const u = m.uncertainty;
  if (u.type === 'range') return rangeStep(u.min ?? 0, u.max ?? 0);
  const amount =
    u.type === 'plus-minus' ? u.amount : u.type === 'asymmetric' ? Math.min(u.plus ?? 0, u.minus ?? 0) : null;
  if (!amount || !(amount > 0)) return null;
  return Math.floor(Math.log10(amount));
}

/**
 * Power of ten of a range's half-width, computed exactly from the bounds as written
 * (shortest round-trip form): each bound becomes an integer times a power of ten, and the
 * width is an exact BigInt, so floating-point subtraction (3.3 − 1.3 is 0.99999…) cannot
 * shift the result, whatever the digits or exponents.
 */
export function rangeStep(min: number, max: number): number | null {
  if (!(max > min) || !Number.isFinite(min) || !Number.isFinite(max)) return null;
  const [a, pa] = asScaledInteger(min);
  const [b, pb] = asScaledInteger(max);
  const p = Math.min(pa, pb);
  const ten = BigInt(10);
  const width = b * ten ** BigInt(pb - p) - a * ten ** BigInt(pa - p);
  // The half-width's leading power of ten k: 2·10^k ≤ width < 2·10^(k+1).
  const n = width.toString().length - 1; // 10^n ≤ width < 10^(n+1)
  const k = width >= BigInt(2) * ten ** BigInt(n) ? n : n - 1;
  return k + p;
}

/** A number as written, as an exact integer and the power of ten of its last digit. */
function asScaledInteger(value: number): [bigint, number] {
  const [mantissa = '0'] = value.toExponential().split('e');
  return [BigInt(mantissa.replace('.', '')), leastSignificantPlace(value)];
}

function uncertaintyAmounts(m: Measurement): Array<[string, number]> {
  const u = m.uncertainty;
  if (u.type === 'plus-minus') return [['±', u.amount as number]];
  if (u.type === 'asymmetric') return [['+', u.plus as number], ['−', u.minus as number]];
  return [];
}

/** Significant digits of a number as written (shortest round-trip form). */
export function significantDigits(value: number): number {
  const mantissa = value.toExponential().split('e')[0] ?? '0';
  return mantissa.replace('-', '').replace('.', '').length;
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
