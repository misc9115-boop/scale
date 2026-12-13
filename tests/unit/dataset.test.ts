import { describe, expect, it } from 'vitest';
import { validateDataset } from '../../scripts/data/validate';

/** The real dataset must pass every check (D-072, D-113). Warnings are listed, not failed. */
describe('object dataset', () => {
  it('has no validation errors', () => {
    const { errors, warnings, objects } = validateDataset('data/objects');
    for (const w of warnings) console.warn(`warning: ${w.file}: ${w.message}`);
    expect(errors.map((e) => `${e.file}: ${e.message}`)).toEqual([]);
    expect(objects.length).toBeGreaterThanOrEqual(0);
  });
});
