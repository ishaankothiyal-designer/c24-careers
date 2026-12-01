# Founder-note UAT · 30 November 2026

Local target: http://localhost:5174/. Independent visual/frontend, UX-copy and brief-compliance reviewers inspected source and supplied rendered evidence; the coordinator exclusively owned the live browser and product fixes. All three rechecked the changes. This report covers the note in depth and related candidate journeys as smoke checks, not exhaustive certification of the entire site.

## Resolved findings

| Priority | Verified issue | Resolution | Evidence |
| --- | --- | --- | --- |
| P2 | At 768×1024, animated landscape paper shrank 25px body to about 19.9px and left a large gap below the heading. | Natural-height static paper for widths through 1023px and landscape heights through 740px. Static body remains 24px; larger desktop retains opening/open-hold animation. | tablet-before.jpg; after-768x1024.jpg; viewport-matrix.json |
| P2 | At 320px, the 38px signature wrapped to two lines, with painted bounds about 111px high. | Responsive 28–38px nonwrapping signature. Narrowest painted name bounds now about 167×46px. | after-320x740.jpg; phone-390-closing.jpg; viewport-matrix.json |
| P2 | Fitting tests still included an obsolete excerpt kicker and portrait paper fixtures. | Removed the kicker, used representative 753×502 and 931.5×621 landscape boxes, and covered static/animated breakpoint boundaries. | tests/paper-text-layout.test.mjs; tests/paper-tablet-mode.test.mjs |
| P2 | Brand spelling differed in a role headline, Life live status, twelve portrait descriptions and the foundations review route. | Normalised authored copy to Cars24; functional paths and source URLs retained. | src/role-problems.js; src/runtime/life-carousel.js; src/sections/career-01-invitation.html; src/design-system/FoundationReview.jsx |

## Acceptance matrix

| Requirement | Result |
| --- | --- |
| Four approved paragraphs and full signature | Exact text preserved; source and reviewer recheck passed. No additional customer-trust line was added to the approved selection. |
| Phone widths 320 / 375 / 390 / 414 | 24px handwritten HTML body; complete paragraphs and signature contained in paper; no horizontal page overflow. Long letters scroll normally. |
| Tablet widths 768 / 834 | 24px static body, compact heading/paper relationship and complete one-line signature. |
| Desktop 1024×768 / 1280×800 / 1440×900 | Full animated writing/signature completed, all ink inside paper. Fitted body about 22.9 / 24.2 / 29.2px respectively. |
| Short landscape 844×390 and 1280×720 | Natural-height static paper; no horizontal page overflow, complete content reachable through ordinary vertical scrolling. |
| Reduced motion 1280×800 | Emulated preference selected is-paper-reduced, canvas display none, HTML opacity 1, four paragraphs and signature contained. Preference reset after check. See reduced-motion-1280.jpg. |
| WebGL failure | Existing fallback remains covered by controller/source checks; a forced rendered WebGL-failure test was unavailable through the browser interface. Do not treat it as visually verified in this pass. |
| Opening/open-hold and fit regression | Automated affected suites passed. |

## Related journey checks

- Homepage builder carousel advanced from Builder 1 to Builder 2; FAQ expansion updated aria-expanded.
- `/builders/manvi-mehrotra/` directly opened the correct project and retained its URL after refresh; Next changed to `/builders/nishant-arora/`. Settled dismissal returned to the homepage builder anchor. Normal homepage popup opening intentionally does not create a shared URL.
- `/careers/` loaded seven local openings and survived refresh. Evaluation Engineer details loaded at `/careers/roles/a6a425523b4d48/`, survived refresh and dismissed back to the listing.
- A deliberately unmatched keyword showed “No matching roles” and clear recovery actions. Clear filters restored the seven openings.
- No real application was submitted. Hiring backend integrations and role/location submission dependencies are outside this pass.

See route-smoke.json for observed URLs. The first builder-close snapshot was taken before the finite dismissal transition completed; the later settled-dismiss record is authoritative.

## Validation and limits

`npm test`: 233 tests passed, zero failures. `npm run build`: passed; existing lazy Three.js chunk-size warning remains. Desktop and mobile appearance checked through browser viewport emulation, not physical devices or a screen reader. No production review or deployment was performed. No unresolved material issue remains in the verified founder-note scope; broader site smoke checks do not establish exhaustive coverage of all galleries, policy claims or application paths.

The local browser is left on the updated note with viewport and reduced-motion overrides cleared. Temporary inaccurate/transient matrix captures were discarded; use the named final screenshots and viewport-matrix.json for acceptance evidence.
