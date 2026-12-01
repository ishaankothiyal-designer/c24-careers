# Life at CARS24 concept and implementation plan

Date: 30 November 2026. Status: proposed for review. Scope: Life at CARS24 cards and image galleries. Documentation only; the existing page remains unchanged.

## Concept

Give candidates three clear ways to explore life at CARS24: **Thriving**, **Wellbeing**, and **Diversity, Inclusivity & Equity**. Each card introduces one theme with a photograph, a short description and an action. Selecting it opens a dedicated sequence of images in the existing popup component.

The section helps candidates answer three questions: Can I grow here? Is there room for my wellbeing? Can I belong here? Real photographs and short, specific captions provide the substance behind each theme.

This direction supersedes the mixed 17-image homepage rail as the proposed information structure. Preserve the existing image collection and source records for curation. The new galleries need a coherent story; every archived asset does not need to appear.

## Proposed section and card copy

Heading: **Life at CARS24**

Introduction: **Explore how we grow, make space for wellbeing and build a more inclusive workplace.**

Programme and support claims in the proposed copy below must match approved content before publication.

| Card title | Supporting copy | Visible action | Content scope |
| --- | --- | --- | --- |
| Thriving | New perspectives, shared learning and opportunities to put ideas into practice. | Explore Thriving | Upskilling, Ubuntu, Systems Thinking, Neuroscience, Demo Day, Heuristics & Biases |
| Wellbeing | Space for mental, physical and emotional wellbeing, with ways to move and connect. | Explore Wellbeing | Mental and emotional wellbeing, badminton, running, gym and physical health |
| Diversity, Inclusivity & Equity | Different experiences, equal opportunities and support through different stages of life. | Explore Inclusion | Maternity, paternity, equality and LGBTQIA+ inclusion |

Keep the full third title visible. “Explore Inclusion” is the shorter action label; it does not rename the pillar. Its accessible button name identifies the full gallery title.

Use **Upskilling** consistently. “Heuristics & Biases” is the working topic from the initial list; confirm whether “Heuristic Analysis” is an alternate name or a separate session before writing final captions.

## Card layout and visual direction

Show three equally prominent cards in the requested order. Each contains a photograph, title, one short description and bottom-aligned action. Make the whole card one semantic button, with the visible action inside it and no nested interactive elements.

Follow the current [Forward card composition](design-system/forward-card-system.md): CARS24 Geist and colour tokens, rounded shells, quiet shadows and generous insets. Use existing Turbo chevrons in the popup. Do not introduce a separate palette or typography system for the themes.

Use an authentic workshop moment for Thriving, a shared activity for Wellbeing and a verified inclusion or parenthood story for the third card. A photograph must support its caption. Do not infer someone's identity, parental status, health or sexual orientation from appearance.

Keep titles and actions visible on touch devices, with clear keyboard focus and subtle hover feedback. The choice grid needs no autoplay or decorative choreography.

## Gallery storyboards

These are planned story slots, not confirmation that matching photographs or programme details are ready. Begin with one strong image per topic; add more photographs when they tell more of that story. Display the actual image count.

### Thriving

| Order | Story | Image and caption direction |
| --- | --- | --- |
| 1 | Upskilling | An authentic learning session; identify the actual programme and subject. |
| 2 | Ubuntu | Builders and families together; explain connection using the verified event context. |
| 3 | Systems Thinking | A workshop, discussion or working exercise; name the session accurately. |
| 4 | Neuroscience | A verified session moment with a plain-language description of its subject. |
| 5 | Demo Day | People demonstrating work; explain what was shared without inventing outcomes. |
| 6 | Heuristics & Biases | A verified learning activity; confirm its official name before publication. |

Ubuntu stays under Thriving as requested, as a distinct connection/community story. The current source record describes a family celebration; it does not establish an Ubuntu upskilling programme. Do not caption that photograph as a workshop. If the user means a separate learning programme named Ubuntu, obtain its matching evidence and imagery. The sourced Jakkur Training Academy is another possible learning story, subject to content selection.

