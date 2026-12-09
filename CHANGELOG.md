# Changelog

## 0.8.29

- **A reader can fold and unfold a diagram in the page, with `fold: true`.** Mindmap, org, sitemap, group, section and note toggles open and close for that reader only; nothing is saved. Folding is off by default, and a site that leaves it off ships the same client bytes as before. The README's _Folding in the page_ says what it costs a build. Needs `remark-dgmo` 0.17.5 or later. Under `fold: true` the plugin registers remark-dgmo's fold script as a client module.

## 0.8.18

**Verified against `@diagrammo/dgmo` 0.85.0 and `remark-dgmo` 0.16.0.** In
this package's manifest the `remark-dgmo` range moves to `>=0.16.0 <1`. That
move is the release: an open range npm has already satisfied is never
re-resolved, so the previous version was built and tested against whatever it
happened to have installed rather than against what this workspace publishes.
The `@diagrammo/dgmo` range moved to `>=0.85.0 <1` one release ago, which
shipped without an entry here.

What those two bring to a rendered page: a sequence diagram's participant
groups can hold one group inside another, so a rack drawn inside a data centre
comes out nested rather than silently flattened into two siblings — the old
spelling parsed clean and drew the wrong picture. A group frame no longer sits
flush against the canvas edge or gets cut by it. And a site that commits
`remark-dgmo`'s reference cache no longer sees every entry's timestamp churn
in the diff, because the fetch stamp is not written to the committed file any
more.

## 0.8.16

**Verified against `@diagrammo/dgmo` 0.84.0 and `remark-dgmo` 0.15.7.** In this
package's manifest the `@diagrammo/dgmo` range moves to `>=0.84.0 <1`. That
move is the release: an open range npm has already satisfied is never
re-resolved, so the previous version was built and tested against
whatever it happened to have installed rather than against what this workspace
publishes.

What 0.84.0 brings to a rendered page: the published build no longer points
every file at a source map that was never shipped, so a site building with Vite
stops printing an error per chunk into the browser console — 281 dangling
references, on every release with the current manifest rather than a new fault.
A `boxes-and-lines` diagram whose layout search runs out of options now names
itself rather than escaping as the layout engine's own geometry error, closing
the last two routes 0.83.0 narrowed but left open. And an embedded diagram's
edit link carries a marker so a publisher can tell when somebody followed it;
an ordinary share URL is unchanged.

## 0.8.15

**Verified against `@diagrammo/dgmo` 0.83.0 and `remark-dgmo` 0.15.5.** In this
package's manifest the `@diagrammo/dgmo` range moves to `>=0.83.0 <1`. That
move is the release: an open range npm has already satisfied is never
re-resolved, so the previous version was built and tested against
whatever it happened to have installed rather than against what this workspace
publishes.

What 0.83.0 brings to a rendered page: a `boxes-and-lines` diagram built on a
busy machine no longer comes out as the layout engine's error text — a crowded
edge label is now preferred over no picture at all — and `is a cloud` and `is a
queue` draw a cloud and a queue, where both had been drawing the same rounded
rectangle as a node with no shape override at all.

Also in this release: the test fixtures install and run from a fresh clone
again, and each one is pinned to the version its own manifest declares. Nothing
the package ships changed.

## 0.8.14

**Diagrams were blank in dark mode on a Tailwind v4 site.** A dual-render fence
ships a light SVG and a dark one and lets the stylesheet pick; the dark wrapper
carried the `hidden` attribute so a site that never loaded the stylesheet showed
one diagram rather than two. Tailwind v4's preflight hides `[hidden]` with
`!important` from inside `@layer base`, and for important declarations a layered
rule outranks an unlayered one at any specificity — so the reveal could not win
at any strength, and the block collapsed to a zero-height empty box.

