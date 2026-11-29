# Careers feedback task list

Updated: 26 November 2026. Scope: Careers, with explicit About Us dependencies.

Sources: stakeholder feedback pasted in this conversation; current `docs/uat/feedback.md`; `docs/review-2026-11-26.md`; `docs/vikram-review-brief-2026-11-26.md`; latest supplied company-section screenshot/annotation. This consolidates recorded feedback; it does not claim to retrieve new browser comments or meeting transcripts. Priorities and unnamed owner groups below are proposed execution assignments, not meeting commitments. No deadlines were supplied.

Status key: **Ready** = work can proceed; **Needs input** = a named content/configuration dependency; **Review** = implementation exists but acceptance remains open; **Implemented locally** = source change exists, not a production or visual approval claim.

## Remaining tasks, in execution order

| ID | Priority | Task | Owner / dependency | Status | Acceptance criteria |
| --- | --- | --- | --- | --- | --- |
| C01 | P0 | Restore and verify real open-role loading in the local preview | Engineering; approved server-side Darwinbox configuration | Needs input | Resolve the “Careers service is being configured” state visible in the supplied screenshot. Verify actual API openings on home and `/careers/`, plus loading, retry, empty/search/filter recovery. Keep credentials server-side. Do not replace failures with invented jobs. |
| C02 | P1 | Complete the section-by-section visual and spacing review | Design/frontend; browser preview access | Review | Inspect hero, AI stories, company box, roles, support, photos, letter, FAQ, principles, values, closing and footer at phone 320/390/414, tablet 768/834/1024, desktop 1280/1440 and short landscape. Check text wraps, consistent gutters, card insets, grey-panel padding and hierarchy. Source checks alone do not close this task. |
| C03 | P1 | Review every transition between adjacent sections | Design/frontend; depends on C02 preview access | Review | Scroll through each boundary at normal speed. Confirm balanced whitespace, no restored dividers, no artwork clipping or sticky overlap, and coherent background changes. Inspect hero → stories, support → photos, photos → letter, letter → FAQ, principles → values and closing → footer closely. Preserve the intended cropped C24 treatment. |
| C04 | P1 | Verify mobile anchors and all carousel edges | Frontend/QA; browser preview access | Review | Anchor headings clear the current header. Native vertical scrolling remains smooth. Test every carousel at start/middle/end, keyboard and touch, with correct arrows/focus and no inset strip clipping cards. Photo scrollbar stays hidden; full photographs remain visible. |
| C05 | P1 | Review the five Flatland stickers as a coherent visual family | Design; existing Flatland/onboarding language | Review | Exact five anchors are the primary headings. Check the organic silhouettes, visual consistency, long-title fit, inner padding and painted-art clearance. Confirm no transactional ticket/folded-document feel; preserve the palette and reduced-motion behavior. Make further design revisions only where the rendered review identifies a problem. |
| C06 | P1 | Refactor Darwinbox job descriptions/source categories | Gaurav Saxena | Needs input | Upstream descriptions support Engineering, Design, Product, Data Science/AI and Others. Sales/procurement/operations/listing remain discoverable under Others. Reconcile the website mapping with the actual feed; preserve official titles, IDs and application requirements. |
| C07 | P1 | Align the separate About Us page to the same company narrative | Design/frontend; `ishaankothiyal-designer/about-us-page` | Ready | Audit its current state before editing. Keep the elevator pitch clear: business scope, approved brands, AI ambition. Maintain Flatland continuity with Careers. Do not assume the short Careers company overview updates the About Us page. Latest About-specific browser instructions need review in that project's context. |
| C08 | P1 | Prepare the final review version for Vikram | Mayank/reviewer; C01–C05 | Review | Review the current hero for terse, mission-level builder identity. Confirm the global consumer AI ambition is clear and no defensive reputation framing leads the page. Update the existing review brief to the actual verified state and provide a working preview. Sharing remains a separate action. |
| C09 | P2 | Obtain and curate the Frontier demos | Yuvika | Needs input | Receive the referenced collection, verify titles/owners/descriptions/demo links and select what belongs on the page. The meeting's “33 demos” is not a published collection or a verified live count. This must not block launch of the existing page. |
| C10 | P2 | Integrate verified Frontier demos after delivery | Design/frontend; C09 | Needs input | Add the curated content to the early AI proof section, with working destinations and responsive presentation. Preserve the existing sourced builder stories and avoid duplication. |
| C11 | P2 | Resolve BICI/TPHP references before adding any additional brand claim | Content/business stakeholder | Needs input | Confirm intended public names, descriptions and destinations. Current overview already names Cars24 Financial Services, CarInfo, Vehicle Info and Team-BHP; do not expand meeting acronyms by guesswork. |
| C12 | P2 | Evaluate the founder origin story for the simplified narrative | Content/founder reviewer; approved full source | Needs input | Obtain the actual approved 11-year origin story and deterministic/judgmental-workflow context. Decide whether a short excerpt adds clarity; verify the “90%” framing before publication. Do not invent a quote or replace the current letter without review. |
| C13 | P1 | Complete final regression and release readiness | Frontend/QA; C01–C08 | Review | Rerun build/tests after final changes. Direct-load and refresh home, careers listing, role detail and builder links; check dialogs, history, supported applications and unavailable states. Confirm the existing Vercel project/production branch before any release. Publish only with release authorization; verify the deployed revision afterward. |
| C14 | P2 | Establish the living-page update process | Content/design owner to be agreed | Ready | Agree who owns ongoing Careers/About edits, where feedback is recorded and how content updates are reviewed. No recurring cadence, automation or notifications are assumed. |

