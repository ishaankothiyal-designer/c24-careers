# Independent UX-copy UAT · 30 November 2026

Reviewer: copy UAT sub-agent. Scope: current local Careers source, active homepage fragments, listing/role/application copy, builder-detail and popup navigation; no product edits. Browser ownership remains with the visual reviewer, so this report does not claim rendered or screen-reader verification.

Read: project AGENTS.md, README.md, latest corrections in docs/uat/feedback.md, docs/design-system/README.md, repository UAT learned guidance, and active section/runtime source. Applied UI/UX Pro Max search `careers navigation accessibility copy empty state --domain ux -n 3`: active navigation, meaningful deep links and heading hierarchy. Current brand/type decisions and explicit user copy corrections take precedence over generic recommendations.

## Ranked findings

| ID | Priority | Finding / evidence | Recommendation / acceptance |
|---|---|---|---|
| C-01 | P2 · resolved in source | “Our builders” has a broken fragment destination. `src/sections/03-site-footer.html:10` links `#builders`; `src/builder-detail.js:9` uses `/#builders` for “Back to our builders”; `src/runtime/project-drawer.js:20` writes `#builders` on shared-story dismissal. Active `career-01-invitation.html` only has `id="builder"`, not `id="builders"`. | Preserve backwards-compatible `#builders` via an alias at the gallery, or consistently update every destination and regression expectation to `#builder`. Verify footer click, invalid-story recovery, direct-story dismissal and refresh. |
| C-02 | P2 · resolved in source | Eight of twelve approved builder stories show a large visible “Project image placeholder” frame and announce that internal placeholder to assistive technology (`src/builder-detail.js:19`). Affected: Nishant, Vishal, Anshul, Gaurav, Nikhil, Saumy, Shyamal and Suraj. | Render no media frame when `productAsset` is absent; keep the verified project title/text. Do not invent screenshots or use a portrait as proof of the tool. Confirm unaffected stories retain their real product images. |
| C-03 | P3 · resolved in source | FAQ question headings are H2 alongside the section H2, rather than subordinate H3s (`src/sections/02-09-faq.html`, `.faq__q`). | Use H3 for FAQ questions while preserving style and button ARIA wiring. This improves heading navigation without changing visible approved copy. |
| C-04 | P3 · resolved in source | “More opportunities ahead” in the zero-openings state implies future availability that is not established by the API response (`src/runtime/live-jobs.js:109`). Filtered-empty “No matching roles yet” has a similarly unnecessary future qualifier. Body copy already gives a useful next step. | Prefer “No open roles right now” for zero jobs and “No matching roles” for filtered empty. Preserve reset/retry behavior and existing useful explanation. Optional editorial improvement; not a broken flow. |

## Recheck after coordinator fixes

Final source recheck: all four findings are closed in source. Coordinator reports the production build and 221 tests passing; this reviewer does not independently claim browser or application-submission coverage from those checks.

- C-03: all six FAQ questions now use `<h3 class="faq__q">`; none retains the former H2 question tag. Section H2 and button/panel ARIA wiring remain.
- C-04: default filtered-empty title is “No matching roles”; the runtime selects that title when jobs exist and “No open roles right now” when there are zero jobs. Former optimistic titles are absent.

- C-01: verified `id="builders"` now exists on the builder rail wrapper. Existing footer/shared-story fragment destinations have a target. Browser click/refresh testing remains with the visual reviewer.
- C-02: verified `builder-detail.js` now renders an empty string when `productAsset` is absent; the visible/announced placeholder is removed. The `productAsset` image branch is retained.

## Resolved during the active task

- Header “How we work” initially targeted the Iceberg fragment `/#working-principles`. Recheck of `src/sections/01-navbar-v2.html:9` now shows `/#builder-values`, which is a surviving meaningful destination. Browser navigation still needs the visual reviewer’s confirmation.
- The roles section has the latest exact requested heading and the removed supporting paragraph is absent.

## Content/source boundaries (do not silently rewrite)

- Hero “Building a $100Bn consumer AI company”, Join us label, closing copy, five exact value titles and twelve builder identities follow the latest user direction. The $100Bn is an ambition, not a verified financial valuation; the closing explicitly calls it an ambition.
- Ecosystem company descriptions and expanded claims are documented verbatim Forward content in `docs/forward-companies-source.md`. They include download totals, comparative claims, acquisition dates and product/regulatory descriptions. Reproduced reference copy is not independent verification of those facts. No new factual claims should be introduced in a design pass.
- `career-04-support.html` currently contains ESOP, eligibility-adjacent and work-arrangement promises (including “Own a piece of Forward”, on-campus gym and “Outcomes over attendance, always”). The reviewed files do not establish current HR eligibility or geographic applicability. Preserve explicitly supplied copy; record source-owner verification before a public release instead of inventing a universal policy or silently changing ownership identity to Cars24. This local UAT is not HR-policy certification.
- Builder stories and FAQ examples use existing project data, rather than newly invented employee outcomes. Missing project images should remain absent rather than fabricated.

## Passed source checks

- One short primary hero action and a short closing action direct candidates toward roles; repeated Join us is deliberate user direction. Hero `#problems` and closing `/careers/` match their stage in the journey.
- Icon-only carousel and dialog controls have explicit previous/next/close labels. Decorative icons have `aria-hidden`.
- Role links include the official title in their accessible name even when the visible card leads with the problem statement.
- Job loading, timeout/error, no-match and zero-opening states have meaningful copy. Retry and reset are separate actions. Filters use labelled groups.
- Application fields have visible labels, required indicators, resume format/size hint, a privacy-notice link and explicit consent. Unsupported submission states explain availability rather than falsely promising success. No application was submitted during this review.
- Life-at-Cars24 invitations, monthly summaries and the shared meme are labelled as those content types, rather than misrepresented as event photographs.

## Runtime verification still required

- Latest explicit user clarification supersedes the earlier finite-endpoint interpretation: both the UAT review → fix → recheck loop and carousel wrapping are required. Source recheck confirms wrap helpers in the builder, company, roles and life rails, plus `loop:true` on shared role/project/programme popup controllers. Controls retain previous/next accessible labels; shared popup instruction now reads “Swipe or use the arrows to explore. Navigation loops.” No autoplay is introduced. Controls remain disabled where all items fit/no horizontal movement exists. Runtime first↔last, focus and announcements remain visual reviewer/coordinator checks.
- Header/footer anchor activation and shared builder URL refresh/dismissal.
- Keyboard and assistive-technology announcements for carousel ranges, dialogs, role errors and application status.
- Actual error/empty application layout, mobile truncation, reading-order/visible-copy fit and hover/focus equivalents.

No deployment, production verification, live HR/policy fact-checking, application submission or physical-device testing is established by this source review.

## Final clarification recheck

- The user explicitly requested both carousel wrapping and the iterative UAT loop. The prior report sentence interpreting finite controls is superseded above.
- `carousel-loop.js` distinguishes physical endpoints, supplies outward-edge swipe wrapping and ignores cancelled/pinch gestures. These are source observations, not physical-device proof.
- All six FAQ questions remain H3. Job-empty HTML now contains only its live heading, useful explanation and reset action; the retired pixel-art SVG is absent. Empty titles remain the explicit corrected strings.
- No new UX-copy defect was found in the loop update. No product changes were made by this reviewer.
