import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

/** D-135: every third-party asset shipped with the site has a license and credit entry. */
interface Entry {
  package: string;
  version: string;
  license: string;
  license_file: string;
  credit: string;
}
const manifest = JSON.parse(readFileSync('assets/manifest.json', 'utf8')) as { assets: Entry[] };
const pkg = JSON.parse(readFileSync('package.json', 'utf8')) as { dependencies: Record<string, string> };

describe('asset manifest (D-135)', () => {
  it('has a license, credit and shipped license text for every entry', () => {
    for (const a of manifest.assets) {
      expect(a.license).toMatch(/\S/);
      expect(a.credit).toMatch(/\S/);
      expect(a.license_file.startsWith('public/')).toBe(true);
      expect(existsSync(a.license_file)).toBe(true);
      expect(pkg.dependencies[a.package]).toBe(a.version);
    }
  });

  it('lists every asset package imported anywhere in src (code or CSS)', () => {
    const files = (readdirSync('src', { recursive: true }) as string[])
      .filter((f) => /\.(ts|tsx|css)$/.test(f))
      .map((f) => join('src', f));
    const imported = new Set<string>();
    for (const file of files) {
      for (const m of readFileSync(file, 'utf8').matchAll(/['"](@fontsource(?:-variable)?\/[^/'"]+)/g)) {
        imported.add(m[1] as string);
      }
    }
    for (const name of imported) expect(manifest.assets.map((a) => a.package)).toContain(name);
    expect(imported.size).toBeGreaterThan(0);
  });
});
