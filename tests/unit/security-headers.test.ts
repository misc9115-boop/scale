import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { CONTENT_SECURITY_POLICY } from '../../vite.config';

describe('content security policy (D-151)', () => {
  const headers = readFileSync(new URL('../../public/_headers', import.meta.url), 'utf8');
  const line = headers.split('\n').find((l) => l.trim().startsWith('Content-Security-Policy:')) ?? '';
  const hosted = line.replace(/^\s*Content-Security-Policy:\s*/, '');

  it('hosting headers start with the same policy as the built page', () => {
    expect(hosted.startsWith(CONTENT_SECURITY_POLICY)).toBe(true);
    expect(hosted).toContain("frame-ancestors 'none'");
  });

  it('allows no inline scripts or styles', () => {
    expect(CONTENT_SECURITY_POLICY).not.toContain('unsafe-inline');
    expect(CONTENT_SECURITY_POLICY).not.toContain('unsafe-eval');
  });
});