P0 = currently observed broken core content path. P1 = review/release work. P2 = follow-up content/process work. P2 content dependencies must not silently become launch gates.

## Implemented locally — retain and visually verify

These represent recorded implementation, not automatic acceptance or production publication.

| ID | Feedback | Current implementation | Remaining acceptance |
| --- | --- | --- | --- |
| I01 | Short builder-led hero, affirmative tone | “Build what’s next. From India, for the world.” with global consumer AI ambition beneath | C02/C08: rendered first-fold and stakeholder copy approval |
| I02 | Move AI up and values down | AI builder stories directly follow hero; principles and values near the end | C02/C03: complete narrative and transition review |
| I03 | Four lead role buckets plus Others | Shared website taxonomy and ordering on landing/listing; all source openings retained | C01/C06: live feed and upstream JD reconciliation |
| I04 | Simplify company explanation and show brands | Concise overview names Cars24 Financial Services, CarInfo, Vehicle Info and Team-BHP | C07/C11: About alignment; unresolved acronyms kept separate |
| I05 | Keep Flatland and the five anchors | Think Bigger; Learn by Building; Make it Count; Opportunity is Not a Prerequisite; Build Here, Take it Everywhere | C05: rendered silhouette/type/art review |
| I06 | Rework transactional sticker shapes | Organic shapes replace ticket/folded-paper silhouettes; competing numerical headings removed | C05: design acceptance |
| I07 | Make photos a carousel | Existing Mission Elevate, Founders’ Awards and wellbeing photos; manual/touch/keyboard controls | C04: full-photo, edge and interaction review |
| I08 | Improve viewport, padding and anchors | Shared spacing rules, header-aware anchor offsets and reduced-motion paths | C02–C04: rendered responsive review |
| I09 | Let sliders reach the section edges | Full-width scrolling surfaces with shared internal gutters and values paint clearance | C04: start/middle/end checks |
| I10 | Remove Careers section dividers, including below FAQ | Adjacent-section rules and remaining principles top border removed; card/accordion borders retained | C03: visual confirmation |
| I11 | Hide photo scrollbar and overflow | Scoped scrollbar/overflow rules retain native horizontal scrolling | C04: browser and touch confirmation |
| I12 | Company section inside a grey box | Complete overview inside an inset grey panel with responsive padding and white space outside | C02: inspect at desktop and narrow widths |

## 27 November update — About Us iceberg port

Implemented locally: the complete “Look below the surface” section now replaces the old working-principle cards, preserving the same source content, layered iceberg reveal, pin/scrub sequence, cue and responsive/reduced-motion fallback. Existing `#working-principles` navigation remains. About Us is unchanged. Build and 196 automated checks pass. Rendered matching remains part of C02–C04 because automatic browser approval review failed. Evidence: `docs/iceberg-port-2026-11-27.md`.

## Existing evidence and boundaries

- Latest recorded build/test check after the company-box change: build passed, 191/191 automated tests passed; diff whitespace check passed.
- User has confirmed Careers is active locally on port 5180. That confirms availability reported by the user, not completion of our rendered acceptance pass.
- The role-loading message is evidence from the supplied screenshot; the configuration/connection cause still needs verification.
- Browser review was previously blocked by permission. Do not carry the old “server cannot run” assumption forward now that the user has started it; independently establish current browser access when beginning C02.
- No production deployment, message to Vikram, Linear issue creation or upstream Darwinbox edits are implied by this task-list request.
- Latest corrections supersede earlier requests to keep section dividers, role-card stickers, duplicate value captions or numerical value headlines. Do not recreate those as open tasks.

## 28 November update — local content closure

The later authorized content pass applies the proposed builder-agency hero and AI explanation, a direct builder-stories action, canonical About iceberg text, exact sourced programme summaries, LOANS24/VehicleInfo naming, the practical founder-experience FAQ, a short founder wrapper and a responsibility-led closing. The five exact Careers ambition anchors and the attributed letter remain intact. Current copy, checks and external dependencies are in `docs/content-closure-careers-2026-11-28.md`; the review brief is updated. This closes the local copy gaps identified in the brief audit, not C01–C05 runtime/visual acceptance, upstream source work, release approval or stakeholder sign-off.
