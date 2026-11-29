# Careers five-conviction visual refinement

User requested the refined About value presentation on Careers, with Careers remaining the typography/spacing source of truth. The five Careers convictions and their illustration identities remain distinct from About's corporate values.

- Preserved every Careers conviction title, paragraph and original SVG illustration.
- Removed the enclosing organic background silhouettes from markup and reordered each item to illustration, title, description.
- Added `src/styles/values-refinement.css`: centered introduction, smaller standalone art with soft shadow, neutral unboxed copy, Careers heading/body/spacing tokens, full-width rail with internal gutters and paint clearance.
- Wide desktop (1440px and above) shows all five items; tablet/mobile retain a manual bounded rail. No autoplay is introduced. Arrows follow the rail with the shared control gap rather than sitting at the viewport bottom. Card heights remain intrinsic, so long titles and copy cannot be clipped by a fixed card box.
- Manual carousel targets are explicitly clamped. Home/End now navigate endpoints, and arrow handling applies only when the rail itself has focus; descendant and vertical keys retain native behavior.

Integration: import `./styles/values-refinement.css` after the current final stylesheet in `src/main.jsx`. The parent task owns that central import and the final integrated build.

Validation before integration: the 12 focused ambition/review-update tests pass; production build passes. Existing large paper-letter lazy-chunk warning remains. Browser verification is unavailable and no deployment was performed. All pre-existing unrelated changes were preserved.