Tracks `@diagrammo/dgmo` 0.82.0 and `remark-dgmo` 0.15.4, which hide the dark
wrapper with an inline `display: none` and reveal it with `!important`. **If you
wrote your own color-mode selector**, add `!important` to your `display: block`
rule — an inline declaration outranks every normal author rule.

## 0.8.13

**Verified against `@diagrammo/dgmo` 0.81.0 and `remark-dgmo` 0.15.3.** The
`remark-dgmo` dependency moves to `>=0.15.3 <1` and the `@diagrammo/dgmo` range
this package builds against to `>=0.81.0 <1`. Those moves are the release: a
range that is already satisfied is never re-resolved, so the last version was
built and tested against what it happened to have installed rather than against
what this workspace publishes.

What 0.81.0 brings to a rendered page: boxes-and-lines arrowheads are no longer
painted at the node centres under the boxes they point at, an edge label lands
on the line it names, a two-way pair of edges stops drawing as an X, `color:`
on an edge reaches the stroke, and a numbered heatmap row label is read as a
label rather than the row's first value.

## 0.8.12

**Verified against `@diagrammo/dgmo` 0.79.0 and `remark-dgmo` 0.15.2.** The
`remark-dgmo` dependency moves to `>=0.15.2 <1` and the `@diagrammo/dgmo` range
this package builds against to `>=0.79.0 <1`. Those moves are the release: a
range that is already satisfied is never re-resolved, so the last version was
still being built and tested against 0.77.0.

Nothing in this package's own source changes. What readers get is three
releases of the library. Every chart type was brought onto one visual language,
so a border, a shadow and a type weight mean the same thing wherever they
appear — which included making the error card's docs link bold, the one
declaration `remark-dgmo`'s stylesheet copy had drifted on. A group line can
carry a tag value and the group's frame takes that value's colour, in
boxes-and-lines, infra, kanban, c4, state and pert; a c4 diagram now names a
tag group nobody has switched to instead of drawing it as nothing at all; and a
long identifier wraps where a reader would break it — after an underscore or
hyphen, and between the words of camelCase — rather than being chopped
mid-word.

### Changed

- Formatting only, across the files that had drifted from Prettier, and
  `format:check` now runs on every push so the next drift fails there instead
  of accumulating.

## 0.8.10

**Verified against `@diagrammo/dgmo` 0.75.0 and `remark-dgmo` 0.14.7.** The dev range moves to
`>=0.75.0 <1`; the peer range is untouched, because no new subpath import was
added and that floor is set by imports rather than by recency.
The `remark-dgmo` dependency moves to `^0.14.7`, so what the fixture builds
against is what this release was checked on — a range that already matches what
is installed is never re-resolved, which is the only reason a declaration has to
move at all.

Nothing in this package's own source changes. What readers get is dgmo 0.75.0:
a PERT chart no longer draws its Summary card, stating its headline once in the
subtitle instead, and a collapsed sequence group's corners no longer blob.

## 0.8.9

The test fixture's favicon catches up with the rest of the workspace (#349).

## 0.8.8

**Verified against `@diagrammo/dgmo` 0.72.0 and `remark-dgmo` 0.14.5.** The dev
range moves to `>=0.72.0 <1` and the `remark-dgmo` dependency to `^0.14.5`, so
what the fixture builds against is what this release was checked on.

`showcase/**` is now ignored by ESLint. It is a Docusaurus site whose theme
swizzles are JSX in `.js` files; flat config lints `.js` by default and no
config object here supplies a JSX parser, so `pnpm lint` had failed to parse
them since 2026-07-21 and nobody could read the gate. CI never ran lint, so
nothing shipped broken — but nothing was being checked either.

## 0.8.7

**Verified against `@diagrammo/dgmo` 0.71.0 and `remark-dgmo` 0.14.4.** The
`devDependencies` range moves to `>=0.71.0 <1` and the `remark-dgmo` dependency
to `^0.14.4`, so what the test fixture builds against is what this release was
actually checked on.

