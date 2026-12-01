# Independent visual / responsive UAT · 30 November 2026

Reviewer: visual/front-end/QA sub-agent. Scope: current local app at `http://127.0.0.1:5178/`; no product files changed and no release performed.

## Method and coverage

Read repository AGENTS, README, UAT skill, learned guidance and current annotation ledger. Used a dedicated Chrome extension tab because IAB was unavailable in the child runtime. Browser tab `1802668155`, browser `1`, was handed back to the coordinator after this review. Browser metric overrides were cleared.

Actual rendered viewport dimensions were verified at 320×740, 375×812, 390×844, 414×896, 768×1024, 834×1112, 1024×768, 1280×900, 1440×1000 and short landscape 844×390. `viewport-matrix.json` records actual width, document width, headline styling, section heights and overflowing headings. No horizontal document overflow or off-viewport live heading was found in this matrix.

Captured every matrix hero, visually inspected phone/tablet/landscape samples, inspected full-page overviews at 320, 834 and 1440, and separately inspected settled ecosystem at 1440, Life at 390 and values at 390. The full-page overview’s offscreen lazy images were initially unpainted; those blanks were excluded from defect findings, and company/Life were subsequently inspected after navigating into their sections. Full-page screenshots taken away from document top can place the fixed header in the middle of the overview; this capture artifact is not a site finding.

The coordinator owns full mobile touch/drag/tap, route refresh and popup interaction verification. This report does not claim physical-device testing or native touch verification.

## Confirmed findings

| ID | Priority | Finding | Evidence / reproduction | Recommended resolution |
| --- | --- | --- | --- | --- |
| V01 | P2 | Life card media has visible blank neutral bands, conflicting with the still-applicable annotation requiring full compositions, edge-to-edge media and no blank image containers. | At 390px, active Ubuntu media element is 296.4×230.7 while its natural image is1800×1200. `object-fit:contain` paints only197.6px high, leaving ~33px of combined vertical bands. Screenshot `screenshots/life-390.jpg` visibly confirms it. Other wide or portrait assets have a greater mismatch. | Preserve compact card widths and original image composition using intrinsic media height/content-sized cards centered in the rail, rather than cropping with cover or reserving a fixed mismatched frame. Coordinator notified and acknowledged fix in progress. |
| V02 | P2 | Customer love static artwork is almost entirely clipped off the left side, leaving a mostly empty first value card. | Visible at320,390,834 and1440. Settled `screenshots/values-390.jpg` and `builder-values-320.jpg` show only arcs at the far-left canvas edge. Source `builder-value-art.js`: `still()` renders t=0..3.12; Doppler emitter x=((t*.07)%1.4-.2)*W stays off-left until the final frames. The page uses staticOnly. | Give the static Doppler drawing a centered deterministic composition or warm-up phase that places its emitter/rings within the canvas; retain actual complete reference line art. Coordinator notified. |

## Verified positive observations

- Hero uses genuine local Geist850 and CARS24 blue, with subtle fine horizontal lines. Weight and size are confirmed in matrix data; headline has no horizontal clipping at the matrix widths. Mobile lead/blue phrase remain legible in three lines, desktop/tablet in two.
- Builder cards retain full standing portraits, centered body copy before name, prominent focused card, smaller side cards, blur, shadow and overlapping48px side controls. Only the center is unblurred. Full-body framing is visible in phone/tablet/desktop captures.
- Problem heading/categories are centered; designation is absent from landing card face; Learn more is present; View all roles is below the rail. Text-only anatomy and source role labels remain accessible in the DOM.
- Ecosystem header/cards/Explore Forward order is correct. Visible company count is removed. At1440 all four initially visible media load; first/middle labels and CTA insets appear clean. Both side controls are48×48 and hit-test to their own button above the cards.
- Support grid reflows from3 columns to2 to1 without text overflow. Letter content reflows to one column on phones and remains readable, with signature inside its sheet.
- Values use3+2 on desktop,2 columns on tablet and1 on phones; long culture title wraps without overflow. Other four static drawings paint within their card area; V02 isolates the Customer love issue.
- FAQ heading and expanded answer remain readable on320px. Closing CTA retains its own centered hierarchy. Footer legal row remains separate from the deliberately large/cropped C24 display and reaches document end in overview captures.
- No visible duplicate header/section CTA was found; full-page fixed-header capture artifacts are excluded.

