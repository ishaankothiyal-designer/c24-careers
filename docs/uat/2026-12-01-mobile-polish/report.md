# Mobile spacing, typography and motion goal · December 1, 2026

Completed locally at http://127.0.0.1:5174/. This pass follows the explicit request to set a goal, use sub-agents and check padding, spacing, typography and carousel handling rigorously. Subsequent instructions for GSAP motion, a more visible hero interaction and grayscale Life overview images are included.

Three reviewer agents performed visual, copy/accessibility and brief-compliance work. Product files were partitioned where agents implemented fixes; the coordinator owned browser interaction, integration and final reconciliation. See `acceptance.md` for the detailed acceptance matrix and evidence attribution.

## Changes and measured results

| Area | Before | Final result |
| --- | --- | --- |
| Ecosystem introduction | Track margin and paint padding compounded to a 48px heading-to-card gap at 390px | One shared content gap: 24px on phones, scaling with the existing content-gap token on larger screens. A 16px track paint inset retains shadow clearance. |
| FAQ introduction | 32px mobile heading-to-question-list gap | 24px, matching the other phone introductions. Question top padding remains 24px open or collapsed. |
| Card reading rhythm | Equivalent 16px descriptions resolved to 21.76px, 22.4px or 24px leading | Standard handheld card descriptions resolve to 24px leading. Existing semantic differences for metadata, hero display and handwriting remain. |
| Founder section | Static heading was 32px and section padding 64px beside 36px/48px editorial sections | Static handheld note uses the shared heading scale (36px on tested phones) and 48px section insets. Handwritten body remains 24px, signature stays on one line and approved copy is unchanged. Animated desktop geometry remains separate. |
| Values card frame | Inset inherited a different mobile panel value | Explicit 24px phone inset. Large drawings retain native vertical panning and now permit pinch zoom. |
| Role action enlargement | At 320px, a targeted 32px View role details action extended to x316 beyond the card’s x300 edge and was clipped | Action wraps naturally. Its right edge is x279 inside the x300 card, which grows to approximately 377.5px; no horizontal overflow. Default-size presentation remains compact. |
| Inclusion accessible name | Omitted the visible Explore Inclusion phrase | Starts with Explore Inclusion and retains the full Diversity, Inclusivity and Equity title and description association. |

Intentional card-family insets were preserved: compact Ecosystem body 16px, Life overview copy 24px, problem text 28px to clear edge controls, and the paper’s own handwriting inset. Consistency does not require flattening these functional differences.

## Requested motion and image treatment

- `page-scroll-motion.js` uses GSAP for finite, once-only heading and carousel-text arrivals, plus a small header entrance and soft scrolled shadow. It animates inner content rather than card roots, preserving carousel geometry and gestures.
- Live browser capture observed a heading during entry at approximately opacity .864 / y10.9px, then with the owned transform and opacity styles removed after settling. The same cleanup occurs when reduced motion is enabled during an active reveal. The module returns a disposer and is mounted in a separate React effect, including StrictMode cleanup/reinitialization.
- Lifecycle tests cover asynchronous role targets, focus completion, hidden/offscreen pause, reduced-motion changes and cleanup. There is no permanent animation loop for these arrivals.
- The hero retains the original local strata geometry and 60px radius. Entropy is now .28, with slightly stronger line visibility and a clearer hover readout. Actual pointer hover reaches full response and remains localized; no ambient drift was added.
- Life overview images are grayscale at rest. Fine-pointer hover transitions only the engaged image to color; keyboard focus does the same. Browser checks observed all three at grayscale(1), then the hovered or focused one at grayscale(0) with the others unchanged. Coarse-pointer media disables the hover rule. Reduced motion removes the filter transition. Popup photos stay full-color and retain complete composition.

## Responsive and interaction acceptance

`matrix-final.json` records 13 actual viewport sizes: 320×740, 360×800, 375×812, 390×844, 414×896, 430×932, 667×375, 844×390, 768×1024, 834×1112, 1024×768, 1280×800 and 1440×900.

- All six portrait phone widths have 20px page gutters, 24px Ecosystem/FAQ introduction gaps, 36px editorial headings and matching 24px standard description leading. No horizontal document overflow was found at any tested size. Tablet/desktop gutters and content gaps scale with existing layout tokens. Desktop FAQ uses side-by-side columns, so its vertical header/list difference is not a phone spacing metric.
- All twelve builder cards were captured and independently reviewed at 320px. Every portrait loaded; caption bottom equals photo top, with faces and crossed arms visible and no name/head collision. Existing looping and depth behavior remain.
- Problem cards retain left anchoring, 16px gaps, sharp surfaces and equal natural height. The narrow-phone boundary/filter checks confirm unavailable arrows hide, keyboard Home/End work and filtering/reset returns the rail to the start. Ecosystem stops at its physical ends.
- Life rapid Next/Next/Previous navigation settles on the requested story. A deliberate mouse/pen-style horizontal drag advances and settles on the next story. Escape restores focus and releases page scrolling. Dates remain absent in all Thriving stories.
- At 667×375, wheel scrolling the tall Wellbeing story reached scrollTop 867, equal to its full vertical range. The final caption ended at y332.95 within the reading viewport’s y357 bottom. Reduced-motion Previous moved instantly to story 2 at scrollLeft 613. Inclusion opens using the corrected name and retains readable credit/CareHer content.
- FAQ first-question padding was freshly checked at 24px both open and closed. The long hiring/onboarding question also retains 24px top padding, and manual selection remains exclusive after scrolling.
- The settled desktop note still contains every paragraph and the signature. At 1280×800, paper height is 518.4px, fitted scale .942 and cue bottom y778.5. The cue remains centered below the paper. Static phone notes remain natural-height reading surfaces.
- Footer screenshots at 320px and 390px were taken at the settled true document end. The title clears the header, legal links remain reachable and each has a 44px target height. Visible header links also have 44px targets.
- Fresh mobile listing search/no-match/reset and direct/refresh role/builder routes pass. Builder neighbor navigation updates the shared URL; dismissal returns to the homepage. Role dismissal returns to the listing. See `routes.json`. No application was submitted.

## Evidence and verification

Representative evidence: `phones-320-390-430.jpg`, individual section captures, `builders-320.jpg`, `founder-desktop-settled.jpg`, `footer-320.jpg`, `footer-390.jpg`, `life-landscape-reading.jpg`, `role-action-large-before.jpg`, `role-action-large-after.jpg`, `life-grayscale-390.jpg`, `life-hover-color-390.jpg`, `hero-entropy-hover.jpg` and `motion-reduced-toggle.json`.

The section contact sheets record layout checks during the pass. For the final Life color behavior, use the dedicated grayscale/hover pair and recorded focus checks; that user instruction arrived after the earlier section captures. For final measurements prefer `matrix-final.json` over the interim `matrix.json`.

Final validation: **249 tests passed**, **production build passed**, **git diff --check passed**. Logs are saved as `tests.log` and `build.log`. The existing large lazy paper-scene bundle advisory does not fail the build.

No unresolved material defect remains within this verified scope. Browser viewport/coarse-pointer emulation does not establish physical-device, Safari or assistive-technology acceptance. Native touch dispatch was unavailable in the in-app browser: touch gesture logic is covered by source and regression tests, while live gestures were checked with pointer/mouse input. The targeted 32px role-action check is not a complete 200% text-enlargement audit.

Browser test overrides and temporary text sizing were cleared. The homepage preview is restored with normal motion. All work remains local; no deployment or external publication was performed.
