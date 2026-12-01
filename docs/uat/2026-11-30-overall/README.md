# Overall Careers UAT · 30 November 2026

Local app: http://localhost:5173/. Repository: Careers Page V3. No production deployment is part of this task.

## Goal and interpretation

Original goal: “Remove the Iceberg model, set a loop, run UAT agent, and use UI/UX Pro Max. The overall design.”

User clarified **both**: manual carousel wrapping and the active-task UAT cycle **independent review → coordinator fixes → independent recheck**. All four landing rails and shared role/project/programme popups now wrap with previous/next controls and arrow keys; Home/End remain explicit endpoints. Deliberate outward edge swipes wrap while ordinary native vertical/pinch gestures remain native. No autoplay, ticker, recurring automation or background monitor is inferred.

## Acceptance requirements

| ID | Requirement | Authoritative evidence |
|---|---|---|
| G1 | Remove Iceberg from active page, without broken navigation/residual runway | Active section manifests and style imports omit Iceberg; How we work → #builder-values; rendered absence checked by visual reviewer |
| G2 | Loop manual carousels and run a correction/recheck loop | Copy, compliance and visual reports; coordinator fixes and reviewer recheck evidence |
| G3 | Invoke UAT agent with three independent roles | `copy-findings.md`, `compliance-findings.md`, `visual-findings.md` |
| G4 | Apply UI/UX Pro Max to overall design | `ui-ux-pro-max-review.md` records live local database queries, guidance and applied fixes |
| G5 | Preserve latest CARS24 system and user content corrections while reviewing whole experience | Latest `docs/uat/feedback.md`, independent requirement matrix and rendered review |
| G6 | Required build/tests and direct route checks | Final command results; visual report home, /careers/ and incoming /builders/<slug>/ navigation/refresh/dismissal evidence |

## Fixes in this loop

- Removed active Iceberg fragment/styles and repointed header navigation to the surviving values.
- Preserved `#builders` alias at the carousel for existing return/deep-link dismissal targets.
- Omitted empty project-media placeholder boxes when no approved product image exists.
- Restored the five reference drawings as **static art**, in keeping with the latest editorial no-motion foundation.
- Removed remaining rounded builder-photo corners and retired stepped filter/tag silhouettes.
- Corrected letter-introduction contrast on the light foundation panel.
- Nested FAQ question headings under their section heading; used direct job-empty headings.

- Enabled endpoint wrapping for all four landing rails and shared popups, including keyboard and deliberate edge gestures; retained stable disabled controls when a rail has no overflow.
- Removed the retired pixel illustration from the job-search empty state while preserving its heading and recovery action.

## Final verification

All six acceptance requirements above are satisfied for the bounded local review. The three independent reviewers rechecked the coordinator's fixes; no material finding remains open.

- `npm run build`: passed; client output generated in `dist/client`.
- `npm test`: **227 passed, 0 failed**. The independent compliance reviewer also ran the 35 focused carousel/popup tests successfully.
- `git diff --check`: passed.
- Rendered viewport coverage: 320, 375, 390, 414, 768, 834, 1024, 1280 and 1440px widths, plus 844×390 landscape. Document width matched viewport width in every sample. Each active section was inspected at representative phone and desktop sizes, with intermediate stress samples.
- At 390px, previous from the first position reached the last physical position on builders, roles, ecosystem and Life; next returned each rail to the first position. Builder keyboard wrapping passed.
- Builder popup previous from Manvi reached Suraj's URL; refresh retained Suraj; next returned to Manvi; Escape returned to `/#builders`. Live role popup wrapped between its first and last role URLs. Existing ordinary popup focus restoration was also verified.
- Direct `/careers/` and builder deep-link reloads worked; Cars24, Loans24 and Insure24 photo-to-logo hover states remained intact.
- Iceberg is absent from the rendered page, with no residual runway. The five reference values drawings and letter content remain readable.

The remaining P3 density observation is the equal-height mobile builder card's blank space above a bottom-aligned portrait (171.25px in the sampled Manvi card at 320px). It does not obstruct content or navigation. Physical-device touch inertia, comprehensive screen-reader/zoom acceptance and external application availability were not certified. One live role displayed an application-unavailable message; no application was submitted. Source/HR policy claims were preserved, not independently fact-certified.

Changes remain local. No production deployment or recurring background review was performed. See the three independent reports for detailed evidence and limits.
