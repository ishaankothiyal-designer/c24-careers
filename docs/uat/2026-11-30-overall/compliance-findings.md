# Independent brief-compliance UAT · 30 November 2026

Reviewer: compliance agent. Scope: current local Careers source and active requirements. Read-only product review; only this findings document is authored by the reviewer. Browser ownership belongs to the visual reviewer/coordinator, so source status below is not a claim of rendered acceptance. No deployment authorized.

## Authority and method

Read `AGENTS.md`, `README.md`, latest scoped corrections in `docs/uat/feedback.md`, and `docs/design-system/README.md`. Latest corrections override historical pixel/depth/sticker/animation directions. Current goal: remove Iceberg model, establish the requested loop, run independent UAT and use UI/UX Pro Max for the overall design. Parent is actively editing; this is a dated checkpoint, and resolved entries should be rechecked against final source before sign-off.

The review inspected active `sections.json` + `page-sections.js`, app initializers, semantic fragments, foundation/navigation CSS, carousel and popup route adapters, and relevant regression coverage. A source asset/reference scan found no missing locally referenced active images. The repeated company dialog title IDs occur in inert templates and are not themselves live duplicate IDs.

## Findings ranked by impact

### C-01 · P2 · Shared project dismissal uses a missing builder anchor — source fix rechecked

`src/runtime/project-drawer.js:20` changes an incoming shared builder route to `/#builders` on dismissal. The active builder section/track are `#builder` and `#builder-viewport`; there is no live `#builders` target. `src/builder-detail.js:9` also uses `/#builders` in the not-found recovery link. The tests currently codify that obsolete alias, so green route tests do not establish useful return-to-builder positioning. Normalize to `#builder` or supply a deliberate live alias; verify direct builder URL → refresh → neighboring project → close and not-found → return.

**Recheck:** Coordinator added a deliberate live `id="builders"` alias to the `.dc` wrapper in `career-01-invitation.html`. This makes the shared-route dismissal and not-found recovery target real without changing the established URL contract. Source defect resolved; direct-route/dismissal browser positioning remains visual evidence.

Footer sitemap panels also contain `#builders`/`#how-we-work`, but those panels are currently hidden and inert. Do not inflate those dormant links into a visible-navigation defect; normalize them when touching the anchor contract so later revival cannot reintroduce it.

### C-02 · P2 · Value-reference artwork is removed by the static foundation — source fix rechecked

The five exact value titles and 3+2 grid remain in `src/sections/career-11-builder-values.html` and `src/styles/builder-values.css`. However, `src/styles/careers-foundation.css:34` hides `.value-drawing` entirely, and `src/App.jsx` does not initialize the values renderer. The user supplied the five outlined illustrated cards, whereas the later foundation direction retires animation; it does not explicitly request removing the reference artwork. Recommended resolution: preserve the five original drawings as static decorative renders with the current typography/sharp-card style, without restoring animation or the unused Pause artwork control. Requires visual review of all five cards and reduced-motion/no-JS fallback.

**Recheck:** `App.jsx` now initializes builder values, `builder-values.js` passes `staticOnly: true` in foundation mode, and `builder-value-art.js` renders stills through ResizeObserver without starting animation frames. `turbo-navigation.css` overrides the hidden-art rule and restores card height. Source defect resolved; inspect all five actual drawings at responsive sizes.

### C-03 · P3 · Builder media radius conflicts with the square-media foundation — source fix rechecked

`src/styles/forward-builders.css` gives `.dc-card .ph` a 14px radius. The foundation removes its clip path but not the radius; the broad radius reset does not match `.ph`. The documented/current direction is square cards and media. Apply an explicit foundation-scoped zero radius if visual inspection confirms the rounded portraits are still rendered. This is a consistency defect, not a reason to remove carousels or source imagery.

**Recheck:** final foundation-scoped rule in `turbo-navigation.css` sets `.dc-card .ph` radius to zero with precedence over the legacy rule. Source defect resolved; visual reviewer to confirm.

### C-04 · Clarified requirement · Both carousel wrapping and UAT iteration

The user clarified **both** looping carousels and an iterative UAT fix/recheck loop. This supersedes earlier bounded-endpoint guidance and the initial ambiguity checkpoint. The parent implemented:

