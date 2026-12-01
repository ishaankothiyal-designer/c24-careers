# Independent visual and frontend review · 1 December 2026

Local target: http://localhost:5173/. Reviewer used a dedicated Chrome tab through the computer-use browser tools, with viewport overrides and actual `innerWidth` checks. Chrome page zoom required compensating the requested sizes. No product files were changed by this reviewer.

## Findings and recheck

- **Resolved: problem-card hover reflow.** Resting padding was `24px 28px`; hovering changed it to `24px`, widening the text and moving the first title from three lines to two. The high-specificity hover selector overrode a later plain padding-inline rule. After the coordinator's fix, actual hover on cards 1, 4 and 7 retained `24px 28px`, 263px title width and 78px title height. Keyboard focus-visible on the last card also retained `24px 28px`.
- **Resolved: hero pattern extent.** Measured the live canvas bottom against the centered active card's top plus half its actual height. At actual widths 320, 375, 390, 414, 768, 834, 1024, 1280 and 1440, the difference was under 0.005px. No horizontal document overflow, and no radius/entropy readout nodes existed. Screenshots at these widths showed the pattern ending through the upper half of the builder rail.
- **Responsive Life section:** inspected title/cards at all nine widths. At 320px, the title wraps beside the controls without overlap. Phones show one card with the next preview; tablets show approximately 2.5 cards. At 1280/1440, controls hide and all three cards fit. No document overflow in the matrix.

## Representative interactions

- Design filter displays a useful no-matching-roles state; All restores seven roles.
- Landing problem link opens its role route and populated details dialog. The inspected Evaluation Engineer description and application-unavailable state render correctly. Its direct URL survives refresh; dismissing returns to `/careers/`. Listing refresh retains the Find a problem to own page.
- Builder Next advances to Nishant; active card filter is `blur(0px) grayscale(0)`. Builder accessible names identify each person's project.
- Direct `/builders/manvi-mehrotra/` opens Builder projects, survives refresh, and next-project navigation changes URL to `/builders/nishant-arora/`. Dismissal settles at `/#builders`.
- Life Next advances; End reaches maximum scroll (observed 542.78px vs 543px maximum), with Next disabled. The final Inclusion card opens a dialog named Diversity, Inclusivity & Equity, with CareHer heading and its generated-image disclosure.
- Desktop founder scene reports ready/readable, full writing and signature, and visibly retains warm ivory texture on the open curled sheet. Reduced-motion short-landscape test at actual 843×390 reports reduced motion true and `is-paper-reduced is-paper-short`, with no document overflow.

## Evidence and limits

Key screenshots were emitted inline by the browser tool during this review. The tool did not expose a documented filesystem screenshot-save operation; no standalone PNG evidence is claimed. Some captures taken immediately after scroll were stale compositor frames and were excluded from appearance conclusions; settled captures were requested after UI interaction or animation frames. The browser host also clips some large emulated screenshots, so geometry evidence supplements those captures.

No additional material defect was verified in this bounded pass. This is browser emulation, not physical-device or cross-browser certification. No application was submitted. API outage/error injection, exhaustive content/photo inspection, every role, every builder, and all FAQ/footer motion states were not retested in this pass. Production was not deployed or inspected.
