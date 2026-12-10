import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

interface VersionManifest {
  version: string;
  commit: string;
  builtAt: string;
}

test.describe('Static /version endpoint', () => {
  test('GET /version returns 200 with valid build metadata JSON', async ({ request }) => {
    const res = await request.get('/version');
    expect(res.status()).toBe(200);

    const manifest = (await res.json()) as VersionManifest;

    // The served version must match the version declared in package.json
    const pkgPath = path.resolve(process.cwd(), 'package.json');
    const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf-8')) as { version: string };
    expect(manifest.version).toBe(pkg.version);

    // The commit must be a short SHA (or "unknown" when git metadata is unavailable)
    expect(
      manifest.commit === 'unknown' || /^[0-9a-f]{7,40}$/.test(manifest.commit),
      `Expected commit to be a short SHA or "unknown", got "${manifest.commit}"`
    ).toBe(true);

    // builtAt must be a valid ISO 8601 UTC timestamp
    expect(
      Number.isNaN(Date.parse(manifest.builtAt)),
      `Expected builtAt to be a valid ISO 8601 timestamp, got "${manifest.builtAt}"`
    ).toBe(false);
    expect(manifest.builtAt).toMatch(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/);
  });
});