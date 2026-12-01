# Builder studio portraits · 30 November 2026

The user requested a Ramp-inspired full-bleed card with a small name and body-sized work statement directly over the portrait. Reference: https://ramp.com/careers/ (viewed in browser, 30 November 2026). CARS24 typography and existing story destinations remain the local source of truth; no Ramp photos or copy were reused.

Twelve existing approved builder portraits were recreated through the connected Higgsfield plugin using GPT Image 2.6, high quality, 2k, 2:3. Reference inputs were the corresponding publicly served `https://c24-careers-chi.vercel.app/img/builders/<slug>-uniform-v1.webp` files. Direction: preserve the source person's appearance, standing head-to-toe with arms crossed, navy CARS24 T-shirt, dark trousers, neutral sneakers, very light gray seamless studio, soft diffuse light, empty upper quarter for HTML copy. These are AI recreations, not new documentary photographs; likeness and small generated shirt marks remain subject to human visual acceptance.

Delivered assets: `public/img/builders/<slug>-studio-v2.webp`, 1020×1536, approximately 30–38KB each. Full-resolution originals and QA contact sheet are retained locally in `output/builder-studio-2026-11-30/`. Generation identifiers follow below for reproducibility. Existing source portraits are retained. The work summaries are shortened from the existing source-grounded project descriptions; full project content and attribution remain in their current popups.

The rail uses centered native scroll snapping. Three visual copies at each end supply adjacent portraits across the wrap point; copies are hidden from assistive technology and have no keyboard stops. All twelve original cards remain keyboard reachable. Active original cards open their existing project; clicking a neighboring card centers it first. Native touch scrolling, mouse drag, keyboard arrows/Home/End and side chevrons remain available. There is no automatic rotation.

Shared `.carousel-shell` wrappers place company, role and Life buttons at the same vertical midpoint as their own tracks, without moving status messages or filters into the rail. Popup navigation already uses side chevrons. Implementation: `src/styles/builder-studio.css`, `src/runtime/forward-builders.js`, and the four corresponding section files. The additional stylesheet is loaded after inherited foundation/card styles.

## Verification

- Browser: 1280px desktop and 390×844 mobile. Active card center error below 0.2px; mobile page has no horizontal document overflow; controls are 48×48 and vertically centered on each track.
- Builder previous/next and first/last wrapping, keyboard Home, portrait loading and existing Manvi project popup verified.
- Company and Life next controls advanced status to 2 of 8 / 2 of 17; role next control advanced its track.
- Touch scrolling remains native; actual physical-device gesture verification remains open.
- `npm run build` passed; `npm test` passed all 227 tests.
- No deployment performed.

## Generation record

- `manvi-mehrotra`: `c9a10847-2d0e-42dd-88ba-bf8093091f79`
- `nishant-arora`: `9c49c95e-5726-47af-be53-45bdba4536f0`
- `saumy-omar`: `692565d9-aae0-404b-a4c0-72acb50a5574`
- `ayush-gupta`: `87ac84c4-b8a5-42a9-b1e4-917c44c93e8e`
- `vishal-thakur`: `dd93898e-b690-40e7-ae9d-b37d02fddd4b`
- `anshul-sharma`: `2557302b-032e-421f-8ecd-d377aad7c4f2`
- `ayush-upadhyay`: `8fb1e9b9-0304-430d-bce5-68df7f301db3`
- `priyanshu-jha`: `0afe6666-994f-4ca0-af50-c8c197afc249`
- `gaurav-saxena`: `23116e21-4e8d-45a8-9dd6-1752b7267678`
- `nikhil-meena`: `439e9116-2838-4e2c-9ef2-440d6a08d9c5`
- `shyamal-anand`: `efa09b62-ac8a-48f4-951a-7d142b0e92b0`
- `suraj-hatwal`: `c7cc8dd1-0736-4e0a-bd6a-2ca791497188`

## Follow-up: stepped depth

The user requested a dominant center card and progressively smaller neighboring cards. Physical distance from the active card now sets `data-depth`: scales 1 / .88 / .76 / .66 and z-index 4 / 3 / 2 / 1. Small negative horizontal margins bring the cards into a layered composition; scaling preserves each card's center and layout dimensions so scroll snapping remains stable. Center card desktop width increases to `clamp(300px,30vw,420px)`; mobile retains 76vw. Verified at 1280px desktop and 390px / 320px mobile, with no mobile document overflow and centered focus. Keyboard wrapping and mobile next-arrow navigation verified.

Confirmed elevation follow-up: focused card has the strongest two-layer shadow; the first neighbor tier has a light shadow, second tier a minimal shadow, outer tier none. Vertical rail padding is 48px to preserve shadow paint clearance. Desktop and 390px mobile shadow hierarchy inspected in browser; mobile document width remains 390px. Build and all 227 tests passed after these changes.

## Final direction: shared GSAP depth rails

The user's later annotations supersede the temporary squarer builder treatment: builder cards are taller, 2:3, and retain their wider desktop size (`clamp(380px,38vw,500px)`; 84vw on mobile). The portrait fills the card width without cropping the person. Centered body copy describes the work first; the name follows underneath. Side cards sit behind the dominant center with greater overlap. Each image's edge-gray median is recorded as a local card backdrop so future alternate aspect ratios can blend naturally; the final 2:3 image has no masking.

`src/runtime/depth-carousel.js` now owns the shared GSAP controller for builders, problems and Life. GSAP 3.15.1 is installed locally via npm. Arrow/keyboard movement uses a 0.82-second eased tween; interrupted motion is canceled, rapid clicks retarget, mouse drags settle with bounded momentum, and touch/trackpad panning remains native. A debounced GSAP settle centers the closest card after native scrolling stops. Reduced motion takes the immediate branch. There is no automatic rotation or permanent custom ticker.

