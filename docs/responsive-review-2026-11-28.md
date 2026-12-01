# Careers responsive review · 28 November 2026

Scope: current Careers header, hero actions, long headings, landing sliders, anchor focus and short-viewport fallbacks. Preserve the latest copy, Cars24 casing, existing motion and all prior local work. About is reviewed separately; its header is being aligned to this existing Careers baseline.

## Result

No new Careers CSS or runtime defect was established by this source/geometry review. No speculative style change was made. Header dimensions, breakpoint, gutter, logo sizes and navigation visibility remain unchanged.

Rendered verification is unavailable. The coordinating session's current browser attempt returned `MCP tool call requires approval, but approval policy is never`. No screenshot, computed browser box, actual device scroll or rendered pass is claimed. The measurements below are a source-derived geometry model supported by the actual bundled font, not an eleven-device browser test.

## Header geometry

Current baseline in `src/styles.css:331`: full-width fixed header; inner maximum width 1728px; inline gutter `clamp(20px, 2.9vw, 50px)`; desktop inner height 80px; mobile inner height 64px through 767px; bottom border adds 1px. The logo is 132.390625×40px desktop and 118.109375×35px mobile. The mobile home target remains at least 44px high. Only Open roles is shown in the navigation through 767px.

CoreText measured the bundled `public/fonts/geist/Geist-variable.ttf`: Careers at 14px/medium is 47.73px; Open roles ↗ at 14px/regular is 78.64px. The source model conservatively omits inherited negative letter spacing. Mobile demand is 118.109375px logo + 19px label separator/insets + 47.73px label + 16px gap + 78.64px action = 279.48px. The legacy `max-width:360px` wrap declaration therefore does not establish an actual two-row bug at default 320px text sizing. Browser shaping, fallback-font timing, user font settings and zoom still require rendered verification.

| CSS viewport width | Available header content width | Conservative content demand | Remaining width | Inner height |
| --- | --- | --- | --- | --- |
| 320 | 280.00px | 279.48px | 0.52px | 64px |
| 375 | 335.00px | 279.48px | 55.52px | 64px |
| 414 | 374.00px | 279.48px | 94.52px | 64px |
| 600 | 560.00px | 279.48px | 280.52px | 64px |
| 601 | 561.00px | 279.48px | 281.52px | 64px |
| 767 | 722.51px | 279.48px | 443.03px | 64px |
| 768 | 723.46px | 549.12px | 174.34px | 80px |
| 834 | 785.63px | 549.12px | 236.51px | 80px |
| 1024 | 964.61px | 549.12px | 415.49px | 80px |
| 1440 | 1356.48px | 549.12px | 807.36px | 80px |
| 1920 | 1628.00px | 549.12px | 1078.88px | 80px |

The 320px case is the first rendered follow-up because its conservative margin is small. No arbitrary logo reduction, header-height adjustment or additional breakpoint was introduced to address an unobserved failure.

## Existing responsive safeguards confirmed

| Surface | Current source behavior | Remaining rendered check |
| --- | --- | --- |
| Hero actions | Existing layout stacks full-width, 48px-minimum-height actions through 680px and permits wrapping above it (`review-layout-oct20.css:35`). Actual-font action strings are narrower than the 280px content area at 320px. | Final labels, wrapping and first-fold proportions. |
| Editorial headings / grey company panel | Shared editorial columns collapse through 900px; grid children can shrink; company panel uses responsive padding (`section-rhythm.css`). No heading copy is hidden or reduced to force a fit. | Long headings inside real mobile line boxes. |
| Value headings | Exact five anchors retained with natural wrapping. The long Prerequisite word measures 134.42px at 26px in bundled Geist, below the narrow ownership card's modelled text area. | Actual word spacing, organic silhouette boundaries and every card's painted area. |
| Builder / roles / support sliders | Viewports remain outside inset heading/control containers, with shared internal gutters; native horizontal paths preserve vertical page scrolling. | First/middle/last positions, arrow focus, touch and no inset-strip clipping. |
| Life photo slider | Full-width border-box scroller, internal gutters/scroll padding, hidden scrollbar; 82% slides become 92% on phones; `object-fit:contain` retains complete photographs. | Full image composition, focus outline and both endpoint alignments. |
| Values slider | Negative inline margins extend the rail through its container gutter; 24px vertical paint clearance has compensating block margins. Reduced-motion paths retain the art without hover motion. | Real shadows/curves at the viewport edge and between cards. |
| Anchor focus | Navigation reads the actual header height, adds 20px clearance and focuses the target without a second scroll (`runtime/smooth-scroll.js:22`). | Current sticky/animated scene positions while scrolling forward and back. |
| Short landscape | Paper letter uses its existing complete static fallback for phone widths or landscape height ≤700px. Iceberg measures usable viewport space before pinning and uses a complete static/reduced-motion fallback when it does not fit. Footer retains a 500px minimum at short heights. | No letter/iceberg overlap, legal-row reachability and footer completion, including 844×390 and 1024×600. |
| Listing and dialogs | Existing search fields collapse at 600px; application grids collapse on small screens; minmax/min-width safeguards and phone control lanes remain. | Real role content, source-driven forms, long filenames and keyboard focus. |

## Fresh verification

`npm run build` passed. `npm test` passed 200/200 with zero failures. `git diff --check` passed. The known lazy paper-scene chunk-size warning remains. Existing checks exercise carousel navigation, reduced motion, header-aware focus/navigation, pinning/static scene decisions and route/application regressions; they do not measure the rendered page.

No Careers application source files changed in this review. No About source changes, remote writes or deployments were performed. Browser/device acceptance remains pending rather than being inferred from the source model.

## Follow-up verification on the side

Re-read the current header markup, 767/768px visibility/dimension rules, Life controller, dialog frame and anchor controller. No application or test file had changed since the successful full build above; no new application edit was justified. The associated Browser JavaScript tool is currently absent, so rendered checks remain unavailable. No local browser runtime import, standalone browser or alternate browser automation was used.

Exercised the actual Life carousel initializer with deterministic DOM geometry for all eleven widths in the table, once with normal motion and once with reduced motion: **22 models passed**. Each model includes the shared outer gutter and current 82%/92% slide sizing. Checks cover initial/middle/final announcements, previous/next boundaries, Home/End, the final image's right gutter, and smooth versus instant movement. These checks strengthen controller/endpoint evidence; they do not measure browser flex layout, touch scrolling or painting.

Re-ran the existing navigation/focus, role-carousel and iceberg tests: **15/15 passed**. Source inspection confirms the dialog retains its phone-width card/control lanes at 767px, desktop sizing at 768px, independent vertical reading areas and short-height rules. No additional source change or repeated production build was needed after these read-only checks. The full 200-test/build result above still applies to the unchanged application. Rendered 320px wrapping, full-bleed card painting, real dialog content and short-landscape scroll interactions remain the acceptance boundary.
