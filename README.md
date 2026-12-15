# Vanghee App — Angular port

This project restructures the static `vanghee-app` prototype pages into an
Angular 18 standalone-component workspace, following the same technology
stack, folder layout, and conventions as `enach_fe_src`:

- Angular 18 (standalone components, no NgModules)
- Tailwind CSS + tw-elements (same `tailwind.config.js` design tokens as e-nach)
- SCSS per component
- Lazy-loaded routes via `loadComponent`
- Same top-level layout: `src/app/<page>/<page>.component.{ts,html,scss}`,
  `src/environment/`, `public/`, `angular.json`, `tsconfig*.json`

## What was converted

Each of the 17 static HTML mockups became its own standalone Angular
component and route:

| Route | Source file |
|---|---|
| `/`, `/dashboard` | dashboard.html (identical to index.html) |
| `/mandate-dashboard` | mandate-dashboard.html |
| `/mandate-bulk` | mandate-bulk.html |
| `/mandate-emandate` | mandate-emandate.html |
| `/mandate-esign` | mandate-esign.html |
| `/mandate-physical` | mandate-physical.html |
| `/company-add` | company-add.html |
| `/company-view` | company-view.html |
| `/merchant-add` | merchant-add.html |
| `/merchant-view` | merchant-view.html |
| `/location-management` | location-management.html |
| `/user-creation` | user-creation.html |
| `/presentation-cart` | presentation-cart.html |
| `/presentation-notification` | presentation-notification.html |
| `/presentation-report` | presentation-report.html |
| `/presentation-today` | presentation-today.html |
| `/setup-vanghee` | setup-vanghee.html |

For each page:
- `<body>` markup → `*.component.html` (with `onclick`/`onsubmit` rewritten
  to Angular `(click)` / `(submit)` bindings)
- `<style>` block → `*.component.scss`
- `<script>` block → split into class fields (top-level `const`/`let`), class
  methods (top-level `function`), and an `ngAfterViewInit()` for the
  remaining top-level statements (e.g. `document.addEventListener(...)`)
- Shared Google Fonts `<link>` tags moved once into `src/index.html`

## Known follow-ups (deliberate trade-offs)

This was a mechanical port of prototype-grade vanilla JS, not a rewrite —
it builds cleanly (`ng build` verified), but a few things are worth doing
before treating these as production components:

1. **`// @ts-nocheck`** is set on every ported page component. The original
   scripts do a lot of untyped `document.getElementById(...)` DOM
   poking, which trips Angular's stricter DOM typings (`HTMLElement` vs
   `HTMLInputElement`, `EventTarget` vs `Node`, etc.). Silencing this was
   the pragmatic path to a green build; tightening types (or migrating the
   DOM manipulation to Angular idioms — signals, `@ViewChild`, `*ngIf`
   instead of manually toggling `classList`) is the natural next step.
2. **No shared shell/header/sidebar** — each page is currently
   self-contained (like the original HTML files). If you want the common
   Vanghee chrome (header/sidebar/session-timeout modal, like in
   `enach_fe_src`'s `app.component.ts`), that needs to be built out and
   wrapped around `<router-outlet>`.
3. **No backend/services layer** — these were static mockups, so there's
   no `HttpClient` wiring, interceptors, guards, or `environment` API URLs
   yet (unlike e-nach's `environment.ts`).
4. A handful of inline handlers that referenced `window`/`document`
   directly, or used `return false` in a submit handler, were rewritten by
   hand into small component methods — worth a quick smoke-test of those
   three interactions (presentation-cart's "Back" button, setup-vanghee's
   modal close button, mandate-emandate's form).

## Run it

```
npm install
npm start        # ng serve
```