### Wellbeing

| Order | Story | Image and caption direction |
| --- | --- | --- |
| 1 | Mental and emotional wellbeing | An appropriate group practice or approved support story; give these dimensions visible space at the start. |
| 2 | Badminton | People playing together; use a general caption unless the specific tournament is verified. |
| 3 | Running | A sourced run; use “Vikram's Run Circle” only for a matching verified image. |
| 4 | Gym and physical health | A verified gym, mobility or physical-health activity with accurate context. |

Sport provides physical-wellbeing stories. Mental and emotional wellbeing also need their own content. Breath Reset is an existing source lead; confirm the intended story and obtain a suitable image. This concept does not establish counselling access, gym membership or universal benefit eligibility.

### Diversity, Inclusivity & Equity

| Order | Story | Image and caption direction |
| --- | --- | --- |
| 1 | Maternity | An approved parenthood/support story; include specific policy details only when verified. |
| 2 | Paternity | A distinct approved story about support for fathers; do not imply equivalent leave provisions without evidence. |
| 3 | Equality and equity | A specific example of fair opportunity, access or participation, explaining the actual practice. |
| 4 | LGBTQIA+ inclusion | A verified initiative or voluntarily shared story with approved language and imagery. |

Treat this sequence as a content commissioning brief. A diverse-looking group photo or family celebration does not establish these practices. Confirm the story and suitability for public use when personal experiences are featured. Keep maternity and paternity distinct, and explain equity through a concrete practice rather than using it as a synonym for equality.

## Popup interaction

1. A card opens only its own pillar's gallery at the first image. The popup header shows the full pillar title.
2. Show one primary photograph, a short title, one sentence of context and verified event/date information. A counter such as “2 of 6” reflects the actual image count.
3. Side arrows, horizontal swipe and keyboard navigation move through that pillar. Manual navigation loops, consistent with the current site; the final image does not switch pillars.
4. Home and End select the first and last image. Hide unnecessary controls and the looping hint for a single-image gallery. An empty gallery is not a launch state: populate all three pillars before releasing the section.
5. Keep Close visible and reachable. Escape closes the dialog; backdrop dismissal follows the existing component. Restore focus to the opening card and preserve page scroll position.
6. Reopening starts at the first image. To explore another pillar, close and choose another card. No nested popup or additional tab layer is needed.

Reuse `src/runtime/content-popup.js` and `src/runtime/popup-shell.js`. The current implementation supplies the native dialog lifecycle, manual looping, opener focus restoration, scroll locking and selected/adjacent panel rendering. Supply Life-specific captions and position labels. Verify these behaviours with the new content, including unique heading IDs and focus handling.

## Responsive layout and full-image treatment

| Context | Proposed treatment |
| --- | --- |
| Wide desktop | Three equal columns in the current container, using 24–32px gaps from the existing spacing scale. Align actions without truncating the third title. |
| Tablet | Keep three columns only while copy remains comfortable. Otherwise use two columns followed by the third card at the same column width. |
| Phone | Stack all three cards in reading order. The section is a visible choice grid; the image carousel lives in the popup. |
| Desktop popup | Use the shared centred dialog and side controls. Let imagery dominate, with captions and Close reachable. |
| Phone popup | Fit the available viewport with safe-area insets. Keep controls away from essential photo content; allow caption scrolling when necessary. |

Carry forward the full-image requirement: preserve compositions and source proportions without stretching or forced cropping. Size the media element to its image within viewport bounds, rather than placing every photo in a fixed-ratio box with blank bands. Put caption/control space outside the media element. A portrait photograph may occupy a narrower area of the popup layout. Review actual portrait and landscape assets before accepting this treatment.

Retain 48px navigation controls, at least 44px interaction targets and comfortable spacing. Preserve visible focus, native vertical scrolling and pinch zoom. Label the dialog and controls, keep modal focus contained, remove inactive slides from keyboard interaction, and announce position changes without repeating the whole caption. Respect reduced motion.

