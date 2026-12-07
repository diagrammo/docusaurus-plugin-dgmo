import { describe, it, expect, vi } from 'vitest';

/**
 * `remark-dgmo/client-fold.js` exports nothing and works by running, so the
 * mock's factory running IS the load. Counting factory runs asks the real
 * question: did the client module load the fold script, and only once.
 */
const loads = vi.hoisted(() => ({ count: 0 }));
vi.mock('remark-dgmo/client-fold.js', () => {
  loads.count += 1;
  return {};
});

import onRouteDidUpdate from '../src/docusaurus-fold-client.js';

describe('the opt-in fold client', () => {
  it('loads the fold script on the first route update, and never again', async () => {
    expect(loads.count).toBe(0);
    onRouteDidUpdate();
    await vi.waitFor(() => expect(loads.count).toBe(1));

    // Docusaurus fires this on every SPA route change.
    onRouteDidUpdate();
    onRouteDidUpdate();
    await new Promise((resolve) => setTimeout(resolve, 10));
    expect(loads.count).toBe(1);
  });
});
