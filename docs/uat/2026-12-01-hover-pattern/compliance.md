# Independent brief-compliance review · 1 December 2026

Scope: local Careers working tree. Reviewed the repository UAT skill, learned guidance, README, cumulative feedback and current implementation. This reviewer did not operate the shared browser; the visual reviewer owns rendered evidence. No product files were edited by this reviewer.

| Requirement | Source evidence and status |
| --- | --- |
| Problem cards retain their layout on hover | Source recheck conforms after the verified defect: rest state received a later 28px inline override while the more-specific hover selector reset padding to 24px, changing text width. The final shared normal/hover/focus rule now uses `padding:24px 28px`, and the redundant later override is removed. Coordinator reports the visual reviewer reproduced the defect; final rendered first/middle/last comparisons belong to that visual record. |
| Hero pattern ends halfway down the builder cards | Source conforms after the coordinator’s patch: `hero-strata-field.js` targets `.dc-stage` and sets the field end to `rail.top + rail.height / 2`; canvas and SVG fallback both use the same extension property. The final rail padding is symmetric (24px top/bottom), its children are centered and card transforms use center origin, so rail center is the card midpoint. Rendered equality after resizing remains the visual reviewer’s check. |
| Prior full-height pattern direction is superseded | Latest user request explicitly replaces the prior full builder-height extent. The latest feedback entry retains the historical full-height request and appends the corrected half-height acceptance rule. |
| Same ivory paper texture on animated desktop and compact fallback | Source conforms: the canvas and HTML fallback both use `/img/letter/ivory-paper-higgsfield.webp`; the desktop material uses an emissive texture contribution while retaining the standard material and original VAT fold update. Physical appearance/motion requires rendered evidence. |
| Remove radius/entropy hover text from hero and founder | Source conforms: no `hero-strata-readout` element or diagnostic text remains in current source. Internal numeric settings/dataset values remain functional and invisible. |
| Centered builder displays color automatically | Source conforms: `.is-active` participates in the complete-card grayscale(0) selector and `depth-carousel.js` updates that class from the nearest actual scroll position. Hover/keyboard color reveal remains supported. |
| Life: three desktop cards; partial neighboring cards and chevrons on smaller widths | Source conforms: three-column desktop grid; native horizontal rail at <=1100px; approximately 2.5 cards subject to a 280px minimum on tablets and 82% width on phones. `ResizeObserver` hides controls without actual overflow, disables physical endpoints and supports keyboard Home/End/arrows. Existing gallery triggers/dialog sources retained. Visual layout and gallery opening require runtime evidence. |
| Preserve deployment constraints | No deployment is requested by this UAT invocation. Existing Vercel project/domain remains authoritative; build output remains `dist/client`. Production-branch lookup is unnecessary for local-only work and would be mandatory before a Git-triggered release. |

## Coverage limits and readiness conditions

- A passing unit-test count is not evidence of hover geometry, color rendering, midpoint placement, dialogs after direct-route refresh, or physical touch behavior. Final report should pair build/tests with the visual reviewer’s actual viewport matrix and interactions.
- Unit tests for the strata helper currently establish geometry and local perturbation mathematics; they do not establish DOM extent placement or the new cutoff. Browser measurements are the appropriate evidence for this change.
- Do not claim complete physical-device testing or a production release. No job application should be submitted as part of UAT. Existing Darwinbox location-field submission restrictions remain a documented integration limit.
- No independent source-level compliance blocker was found for this patch or the prior paper/color/Life/readout requests. The hover padding fix and latest pattern cutoff conform at source level; final rendered evidence belongs to the visual review.

## Explicitly outside this patch

- The future FAQ consolidation, document-reader/source-hover and Frontier planning entries remain proposals recorded in the feedback history; they are not authorized implementation requirements for this hover/pattern fix and have not been treated as failed acceptance checks.
- Approved founder wording, Compassionate Policy wording, FAQ item 02, imagery and role mappings are preserved. No copy redesign or invented source facts were required.
- The coordinator reports the final build and all 249 tests passing. This reviewer independently rechecked the changed source; the coordinator’s automation results and visual reviewer’s screenshots/measurements should be cited as their respective evidence rather than represented as independently rerun by this reviewer.
