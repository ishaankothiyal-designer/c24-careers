# Final responsive and interaction UAT · 30 November 2026

The current local implementation completes the hero and carousel annotations. Independent visual/responsive, UX-copy and brief-compliance reviews were reconciled with Chrome interaction checks. No production deployment was performed.

## Delivered behavior

- Compact opening with real Geist 850 typography and a subtle original horizontal strata-line background derived from the supplied screenshot. The Variant community URL redirected to authentication; its inaccessible implementation was not assumed.
- Twelve full-body studio builder portraits, centered body copy followed by the builder name in CARS24 blue, taller full-bleed cards, centered focus, progressive depth/blur/shadow, and overlapping side navigation.
- Centered problem heading and categories, designation removed from landing card faces, Learn more actions, and View all roles below the rail. Accessible names and role details retain official job titles.
- Ecosystem cards precede Explore Forward; the company count is nonvisual. Life uses compact source-ratio cards with complete photographs and artwork, without artificial bands or cropping.
- GSAP depth transitions with native scrolling and reduced-motion support. Touch drag, cancellation and multiple fingers suppress accidental activation; the next deliberate tap works normally.

## Verification

| Area | Evidence and outcome |
| --- | --- |
| Responsive rendering | Independent visual matrix at widths 320, 375, 390, 414, 768, 834, 1024, 1280 and 1440, plus 844×390 landscape. No document overflow or offscreen heading failures. See [visual report](visual.md). |
| Gesture behavior | Chrome CDP touch input exercised builder, problems, Life and company rails, vertical page/popup scrolling, cancelled touch, two-finger pinch and subsequent deliberate taps. See [interaction records](interaction-evidence.json). |
| Entity consistency | Final touch record captures active Saumy card immediately before tapping and the sole visible Saumy project heading afterward. An earlier record read the first hidden slide heading; it does not indicate the displayed project. |
| Routes and modal controls | Direct builder and role URLs, refresh, neighbor navigation and refresh, dismissal, nested application form, page scroll restoration and listing opener focus verified. No real candidate submission sent. |
| Footer | True document end verified at 390×844, 844×390 and 1440×1000; remaining distance approximately zero, no horizontal overflow. |
| Copy and brief | [Copy review](copy.md) and [compliance review](compliance.md), including retained annotation reconciliation. |
| Automated checks | `npm test`: 229 passed, zero failed. `npm run build`: passed. Full outputs: [tests](tests.log), [build](build.log). |

## Reconciled defects

Fixed Life framing and excessive stage height, incomplete Customer love artwork, missing native pinch permission, swipe-to-open interference, rapid navigation edge handling, landing empty-state recovery wording, stale README descriptions and the retained builder-name brand color. The visual report's final recheck supersedes its intermediate findings. The final compliance pass also caught a legacy 500px footer-wrapper minimum on short landscape screens; the wrapper now fits its content, with its bottom measured at 390.06px in a 390px-high viewport and the corrected screenshot recaptured.

## Boundaries

Testing used desktop Chrome with viewport and touch emulation; it does not certify physical iOS/Android inertia or every assistive technology. Roles lacking a verified required Darwinbox location mapping retain an honest unavailable application state. Mapped-role form controls and empty-field validation were checked without sending a real application. Human likeness, tiny generated shirt marks and imported company/benefit claims remain source/human-review boundaries.

Local preview: http://127.0.0.1:5178/. Existing production project and URL are unchanged.
