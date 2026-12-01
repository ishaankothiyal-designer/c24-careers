# Careers local UAT · 1 December 2026

## Scope and fixes

User requested problem-card hover repairs, a hero pattern ending halfway down the builder cards, and independent UAT. Work uses the existing checkout and local app; no deployment or application submission is part of this task.

- **Problem hover:** independent rendered review reproduced a 28px → 24px inline-padding change, which rewrapped the title while the outer card box remained constant. The shared rest/hover/focus rule now sets `padding:24px 28px`; the redundant resting-only override was removed.
- **Hero pattern:** renderer now measures the builder rail midpoint instead of the builder section bottom. The centered cards and symmetric rail padding make this the card midpoint. Canvas and fallback share the same calculated height. The full-height fallback was removed.
- **Feedback:** latest half-height direction supersedes the earlier full-height extent. Hover geometry and fractional-decoration validation guidance was added to both repository and installed UAT references.

## Independent reviews

- [Visual/responsive and interaction evidence](visual.md): reviewer owns live browser observations and viewport coverage.
- [UX copy and accessible naming](copy.md): no new material source/content defect verified in the reviewed journeys; 36 relevant tests passed.
- [Brief compliance](compliance.md): final source matches both new corrections and retains the prior paper/color/Life/readout behavior; rendered checks must accompany the source review.

## Automated checks

- `npm run build`: passed. Existing large Three.js chunk advisory remains non-failing.
- `npm test`: 249 passed, 0 failed.
- These tests supplement browser evidence; they do not establish hover geometry or physical-device behavior.

## Boundaries

Local browser emulation is not physical-device or screen-reader certification. No production release, job application submission or verification of resume delivery was performed. Existing Darwinbox submission/location-field limits remain documented in the integration guide. Future FAQ/document-reader proposals remain outside this patch.

## Reconciled acceptance result

No unresolved material defect was verified within the bounded local review.

| Check | Result and evidence |
| --- | --- |
| Problem-card hover/focus | Passed: first/middle/last (1, 4, 7) retain 24px / 28px padding and title geometry; last-card keyboard focus stable. |
| Pattern ends halfway down cards | Passed: canvas bottom vs actual active-card midpoint differs by less than 0.005px across actual widths 320, 375, 390, 414, 768, 834, 1024, 1280, 1440. |
| Responsive layout | No horizontal document overflow at the nine tested widths; Life partial-card/chevron behavior and desktop three-column layout inspected. |
| Representative navigation | Passed problem empty-filter/reset, role route/refresh/dismissal, builder direct route/refresh/next/dismissal, active builder color, Life next/end/Inclusion dialog. |
| Founder and reduced motion | Warm ivory open sheet inspected on desktop; reduced-motion/short-layout fallback verified at actual 843×390. |
| Regression checks | Build passed; all 249 automated tests passed. |

The visual report lists remaining coverage limits, including API failure injection, exhaustive content, physical devices, all FAQ/footer motion states, and production. These are not represented as tested.
