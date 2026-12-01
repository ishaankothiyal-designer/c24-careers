# Life at Cars24 and care-grid follow-through

30 November 2026. Local implementation; no publication requested.

## Recovered user direction

- Care-grid chat `01a22c3e-e0b5-7631-9c25-fa42fcea531e`, 30 November: use the six exact headings and descriptions in the supplied `Screenshot 2026-11-30 at 5.06.12 PM.png`, remove images and follow the current design system. The screenshot was reopened for this pass. Its order is Own a piece of Forward / Compassionate Policy / Future Fund / Fitness & Wellness / Flexible Hours / Mission Elevate.
- Later chat `01a22ce5-13bb-7781-9b40-975b9db5c29d`: rename the section “How we take care of you”. The later broken-view report in that chat was traced to opening an unstyled source fragment rather than the running application; it did not supply a different content brief.
- Life concept chat `01a22cdc-ac14-7e92-be5d-dfa6881f68a5` and `docs/life-at-cars24-concept-plan-2026-11-30.md`: three explicit choices, Thriving / Wellbeing / Diversity, Inclusivity & Equity, opening pillar-specific sequences in the shared popup.
- Current annotated feedback: apply that earlier feedback, remove Life introduction text and center “Life at Cars24”.

## Implementation

The care section retains its exact approved six-item copy and image-free 3/2/1 grid. Its dedicated styles now apply a consistent 32px inset, a 16px title/body gap, source-style blue titles and fine grid rules. Phones use 24px vertical insets without losing container gutters. No actions or inferred benefit eligibility were added.

Life now presents three semantic buttons in a 3/2/1 choice grid with a centered heading and no introduction. Each opens only its own shared-popup collection. Thriving uses the sourced Jakkur academy, November Ubuntu family gathering and August 2025 recognition photo. Wellbeing uses badminton, September 2025 running and cricket. Photos retain full proportions in both card and popup; none is represented as an unrelated workshop or event.

The third choice is text-only and opens the existing source-backed CareHer maternity/return-to-work story from `src/support-programmes.json`. This avoids using an unrelated family photograph as evidence of an inclusion policy or inferring identities from appearance. It has one story and hides unnecessary gallery navigation. Current policy, eligibility and support are referred to the People partner without inventing policy entitlements.

`src/runtime/life-carousel.js` retains its existing initializer for compatibility and delegates to the new Life adapter. Its legacy track path has no matching element on the new section. Individual pillar popups are created on demand, use the shared modal lifecycle and restore focus to their opening card. Reopening selects the first story. Each photograph has a failed-load message and retry control.

## Evidence and content limits

Photography and dates: `docs/life-at-cars24-source-memory-2026-11-30.md`; original source URLs and assets remain intact. The September 2025 run is not labelled Vikram’s Run Circle. The academy and Ubuntu image are not relabelled as Systems Thinking, Neuroscience, Demo Day or Heuristics & Biases.

The full requested content breadth remains incomplete: no matching images/stories were established here for those four learning topics, a dedicated Run Circle still, gym, mental/emotional support photography, paternity, equality or LGBTQIA+ initiatives. Existing source leads for Breath Reset and health support remain in the source record. These gaps do not justify inventing stories, identifying people or assigning unrelated photographs. The inclusion pillar therefore offers the supported maternity story, not a claim that the entire inclusion storyboard is complete.

Focused source tests cover the three choices, nonempty isolated collections, existing image files/dimensions, accurate historical captions and the text-only maternity story. Shared-popup interaction and responsive appearance require the coordinator’s live browser review; do not interpret source checks as rendered acceptance.

## Popup compactness recheck

The coordinator’s 390px screenshot exposed inherited job-sheet height stretching the photo story to nearly the full viewport, leaving roughly 500px of unused white card beneath the short badminton caption. The Life-only stylesheet now centers the natural media/caption composition, bounds its maximum height to the available viewport, retains internal vertical scrolling for long content and keeps the topbar outside the reading card. Captions have consistent 24px insets. Photos retain intrinsic proportions; short landscape uses a smaller media cap. The single maternity panel also uses natural content height. Focused source tests pass; the coordinator owns the rendered recheck.

## 1 December 2026 — Equal overview image heights

New annotated user feedback supersedes the overview-only full-composition rule: all three overview cards now reserve the same media height (220px desktop/tablet, 200px phone) and crop with `object-fit:cover`. Popup photographs retain their full source composition and intrinsic aspect ratios. The third overview image is being supplied as an explicitly labelled generated editorial image; it must not be captioned as an actual Cars24 event or colleague photograph.

### Inclusion illustration added — supersedes the text-only visual treatment

The user requested a generated inclusion image. The coordinator supplied and inspected `public/img/life/inclusion-higgsfield-2026-12-01.webp` (1600×905), produced with Higgsfield GPT Image 2.6, job `d59dbb1c-8f82-44f1-838c-f502ce9e7ff7`. The original is archived under `output/life-inclusion-2026-12-01/inclusion-original.png`. It is a fictional editorial scene, not evidence of a real event, colleague identity or inclusion policy.

The image now appears in the third overview card with a visible “Illustrative image” overlay and an alt description explicitly identifying it as an AI-generated fictional scene. The CareHer popup uses the same image in full composition, with a visible “Illustrative image · AI-generated” credit above its unchanged sourced maternity/return-to-work copy. This replaces the prior text-only visual treatment but does not resolve the documented missing paternity, equality and LGBTQIA+ story evidence. Focused Life and paper checks pass: 16 tests.
