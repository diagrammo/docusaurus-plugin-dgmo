/**
 * The opt-in half of folding in the page: lets a reader open and close a fold.
 *
 * Registered as a Docusaurus client module by `src/index.ts`, and ONLY when the
 * site asked for it with `fold: true`. `remark-dgmo/client-fold.js` exports
 * nothing — it listens for clicks on fold toggles by running, and loads dgmo's
 * renderer lazily on the first fold.
 *
 * The import is dynamic for the same reason as in `docusaurus-render-client.ts`:
 * a bare side-effect import is free to be deleted by any bundler that honours
 * `sideEffects`.
 */

let started = false;

/** Docusaurus calls this after every route change; the script loads once. */
export function onRouteDidUpdate(): void {
  if (started) return;
  started = true;
  void import('remark-dgmo/client-fold.js');
}

export default onRouteDidUpdate;
