import { describe, it, expect } from 'vitest';
import remarkDgmo from 'remark-dgmo';

// Integration test: load the actual fixture config via the new defineConfig
// path and assert the resulting object has the remark plugin and the
// docusaurus-plugin-dgmo wired correctly. Independent of any Docusaurus
// build step — sidesteps SSG-time regressions in the host Node version.
describe('tests/fixture/docusaurus.config.ts (defineConfig integration)', () => {
  it('exports a resolved config with dgmo fully wired', async () => {
    // Bypass tsconfig.json's `exclude: ['tests/fixture/**']` by importing
    // the file as a raw module — tsx-compatible since vitest transforms it.
    const mod = await import('./fixture/docusaurus.config.ts');
    // `unknown`, not `Config`: the fixture imports the built `./config`, so it
    // has no type until `pnpm build` has run.
    const resolved: unknown = await mod.default;

    expect(resolved).toHaveProperty('title', 'dgmo fixture');
    expect(resolved).toHaveProperty('markdown.format', 'md');
    expect(resolved).toHaveProperty(
      'plugins',
      expect.arrayContaining(['docusaurus-plugin-dgmo'])
    );

    expect(resolved).toHaveProperty('presets.0.0', 'classic');
    expect(resolved).toHaveProperty('presets.0.1.docs.path', 'docs');
    expect(resolved).toHaveProperty(
      'presets.0.1.docs.remarkPlugins.0',
      remarkDgmo
    );
    // Disabled slots remain disabled.
    expect(resolved).toHaveProperty('presets.0.1.blog', false);
    expect(resolved).toHaveProperty('presets.0.1.pages', false);
  });
});