Reserve image dimensions, load the selected image promptly, defer later images and optionally preload adjacent ones. Include loading and retry states for failed images without losing the caption or Close control.

## Asset readiness

This ledger reflects the existing [source and image record](life-at-cars24-source-memory-2026-11-30.md), inspected for this plan. Historical source links were not revalidated in this concept task.

| Content | Current source or asset state | Work before publication |
| --- | --- | --- |
| Ubuntu | November family-event photo: `public/img/life/ubuntu-november.webp`, with recorded Slack source | Select a community caption; clarify whether a different learning programme is intended. |
| Upskilling | Jakkur academy sources and two local photos | Decide whether to include the academy; obtain intended session imagery if different. |
| Systems Thinking, Neuroscience, Demo Day, Heuristics & Biases | User-requested topics; matching assets not established in the existing source record | Obtain matching photographs, session names and captions. |
| Badminton | Existing `public/img/support/photos/wellbeing-01.jpg` | Re-establish original provenance; retain a general caption until matched to a specific event. |
| Running | `public/img/life/running-2025.webp`, September 2025 | Keep its correct date. Dedicated Run Circle still remains pending. |
| Gym | Prior Run Circle recap mentions a gym session | Obtain a matching still and context; do not infer universal gym access. |
| Mental and emotional wellbeing | Breath Reset and wellbeing activity leads | Obtain appropriate imagery and verify the intended support descriptions. |
| Maternity, paternity, equality, LGBTQIA+ inclusion | User-defined scope; evidence/assets not established in the existing record | Obtain suitable stories, imagery and applicable programme/policy wording. |

Retain existing source URLs and attributions. Recognition, Diwali, cricket and other collected assets remain available; include them where their story fits. Unrelated images must not substitute for missing evidence.

## Implementation plan and acceptance

1. Settle naming and select publishable stories for each pillar. Record image source, public-use suitability, dimensions, alt text and caption.
2. Add a Life content module containing three pillar records and their ordered image records. Keep card copy separate from slide captions.
3. Replace the mixed rail in `src/sections/career-05-life.html` with the three-card grid. Add a Life gallery adapter around the existing popup and use current CARS24 card/type/colour rules.
4. Verify popup assumptions: unique heading IDs, position announcements, inactive-slide focus, isolated pillar sequences and empty/single-image handling.
5. Update existing regression expectations and cover correct gallery selection, looping, close/focus restoration and image failures. For implementation, run `npm run build` and `npm test`.
6. Review 320, 390, 768, 1024 and 1440px plus short landscape. Check the long title, full images, reachable controls, keyboard use, touch scrolling and reduced motion. Run the repository UAT workflow when requested for implementation/release.

Acceptance: exactly three visible cards; each opens its own ordered image sequence; Thriving covers the requested learning topics and accurately distinguished Ubuntu story; Wellbeing covers mental, physical and emotional dimensions; Diversity, Inclusivity & Equity covers parenthood and inclusion with supported content. Keep the current Vercel project and stable production URL for any later authorized release.

## Method and remaining decisions

UI/UX Pro Max's local UX database informed focus, keyboard navigation, touch targets and spacing. Its React-specific gallery search and broader dialog retry returned no matches; popup recommendations come from the existing component source and general skill guidance, not a React gallery database result. The current CARS24 visual system takes precedence over generic style suggestions.

No installed skill named “Superhuman” was found in the locations checked. Clarification of its meaning/location was requested; this plan does not claim to apply that workflow. It can be refined when the intended skill is identified.

Review decisions: clarify Ubuntu's programme context; settle “Heuristics & Biases” versus “Heuristic Analysis”; select suitable stories and images, particularly for mental/emotional wellbeing and inclusion. The three pillar labels and card-to-gallery interaction are user direction. Supporting copy, sequence and responsive layout details are proposals.

This task updates documentation only. No UI implementation, implementation test result or production release is claimed for the new concept.
