# About Us → Careers: Look below the surface

The entire current local About Us `v2` thinking section replaces the old four-card working-principles section on Careers. It stays between FAQ and the five Careers convictions; `#working-principles` is retained for existing navigation links.

Copied content and behaviour:

- “Look below the surface.” and the exact current introduction/four steps from `about-us-page/v2/content.json`.
- The SVG iceberg, Events/Patterns/Structures/Assumptions layers and labels, four numbered Flatland badges, pin/scrub choreography and phase thresholds from `v2/iceberg.js`.
- Section palette, typography, responsive widths, compact active-copy layout, scroll cue and final white-section cover from the About styles.
- Complete normal-flow fallback for reduced motion or a scene too tall for the usable viewport.

Host integration changes only: the existing Careers anchor replaces `#thinking`; Careers `#ambition` replaces the following About `#values` as the cover surface. The library import is supplied by the Careers initializer, which reuses `/_astro/live-dither.56UUjvFN.js` (GSAP and ScrollTrigger) already used by its page runtime. Initialization runs after that runtime has connected Lenis, then refreshes measurements. The previous card section is removed from the active fragment, rather than duplicated. Section headings opt out of the Careers heading-roll effect, allowing the copied animation to own their presentation.

About Us source files were read only; no changes were made there. Scoped styling avoids importing About’s global body, hero, navbar or footer CSS.

Validation: build passed; complete existing tests passed before the added scene tests. Final results are recorded below. New tests cover semantic content, desktop and compact pinning/phase progress, idempotent initialization/disposal and readable static/reduced-motion fallbacks. These deterministic checks do not establish visual parity. Automatic approval review failed when selecting the local browser preview, leaving rendered forward/reverse scrolling, responsive matching and adjacent letter/values interactions pending.

Final verification: `npm run build` passed; `npm test` passed 196/196; `git diff --check` passed. Source comparison confirms the copied animation runtime differs only in its library import/injected argument and provenance comment. The pre-existing lazy paper-scene chunk-size warning remains. No push or deployment.

## Vite development-loader correction

The user supplied a Vite overlay showing that the direct dynamic import of the public GSAP asset was rejected. The earlier production build and unit checks did not exercise this development-only import path. Replaced that import with a native `type="module"` script pointing to `public/_astro/careers-iceberg-bridge.js`. The bridge imports the same existing GSAP/ScrollTrigger asset through the browser's native module loader, then hands those exact exports to the source initializer via a one-time event. Concurrent loads share a promise; failure/timeout clears listeners and permits retry; routes without the scene do not load it. No extra animation-library instance is introduced.

Verification after correction: production build passed; all 200 automated tests passed; Vite's actual `transformRequest` in middleware mode passed for the loader with no dynamic public import/import-query injection; the bridge is copied unchanged into `dist/client/_astro`. Browser visual parity remains a separate pending check.