## Evidence index and cautions

Authoritative settled captures: `screenshots/company-1440.jpg`, `life-390.jpg`, `values-390.jpg`, and all `hero-WxH.jpg` files. Full-page overviews: `home-1440-full.jpg`, `home-834-full.jpg`, `home-320-full.jpg`; footer crops are derived from those overviews.

A bulk `goto(hash)` / immediate screenshot series produced some preceding-section frames because hash scrolling had not settled. Files matching `builder-320.jpg`, `problems-320.jpg`, `company-320.jpg`, `support-320.jpg`, `life-320.jpg`, and corresponding834 files **must not be accepted by filename alone**. Use only their actual visible content, or replace them with settled captures. `letter-320.jpg`, `enterprise-faq-320.jpg`, and `builder-values-320.jpg` were visually reviewed and do show their named sections. The screenshot capture artifact does not imply a product defect.

## Readiness conclusion

Not yet ready for an unqualified visual pass: resolve/recheck V01 and V02. The coordinator must combine this review with independent copy/brief reviews and actual gesture/route/dialog evidence before closing the full goal. No claim of zero defects or physical-device coverage is made.

## Recheck after coordinator fixes

- **V02 resolved:** Customer love now renders a complete centered circle within its card. All five value artworks were independently inspected at390 and1440. Saved `values-390-fixed-all.jpg` and `values-1440-fixed-all.jpg` using section-clipped CDP screenshots, which avoid the earlier hash-scroll capture problem. The other four remain complete and uncut.
- **V01 no-band portion resolved:** At390, Ubuntu’s actual image box is296.4×197.6 for1800×1200, ratio error~0.00004. Saved `life-390-fixed.jpg`. At1440 its360×240 box exactly preserves the natural ratio. No contain bands or cropping remain on this slide.
- **V03 new P2 layout regression:** The intrinsic height of the tallest source now determines the whole rail height. At1440 Life track is809.4px and the active Ubuntu image starts280px after the intro’s bottom, producing excessive blank space above a compact card. At390 the corresponding gap is~228px. `life-1440-fixed.jpg` and `life-390-fixed.jpg` prove the state. This works against the explicit “Life card is too big”/compact carousel direction. Coordinator notified. A bounded shared media height with source-ratio card widths can preserve complete media and avoid bands without allowing one tall poster to inflate the rail.

Chrome tab1802668155 was released to coordinator again, with device metric emulation cleared. Final visual acceptance remains conditional on resolving V03 and coordinator gesture/route checks.

## Final shared-height recheck

- **V03 resolved:** The final bounded image-height variable is declared on the exact Life track, avoiding the legacy track token overriding it. At1440 the active Ubuntu media is360×240 and the rail450.9px; at390 media is296.4×197.6 and rail373.4px. Actual document widths equal the tested viewport widths. Section-clipped final evidence: `screenshots/life-1440-final.jpg` and `screenshots/life-390-final.jpg` (these replace the earlier intermediate files with those names).
- Both final captures show complete image compositions without contain bands or cropping, compact centered active cards, progressively reduced/blurred neighbors, and side controls above the cards. Desktop shows five full/partial cards; phone shows the active card plus neighbor peeks. Captions retain their shared padding and card treatment.
- V01, V02 and V03 are now visually resolved within this independent scope. The earlier readiness statements describe intermediate states and are superseded by this final recheck. No additional material visual defect was found in the covered matrix; full task readiness still requires the coordinator's independent copy/compliance reconciliation and actual touch/route/dialog results.

Chrome browser1/tab1802668155 released to coordinator for unfinished interaction QA, with device metrics cleared. The tab was retained as a workflow handoff. No product source was changed by this reviewer.