Both ranges had been left sitting where they were, and a range that is already
satisfied is never re-resolved — `pnpm install` reported success and changed
nothing. So the fixture had gone on building against dgmo **0.66.0** and
remark-dgmo **0.14.3** while the declared ranges implied something newer, and
nothing anywhere said so. Stating the ranges at the versions actually tested is
what makes the next install move.

The `@diagrammo/dgmo` **peer** range is deliberately unchanged. A peer floor is
set by which dgmo subpaths this package and its dependencies import, and no
import changed — raising it would forbid combinations that still work.

## 0.8.6

**The licence names the company that now publishes this.** Diagrammo LLC
exists as of August 2026, so the copyright line in `LICENSE` and the author
field in `package.json` name it rather than an individual. Both ship inside
the npm tarball, which is why this is a release rather than a repository
tidy-up. No code changed.

## 0.8.5

🔴 **The `@diagrammo/dgmo` peer floor rises to `>=0.61.0 <1`, correcting a range
this package could not honour.**

It advertised `>=0.60.0 <1` while depending on `remark-dgmo ^0.14.0`, which now
resolves to 0.14.2 — and that imports `parseCloudReferenceFence`, which first
ships in dgmo **0.61.0**. So a site pinned to dgmo 0.60.x installed a combination
this package called supported, and got a module-resolution error:

```
SyntaxError: The requested module '@diagrammo/dgmo/cloud-reference'
does not provide an export named 'parseCloudReferenceFence'
```

npm cannot catch this — nothing validates a peer range against the peers of your
own dependencies — so stating the floor correctly is the only fix. Found
2026-08-06, when it took down a showcase build.

The `remark-dgmo` dependency moves to `^0.14.2` in the same breath, and the
test fixture is repinned off dgmo 0.60.0, which the new floor forbids.

## 0.8.4

**`liveLink: { refresh: 'render' }` failed the build on webpack.** 0.8.3 made the
option real, which meant the renderer entered the CLIENT bundle for the first
time — and webpack 5 stopped polyfilling node built-ins, so it stops a build
rather than shipping them:

```
Module not found: Error: Can't resolve 'url' in .../@diagrammo/dgmo/dist
Module not found: Error: Can't resolve 'path' in .../@diagrammo/dgmo/dist
```

`configureWebpack` already declared `jsdom`, `fs` and `canvas` unavailable to the
client for exactly this reason; `url` and `path` join them. The only file in
dgmo's `dist/` that names either is `cli.cjs`, which a browser has no business
reaching.

Found by building this repo's own showcase with the option on. It could not have
surfaced before 0.8.3, because the option was ignored and the renderer never
reached the client bundle.

⚠️ **A site turning this on also needs `@diagrammo/dgmo` 0.61.0 or newer.**
`remark-dgmo` 0.14.2 imports `parseCloudReferenceFence`, which first ships in
0.61.0 — on 0.60.x the build dies at module resolution. The peer range this
package declares still says `>=0.60.0 <1` and is being corrected separately.

## 0.8.3

**`liveLink: { refresh: 'render' }` now does what it says here.** Setting it used
to be accepted and then ignored: the site kept getting the _"This diagram has
been updated"_ link forever, and nothing said why. Re-rendering needs the browser
half of the renderer on the page, and only `astro-dgmo` was putting it there.

Two things were in the way, both fixed:

- `defineConfig` registered the plugin by **name alone**, so the plugin was
  handed an empty options object and could never see the setting. It now passes
  the same options to both halves. Wiring the plugin by hand still works — give
  it the options too.
- The plugin now registers `docusaurus-plugin-dgmo/client-render` as a client
  module when the setting is on. Webpack emits the renderer as its own lazy
  chunk, so a reader downloads it only when a diagram has actually changed.

Nothing changes for a site that leaves the default (`refresh: 'notify'`) alone —
same client modules, same bytes, same HTML.

## 0.8.2

