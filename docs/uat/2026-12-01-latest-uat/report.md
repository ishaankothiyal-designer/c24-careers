# Local Careers UAT · December 1, 2026

Scope: latest local app at http://127.0.0.1:5174/. Three independent visual/source, UX-copy/accessibility and brief-compliance reviewers participated. The coordinator exclusively owned the browser and reconciled findings. No production deployment was requested or performed.

## Resolved findings

| Priority | Finding | Change and verification |
| --- | --- | --- |
| P1 | Transparent builder overlap intercepted the hero CTA and lower pattern hover. At 1440×900 the center of Join us hit the builder section. | Transparent section/rail wrappers now ignore pointer events; cards and arrow buttons retain them. Browser hit testing now reaches `#problems`, an actual Join us click reaches the section, and lower-pattern hover reaches the hero. Card-to-gap dragging still changes the active story without opening a dialog; keyboard navigation remains functional. |
| P2 | Landing role-card accessible name did not contain its visible View problem action. | Shared card rendering uses View problem on the landing page and View role details in the listing, with the specific problem and official title retained. Verified browser accessibility snapshots and tests. |
| P2 | Explicit Inclusion button name omitted the illustration disclosure. | Added a unique described-by reference to the visible credit. Browser computed accessibility tree confirms name Explore Diversity, Inclusivity and Equity and description Illustrative image. |
| P3 | Gallery error referred to every image as a photo. | Generic failure now says This image couldn’t load. Covered by the affected suite. |
| P3 | Legacy error styling exposed a duplicate recruitment-service paragraph. | Visible empty panel remains the single error explanation; detailed live status stays visually hidden. Fresh 390px screenshot shows the clean state and aligned retry. Unblocking the local jobs request and clicking Try again returned `ready`. |

Documentation now matches implemented interactions. The desktop text-fit regression fixture uses the actual 840px capped geometry, retaining complete paragraph/signature/bounds checks.

## Acceptance evidence

| Area | Result |
| --- | --- |
| Hero | Local cursor response, hover properties (60px radius / 0.10 entropy), reachable CTA at 1440px and 320px. Independent runtime execution with the actual SVG verifies geometry updates after full-strength hover, finite settling on leave, and listener cleanup. |
| Builders | All 12 portraits loaded and were visually reviewed at 390px. All have separate caption/photo rows, visible heads and crossed arms, and no text over heads. Caption bottom equals photo top for every card. Shared surface has no white seam. Loop arrows, keyboard and card-to-gap drag verified. |
| Founder | Approved four paragraphs and signature are unchanged. Settled canvas reviewed at 1024×768, 1280×800 and 1440×900. Complete ink/signature inside paper; cue below body and away from signature. At 1440: 839.7×559.8 paper, fitted text scale .961, ink bottom 496.8 within height 559.8. Mobile HTML remains readable at 24px and scrolls naturally through the single-line signature. |
| Responsive modes | Widths 320, 375, 390, 414, 768, 834, 1024, 1280 and 1440 plus 844×390 landscape inspected. Actual viewport dimensions recorded; no horizontal document overflow. Live 1023→1024px and 740→741px height crossings switch correctly between readable HTML and canvas. Reduced motion after canvas startup restores visible HTML and hides the canvas. |
| Problems | Narrow-phone filters/heading/CTA checked; card navigation retains its own row. Search no-match and Clear filters recovery checked. Simulated service failure and successful retry checked. No-openings remains independently source/test verified, rather than browser-injected in this run. |
| Ecosystem | First position shows only Next; last shows only Previous. Final end-state check used reduced motion to avoid treating rapid clicks during animation as completed navigation. Compact content and aligned actions reviewed. |
| Life | Phone Wellbeing and Inclusion dialogs open/close; fixed overview media and full-image popup presentation preserved. Illustration disclosure verified in computed accessibility tree. |
| Benefits, values, FAQ, footer | Fresh desktop layout screenshots. FAQ manual interaction leaves exactly one answer expanded, with sticky left heading and right question stack on desktop. Footer reveal checked at the true document end. |
| Shared routes | Builder direct load + refresh retains Manvi URL; Next updates to Nishant; dismissal returns `/#builders`. `/careers/` direct load + refresh displays current roles. Role direct load + refresh retains `/careers/roles/a6a425523b4d48/` and loads Evaluation Engineer details; dismissal returns `/careers/`. No application submitted. |

## Evidence files

- `hero-fixed-1440.jpg`, `hero-320x740.jpg`: current hero and CTA layouts.
- `builders-contact.jpg`, `builder-01-390.jpg` through `builder-12-390.jpg`, `builder-portrait-checks.json`: every builder.
- `founder-settled-1024.jpg`, `founder-settled-1280.jpg`, `founder-settled-1440.jpg`, `founder-390x844.jpg`: final note layouts. The other desktop `founder-<width>x<height>` captures show the opening transition, not the settled acceptance state.
- `viewport-matrix.json`, `mode-transitions.json`, `route-checks.json`: measured state records.
- `service-error-390.jpg`, `problems-320.jpg`, `ecosystem-end-320.jpg`, `life-dialog-390.jpg`, `benefits-1440.jpg`, `values-1440.jpg`, `faq-1440.jpg`, `footer-1440.jpg`: related journey checks.

Validation: `npm test` passes 243 tests; `npm run build` passes; `git diff --check` passes. Existing build advisory: paper scene bundle exceeds Vite’s 500kB warning threshold. No new dependency was added by this pass.

No unresolved material defect was found within this verified local scope. Browser viewport emulation and the computed accessibility tree do not establish physical-device or assistive-technology acceptance. Runtime initializer cleanup is verified in isolation; App-level unmount/remount disposal remains outside this full-page navigation pass. Broader missing Life stories remain the previously documented content dependency.