- shared `carouselStepTarget` for physical-endpoint wrap on builder, ecosystem, roles and Life rails, including duplicate/clamped card-stop handling;
- `initializeCarouselEdgeSwipe` for deliberate outward edge swipes, with vertical/multi-touch/cancellation protections;
- builder mouse-drag endpoint wrapping;
- `loop: true` in both shared content popups and role dialogs, with enabled previous/next for multi-entry collections;
- explicit Home/End endpoints, no autoplay, and disabled controls for all-fitting/singleton collections.

These are manual wraparound controls and edge gestures, not a claim of seamless infinitely cloned rails. Current source inspection finds no boundary blocker. Actual browser end→first→end checks, shared-route URL updates and focus restoration still require final visual/coordinator evidence. The helper, explicit loop:true, singleton, shared-popup and route tests pass independently; see final recheck below.

## Requirement-to-evidence matrix

| Requirement / latest decision | Current source evidence | Status and required proof |
| --- | --- | --- |
| Remove Iceberg model from page | Coordinator update removed `career-03-how-we-work.html` from both active manifests; removed `about-iceberg.css` and `iceberg-spacing.css` imports | Source met after recheck. Visual reviewer must confirm no scene, runway, blank gap or residual cue. Historical source/tests may remain dormant. |
| Header survives removal | `01-navbar-v2.html` now links How we work to `/#builder-values` | Source met. Click from home and listing route should land visibly below fixed header. |
| Retain builder carousel and twelve approved people | `forward-builders.js`, `.dc-stage` horizontal layout in `turbo-navigation.css`; twelve `data-builder-href` fragments | Source met for bounded manual carousel; browser must prove all cards, pointer/keyboard navigation, popup activation and requested wrap. |
| Preserve source-grounded builder popups | `project-drawer.js` supplies twelve landing stories; keeps legacy direct slugs only on their incoming routes | Source met for collection. C-01 source fix rechecked; browser direct-route/dismissal evidence still required. |
| Key problems immediately below builders, above ecosystem | Active section order is hero → builder → problems → company; exact h2 retained | Source met; visual rhythm/reflow pending. |
| Remove problems supporting paragraph | Fragment has no former Engineering/Design/Product supporting paragraph | Source met; heading/CTA alignment should be visually checked. |
| Hero copy + CTA | Active h1 “Building a $100Bn consumer AI company”; Join us → `#problems` | Source met. Does not independently validate commercial ambition; it is direct approved user copy. |
| Ecosystem title, Forward destination and eight companies | Active company fragment + `docs/forward-companies-source.md` | Source met. Keep external destination and attribution untouched. |
| Ecosystem hover/focus, including Cars24/Loans24/Insure24 | Photo/logo layers retained; scoped hover/focus exceptions in `turbo-navigation.css` override static foundation; reduced motion removes transitions/transform/filter | Source met. Browser must check hover-out restoration, keyboard focus and all relevant brand assets; code alone is insufficient. |
| Turbo UI navigation icons, 48px targets | Actual IcoMoon glyphs + local font; shared `popup-shell.js` uses same adapter; final control rule is 48×48 | Source met. Browser should verify glyph font loaded and focus/disabled contrast; no claim of complete @cspl package migration. |
| Keep requested carousels and hover while retaining sharp non-pixel system | `App.jsx` starts manual builder/company/life/jobs controllers; pixel runtime dormant | Source met, C-03 media-radius source fix rechecked; loop interpretation remains separately documented. Do not restore superseded depth/pixel/autoplay effects. |
| Ticker removed and reusable | Homepage no Ticker mount; component saved in `src/components/Ticker.jsx` + notes | Source met. Do not bring ticker back as the goal's “loop”. |
| Five reference value cards | Correct headings/grid; static artwork initializer + CSS display override now active | C-02 source fix rechecked. Visual evidence of all five static artworks still required. |
| Closing replacement leads to roles | “Come build with us.”, approved ambition supporting line, Join us → `/careers/`; no `data-closing-pixels` mount | Source met; visible CTA and layout pending. |
| FAQ final order | Values → FAQ → closing → footer | Source met after Iceberg removal. |
| Letter readability/current foundation | Static initializer enforces readable DOM fallback; paper animation module remains dormant | Consistent with latest non-motion foundation direction. Do not claim the prior paper open-hold animation is currently active. |
| Use UI/UX Pro Max | Coordinator explicitly loaded skill; review recommendations/search evidence owned by coordinator | Pending final evidence in coordinator acceptance record. |
| Carousel wrap loop | Shared boundary helper + four landing rail adapters + loop:true shared popups and role dialogs + guarded edge gestures | Source met after clarification. Browser both-end wrap/URL/focus evidence required. |
| Independent UAT passes | Copy/compliance agents delegated; visual review assigned separately | In progress. Final verdict requires reconciliation, material fixes and rechecks. |
| Build/tests | Reviewer ran 23 relevant source/route tests; all pass | Only focused test evidence. Coordinator must run final `npm run build` + `npm test` after fixes. Dormant animation tests do not prove current app startup behavior. |
| Preserve hosting + local scope | Existing AGENTS/Vercel config unchanged; no deployment action performed by reviewer | Source/local boundary met. Production behavior, configured Vercel branch, live job freshness and submission are not verified by this audit. |

