# Independent brief-compliance review · 1 December 2026

Scope: current local Careers implementation. Source review by independent compliance reviewer; browser evidence is owned by the independent visual reviewer. This report does not establish production readiness or physical-device coverage.

| User requirement | Source evidence | Assessment |
| --- | --- | --- |
| Left-align The Ecosystem title | `december-refinements.css` scopes left alignment, flex alignment and inline margins to the existing heading/container | Implemented; confirm painted left edge in visual matrix |
| Left-align Life at Cars24 title | Same stylesheet scopes left alignment to `.life-galleries__head` and `#life-title` | Implemented; confirm painted left edge in visual matrix |
| Keep rest of these sections | No changes to company/Life data, images, links or dialogs in this task's alignment rules | Implemented within reviewed changes |
| Add hero line pattern to founder gray background | Existing strata SVG and renderer reused through `[data-founder-strata]` on founder pin; fallback pseudo-element keeps source drawing if fetch/canvas fails | Implemented; gray `--cf-quiet` stays in letter stylesheet |
| Include perturbation and entropy | Shared renderer uses cursor-local radius/entropy; founder sets radius60, entropy.16; no ambient animation introduced | Implemented; actual pointer response remains a rendered check |
| Do not clash with note opening | Field canvas/pseudo-element are `z-index:-1` inside isolated pin and `pointer-events:none`; note scene, approved text and signature unchanged; paper renderer uses alpha WebGL | Source supports separation; painted folded/open states and cue clearance require browser evidence |
| Latest desktop/tablet correction: three full cards with half previews of fourth/fifth at the sides | Width `(100vw - 64px)/3.52`, gap16 at >=768, accounting for current depth transforms; original 12-card data and navigation preserved | Implemented intent; supersedes five-full-card interpretation; verify painted full/partial count and caption fit at 768/834/1024/1280/1440 |
| Mobile center card plus half of both neighbors | Below768 width `(100vw - 24px)/1.88`, gap12 and no edge mask; existing center initialization/clones retained | Implemented intent; verify painted proportions at 320/375/390/414 and after navigation |
| Compact hero top spacing | Final rule clears inherited minimum height and sets hero stage padding48px/24px desktop and32px/16px phone; builder margin-top0 and rail padding-top24px | Implemented in source; final visual spacing check required |
| Shorter cards with less gap above heads | Later card rule reduces caption minimum164px→112px and portrait frame ratio1/1.15→1/.9; text row retains content-driven growth | Implemented in source; final long-caption/head-clearance visual check required |
| Regenerate all12 portraits through Higgsfield with smooth backgrounds | All12 smooth-v4 assets exist and are linked with correct1280×1600 metadata; provenance retains independent job IDs and identity refs; direct fit removes old zoom/mask | Source/artifact checks pass; final visual likeness, seam and crop acceptance remains with visual reviewer/user |
| UAT loop with independent reviewers | Separate visual, copy and compliance reviewers; coordinator owns product fixes | In progress at time of this review |

## Targeted verification

Ran `node --test tests/hero-strata-field.test.mjs tests/paper-open-hold.test.mjs tests/paper-tablet-mode.test.mjs tests/carousel-loop.test.mjs tests/builder-stories.test.mjs`: **19 passed, 0 failed**. These verify original SVG rest geometry, local displacement bounds, radius/entropy behavior, reduced/rest no-displacement function, paper open hold in forward/reverse scroll, readable tablet/phone/short-landscape fallback, native loop boundaries/touch cancellation, 12 source builder cards and project neighbor mapping. They do not prove painted card count or background contrast.

The shared field stops scheduling frames offscreen/hidden, honors reduced motion and fine-pointer capability, aborts fetch and disconnects observers/listeners on cleanup. It has a source SVG fallback if interactive assets fail. Decorative canvas/readout are hidden from accessibility tools. Existing gray surround, paper sizing, source words, signature, opening engine and open-hold logic remain intact in the reviewed changes.

## UAT finding and source recheck

The independent visual reviewer confirmed the flagged containing-block defect: the founder field was offset48px on phone fallback and64px on reduced-motion desktop. Earlier fallback CSS made `.paper-letter__pin` `position:static!important`, allowing its absolute canvas/readout to position against the outer section while the renderer measured the pin.

