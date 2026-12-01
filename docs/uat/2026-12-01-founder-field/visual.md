# Independent visual/frontend UAT · 1 December 2026

Target: local `http://localhost:5173/`. Browser emulation in connected Chrome; the child reviewer could not access the parent's Codex in-app browser. No product file edits by this reviewer.

## Findings and recheck

- **Resolved: fallback field containing block.** Original phone/reduced fallback pin was static while the absolute field filled its padded section. At 390px the pin began at132.8px with height876.1px, but canvas began84.8px with height972.1px. The coordinator changed only fallback pin positioning to relative. Recheck at390px: pin and canvas both y132.8, height876.1; no pointer-coordinate offset.
- No unresolved material defect observed in the founder background or heading alignment within the inspected scope. This is browser-emulation evidence, not physical-device certification.

## Responsive checks

Actual browser `innerWidth` checked at320/375/390/414/768/834/1024/1280/1440, all at900px height for the measurements. Both title computed alignments are left; same section gutters (20px phones,22.3px at768,24.2px at834,29.7px at1024,37.1px at1280,41.8px at1440). Document scroll width equals viewport width throughout. Raw matrix in `viewport-matrix.json`.

Rendered screenshots inspected for ecosystem desktop1280, Life390, founder390, founder1280×900 during opening and full writing/signature, founder1024×800 full writing, and static landscape834×500. The line pattern stays behind paper and has no paint over the approved body copy. Readout is clear of paper and centered cue at1024×800 and1280×900. Pointer motion produced visible local displacement with radius60/entropy0.16 and field strength1.0.

Reduced-motion emulation sets field strength0, readout displaynone, and normal readable HTML letter. Settings reset after checking. Desktop opening progressed crumple0.247 →0; writing0.339 →1 and signature0 →1, with the independent field visible behind it.

## Representative flows

- Builder Next advances to Nishant; project opens with appropriate detail title; Close restores trigger focus.
- Life Thriving opens Learning at Jakkur, Next changes to Ubuntu, Close restores gallery trigger.
- Cars24 company dialog opens and closes normally on390px.
- Careers listing direct navigation and refresh produce the correct page heading, search/location controls and loading-to-listing content. Broader role submission and service-error injection were outside this narrow refinement pass.

## Builder sizing, intermediate checkpoint

Latest checkpoint before the subsequent tighter-spacing/new-portrait request: at768px, three full card bounds x92–268,284–484,500–676; outer152px cards visible exactly half at−76–76 and692–844. Caption scroll/client heights match394px. At390px, centered card194.7px and partial neighbors visible; original torso crops retained and Join us clear. Evidence `builders-768-final.jpg`, `builders-1440-final.jpg`, `builders-390.jpg`. These images must be superseded by final new-portrait/spacing checks before claiming completion of the later request.

## Evidence notes

Browser screenshot wrapper began scaling snapshots inconsistently after viewport changes. Reliable subsequent images were captured through the same CUA tab's documented CDP `Page.captureScreenshot`, without content mutation. `founder-1024.jpg` and `founder-landscape.jpg` are reliable final founder captures. Earlier `founder-desktop.jpg` is scaled and should not be cited as final appearance proof. Browser viewport and reduced-motion overrides reset after checks.

## Shared builder route recheck

Direct `/builders/nishant-arora/` opened Nishant's correct project. Refresh retained both address and selected content. Next advanced to Vishal and changed address to `/builders/vishal-thakur/` with matching IT-support title. Close returned to `/#builders`. This covers shared-dialog continuity rather than relying on HTTP shell responses.

## Final compact builder and new portrait recheck

All twelve original cards now use `smooth-v4.webp`, verified by visiting each card at320px with reduced motion for settled captures. Every active portrait loaded; all caption overflow checks false, heads remain complete. Longer Anshul/Nikhil captions naturally expand to148.8px and card290.5px; shortest card253.7px. Captures `portrait-settled-320-0.jpg` through11 and raw `portrait-checks-320-settled.json` are final narrow-phone evidence. Earlier rapid-click `portrait-320-*` captures are transient and excluded.

Nine-width final density matrix in `final-builder-matrix.json`:320/375/390/414 show one full central card plus approximately half of each neighbor;768/834/1024/1280/1440 show three full plus approximately half of each outer neighbor. No caption overflow or document-width overflow. The initial matrix's unloaded image counts reflect offscreen lazy images; the separate settled traversal verifies all12 loaded.

Latest reliable appearance captures: `builders-390-final-assets.jpg`, `builders-768-final-assets.jpg`, `builders-1440-final-assets.jpg` and `builders-hover-final-assets.jpg`. These supersede all earlier builder captures. The default Manvi source initially remained the old gradient asset; this was reported and corrected, and the final images verify its new surface. Grayscale and color hover both keep caption/photo backgrounds visually continuous. Final CTA-to-card gap40px phone and48px desktop (1440 Join bottom426.5, card top474.5). New shorter card and hero reduce unnecessary empty space, preserving Join us clearance and all full heads. Browser emulation settings reset.

## Benefits grid extension

User's later benefits annotation was reviewed after the coordinator moved the grid outside the heading container. Final actual390/768/1280/1440 CSS-pixel widths: grid left0/rightviewport; heading and first benefit heading x20/22.26/37.12/41.75 respectively, exactly aligned. One/two/three columns as expected; internal dividers terminate correctly, exterior text insets symmetric, no document overflow. Support grid bottom to Life heading gap48/48/80/90px matches Ecosystem section bottom to Support heading48/48/80/90px, following the shared section-space token. Screenshots inspected for mobile/tablet/desktop; no material clipping or inconsistent outer gutter found.

Evidence: `support-actual-390.jpg`, `support-actual-768.jpg`, `support-actual-1280.jpg`, `support-actual-1440.jpg` and `support-actual-matrix.json`. During this late pass browser page zoom was90%, so initial viewport requests produced larger CSS widths. Corrected request sizes and directly verified `innerWidth` establish the actual matrix above. Initial `support-*.jpg` and `support-matrix.json` are preliminary and superseded; screenshots in the actual matrix render at90% display scale but represent the stated verified CSS layout widths. No page-zoom change was made by this reviewer; viewport override reset on completion.