**Takes `remark-dgmo` 0.14.0, where the step that asks the Cloud what a pointer
points at moved into dgmo itself.** Nothing about this plugin changes: the build
resolves live links exactly as before, `.dgmo/references/` keeps its format, and
the failure table that decides whether a build stops is untouched.

🔴 **The `@diagrammo/dgmo` peer floor rises to `>=0.60.0 <1`.** 0.60.0 is the
release that adds the `@diagrammo/dgmo/live-link-resolve` subpath that
`remark-dgmo` 0.14.0 imports. On an older dgmo the failure is a module
resolution error in your build, not a warning here.

As in 0.8.1, this is a patch on purpose. **A caret on a `0.x` version locks the
minor**, so a site on `^0.8.0` reaches 0.8.2 and would never reach 0.9.0.

## 0.8.1

**Takes `remark-dgmo` 0.13.2, where the client half of live links was fixed.**

Through 0.13.1 the browser-side freshness check threw on its first call and the
error was swallowed, so a diagram the author had edited produced neither a
re-render nor the _"This diagram has been updated"_ notice. Nothing logged.

A version bump is the whole change here, and it is required rather than
cosmetic: 0.8.0 declares `remark-dgmo: ^0.12.0`, and **a caret on a `0.x`
version locks the minor** — `^0.12.0` means `>=0.12.0 <0.13.0`. A site on 0.8.0
therefore cannot reach the fix by updating `remark-dgmo` itself; the range in
this package is what pins it. That is exactly how the GitHub Pages showcase kept
serving the broken client after every other wrapper had moved.

## 0.8.0

**🔴 Live links: renamed keyword, renamed option, and now ON by default.** All
three arrive through `remark-dgmo` and all three are visible to a site that
upgrades and changes nothing.

The fence keyword is now `live-link`:

````md
```dgmo
live-link dgm_01HQ3RSTUV
```
````

`cloud <id>` no longer resolves — not deprecated, simply no longer a live link.
Same for `![[cloud:<id>]]`, which becomes `![[live-link:<id>]]`.

The option is `liveLink`, not `references`, and it resolves by default. Pass it
only to turn live links off:

```js
dgmo({ liveLink: { enabled: false } });
```

🔴 **A site that upgrades and does nothing will start fetching from
`api.diagrammo.app` at build time**, and a `.dgmo/references/` directory will
appear in the repository wanting to be committed. That is correct by design —
the cache belongs in your repo so a clean CI checkout never depends on our
uptime — but it is an unexplained directory until you know why it is there.

With live links off, a `live-link` fence now renders a small card naming the
diagram and linking through to it, plus a hover-revealed _"Show this diagram
here"_ link to the guide and a build warning naming the option and the source
line. It is no longer an error block. See the
[live links guide](https://diagrammo.app/docs/live-links/).

`refresh` is unchanged and still defaults to `notify`, so the renderer stays out
of your bundle unless you ask for it.

## 0.7.0

Build against dgmo 0.53.0 via remark-dgmo 0.10.0 — decision #48 language consistency. Embed toolbar moves from the diagram's top-right to bottom-right, clearing host chrome that occupies the top-right corner.

Canonical syntax updates land for free through the parser; all legacy spellings still parse, so existing diagrams are unaffected. Boxes-and-lines prints values by default, tech-radar renders its blip listing by default, and treemap colors by heat before tags.

- `remark-dgmo` `^0.9.0` → `^0.10.0`
- `@diagrammo/dgmo` `^0.51.0` → `^0.53.0` (peer range `>=0.45.0 <1` unchanged)
- e2e fixture repinned to dgmo 0.53.0 — its lockfile had been holding 0.50.0, so the build assertions were validating against a stale renderer

## 0.6.7

Build against dgmo 0.51.0 via remark-dgmo 0.9.0 — independent embed toolbar buttons, overlay toolbar, auto-collapse source.
