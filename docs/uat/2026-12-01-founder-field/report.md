# Careers refinement UAT · 1 December 2026

Local target: http://localhost:5173/. No deployment performed.

## Accepted result

| Requirement | Final result and evidence |
| --- | --- |
| The Ecosystem and Life at Cars24 titles left-aligned | Passed across nine viewport widths; section gutters retained. `viewport-matrix.json` and `visual.md`. |
| Founder gray surround with the opening’s line field | Same SVG geometry and shared renderer; 60px radius / .16 entropy. Pattern stays behind the independent paper opening, copy and cue. Static reduced-motion fallback and narrow/short HTML note checked. `founder-1024.jpg`, `founder-landscape.jpg`. |
| Desktop/tablet builder density | Three complete cards with half of the two outer cards at 768px and wider, superseding the earlier five-full-card request. `final-builder-matrix.json`. |
| Phone builder density | One centered card with half of both neighbors at 320/375/390/414px. No caption or document overflow. |
| Compact hero and shorter cards | Content-driven hero height, 48px desktop / 40px phone CTA-to-card gap. Removed inherited 80px builder top inset. Caption rows grow naturally for long text. |
| Smooth regenerated portraits | All twelve recreated with reference inputs through Higgsfield; correct person/story mapping, complete heads, tighter upper-body framing. Sampled edge color continues behind each caption; shared monochrome/color treatment avoids seams. `builders-390-final-assets.jpg`, `builders-768-final-assets.jpg`, `builders-1440-final-assets.jpg`, `builders-hover-final-assets.jpg`. |
| Benefits grid edge-to-edge | Grid outside constrained heading container; actual grid edges x0 to viewport at 390/768/1280/1440. First benefit text and heading share exact left coordinates 20/22.26/37.12/41.75px. Responsive 1/2/3 columns and symmetric insets passed. `support-actual-matrix.json`, `support-actual-*.jpg`. |
| Benefits bottom spacing | Grid-bottom to Life heading equals shared section spacing: 48/48/80/90px at 390/768/1280/1440, matching the measured ecosystem-to-support transition. |

## Independent review and correction loop

Three independent reviewers covered rendered visual/front-end behavior, UX copy and brief compliance. Coordinator implemented fixes; reviewers rechecked. Reports: `visual.md`, `copy.md`, `compliance.md`.

Resolved during review: founder static-fallback field was anchored to the padded section rather than its measured pin (48px phone / 64px reduced desktop offset); the fallback pin now establishes the correct containing block. Subsequent pin/canvas bounds match. Also removed inherited builder padding, linked the eagerly loaded center portrait to its regenerated asset, and removed a duplicate identical HTML style attribute found in source review.

Representative browser flows passed: builder controls/project opening/focus restoration, direct builder URL and refresh, neighbor URL/content continuity and dismissal, company dialog, Life gallery navigation/close, careers direct load/refresh. All twelve portraits were visited and captured at a settled 320px reduced-motion state.

## Validation and limits

- `npm run build` passed. Existing lazy Three.js chunk-size warning remains non-fatal.
- `npm test`: 249 passed, 0 failed.
- `git diff --check` passed.
- Visual viewport matrix: 320/375/390/414/768/834/1024/1280/1440, plus short landscape 834×500 and founder 1024×800. Support correction directly rechecked at 390/768/1280/1440.
- Browser automation used connected Chrome because the child reviewer could not access the parent’s Codex browser. Actual CSS viewport dimensions were measured; a browser zoom change during the support pass was compensated and documented. Viewport/reduced-motion overrides reset.
- This is scoped browser emulation, not physical-device certification. No applicant submission, private data transmission, exhaustive service-failure injection or production release was performed.
- Portraits are AI recreations; likeness remains subject to human review. Generation provenance and source IDs: `../../builder-smooth-2026-12-01.md`.

No unresolved material defect was found within the verified scope. Existing broader content/dependency limits remain in the independent reports.
