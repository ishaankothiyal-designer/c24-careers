# Latest local acceptance pass · December 1, 2026

Scope: current local app at http://127.0.0.1:5174/, including new feedback received during this UAT. Independent visual, UX-copy/accessibility and brief-compliance reviewers inspected source and evidence; the coordinator exclusively controlled the browser. Existing unrelated workspace changes were preserved. No deployment performed.

## Implemented during this pass

- Problem chevrons overlay the cards again, per the latest user correction. Bounded end visibility remains. Edge controls have a clear strip beside the text at compact snap positions; card text uses 28px horizontal insets. The previous separate control-row direction is superseded.
- Department tabs use one continuous baseline with a blue selected segment. On mobile they scroll horizontally in one row instead of wrapping into disconnected rows.
- Reduced trailing builder rail/section padding to 24px each and problem-section bottom padding to 40px, retaining card shadows and the opening overlap.
- Increased hero entropy from .10 to .16 at the existing 60px perturbation radius. This increases local hover displacement without adding ambient motion. Reduced-motion fallback remains static.
- Removed the date row from every Thriving popup story only. Source dates stay in the curated data; other galleries retain their existing date treatment.
- Hardened keyboard focus recovery when both problem arrows become unnecessary: focus moves to the rail. This edge was established by source review and covered by a deterministic all-fit regression. The current seven-role feed does not reach an all-fit state merely by widening the browser because the content gutter also expands; do not claim browser reproduction of that condition.
- Updated stale README descriptions of the cue, problem controls and hero default. Added regression coverage for date suppression and photo-height/viewport-width changes during Life animation.

## Browser acceptance

| Area | Fresh result |
| --- | --- |
| Mobile spacing | 390px section audit shows a shared 48px top/bottom rhythm across benefits, Life, values and FAQ. Founder paper retains its intentional 64px section treatment. Problems use 48px top/40px bottom after the explicit compactness correction. Content remains inside the viewport. See `mobile-spacing.json` and `mobile-*.jpg`. |
| FAQ | First question open and closed both have 24px top padding at all ten checked sizes. Other questions use the same inset. Manual selection remains exclusive. Desktop heading is on the left; mobile heading stacks above the questions. See `faq-*` captures. |
| Founder | Exact approved four paragraphs and signature preserved. Independently reviewed settled captures at 1024, 1280 and 1440 show complete readable ink, 840px maximum width and centered cue 16px below paper. At 1024×768 cue bottom is 737.3; 1280×800 is 778.5; 1440×900 is 831.3. Cue is hidden in static mobile/tablet layouts. |
| Short-screen boundary | At 1440×741 the animated cue ends at 726.8, inside the viewport. Crossing to 740px height restores visible HTML and hides canvas. Reduced motion also retains the static reading presentation. |
| Life padding/corners | Desktop inner padding/radius 24px/24px; phone 16px/20px. Image and copy share insets, and content has no horizontal overflow. Date-free Thriving is verified in `life-final-mobile.jpg`; all three populated stories have zero date rows. |
| Life interactions | Rapid Next→Next→Previous settles on story 2; smooth scrolling records intermediate positions. Escape closes and restores focus to the correct pillar with page scrolling restored. Wellbeing gallery reaches the tall cricket photograph and its complete caption at 390×844. Short landscape can scroll vertically to the caption. Inclusion has no redundant navigation. Reduced-motion Next moves instantly to the correct story. |
| Problem rail | Left-aligned sharp cards retain 16px gaps and natural equal heights. Mobile single-row tab baseline and overlaid chevron reviewed at 390px and middle/start navigation exercised at 320px. No horizontal document overflow. |
| Hero | Browser reports entropy .16, radius 60, settled response 1.000 on actual pointer hover. The local pattern is still cursor-driven; CTA remains reachable. |
| Shared routes | Builder direct load/refresh retains Manvi; Next changes URL to Nishant; close returns `/#builders`. Listing load/refresh shows seven roles. Role direct load/refresh retains the selected Evaluation Engineer path and loads the correct detail; close returns `/careers/`. See `routes.json`. No application submitted. |

Viewport matrix: 320×740, 375×812, 390×844, 414×896, 768×1024, 834×1112, 1024×768, 1280×800, 1440×900 and 844×390. Actual dimensions, overflow, padding and reading bounds are recorded in `viewport-matrix.json`. No horizontal document overflow at these sizes.

## Evidence and limitations

Use `founder-settled-1024.jpg`, `founder-settled-1280.jpg` and `founder-settled-1440.jpg` for final desktop note acceptance. Earlier rapid-resize matrix captures at 1024/1280 caught a transition frame and are not settled readability evidence; the visual reviewer flagged that evidence issue, and separate settled captures closed it. Matrix Life captures predate the last date-removal request; `life-final-mobile.jpg` and source/test checks establish the current presentation.

All three independent reviews are reconciled. No unresolved material defect was found within this verified local scope. Viewport emulation is not physical-device testing; computed/source accessibility checks are not a screen-reader certification. The broader previously documented Life story/source dependencies remain unchanged.

Validation: `npm test` passes **247 tests**, `npm run build` passes and `git diff --check` passes. The existing lazy paper-scene bundle warning remains a build advisory. See `tests.log` and `build.log`.