## Focused verification performed

Command: `node --test tests/project-drawer.test.mjs tests/builder-stories.test.mjs tests/builder-values.test.mjs tests/story-flow.test.mjs tests/company-hero.test.mjs`.

Result: **23 tests passed**, 0 failed. The focused command was rerun after C-01/C-02/C-03 source fixes and still passes all 23. The old `#builders` URL contract is now backed by a live alias. The value test proves titles/markup, not rendered canvas content; visual evidence remains necessary. These limits matter when assessing a green full suite.

No browser automation, screenshots, physical-device tests, assistive-technology tests, real job application or production deployment were performed by this reviewer. The visual reviewer owns rendered evidence. No requirement above should be upgraded from source-met to end-to-end verified without that evidence.

## Recheck checkpoint

The coordinator addressed all three source findings during this UAT loop. Re-read the actual changed `App.jsx`, values initializer/renderer, final CSS overrides and live `id="builders"` markup; reran the 23 focused tests. No unresolved material source-only defect remains in those findings. This does not stand in for the separate rendered review, direct-route test or final full suite. This earlier checkpoint is superseded by the user clarification: both wraparound navigation and iterative UAT are required; see C-04.

## Independent wrap implementation review

Re-read the new shared helper and all six consumers. Physical-endpoint normalization avoids the multi-visible-card duplicate-stop trap. go() normalizes loop indices before shared popup selection, so role/project onSelect callbacks receive a valid entry; callbacks retain existing history-replacement behavior. Shared content popups lazy-populate the newly selected endpoint before scrolling. Keyboard Home/End still resolve explicitly to endpoints. Native touch/drag cancellation does not intentionally wrap. Collections whose content fits cannot produce an artificial loop. No source-only blocker found in this implementation checkpoint.

Independent command: `node --test tests/carousel-loop.test.mjs tests/role-carousel.test.mjs tests/role-dialog.test.mjs tests/content-popup.test.mjs tests/project-drawer.test.mjs`: **33 tests passed**, 0 failed. This verifies helper edge cases and adapter/popup/route invariants; it does not establish actual mobile-browser momentum/pinch behavior. Retain the physical-device limitation.

## Final loop source/test recheck

After the explicit wrap tests landed, reran the same five-file loop suite: **35 tests passed**, 0 failed. Inspected the assertions, not only the result:

- `role-carousel.test.mjs:105` exercises negative/oversized targets, End→ArrowRight→first, ArrowLeft→last, Home and deliberate mouse edge wrap, with exactly one non-inert slide.
- `role-carousel.test.mjs:119` proves a singleton remains stable.
- `role-dialog.test.mjs:76` onwards proves last→first and first→last update the selected role's URL through `replaceState`, while opening only one history entry and preserving close/back semantics.
- `content-popup.test.mjs:58` proves both-end wrapping and opener focus restoration on close.
- `carousel-loop.test.mjs` proves physical rail endpoint/clamped-stop handling, all-fitting disablement and vertical/pinch/cancel protections.

No unresolved material source/test compliance finding remains for the explicit loop behavior. Browser gesture behavior, final responsive screenshots and actual direct-route refresh/dismissal remain the coordinator/visual pass responsibility. Prior bounded-endpoint assertions are intentionally superseded where looping is enabled; the generic non-looping utility still tests its separate bounded mode.