The controller measures untransformed scroll positions once per layout and uses `gsap.quickSetter` CSS custom-property setters to paint continuous scale, position, opacity, blur and shadow. It coalesces native scroll renders into animation frames. Blur is zero at center, about 2px at the first neighbor, 7.5px at the second and 16px at the outer tier, capped at 18px. Scale and shadow follow the same continuous distance. Extra inward displacement is specific to each rail to control overlap. CSS motion overrides are scoped to these cards; the earlier page-wide static foundation remains in place elsewhere.

Reset aborts old event handlers and removes/rebuilds visual copies from the currently visible original cards. A single result has no duplicates and disabled arrows; zero results hide the controls and preserve the live-job empty state. Role modifier clicks preserve native link behavior, neighbors select before opening details, and official job titles remain available in accessible labels and full role details. The landing card face shows work/summary/Learn more. Existing listing card designations remain.

Life uses 26vw desktop cards (240–360px), with five cards including partial edge previews observed at 1280px. Photographs retain their full proportions inside compact frames; numbered caption spans are removed. Problems and Life share the builder's smooth focus/depth behavior, with less overlap. Roles heading/categories and the View all roles footer are centered. Explore Forward is centered below the company rail; company count is screen-reader-only.

Validation: desktop and mobile browser inspection; continuous in-flight GSAP values observed; builder/problem/Life center error below 0.3px at 390px; no document overflow at 390px/320px; working role filtering, empty/restored collections and role details. Unit checks cover symmetric/continuous progressive appearance, loop endpoints, filter reset, zero/single result behavior, duplicate-handler prevention and reduced motion. `npm run build` and all 227 tests passed. Physical-device touch performance remains unmeasured. No production deployment.

Primary implementation references: [GSAP tweens](https://gsap.com/docs/v3/GSAP/gsap.to()) and [quickSetter](https://gsap.com/docs/v3/GSAP/gsap.quickSetter()).

## Interaction follow-up · 30 November 2026

Continued verification found and fixed rapid input clamping at the end of the visual copies, and vertical wheel events interrupting horizontal tweens. Rapid input now retargets the intended logical card across wrap points. Only horizontal/shift-wheel input interrupts card movement, with a settle scheduled afterward. Keyboard input also clears the click-suppression flag left by dragging.

Expanded regression coverage exercises 14 rapid requests on a three-card rail, vertical wheel continuity and horizontal interruption. All 227 tests and the production build pass. Browser verification: 19 rapid forward requests from builder 1 settled on builder 8, within 0.03px of center; emulated reduced motion advanced immediately to builder 9 in idle state; dragging advanced to builder 10 without opening a popup and settled to idle. At 390px, document width equals viewport and Life center error is below 0.2px. Emulated media/device settings were cleared after checks. The local server was restarted on the existing port 5178. No deployment performed.

## Background and torso correction · 30 November 2026

The user requested Higgsfield background editing, then clarified upper-torso-only card framing and a black-and-white-to-color hover interaction. All 12 existing studio portraits were reference-edited through Higgsfield GPT Image 2.6 (high quality, 2k, 2:3). Direction: preserve the person and composition; replace gray with an extremely light vertical gradient from near-white #F8FAFC through #EFF5FA to pale blue #E3EDF6. Full generation records and PNG originals are in `output/builder-gradient-2026-11-30/`; optimized 1024×1536 card assets are `public/img/builders/<slug>-gradient-v3.webp`. Earlier source assets are retained.

The carousel now crops each portrait to the head and upper torso using a 2× image with its top offset -30%; this keeps crossed arms visible and removes legs/feet. HTML captions remain above the person without the former solid gray caption scrim. Portraits and their baked-in gradient are monochrome by default and reveal color in 360ms on card hover or keyboard focus. Reduced motion removes the transition. Existing carousel depth and story links are preserved.

Validation: desktop monochrome and hover-color screenshots inspected; 390px mobile screenshot inspected with document width equal to viewport. Browser checks confirm default grayscale, color on keyboard focus, and zero transition duration under reduced motion. All 230 tests and `npm run build` passed. No production deployment.

Generation IDs:
- `manvi-mehrotra`: `ff89e955-8e0b-4d08-986f-67a85c0154e5`
- `nishant-arora`: `a5d36f12-c51c-48ec-a167-c205503fb5b5`
- `saumy-omar`: `eadfdf76-a778-445c-8bd4-323c435b2a2e`
- `ayush-gupta`: `10418ef5-6a39-40e0-9621-05c6416e5abf`
- `vishal-thakur`: `f87131f3-1bce-49a6-82c9-b75c04b7424d`
- `anshul-sharma`: `9ced961a-bf08-4b19-b96e-93b31b33ef0e`
- `ayush-upadhyay`: `2f051422-70f6-4b7c-a868-72d923ee5360`
- `priyanshu-jha`: `7c9d20a4-b21b-44e1-9902-48d2b9ccdba1`
- `gaurav-saxena`: `717095b1-0ba9-4f13-86e2-7aff1058a213`
- `nikhil-meena`: `0c984933-a579-430d-b8c0-cd063d6484a7`
- `shyamal-anand`: `a334f056-9883-4005-8b87-d0bc06d0cd1e`
- `suraj-hatwal`: `42d9ac6b-eb0a-4ddd-a29b-b2c86fa1bc80`