The coordinator fixed this with a narrowly scoped final rule in `hero-strata-field.css`: reduced, short and explicit fallback letter pins using `[data-founder-strata]` now receive `position:relative!important;top:auto`. Source recheck confirms that the selector matches all three fallback states, overrides the old static rule and restores a local absolute-positioning context. Animated desktop pins remain sticky because this override applies only to fallback states. This corrects the source cause without changing paper geometry, opening logic, content or reduced-motion semantics.

Final visual bounds recheck is pending with the visual reviewer at the time of this amendment; the original offset is a confirmed defect with an applied and source-verified fix, rather than an unverified concern.

## Limits and release boundary

No product files changed by this reviewer. Full `npm run build`, `npm test`, rendered viewport matrix, actual pointer response, keyboard/focus traversal and representative routes/dialogs belong to the coordinator/visual reviewer and must be reconciled before a final readiness statement. No deployment was requested for this task; current work remains local. Existing application location-field dependencies are outside this visual change and must not be described as resolved.

## Expanded opening brief · source amendment

The coordinator relayed the latest user additions: compact top spacing, shorter builder cards, less space above portrait heads and regenerate all12 images through Higgsfield with smooth backgrounds. Final source recheck confirms compact CSS remains present: hero minimum-height reset, desktop48px/24px and phone32px/16px padding, zero builder top margin/padding, rail top24px, content-growing minimum112px caption row and1/.9 portrait frame. The three-full-plus-two-half desktop/tablet width formula and one-full-plus-two-half phone formula remain unchanged.

All12 delivered smooth-v4 WebPs now exist, are referenced exactly once in the source roster, and have actual and declared dimensions1280×1600. Independent HTML parsing checked the canonical12-person order, identity-specific asset filenames and each unchanged `/builders/<slug>/` destination. An additional check confirmed all12 inline `--builder-studio-surface` values match their delivered WebP top-edge medians in `asset-metrics.json`. Direct image fitting applies only to the new assets, removes the inherited250% zoom/mask and keeps the top of each4:5 composition visible. Whole-card grayscale-to-color uses the same filter for caption surface and photo, retaining the existing depth blur variable; image-level grayscale is disabled for new assets to avoid double filtering.

Generation provenance is documented in `docs/builder-smooth-2026-12-01.md`, with12 independent Higgsfield job IDs and retained per-person studio-v2 identity reference IDs. The record accurately identifies generated reference edits and approximate background colors. It does not claim documentary photos, exact pixel equality, or guaranteed human likeness. Raw prompts/outputs/metrics remain under `output/builder-smooth-2026-12-01/`. No product files were edited by this reviewer.

Final post-link targeted run: `node --test tests/builder-stories.test.mjs tests/hero-strata-field.test.mjs tests/paper-tablet-mode.test.mjs` — **15 passed,0 failed**. Final source/artifact inspection found no unresolved material compliance defect. Final rendered crop/likeness/contrast/spacing/card-density checks remain with the visual reviewer; the final full build/test status belongs to the coordinator. Earlier visual evidence must not substitute for captures of this integrated asset set.

## Support grid correction · independent source recheck

Latest user annotation adds three acceptance rules: care grid borders extend edge to edge; “Own a piece of Forward” aligns with the section heading; gap before Life matches the shared section rhythm.

| Requirement | Source/artifact evidence | Assessment |
| --- | --- | --- |
| Full-width support grid | `.support-benefits__grid` moved outside the heading `.container` and remains a direct section child; explicit width100%; existing grid uses minmax(0,1fr) columns | Implemented; final painted edge check with visual reviewer |
| First benefit title aligns with heading | Shared gutter expression `max(var(--pad-x),calc((100vw - var(--max-w))/2 + var(--pad-x)))` applies to left column; heading keeps original container | Implemented intent; final actual text-left coordinates required |
| Respect tablet and phone layout | Existing3/2/1 column breakpoints preserved at1024px/600px; final padding rules reset nth-child indices for2-column and1-column cases | Source passes; final narrow-width wrapping and painted dividers with visual reviewer |
| Consistent support→Life gap | Support bottom and Life top each use half `--layout-section-space`, for one shared section-space total | Implemented intent; verify computed winning padding and screenshot rhythm |
| Preserve six benefits and copy | Independent exact tuple comparison checks all6 title/body pairs, original order, zero new images/actions; wrapper tag counts balanced | Passed |

Ran `node --test tests/support-reel.test.mjs`: **2 passed,0 failed**. No product edits by this reviewer. No verified material source compliance defect identified in this incremental correction. This check verifies structure and exact text preservation; visual reviewer owns edge alignment, overflow, text inset and final gap acceptance.
