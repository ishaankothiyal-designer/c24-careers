# Founder note spacing — 1 December 2026

User feedback asks for the paper closer to its heading, retaining its opening, and the Keep scrolling cue slightly higher on the paper. The approved note and signature remain exact.

The former desktop stage could be 690px high around a 560px sheet. Centering added about 65px before the sheet on top of the heading gap. The new dedicated stylesheet caps the stage at 592px and at viewport height minus 220px, top-aligns the pinned composition with a 32px inset and retains a 16px heading/stage gap. Its corresponding scene vertical fit allowance rises from 90% to 96% to preserve the existing paper width and body size in the shorter stage. The 840px width cap and opening/open-hold choreography remain intact.

Static tablet/phone and reduced-motion layouts use a single 24–32px title-to-sheet gap, removing the extra sheet top margin. The quiet-gray surround and existing handwriting/insets remain. The noninteractive cue uses the same stage, paper and heading dimensions to sit inside the lower-left sheet clearance, away from the right-aligned signature.

Files: `src/styles/founder-spacing.css`, `src/runtime/paper-letter-scene.js`. The new stylesheet must load after earlier letter and annotation styles.

Focused existing paper open-hold, responsive mode, ink fitting and Life checks passed: 16 tests. Rendered gap, cue placement, writing completeness and short-height behavior require the coordinator’s browser recheck. Browser emulation does not establish physical-device or assistive-technology acceptance.
