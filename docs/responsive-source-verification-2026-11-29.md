# Careers responsive source verification · 29 November 2026

User requested completion without visual verification. This is a source and automated-behavior review, not rendered or device acceptance. No browser access workaround was used and no deployment was performed.

Reviewed current stylesheet import order, header geometry against About, responsive editorial columns, Life rail and controller, anchor navigation, and iceberg/letter/footer short-screen behavior. Existing uncommitted implementation changes were preserved. No new responsive defect was established and no application code was changed.

| Concern | Source / automated evidence | Limit |
| --- | --- | --- |
| Mobile, tablet and desktop headers | Careers and About share the 767/768px breakpoint, 64/80px inner heights, 1728px maximum width, `clamp(20px,2.9vw,50px)` gutters and logo dimensions. Careers retains its label and mobile Open roles action. | No new rendered 320px text-fit measurement; prior source review identifies it as a tight case. |
| Reflow / horizontal overflow | Editorial grids use shrinkable columns and collapse at 900px. Long headings can wrap; phone hero actions stack. | Source containment cannot prove the document has no horizontal overflow. |
| Carousel clipping | Life uses a full-width border-box scrollport, internal gutters and scroll padding; images use contain sizing. Builder/support rails remain outside inset heading containers. Ambition art retains vertical clearance. Tests cover Life's clamped endpoint, carousel controls and vertical wheel behavior. | Actual shadow, image and focus-outline painting was skipped. |
| Short landscape | Letter uses static flow on phones or landscape heights ≤700px. Iceberg checks usable height before pinning and shows complete static content when it cannot fit. Footer reserves a 500px minimum on short screens. | Actual landscape composition and scrolling were skipped. |

Fresh checks on the current checkout: `npm test` **200/200 passed**; `npm run build` **passed**; `git diff --check` **passed**. The existing lazy paper-letter chunk remains above Vite's 500kB warning threshold; the build succeeds.

The nonvisual review is complete. Visual verification is explicitly skipped at the user's direction; this review does not claim a rendered responsiveness pass. See the more detailed earlier geometry review in `docs/responsive-review-2026-11-28.md` for its width matrix and deterministic Life-controller models.
