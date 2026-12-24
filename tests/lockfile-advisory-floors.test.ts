// Every version of an advised package that a committed lockfile resolves must
// be at or above the first patched version. The overrides in
// pnpm-workspace.yaml (root and tests/fixture) are what lift them; this reads
// what actually resolved, since an override says nothing about the lockfile
// until an install re-resolves it.
//
// Floors come from the Dependabot alerts tracking issue for this repo
// (diagrammo/diagrammo#3391). Add a row when an override clears another alert.

import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

const FLOORS: Record<string, string> = {
  // Alerts 19-20 and 23-32 (4 high, 8 medium): domutils 1.0.0 to 4.0.2 are
  // quadratic or overflow the stack on deeply nested documents.
  domutils: '4.1.0',
  // Alerts 17-18 (high): parse5 7.0.0 to 8.1.0 mis-pair low surrogates.
  parse5: '8.1.1',
};

const LOCKFILES = ['pnpm-lock.yaml', 'tests/fixture/pnpm-lock.yaml'];

/** Every version the lockfile's `packages:` keys resolve for `name`. */
function resolvedVersions(lockfile: string, name: string): string[] {
  const key = new RegExp(`^  '?${name}@(\\d+\\.\\d+\\.\\d+)[^:]*'?:`, 'gm');
  return [...new Set([...lockfile.matchAll(key)].map((m) => m[1]))];
}

function atLeast(version: string, floor: string): boolean {
  const a = version.split('.').map(Number);
  const b = floor.split('.').map(Number);
  for (let i = 0; i < 3; i++) {
    if (a[i] !== b[i]) return a[i] > b[i];
  }
  return true;
}

describe('lockfile advisory floors', () => {
  for (const path of LOCKFILES) {
    const lockfile = readFileSync(resolve(root, path), 'utf8');
    for (const [name, floor] of Object.entries(FLOORS)) {
      it(`${path}: ${name} resolves only at or above ${floor}`, () => {
        const versions = resolvedVersions(lockfile, name);
        // A package missing from the lockfile would pass vacuously.
        expect(versions.length).toBeGreaterThan(0);
        expect(versions.filter((v) => !atLeast(v, floor))).toEqual([]);
      });
    }
  }
});
