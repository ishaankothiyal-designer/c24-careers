# UAT feedback and acceptance rules

## 30 November 2026 · Life at CARS24 three-pillar concept

- **Scope:** Concept and implementation plan for Life at CARS24; no page implementation or release in this request.
- **User direction:** Three clear cards titled Thriving; Wellbeing; Diversity, Inclusivity & Equity. Each opens a sequence of images in the popup component. Thriving includes Upskilling, Ubuntu, Systems Thinking, Neuroscience, Demo Day and Heuristics & Biases; Wellbeing covers mental, physical and emotional wellbeing, badminton, running and gym; inclusion covers maternity, paternity, equality and LGBTQIA+.
- **Acceptance for future implementation:** All three choices are visible, each opens only its own image sequence, complete images keep their proportions, and popup controls remain accessible. Programme names, photo captions and policy/support claims need matching evidence. Preserve the existing image archive. This supersedes the mixed rail as the proposed information structure; it does not require displaying all 17 archived images in the new galleries.
- **Evidence:** Current chat; [concept plan](../life-at-cars24-concept-plan-2026-11-30.md). Ubuntu is retained under Thriving as requested, with family/community context based on existing source records; confirm if a separate learning programme is intended. “Heuristic Analysis” versus “Heuristics & Biases” remains a naming decision. Proposed copy, slide order and grid layout await review.

## 15 November 2026 · user-defined workflow

**Request:** Run UAT as a frontend developer, professional QA tester and designer together, working with a UX copywriter and a reviewer of brief completion. Check phones, tablets and desktop; consistent typography and padding; clean sections and no residual extra CTAs. Retain feedback and improve future passes.

**Acceptance rule:** Every UAT invocation runs all three independent passes and reconciles their findings. Evidence must include rendered visuals and interactions, not only passing unit tests. Treat repeated calls to action by their role in the journey; remove misleading or unnecessary ones, rather than every repeated entry point. Keep explicit corrections in this versioned log. The current request authorizes this release to main; later UAT invocations do not automatically authorize deployment.

**Skill:** `.agents/skills/uat-agent/SKILL.md`, also installed at `~/.codex/skills/uat-agent`.

## November 2026 · source feedback retained for Careers

- **Point 3, whole-card stickers:** Keep the established palette. The complete ambition card should read as a sticker, using actual Flatland and located internal sticker references. Motion must preserve reading and offer a still/reduced-motion path.
- **Role intent:** Lead with a concrete problem and visibly name the real role; screen-reader names should carry both. Keep API requirements/source URLs intact. Do not advertise a working application path where submission is unavailable.
- **Support:** Programme cards need a useful destination and accurate details, with relevant existing imagery where available.
- **Responsive quality:** No broken words, excessive footer gaps, laggy or blank reels, sticky overlap, cramped controls or inconsistent section typography.
- **Truthfulness:** New people/stories, role-specific outcomes, hiring timelines and the canonical numerical ambition need source evidence. Missing content is an open dependency, not an excuse to invent it.

Evidence: `docs/feedback-2026-11-13/README.md`, original screenshot/PDF references and `docs/uat/2026-11-15/` reviewer reports. These are project-scoped rules, not universal preferences for unrelated sites.

## 15 November 2026 · verified findings from the first UAT run

These are observed implementation defects, not newly inferred user preferences.

- **Shrinking an animated reel:** clamping the displayed position is insufficient if an older target or momentum can move it outside the new bounds on the next frame. Clamp/cancel the target and reset momentum; exercise every frame after shrinking, then re-expand and navigate. Evidence: `tests/reel-collapse.test.mjs` and the independent brief recheck.
- **Action-label truthfulness:** a card can guarantee opening role details while the role's application may be unavailable. Use destination-accurate wording and test blocked states. The accessible name must retain both the problem and real role. Evidence: copy findings COPY-01/02/05 and the recheck.
- **Rendered text stability:** a heading can pass width/overflow checks yet be unreadable halfway through a character animation. Inspect the normal reading position during scroll, not only its settled end state. Evidence: visual review and stable-heading fixes.
- **Shared-dialog refresh:** production smoke found that an incoming builder URL was replaced by a homepage anchor before dismissal, so a refresh lost the story. Require actual direct navigation and refresh for each instructed route type before release, including selected-neighbor URL and dismissal coherence. An HTTP-200 shell or an initially open drawer is insufficient evidence. Regression: `tests/project-drawer.test.mjs`.

## 15 November 2026 · hero heading continuity

**User correction:** The two hero sentences should flow continuously, without a paragraph-like forced break between them.

**Acceptance rule:** Keep “The internet brought cars online. AI can change how the world owns them.” in a single text flow. Preserve the colour emphasis on the second sentence, but do not insert a manual line break at the sentence boundary. Allow natural wrapping for the screen width. This applies to the Careers hero, not every heading on the site.

## 15 November 2026 · swipeable role popup and application popup

**User request:** Make the job detail experience a popup carousel, with left/right swipes revealing the other job postings, responsive on mobile. The supplied screen recording is an interaction reference for whole-detail panels, not content to copy.

**Acceptance rules:** Browse real openings in horizontally swipeable panels with a visible adjacent-card cue, previous/next controls and position. Keep vertical reading inside the selected panel. Direct role URLs must continue to load and refresh, and browsing must not add one browser-history entry per swipe. Application forms open separately for supported roles and retain their own drafts across browsing; unsupported application mappings remain unavailable. Preserve the normal-flow hero correction.

**Verified issues caught in this pass:** Recovered role-list loading must clear an earlier failure hint; background role requests must not change the active title; form drafts stay associated with their role; hidden neighbor IDs must remain unique; tapping an inert but visible neighbor preview should navigate rather than close the modal. Raw reference recording and generated review frames stay local in Downloads/output.

## 15 November 2026 · shield sticker caption

**User correction:** Fix the caption running outside the bottom of the “Build from India for the world” shield sticker.

**Acceptance rule:** Keep the entire caption inside the silhouette's wide area, above its tapered point, at phone, tablet and desktop widths. Reserve shape-specific bottom space rather than changing the copy or flattening the sticker shape.

## 15 November 2026 · support section introduction spacing

**User correction:** The support section's introduction spacing looks inconsistent with other sections.

**Acceptance rule:** Use the shared section introduction rhythm: aligned heading and supporting text in two columns on larger screens, stacked with the shared gap on phones, reset incidental text margins, and retain the shared heading-to-carousel spacing.

## 15 November 2026 · letter exit and moving shadow

**User corrections:** Too much whitespace before the FAQ; the animated letter's shadow breaks while scrolling.

**Acceptance rules:** Reclaim the animated letter's empty exit space before the FAQ while preserving readable letter content and static/mobile fallback spacing. Fade the projected floor shadow before the transparent renderer boundary, keeping the paper itself crisp. Inspect entrance, open and folded exit states for hard rectangular shadow edges.

## 15 November 2026 · consistent landing-page popups

**User correction:** Use the roles popup's style and the same component for builder stories and other landing-page popups.

**Acceptance rules:** Role, builder and support detail carousels share the modal shell, card geometry, backdrop, close control, navigation, swipe/drag behaviour and responsive insets. Preserve each source's content and links, direct builder routes and focus restoration. Keep the default builder deck limited to the twelve stories approved for the landing gallery; retain directly linked legacy stories without adding them to every gallery session. Disable native image dragging so the carousel gesture works over project imagery too.

## 15 November 2026 · full card anatomy and popup surfaces

**User corrections:** Support cards break the shared padding structure; recheck deeply across all viewports. Builder popup backgrounds clash; reduce backdrop opacity and blur the page behind it.

**Acceptance rules:** Card content belongs to one padded wrapper. Heading, description and action share the same left/right inset; support content fills the card height, and actions sit on a common bottom baseline even with different title/description lengths. Use the shared card title scale. Inspect every card, not only the first visible item, across phone/tablet/desktop and landscape. Popup reading sections use one light surface, with subtle boundaries instead of a heavy dark outcome block. The page remains slightly visible through a lighter blurred scrim while toolbar text stays readable. Page-level sticky headings must be disabled inside one-column popups.

**Coverage correction:** Earlier popup-focused passes did not catch the landing support-card action at the border. Full-page acceptance must include measured card anatomy (title/body/action insets and bottom alignment) across every item, in addition to popup geometry and page overflow.

**Additional deep-pass finding:** Phone footer title and legal links collided during scroll. Keep legal content in a separate normal-flow row and constrain title visibility/translation to the title's own area. Inspect both intermediate and settled animation states; fixed document dimensions alone do not catch animated element overlap.

## 15 November 2026 · inline builder View more card

**User correction:** Remove the standalone “Show all builder stories” link. Put “View more” in the carousel's last selected card so readers can keep going forward.

**Acceptance rule:** After the four selected stories, render a real keyboard-operable View more card with the shared carousel footprint. Activating it reveals the remaining eight stories in place, removes the action card and moves/focuses the first newly revealed story without scrolling the page vertically. Retain all twelve approved stories, normal carousel navigation and project popups. Do not restore an extra outside toggle or collapse link.

**Verified continuation issues:** Reserve full-roster row height before revealing cards so long descriptions do not shift the following section. In transform carousels, browser focus scrolling must not be added to the transform offset; inspect Tab/Enter/Space and following arrow navigation, not only mouse activation. The native-touch path must retain browser scrolling.

## 15 November 2026 · pre-production card polish and meaningful sticker art

**User corrections:** Reduce support-card height and excess title/subtext spacing; replace role-card metadata filler with a short explanation of the actual role, checked against Vikram's Friday feedback; make the working-principle steps more engaging with Flatland-themed cards and Higgsfield sticker titles; replace all five ambition symbols with simple illustrations derived from each card's meaning while retaining the palette/minimalism.

**Acceptance rules:** Keep support headings and summaries close without a forced empty title row; retain equal outer insets and bottom-aligned actions. Role cards lead with problem, visible official role and source-grounded work/purpose; full facts stay in details. Preserve DOM headlines/body text and the motion/static path. Each new illustration needs a written semantic brief, consistent simple style and legible actual painted area at phone size, not only non-overflowing image bounds. Number/title areas must not collide at 320px. Do not split long words to force a fit.

**Additional popup corrections:** Preserve complete source photos without cropping faces; use natural image proportions and top anchoring. Programme details must read as a deliberate, aligned highlights list, with markers and a subtle visual grouping.

**Verified fixes:** The smallest principle title needed extra room and an independent sequence-number area. The shield's transparent image box passed geometry but its painted illustration was too small; increase the visual slot while keeping the caption above the tapered foot. On larger principle grids, reserve a title slot so short label text does not shift its subtitle baseline upward.

## 15 November 2026 · final sticker hierarchy, safe text and responsive grid

**User corrections:** Remove repeated CARS24 · BUILDERS labels; put each ambition card's unique phrase above its illustration, then headline and subtext. Give copy ample clearance from sticker corners. Remove the pause CTA when there is no useful visible sticker motion. Remove working-principle 01–04 badges. The later grid request supersedes the earlier carousel exploration: four across on desktop, 2×2 on tablets and four vertical cards on phones. Restyle the letter's Keep scrolling cue as a lightly animated sticker.

**Acceptance rules:** Preserve all existing phrases and body copy in actual DOM reading order. Default ambition cards stay static without a pause control, with safe interior text margins around shaped edges and the shield's upper curve/taper. Keep all four principle cards visible in the 4/2/1 grid and align description baselines within a row without forced word breaks. No principle carousel controls or repeated number labels remain. The cue is an informational sticker, active only during the letter scene; any animation is finite and reduced-motion-safe.

## 15 November 2026 · neutral tape cards, larger consistent stickers and footer completion

**Latest user corrections:** Principle cards were too loud: use neutral surfaces, retain the illustrations, and make headings look written on stuck-on sellotape. Keep the 4/2/1 grid. Ambition illustrations should be a little larger and share a consistent visible height without redesigning them. Fix the footer's lower section and perform deep UAT on the landing page and subpages.

**Acceptance rules:** Tape is decorative behind unchanged live text, with readable contrast and no new controls. Normalize illustration framing rather than editing its paths, retain copy-safe interiors and consistent visible silhouette height. Verify the actual document-end footer state on home and listing: fully revealed wrapper, glyphs inside monogram cells, and no unintended translated blank band. Include direct role/project routes, refresh/neighbor/dismissal history, listings/search/filters/empty recovery, supported application validation, unsupported notices and all support overlays. Responsive widths alone do not establish subpage acceptance.

## 15 November 2026 · compact centered cards and intentional footer crop

**Latest user correction supersedes earlier fixed-height and uncropped-glyph guidance:** Tall520px stickers and forced empty title rows made the composition feel padded out. Use intrinsic content height with consistent outer insets and balanced centered groups; retain only shape-specific clearance such as the shield point. Principle illustrations, tape headings and paragraphs should be centered, with sharp card corners. The4/2/1grid remains.

**Footer distinction:** The user explicitly wants the previous large, slightly cropped C24 treatment. Intentional display-letter cropping inside its cells is an approved design choice, not a defect to normalize away. Preserve the geometry-driven completion fix: an unfinished whole-footer translation leaving an empty blue band at document end remains a defect. Judge these separately on home and listing, at phone/desktop/landscape, after animation and with reduced motion. Do not substitute a smaller fully contained wordmark solely to satisfy a generic overflow check.

**Acceptance:** Compare actual content groups and visible artwork, not only box sizes. Confirm intrinsic cards grow for the longest real text without oversized spacer slots, safe silhouette interiors and readable tape. Keep all copy in the DOM. Distinguish intended decorative clipping from unintended clipped copy, inaccessible controls or translated blank regions; document the user-approved exception before filing a regression.

## 15 November 2026 · white principle-card surfaces

The latest user correction supersedes the off-white neutral surface: all four working-principle cards must use the shared white background, matching other page cards. Preserve sharp corners, centered content, tape headings and the existing responsive grid.

## 15 November 2026 · principle-card body typography

User correction: the four principle-card descriptions look oversized. Use the same body treatment as other card descriptions: shared body font and regular weight, career-card-copy-size (14.5px), and story line height (1.5). Preserve the headings, centered alignment, white surfaces and responsive grid.

## 15 November 2026 · section boundaries and widow-free reading

User correction: add the shared divider above the working-principle section; let the builder heading read cleanly across available desktop width. Audit landing/careers/popup text for isolated last words while retaining padding and readable type. Remove stale section-border exceptions, use available heading width and natural balanced/pretty wrapping, then safe short phrase guards or meaning-preserving copy tightening for verified remaining cases. Do not use global nowrap, clipping, smaller fonts or reduced gutters to hide text problems. Distinguish short labels and factual metadata from prose widows.

## 15 November 2026 · shared popup side controls and Flatland accents

User corrections: reduce popup image height with centered focal content, use landing-page pixel arrows at the left/right viewport midpoint, remove page counts and blur inactive neighbors. Apply consistently to roles and content popups on all screen sizes. This supersedes the previous visible bottom navigation and unbounded natural-height hero images; complete source images still need to remain visible. Keep short full-image contain frames, clear 44px control lanes, independent reading/swipe, descriptive controls and current-item accessibility announcements. Check a failed deck load alongside a successful current role so retry cannot cover Apply.

Additional corrections: give the dark ambition shield a contrasting bright green or blue offset shadow; the chosen exploration is the existing Flatland green at the same 5px depth. Give the View more stories card a more interesting Flatland graphic while retaining its copy and reveal behavior. Native decorative artwork is based on the reference’s pinched/pill shapes, bold ink edges, arrow/sparkle motifs and restrained grid. Preserve sharp outer card edges and accessible live wording.

## 15 November 2026 · light shared-popup drag interactions

User correction: subtle drag interactions should move the popup carousel smoothly on desktop, tablet and mobile. Do not require moving half a card before snapping forward. The implementation distinguishes horizontal intent from vertical reading, advances on a short deliberate flick, preserves native touch/pinch and excludes interactive/editable controls. Test small movements, deliberate short drags, cancellation, endpoints and interruption of a smooth snap. The final visible card must always be the active/accessibility-exposed card when scrolling settles.

## 15 November 2026 · subtle ambition-sticker micro-motion

Latest user correction supersedes the earlier completely static card treatment: add very subtle hover tilt/sticker movement and a small scale-up as cards enter the viewport. Keep arrival brief and one-time, hover limited to a fine pointer, all text visible throughout, and reduced-motion fully still. Preserve card dimensions/padding and the green shield shadow. Do not restore looping sticker motion or a pause CTA for these short interactions. Reserve paint clearance without changing the section’s layout footprint.

## 15 November 2026 · consistent role-context stickers

User correction: put a small Flatland illustration on every job card, customized to the context of the work and placed consistently in the lower-right area. Apply the same renderer on the landing carousel and careers listing. Preserve all approved role copy, official titles, application restrictions and accessible link names. Use one consistent decorative canvas/placement with a neutral fallback for unreviewed titles; department alone must not conflate dealer auctions and technical inspection review. Keep the sticker clear of the summary and CTA and do not make cards taller just to accommodate art.

The user subsequently authorized a complete responsive pass and publishing all accumulated popup, illustration and motion changes to main and the existing Vercel project. “Version” was clarified to “Vercel”; no package-version bump is required.

## 2026-11-15 — Footer link hover consistency with About Us

User requested the existing Careers stripe footer pattern on About Us, and simple underline footer-link interactions on both pages. Removed Careers footer text-scramble listeners, data attributes and unused ScrambleTextPlugin loading; footer text links now use a 1px underline at .3em offset for hover and keyboard focus. Existing stripes, footer reveal, monogram, links and destinations retained. Acceptance: stable readable labels during hover/focus, underline indicator and keyboard focus outline. npm test: 188 pass; npm run build: pass. Changes are local only. Comparison evidence: About us Page/docs/v2/evidence/footer9-careers-desktop.png.

## 15 November 2026 · softer concept-led role art and compact-card fallback

Latest correction supersedes the original miniature role-icon treatment: the56px artwork reads too small and its dark outlines are too stark. Define role-specific core concepts before creating a coherent new illustration family. Use larger colour-led Flatland shapes, muted thin contours and quiet paper edges, not dense black icon outlines. Preserve the actual job context and the distinction between the Procurement roles.

Negative-margin placement is removed. Artwork has real space in the footer on wider cards; phone viewports through767px and card content areas260px or narrower hide the decorative image entirely, retaining the full text and action without reserving art space. Assess actual painting/copy clearance and card proportions rather than relying on equal image boxes. Readable copy, insets and role actions take priority over decorative art.


### 15 November 2026 — Remove role-card stickers

User correction: “Remove the stickers, fix the cards, the layout, everything else.” Scope: job cards on the landing page and careers listing. This supersedes the previous role-illustration sizing/redesign direction. Acceptance: text-only role cards at every width, compact footer with a single detail action, consistent insets and equal row heights, no reserved illustration space or overlapping artwork. Preserve approved role copy, filters and detail links. Other editorial sticker collections remain unchanged.


### 15 November 2026 — Letter handwriting trial

User requests a different, more natural handwritten letter-body font while keeping it very legible and maintaining text contrast. Trial Caveat Medium (500), self-hosted with its OFL license, for both animated paper and HTML fallback. Keep the approved wording, signature and dark ink. Acceptance requires complete paragraphs and signature fitting the paper, comfortable line spacing and readable mobile fallback. This is a local font exploration; no new publication requested.

## 25 November 2026 · builder identity and engineering-first Careers

**User feedback:** Cars24 should read as an ambitious builders company, with the ambition of a global consumer AI company built from India. The hero must be short and affirmative, with no defensive reputation or imperfect-company framing. Keep Flatland and its brand continuity; soften transactional-looking stickers. Move AI up and values to the bottom. Use the five anchors: Think Bigger; Learn by Building; Make it Count; Opportunity is Not a Prerequisite; Build Here, Take it Everywhere.

**Acceptance rules:** Lead the hero with purpose, followed by the explicit consumer AI ambition. Put existing, sourced AI builder stories immediately after the hero. Keep company context concise. End the editorial sequence with working principles and the five Flatland convictions. Retain approved palette, accessible live wording, safe text insets, and reduced-motion behavior. Use Engineering, Design, Product, Data Science/AI, then Others consistently across landing and listings; retain every operational opening, original job data, application rules and detail links. Correct same-page anchor positioning against the actual fixed header, preserving native mobile scrolling and keyboard focus. Show existing Mission Elevate and Founders’ Awards photographs in a manually controlled, touch-scrollable carousel, with complete source images.

**Dependencies:** Gaurav owns Darwinbox description/source restructuring; website categorization is editorial and does not edit Darwinbox. Yuvika’s Frontier demo collection (33 mentioned in feedback) is pending; do not present the count as published demos or invent demo entries. Confirm public names, destinations and positioning for BICI/TPHP before adding brand claims. The About Us repository needs its own implementation/review; this change updates the company overview inside Careers only. The founder’s 11-year/90% narrative is source material pending the full approved wording, not a quotation to reconstruct. Sharing to Vikram and production publication are separate actions.

**Evidence:** Source changes and validation notes: `docs/review-2026-11-25.md`. This feedback supersedes the 15 November hero wording and earlier ambition-first section order. Rendered browser review remains pending: the browser origin gate denied access, and a new local server was blocked by `listen EPERM`.

## 25 November 2026 · section-by-section spacing and transitions

**User request:** “check paddings, spacing, overall asthetics section by section and also how two sections are connecting”.

**Acceptance rule:** Review each section and every adjacent boundary in the current order, including hero-to-AI, company-to-roles, support-to-photos, photos-to-letter, letter-to-FAQ, working-principles-to-values and closing-to-footer. Use the shared section insets, aligned heading/body columns and one introduction/content/control rhythm; remove compounded paragraph or toolbar margins. Preserve Flatland, complete photos, card insets and the existing animated letter/footer behavior. Source inspection is not a rendered aesthetics pass.

**Verified source issues addressed:** The builder retained a small inset from its former position; company/life/values did not all share the section-space rule; company paragraphs combined explicit margins with flex gaps; support/role toolbar bottom margins added extra section-end space; hero inner padding stacked on top of its navigation reservation. `src/styles/section-rhythm.css` addresses these with scoped rules using existing tokens. Static letter entrance/exit spacing is unified without rewriting the animated scene.

**Evidence and limits:** `docs/spacing-review-2026-11-25.md`. Browser origin permission was declined again during this request, so desktop/phone screenshots, computed dimensions and aesthetic/transition acceptance remain blocked. Do not describe source-level changes as rendered visual verification.

## 26 November 2026 · five anchors as the primary value headings

**Stakeholder follow-through:** The five exact anchors now serve as the five h3 headings, replacing the competing “10yrs” and “100 founders” headlines and duplicate small captions. This supersedes the earlier requirement to retain those old headings and numerical claims. Keep heading → existing Flatland illustration → body in reading order. Preserve the organic silhouettes, palette, intrinsic card height and reduced-motion behavior. Long headings must wrap naturally inside the existing safe insets.

**Role navigation:** Specialist Product Designer and Product Manager titles must map to Design and Product even under a broad Technology department. Plain Data maps to Data Science/AI; operational departments retain Others. Categorization is editorial and must not mutate the source jobs or application payloads.

**Company context:** The concise overview names Cars24 Financial Services, CarInfo, Vehicle Info and Team-BHP, supported by the official Cars24 press-kit boilerplate and acquisition release linked in the review notes. Do not substitute guessed BICI/TPHP expansions or attach unapproved metrics.

**Evidence and limits:** `docs/review-2026-11-26.md` records final copy, source verification and the remaining content dependencies. Local server creation failed with `listen EPERM`; browser setup also required unavailable approval. Rendered acceptance is still pending, including long value headings and section transitions.

## 26 November 2026 · sliders continue through section gutters

**Latest user correction:** “dont clip anything inside section. When a slider is showed. It should never look like the content is being cut because of paddings”. This supersedes any earlier guidance interpreted as permission to crop a carousel at an inset section/container boundary. Only the browser viewport edge should hide offscreen slides. First and last resting positions retain the shared content gutter; that gutter must remain part of the scrolling surface rather than a mask over moving slides.

**Implementation:** Life photos now scroll in a full-width sibling of the heading/control containers, with border-box internal padding and matching scroll padding. Slide percentages continue to resolve against the content area, preserving their existing proportions. Complete photos retain `object-fit: contain`, hidden scrollbars, native touch scrolling and existing keyboard/arrows/reduced-motion behavior. Builder, roles and support already place their viewports outside the inset copy containers; values already extend their scrolling list through the container gutter. The values list now reserves 24px above and below for its organic outlines, offset shadows and subtle hover movement, with equal negative block margins preserving section rhythm. No carousel logic changed.

**Acceptance:** Inspect every slider at its start, mid-scroll and end on phone/tablet/desktop. Moving cards must remain visible through the section gutters, with no blank inset strip cutting into a card. Card copy, full photo content, outlines/shadows and focus rings must retain their intended clearance. Heading and arrow rows stay aligned to the content gutter. Browser verification remains pending because browser access is denied; source/build checks do not establish a rendered pass.

## 26 November 2026 · remove Careers section dividers

**User request:** “Career: Remove section dividers”.

**Acceptance rule:** Remove horizontal rules between the landing-page sections, including the builder, company overview and life carousel. Preserve section spacing and borders within cards, FAQs, navigation and role details.

**Evidence:** Removed the general adjacent-section border and the three section-specific divider declarations. Build and existing test checks verify compilation and regressions; rendered review is not claimed.

## 26 November 2026 · hide Life at Cars24 scrollbar

**User request:** Hide the slider scrollbar and overflowing content at `#life-track`.

**Acceptance rule:** Clip content to the carousel viewport and hide native scrollbars across browsers while retaining native horizontal touch scrolling, arrow controls, keyboard navigation and the visible focus outline.

**Evidence:** Scoped track overflow and scrollbar CSS in `src/styles/feedback-nov25.css`; carousel runtime and slide sizing are unchanged.

## 26 November 2026 · no border below FAQ

**User request:** Remove the bottom border at the FAQ section.

**Acceptance rule:** No divider between `#enterprise-faq` and `#working-principles`. Preserve spacing and the accordion row separators.

**Evidence:** Removed the remaining `.working-principles` top border in `src/styles/feedback-nov13.css`, which drew the line below the preceding FAQ.


## 26 November 2026 · inset grey company overview

User annotation on `section#company`: “put this inside a box. the box should be grey bg”. Place the complete existing heading, company copy and About link inside one grey panel within the standard page container. Keep white section space outside the panel, responsive inner padding and the existing desktop/touch column behavior. Preserve the current copy.

## 27 November 2026 · identical About Us iceberg section on Careers

**User request:** Bring the entire About Us “Look below the surface” Flatland section, including the same animation and everything, to Careers.

**Implementation:** Replace the previous four working-principle cards at the existing `#working-principles` anchor with the complete current About Us `v2` section: approved heading/introduction/four steps, SVG iceberg/layer labels, numbered Flatland badges, pinned desktop/compact reveal choreography, Keep scrolling sticker, next-section cover, reduced-motion and short-layout static fallback. Source: `about-us-page/v2/app.js`, `content.json`, `iceberg.js`, `iceberg-scene.css` and section-specific rules from `v2.css`/`story-refinement.css`. The About Us repository is unchanged. Careers reuses its existing GSAP/ScrollTrigger module and initializes the scene after the existing Lenis controller; it does not load a second animation library. Scoped About palette/layout prevents changes to the rest of Careers. Preserve the current navigation anchor and the five distinct Careers convictions after this section.

**Acceptance:** Compare rendered desktop and compact scenes to About Us, including forward/reverse phase progress, scroll cue, final scene cover, resize, short viewport and reduced motion. Automated coverage checks pinned desktop/compact phases, idempotent initialization, disposal and complete static fallback. Browser review was blocked by an automatic approval-review failure, so animated visual parity remains unverified; source/build/test success is not rendered acceptance. This supersedes the old four-card working-principle layout requirement for this section.

## 27 November 2026 · Vite public-asset import overlay

User screenshot reports `Failed to load url /_astro/live-dither.56UUjvFN.js` and Vite's prohibition on importing public files from source. Corrected the iceberg integration to use a native module-script bridge and the same shared runtime exports. Acceptance: source loader must pass Vite's development transform without an injected public-asset import query, bridge must exist unchanged in the production output, runtime must not duplicate GSAP, failed loads must remain recoverable. Build passed; 200 tests passed; Vite development transform verified. See `docs/iceberg-port-2026-11-27.md`.

## 28 November 2026 · close the remaining local content gaps

User authorized content closure and clearer copy with philosophical impact. The local version adopts “The next CARS24 is yours to build.” with explicit AI work, an early India/global ambition and a direct builder-stories action. Programme summaries use their existing sourced data; public names align to LOANS24/VehicleInfo; the shared iceberg text matches the current About thinking object exactly. The founder wrapper becomes “A note from Vikram / On ambition, discipline and care.” without changing the attributed excerpt or signature. Remove the stale 100-founders FAQ explanation and the implied learning-tools training promise. Close with “Build something you can stand behind.” and a direct open-roles action.

Preserve all five exact Careers ambition headings and the later About-only corporate values; these are different editorial frameworks. This content pass does not change section order, visual treatment, animation or recruitment behavior. Applied wording and remaining external dependencies are recorded in `docs/content-closure-careers-2026-11-28.md`. Implementation is a reviewable local editorial choice, not stakeholder sign-off or a production release.

## 28 November 2026 · brand-name casing

User correction: write the brand as “Cars24” wherever it appears in page text, metadata and accessibility labels. Replace the all-capital spelling in authored copy; retain supplied logo artwork and other brand names. Current text occurrences were updated.

## 28 November 2026 · matching headers and responsive verification

User requests consistent About/Careers header sizing and padding, and asks that responsiveness work on both pages. Careers remains the existing baseline: 80px inner desktop height, 64px through 767px, shared 1728px bound/gutter, and existing desktop/mobile logo sizes. A source/actual-font geometry review across 320/375/414/600/601/767/768/834/1024/1440/1920px found no verified new Careers defect requiring a style change; the narrowest 320px case needs first priority in the rendered follow-up. Existing hero action stacking, full-width slider rails, long-heading wrapping, anchor focus and short-layout scene fallbacks were retained.

Evidence: `docs/responsive-review-2026-11-28.md`. Fresh build and 200 automated tests pass. The current browser attempt still requires unavailable approval, so these are source/geometry checks rather than screenshots or a device/browser pass. No speculative breakpoint, logo or header-dimension change was made on Careers; About alignment is handled in its own repository.


## 29 November 2026 · shared About/Careers direction and delegated refinements

Careers is the source of truth for shared typography and padding/gutter rhythm. About follows those roles while retaining its 100dvh frames, natural-height closing CTA and review snapshot. Careers receives the current blue iceberg treatment and the five-value presentation (artwork above title/body, no surrounding silhouette, smaller shadowed illustrations and bounded manual navigation). Preserve Careers' five exact conviction labels/copy/art identities as the existing distinct editorial framework.

Implemented in four delegated implementation groups with independent source review. Current evidence and remaining limits: `docs/careers-about-integration-2026-11-29.md`. Local live-job browsing uses the published public list/detail read fallback because existing Vercel credentials could not be accessed; local applications remain disabled and no candidate write is forwarded. No deployment or rendered acceptance is claimed.


### 2026-11-29 — FAQ position

Move Careers FAQ to third-last visible page section. Final order: five convictions → FAQ → closing CTA → site footer. Consent and transition overlays are not page sections. Preserve all other section ordering and interactions. Source order regression and build verify implementation; rendered acceptance remains open.


### 2026-11-29 — Content grows from the center

User approves the supplied five-conviction composition as the alignment reference for Careers and About. Regular editorial sections center the complete heading/content/control group vertically inside a minimum 100dvh frame, retaining each layout's horizontal alignment and typography. Content taller than the frame expands naturally instead of centering into inaccessible negative overflow. About's fixed tab frames retain internal scrolling and header/tab clearance. Hero media, animated letter/iceberg, closing scene and footer keep their distinct media/pin layouts. Screenshot supplied by the user is the target evidence, not live verification of the new CSS.


### 2026-11-29 — Bring About builder values into Careers

Add “How builders move forward” as its own Careers section after the five convictions and before FAQ. Preserve the existing ambition section; FAQ remains third-last before closing/footer. Use the current About heading, introduction, five titles/descriptions and exact local SVG artwork. Reuse Careers' compact 22–24px value title scale, spacing, center-positioned group and manual bounded carousel with keyboard/reduced-motion support. No autoplay or version controls added. New track/control IDs are independent of the convictions carousel.


### 2026-11-30 — Restore Careers heading alignment

User reiterates heading alignment was not reverted in Careers. Removed the explicit centered/staked introduction override from both the five-conviction and newly added builder-values sections. Restore Careers' editorial header: left-aligned heading in the first column, left-aligned supporting introduction in the second, collapsing to a left-aligned stack at 900px and below. Preserve the compact card titles, card artwork/copy alignment and whole-section vertical positioning. About is not changed. Source tests/build verification does not establish rendered acceptance.


### 2026-11-30 — Revert broad Careers section positioning

User reports no change after the heading alignment correction. The prior edit only changed the two values headers; the newer global main-section flex-centering/min-height:100dvh override was still present and continued moving headings throughout Careers. Removed that whole override (including its child flex-shrink/min-width rule), restoring the preceding section layouts and natural heights. Keep the existing editorial header rules, compact value titles, builder-values section and FAQ order. This supersedes the previous instruction implementation that forced all regular Careers sections into centered full-height frames. About unchanged. Rendered acceptance remains pending.


### 2026-11-30 — Four annotated Careers corrections

1. “AI is what we build with”: remove the specific one-column override on #builder #how-we-work. Heading and introduction are separate left/right columns above 900px; stack below that width.
2. Company overview: outer #company padding-block is zero. Keep the grey panel's own inset and page gutters.
3. Remove “The ambition behind the work” from the active section manifest and fragment imports. Retain its editable source/assets as unmounted history; remove its unused runtime startup.
4. “How builders move forward” uses About's semantic value-card markup, centered heading/introduction, exact artwork/copy, full viewport frame, compact titles and finite manual carousel. Both projects now load byte-identical builder-values.css so layout does not diverge through separate values/convictions CSS. The Careers carousel is About's implementation with only export/unique IDs renamed. FAQ stays third-last before closing/footer.

The supplied annotated screenshots establish the defects; tests/build/served assets verify source implementation. Live rendered acceptance remains pending. No deployment.


### 2026-11-30 — Replace company overview with About hero

User selects #company and asks for the full About hero visual/layout at viewport height; follow-up explicitly keeps the existing Careers heading and copy. Replaced the grey inset panel with a scoped middle-page About-hero instance: same desktop split / tablet stack / mobile image-first arrangement, canonical typography, exact original About poster/video and cloud/car-glint layers. Keep original company h2, both paragraphs and About Cars24 destination. Use semantic h2 and unique company-hero-video ID so the existing Careers hero remains intact. Frame is 100dvh including internal fixed-header clearance, with no negative margin overlapping the preceding builder section. Tall content stays reachable via overflow. Video controller is copied from About and retains poster until a decoded playing frame, reduced-motion stills, offscreen pause and buffering/error fallback.

This supersedes the previous #company grey-panel/padding request for this section. The new scoped stylesheet loads last. No deployment; rendered acceptance remains pending.


### 2026-11-30 — Slanted opening pixel field on desktop and tablet

User browser comment on the opening hero requests a pixel background slanted left to right, slightly sharing the left-hand text area and balancing the composition. Acceptance: at widths >=768px, shape the canvas edge to descend from left to right while keeping pixels square; bring the artwork into the headline’s vertical area, retain readable foreground copy and working links. Preserve the existing mobile composition and separate roles-page field. Evidence: user-supplied annotated localhost hero screenshot in this chat. Implemented via the canvas threshold and scoped desktop/tablet overlap in hero-copy-wrap.css. No deployment.

Verification for this adjustment: visually checked the live desktop browser, 834×1112 tablet and 390×844 mobile. Tablet headline and supporting copy use a narrower measure to keep the diagonal out of the reading path. Mobile retains the original field/layout. Production build and all 221 tests pass; git diff --check passes. Full UAT was not invoked.


### 2026-11-30 — Opening hero title, description and CTA

User supplied a recommended copy screenshot and requested the title and description update as part of incremental feedback. Acceptance: headline “Building a consumer AI company for the world”; description “Hard problems, serious scale, and the chance to shape how a billion people buy and sell cars. Sounds intense? It is.”; primary CTA “See open positions”, retaining its existing #problems destination. Preserve the secondary builder-stories link and current hero artwork/layout. Evidence: Screenshot 2026-11-30 at 3.47.34 PM.png attached in this chat. Applied locally; no deployment.


### 2026-11-30 — Founder mindset hero copy refinement

User approved the revised hero pairing and requested applying it to the staging branch. Acceptance: title “We are building a consumer AI company for the world.”; subline “Bring a founder’s mindset. Take on hard problems at serious scale. Shape how a billion people buy and sell their cars. Audacity is the only mode.”; CTA remains “See open positions” linking to #problems. This supersedes the earlier screenshot wording. Preserve existing secondary link and artwork. Exact staging branch confirmation pending because the current checkout is a review branch and multiple staging branches exist.


### 2026-11-30 — Center the opening Careers layout

User requests a centered composition with pixel artwork overflowing left and right. Acceptance: center the opening headline, supplied supporting text and primary CTA; use “Building a consumer AI company for the world.” and “10 years of work done in one. To build a $100 billion company, we hire for nerve, not comfort. Think you got it?”; CTA “See open roles”. Move “Explore Builder Stories” to a separate bottom-of-hero link into #builder. Preserve the existing #problems destination for open roles and keep pixels outside the central reading column at desktop, tablet and mobile widths. This supersedes the diagonal hero composition and previous founder-mindset copy. Scope is the opening hero; subsequent editorial sections retain their layouts. Evidence: direct user instruction in the active chat. Local implementation only; no deployment.

Follow-up: user specifies the pattern is top aligned. Anchor artwork below navigation at the top of the hero, taper its side coverage and density downward, and leave the lower hero clear.

Annotated follow-up clarifies top alignment means a full-width pixel band in the selected space above the headline, overflowing both horizontal edges. This supersedes the side-column interpretation. Reserve dedicated artwork height above centered copy so no pixels cross the headline or subtext.

Verification: production build and all 221 tests pass. Checked hero geometry at 320, 375, 390, 414, 768, 1024, 1280 and 1440px: no document horizontal overflow, and artwork ends above headline at each width. Visually reviewed desktop and mobile top-band composition. Full independent UAT was not invoked.

### 2026-11-30 — Hero subtext refinement

User browser comment on the opening hero supplies revised ambition and hiring copy. Acceptance: “We’re moving 10 years in one to build something the world hasn’t seen. We hire for nerve, not comfort. Think you’ve got it?” Keep the primary CTA “See open roles” and its #problems destination, existing title, artwork and layout. Interpreted “keep the CTSC open rules” as retaining the existing open-roles CTA. Evidence: annotated localhost:5174 browser screenshot and comment in this chat. Applied locally; no deployment. Supersedes the previous $100 billion subtext.


### 2026-11-30 — Replace AI builder carousel with Forward depth carousel

User annotations remove the standalone “Explore Builder Stories” hero link and replace the existing AI builder section with Forward’s “Builders building with Audacity” section, matching supplied screenshot and https://forward-v4.vercel.app/#careers. Source retrieved from Shakti’s `shaktiarora-cars24/Forward` repo, `forward-v4` branch, commit `e9440483587ac1f6c0f3c42c1f553e989d5ae3a8`. Preserve its 11 builder cards, source copy, monochrome portraits and depth arrangement. Initial Harshal card matches screenshot. Visible manual controls and pause are retained for accessibility, with keyboard/swipe and reduced-motion support. Keep existing standalone AI project URLs available. No deployment authorized. Supersedes the previous hero secondary CTA placement and original AI builder carousel on the homepage.

Verification: production build and all 220 tests pass after replacing obsolete homepage pixel-portrait assertions with the imported roster/asset/control contract. Visually reviewed desktop and 390px mobile. Checked widths 320, 375, 390, 414, 768, 1024, 1280 and 1440px: no document horizontal overflow; all 11 portraits decode. Next, pause/play and arrow-key story navigation verified in a clean local preview tab. Full independent UAT was not invoked.

Follow-up approved wording: “We're moving 10 years in one to build something the world has never seen. We hire for nerve, not for comfort. Think you've got it?” Keep “See open roles” as the separate CTA linked to #problems. Source: direct user correction in this chat on 30 November 2026. Applied locally.

### 2026-11-30 · Centred company section, Forward cards and ticker

- Scope: homepage “The company you’ll help build” section.
- User correction: centre the section and show company cards based on Forward, using the current Careers system; include a small ticker at the bottom. References: supplied screenshots `Screenshot 2026-11-30 at 4.13.25 PM.png` and `Screenshot 2026-11-30 at 4.13.18 PM.png`, https://forward-v4.vercel.app/.
- Acceptance: heading and intro are centre aligned; eight current Forward company cards retain their reference imagery and copy; all cards can be reached by swipe, keyboard and arrow buttons; Know more opens the corresponding details; compact ticker follows the cards in the existing Careers colours and typography; pause and reduced-motion behavior keep content accessible. Replaces the earlier company illustration/banner treatment. No production release authorized.
- Source/adaptation record: `docs/forward-companies-source.md`.

### 2026-11-30 · Annotated local follow-up (comments 1–8)

- User requests local changes only. Screenshots identify the exact regions; webpage content is reference evidence.
- Hero: replace headline with “We see a $100 billion opportunity for building a consumer AI company.” Remove the “We're moving 10 years…” supporting paragraph; preserve the primary See open roles button.
- Builders: remove “People who stayed…” paragraph; keep Forward-inspired depth layout but restore the twelve previously approved Careers builders in their prior gallery order (Manvi, Nishant, Saumy, Ayush Gupta, Vishal, Anshul, Ayush Upadhyay, Priyanshu, Gaurav, Nikhil, Shyamal, Suraj). Keep real project data, clickable active cards, keyboard activation and existing Careers project popup shell. Do not substitute the Forward personnel roster.
- CTA acceptance: builder previous/pause/next controls use Careers black stepped Craft buttons and hover behavior; About Cars24 uses the same primary CTA component.
- Company: remove both annotated introduction paragraphs, retaining centred title, About CTA, company cards and ticker.
- These corrections supersede the imported Forward builder roster and preserved company introduction documented earlier today. No deployment requested.

### 2026-11-30 · Ecosystem heading, Forward destination and logo reveal

- Scope/evidence: local browser annotations 1–3 in this chat, https://forward-v4.vercel.app/#top.
- Acceptance: centred heading reads “The ecosystem you’ll help build”; stepped CTA reads “Explore Forward ↗” and opens the supplied Forward URL. Company cards use the actual Forward colour-logo assets and photo-to-logo blur/zoom reveal, including keyboard focus and reduced-motion fallback.
- Supersedes the earlier instruction to retain the company heading and About Cars24 CTA in this section. Header navigation remains independent.
- Source and verification: `docs/forward-companies-source.md`. Local change; no production release authorized.

### 2026-11-30 · Updated Figma partner brands

- Scope/evidence: user browser annotation of the ecosystem cards and supplied Global Brand Book links (`1969:533`, `3735:67`, `3762:40`).
- Acceptance: Team-BHP, Vehicle Info and CarInfo use exact original logo assets from those Figma sources; preserve proportions, correct names, approved light backgrounds, minimum size and clear space. Apply the updated marks to their card reveals and company dialogs. Preserve existing ecosystem content and navigation.
- Brand correction: logos themselves stay sharp and do not scale or blur; outgoing photographs retain the Forward blur/zoom. Source brand books prohibit logo effects. CarInfo palette and copied-text inconsistencies must be recorded, not propagated as settled guidance.
- User explicitly requested reusable referencing and memory. Saved `docs/brand/2026-11-30/README.md`, source evidence and original assets; added a dated memory extension note. No production deployment requested.

### 2026-11-30 · Shorter hero and centred builder heading

- Latest browser comments supersede the earlier opportunity sentence: hero reads “Building a $100Bn consumer AI company” and its primary CTA reads “Join us”. Retain the existing Careers primary button and open-roles anchor destination.
- Centre “Builders building with Audacity” within the section at desktop and mobile widths. Preserve the approved builder roster, cards and project popups. Local changes only.

### 2026-11-30 · Remove builder heading, reorder problems and save Ticker

- Remove visible “Builders building with Audacity” heading and its empty heading wrapper; preserve the named builder-project region, cards, controls and popups.
- Rename the roles/problem section to “Key problems you could help us solve”. Page order must be hero → builder cards → key problems/roles → ecosystem → support. The annotation screenshot overlaps support, but the requested problems title and earlier “Find a problem to own” context identify the roles section; support retains its own purpose and title.
- Remove the company-name strip from this page. Preserve it as reusable `Ticker` in `src/components/Ticker.jsx` with scoped CSS and usage notes. Save its name/location in memory at the user's explicit request. It remains unmounted until requested again.
- Acceptance: no visible builder headline, no homepage ticker, roles precede ecosystem, and company dialogs still work. Local only.

### 2026-11-30 · Five reference value cards and new closing invitation

- User supplied the V2 five-card screenshot for “How builders move forward”. Use exact reference titles: Customer love; Builder mindset; Seek truth; Whatever we tolerate becomes our culture; Better humans. Retain outlined white cards and reference line drawings in 3+2 desktop arrangement, reflowing on smaller screens. Supersedes prior sticker carousel and slogans for this section.
- Matching original drawing source located in the saved Forward reference. Source/adaptation recorded in `docs/builder-values-reference.md`. Provide pause and reduced-motion options.
- Follow-up user annotation removes the entire “The work ahead” pixel closing and its old supporting copy. Replace with one heading, one subheading and a Careers primary CTA leading to roles. Implemented “Come build with us.” + $100Bn ambition/products/ownership supporting line + “Join us ↗”.
- Local edits only. The earlier paper-animation assessment did not authorize or implement a paper-motion change.

### 2026-11-30 · Letter stays unfolded during each section visit

- Explicit local implementation request: once the letter unfolds, keep it open during subsequent downward scrolling and reverse scrolling within the section.
- Acceptance: remove exit refolding; latch the open pose at the existing unfolding endpoint; keep handwriting/signature progressing while open even on reverse scroll; preserve the open state when returning from below. Reset folded entrance and writing only when the section is fully below the viewport (user has scrolled completely above it). Preserve section height, sticky geometry, open-sheet pose, scroll cue and phone/reduced-motion fallbacks.
- Regression coverage: `tests/paper-open-hold.test.mjs`. Local only; no deployment.


### 2026-11-30 · Life at Cars24: all collected images, complete and edge to edge

- User requests every collected image in the carousel, clear event labels, card layout consistent with the system, and no blank space inside image containers.
- Acceptance: preserve whole image compositions and aspect ratios without stretching; use a shared responsive image height and non-shrinking flex cards whose widths follow each source image. Keep media edge to edge, use existing spacing/type/control tokens, and label invitations, summaries and shared memes accurately. This supersedes the previous fixed-width `object-fit: contain` framing that created blank bands.
- Scope: 14 collected assets plus 3 existing photographs = 17 slides. Preserve the distinction between the September 2025 running photo and Vikram’s Run Circle; do not date older Founders’ Awards photos as 2026.
- Evidence: `src/sections/career-05-life.html`, `src/styles/feedback-nov25.css`, local `output/life-at-cars24/2026-11-30/all-cards-checks.json` and per-card screenshots. Local change; no deployment.

### 2026-11-30 · Keep carousels, Turbo chevrons and ecosystem hover

- Latest user correction: retain carousels, especially builder projects, instead of the foundation's static grid. Preserve the updated sharp editorial visual system and primary CTAs. Restore a manual horizontal builder carousel with all twelve approved people, visible native controls, touch/trackpad/mouse drag, keyboard navigation and project popups. Do not reintroduce pixel effects or autoplay.
- Remove the annotated supporting paragraph below “Key problems you could help us solve”.
- Use exact Turbo UI chevrons consistently for builder, company, roles and life navigation and shared role/project/programme popup navigation. Maintain visible focus, disabled states, 48px targets and hover feedback.
- Preserve ecosystem photo-to-logo hover/focus, explicitly including Cars24, Loans24, Insure24. Restore only this scoped motion exception; reduced motion swaps instantly. Do not flatten the photo/logo layers or replace their source assets.
- Foundation proposal's static-grid and no-hover rules are superseded for these surfaces. Local changes only.

### 2026-11-30 · Overall design, Iceberg removal and UAT loop

- User goal: “Remove the Iceberg model, set a loop, run UAT agent, and use UI/UX Pro Max. The overall design.”
- Remove the Iceberg section from the active homepage and its active style imports; keep historical source available. Retarget How we work to the actual remaining values section so the navigation remains useful.
- Run independent visual/responsive, UX-copy and brief-compliance UAT using the repository workflow and apply verified fixes iteratively. Apply UI/UX Pro Max guidance within the existing CARS24/Turbo editorial system. The meaning of “set a loop” is pending the user's clarification (carousel wrapping, iterative UAT fixes, or both).
- Preserve current local scope and deployment restrictions. No deployment authorized.

### 2026-11-30 · Confirmed both kinds of loop

- User explicitly answered “Both: looping carousels and UAT fixes”. This supersedes bounded endpoint controls for the active carousels.
- Acceptance: builders, roles, ecosystem and life rails wrap last→first on Next and first→last on Previous/arrow keys; Home/End remain explicit endpoints. Physical-boundary stepping must handle duplicate clamped positions when multiple cards share the final viewport. Disable controls when content does not overflow.
- Shared role/project/programme popup controls and deliberate swipe/drag gestures wrap with one active accessible slide, correct selected URLs and opener focus on dismissal. A zero/single-item collection stays stable.
- Native landing touch owns ordinary panning, vertical reading and pinch. Only deliberate outward swipes beginning at a physical edge wrap; cancelled, vertical or multi-touch gestures do not. No autoplay added.
- Continue independent UAT review→fix→recheck until no material verified defects remain. Local only; no deployment.

### Card design authority · 30 November 2026

- Scope: repeated Careers cards and their typography.
- User correction: “Other than the typography and color tokens (those need to be Cars24), the rest should be inspired from the forward pages.”
- Acceptance: inspect actual Turbo card/font sources; use Geist and named CARS24 colour/type roles. Use Forward composition for rounded shells, shadows, portrait/media treatment, spacing and care/value anatomy. This supersedes the earlier square/no-shadow card direction. Retain approved content, exact partner logos, looping manual navigation, Turbo chevrons, popup access and ecosystem hover effects.
- Evidence: `docs/design-system/forward-card-system.md`, `src/styles/forward-card-system.css`; local browser and build/test verification. No deployment requested.

### Builder carousel identity · 30 November 2026

- User correction: remove the repetitive top department label and the designation beside the name; focus on the builder's name in CARS24 blue.
- Acceptance: all twelve carousel cards show project summary, builder name only and portrait. No department eyebrow or name/designation suffix. Keep full project popup content and all carousel interactions intact.
- Evidence: `src/sections/career-01-invitation.html` and the scoped name style in `src/styles/forward-card-system.css`. Local only.

### 2026-11-30 · Full-bleed builder portraits and side chevrons

- **Scope:** Builder carousel and every active page carousel (builders, companies, open roles, Life at Cars24); existing popup arrows retain side navigation.
- **User correction:** Follow Ramp’s clean full-bleed builder-card composition. Work descriptions are subtle body copy on the portrait, without heading-size taglines or separate text/photo blocks. Recreate every current builder portrait in Higgsfield: standing full-length with arms crossed, a CARS24 T-shirt and a very subtle gray background.
- **Acceptance:** Center the active builder card with sharp focus. Neighboring cards remain slightly blurred on both sides, including the first/last story. Place previous/next chevrons at the left/right midpoint over the carousel, above the cards in stacking order, throughout the page. Preserve keyboard, drag/swipe, project popup and source links.
- **Evidence:** Current chat request; public reference https://ramp.com/careers/ viewed 30 November; twelve Higgsfield generations and asset mappings in `docs/builder-studio-2026-11-30.md`. Local browser checks at 1280px and 390px: centered card within 0.2px; mobile document width 390px; side controls 48×48; builder wraparound/keyboard and popup, company/Life/role arrows verified. Touch gestures retain native horizontal scrolling; physical-device touch behavior has not been tested. No production deployment requested.

### 2026-11-30 · Builder card depth hierarchy

- **Scope:** Builder portrait carousel, desktop and mobile.
- **User correction:** The focused card should be the largest and frontmost. Immediate neighbors are slightly smaller, with each farther tier smaller again, creating a clear depth hierarchy.
- **Acceptance:** Scale tiers 100%, 88%, 76%, 66%; stacking order follows the same hierarchy. Preserve centered snapping, full-body framing, neighbor blur and overlapping side chevrons. Verify on mobile.
- **Evidence:** Current chat request; browser verification at 1280px desktop, 390px and 320px mobile. Mobile document width matches viewport; focus stays centered within 0.3px; keyboard last-to-first wrapping and mobile next-arrow navigation verified. Physical-device touch verification remains open. No deployment performed.

### 2026-11-30 · Builder elevation shadows

- **Scope:** Builder portrait carousel depth tiers.
- **User correction:** Emphasize elevation with the strongest shadow on the focused card, a lighter shadow on immediate neighbors and minimal/no shadow on distant cards. User confirmed “Shadows जोड़ें” after clarification of the dictated closing line.
- **Acceptance:** Center shadow is strongest; next two tiers reduce progressively; outer tier has no shadow. Leave vertical paint clearance and retain the depth hierarchy on mobile.
- **Evidence:** Current browser annotation on Manvi’s portrait and explicit confirmation in the current chat. No deployment requested.

### 2026-11-30 · GSAP motion, progressive blur and shared carousel language

- **Scope:** Builders, Key problems and Life at CARS24 rails; roles and ecosystem section CTA placement.
- **User correction:** Use GSAP for extremely smooth user-controlled carousel movement. Scale, elevation and blur should change continuously during scrolling; outer-edge blur should be much stronger than the immediate neighbors. Improve spacing and stack builder cards behind the center.
- **Builder acceptance:** Work/product description first, builder name below. Both centered. The intermediate squarer-card request is superseded by the later annotation requesting increased height so the full portrait fills the card width. Final builder cards retain the wider desktop size and 2:3 proportions; photos remain full body. Center card dominates; side cards overlap behind it.
- **Problem-card acceptance:** Center section title and wrap/center all category filters below it. Move View all roles below the carousel. Card focus is dead center with the same smooth depth/blur behavior. Remove the official designation from the landing card face and use Learn more. Keep official titles in accessible card labels, full listings and role details.
- **Ecosystem acceptance:** Heading → company cards → centered Explore Forward CTA. Remove the visible “1 of 8 companies” counter; its live status remains available to assistive technology. Existing source/CTA destinations remain intact.
- **Life acceptance:** Smaller near-square cards using the same GSAP depth language, with around 3–5 visible desktop cards (five observed at 1280px, including edge previews). Remove 01/02 numbering. Keep captions and original photo proportions; mobile shows the center card plus side previews.
- **Evidence:** Current chat requests and browser annotations. Browser checks: GSAP reports intermediate, non-integer scales while scroll is animating; outer blur increases from ~2px at the first neighbor to ~7.5px at the second and ~16px at the outer tier. Builder/problem/Life centers are within 0.3px at 390px; page width equals viewport at 390px and 320px. Role filtering produces the expected empty state and restores cards; Learn more opens the existing detail popup. Life has 17 original slides and no numbered caption labels. Build and all 227 tests pass, including shared-controller wrapping, filter rebuild, single/empty collections and reduced-motion navigation. Physical-device touch performance is not measured; native touch/trackpad panning is preserved. No deployment performed.

### 2026-11-30 · Bold compact hero with subtle strata pattern

- **Scope:** Opening “Building a $100Bn consumer AI company” hero only.
- **User correction:** Use the supplied Variant community screenshot’s fine horizontal wave/strata pattern very subtly behind the headline. Reduce hero padding. Apply UI/UX Pro Max and a Typography Agent to make the headline extremely bold and prominent.
- **Acceptance:** Preserve existing Geist and CARS24 blue; hero weight 850, significantly larger display type, centered copy, compact spacing and intact Join us destination. The decorative background remains faint, static and non-interactive. The later hero styles must override inherited header/stage/inner spacing and the global heading weight without changing other section typography.
- **Evidence:** User-supplied screenshot in the current chat; https://variant.com/community redirected to sign-in on inspection, so the supplied screenshot is the visual source. UI/UX Pro Max typography/contrast searches and independent Typography Agent review informed the existing-font treatment. Browser checks: weight 850 verified; desktop 1280px uses 107.52px type and a 462.9px total hero; 768px uses 64.5px; 390px uses 39px; 320px uses 32px. Two headline lines at desktop/tablet and three on mobile. No document overflow at any tested width. Emulated viewport settings cleared after checks. No deployment performed.


### 2026-11-30 · Landscape handwritten founder note and restored paper opening

- User reference: screenshot `Screenshot 2026-11-30 at 6.59.25 PM.png`; request for landscape paper, handwritten typography, Higgsfield paper texture and the earlier paper-opening animation. This supersedes the static typeset-letter foundation for this section.
- Acceptance: a landscape sheet on desktop; tactile paper surface generated with Higgsfield; readable handwritten body; unchanged attributed excerpt and typeset signature; restore the existing opening/open-hold controller. Phones and reduced motion retain complete readable HTML. Local evaluation only.
- Evidence: `docs/landscape-letter-2026-11-30.md`; rendered desktop at 1280×720; 390×844 responsive dimensions with no horizontal overflow; reduced-motion canvas hidden and DOM opacity 1; reverse scrolling retained open pose. Build and all 229 tests passed.


### 2026-11-30 · Centered founder note and larger handwriting

- User browser annotations: remove “On ambition, discipline and care.”; rename heading exactly “A note from our founder”; enlarge and rebalance body and signature. Explicit request: center-align the section.
- Acceptance: centered heading and paper composition; no subtitle; handwritten paragraphs remain left-aligned for reading with a larger right-aligned signature; use paper-relative type sizing and tighter leading so ink fills the sheet. Center the complete ink group vertically in both canvas and HTML without clipping. Preserve paper-opening/open-hold behavior and exact excerpt.
- Evidence: local browser rendered centered heading and landscape paper, body approximately 37.7px and signature 58.4px after canvas fit at 1082px viewport; all text and signature inside paper. Phone 390px: no horizontal overflow, centered heading, 25px body and 42px signature. Build and 229 tests passed. No deployment.


### 2026-11-30 · More negative space inside founder paper

- Latest user correction supersedes the previous larger type balance: typography feels extremely big; create negative space within the paper.
- Acceptance: retain centered section and existing copy/motion; reduce handwritten body and signature, widen paper insets and preserve vertical centering. Body now 3.2% of sheet width (25–35px), signature 5% (36–52px); insets 7.5% (32–80px). Phone body 24px, signature 38px with 40px vertical/28px horizontal insets.
- Evidence: rendered local desktop sheet 611.4px high, body 29.35px, signature 45.86px, padding 68.78px, natural fit scale 1.000 and ink bottom 517.3px. All paragraphs/signature fit with visible space above and below. Build and all 229 tests passed. Local only.


### 2026-11-30 · Roles Skill and problem-first role cards

- **Scope:** All seven public openings, homepage role cards and careers listing; shared editorial headings in role details.
- **User correction:** Make a reusable skill named “Roles Skill”; apply the learning to all role cards. The latest section title is exactly “Problems you could work on”, superseding “Choose your problem”. Make headlines more descriptive than the initial three examples.
- **Acceptance:** Specific problem/outcome headline → short, concrete supporting sentence → “View role details”. Keep each role grounded in its own responsibilities; distinguish dealer sourcing from dealer auctions, site inspections from technical evidence review, and buyer lead conversion from purchase completion. Preserve official titles in accessible names, listings and details, and retain source facts and application flows. This supersedes the earlier homepage “Learn more” action.
- **Evidence:** Current chat, supplied comparison screenshot and current public Darwinbox API descriptions checked on 30 November 2026. See `docs/roles-skill-2026-11-30.md` for mapping and validation. Installed skill and repository copy are aligned. Local implementation; deployment was not requested.


### 2026-11-30 · Remove “Come build with us” section

- **Scope:** Homepage closing section.
- **User correction:** Remove the “Come build with us” section. This supersedes the earlier request to add that closing.
- **Acceptance:** Remove the complete closing heading, supporting copy and Join us CTA from the active page. FAQ flows directly into the existing footer.
- **Evidence:** Current chat; removed `career-10-closing.html` from `src/sections.json` and the active fragment imports in `src/page-sections.js`; updated existing page-order checks.

### 2026-11-30 · Restore the Forward values reference in Careers

- Scope: user linked `https://forward-v4.vercel.app/#careers` and supplied the 7.43.24 PM screenshot of “How builders move forward”. Update this five-card section in Careers.
- Acceptance: retain the screenshot heading, exact five value titles, outlined rounded white cards, three-plus-two desktop layout and responsive reflow. Show the original line drawings with live animation and pointer response. Keep a working pause/play control and a static reduced-motion composition.
- Evidence: live reference inspected; implementation/provenance recorded in `docs/builder-values-reference.md`. Rendered 320, 375, 390, 414, 768, 1024, 1280 and 1440px without overflow or heading clipping. Browser pause click and Space-key resume verified. Automated lifecycle regression in `tests/builder-value-art.test.mjs`. No deployment.


### 2026-11-30 · Builder carousel padding and card spacing

- **Scope:** Builder portrait carousel beneath the opening hero.
- **User correction:** Increase padding and clean up spacing so cards are better spaced out; supplied browser annotation identifies the builder rail.
- **Acceptance:** Clear space between adjacent portraits; increase rail vertical padding and caption insets while preserving tall portraits, centered copy, GSAP depth/blur, side chevrons and existing project dialogs. Keep the spacing responsive.
- **Evidence:** Browser measurement showed adjacent cards overlapping by roughly 47px at 1082px. Removed the builder-only inward overlap factor, increased rail gap to 32–64px (24px on phones), vertical rail padding to 80px (48px on phones), and caption padding to 32px (24px on phones).
- **Validation:** Build and all 230 tests passed. Browser checks at 320, 375, 414, 768, 1024, 1280 and 1440px found no page overflow or caption overflow; visible adjacent-card gaps are 24px on phones and 32–58px at the tested wider sizes. Next control advanced to Builder 2 of 12. Local preview only.

## 30 November 2026 · builder torso and color reveal

**User correction:** Builder carousel cards should show only the upper torso. Use Higgsfield to correct backgrounds to a very light vertical top-to-bottom gradient, and reveal color from black and white on hover.

**Acceptance rule:** Show head and upper torso with crossed arms; crop out legs and feet. Start portrait/background monochrome. Reveal the portrait color and subtle near-white-to-pale-blue studio background on hover and keyboard focus. Preserve readable work/name copy and existing story destinations. Disable the color transition for reduced motion.

**Evidence:** `src/styles/builder-studio.css`, `src/sections/career-01-invitation.html`; desktop monochrome/color and 390px mobile captures in `output/builder-gradient-2026-11-30/`. This supersedes the earlier full-body presentation.

### 2026-11-30 · Benefits section heading

- **Scope:** Support/benefits section heading.
- **User correction:** Replace “We take care of our own” with “How we take care of you”.
- **Acceptance:** Display “How we take care of you” as the section heading.
- **Evidence:** Current chat; `src/sections/career-04-support.html`; existing heading assertion updated in `tests/support-reel.test.mjs`.

## 2026-11-30 — Approved Vikram founder note

User supplied the final four-paragraph note beginning “Our ambition is to build a $100 billion consumer AI company.” Acceptance: use the supplied wording and paragraph breaks exactly, closing “Audacity is the only moat.” and the signature “Vikram Chopra”. Replace the previous excerpt in the Careers founder section; retain its paper presentation. Update the accessible article label to describe the new note. Evidence: direct user instruction in this chat. Applied locally; no deployment requested.


### 2026-11-30 · Founder-note readability UAT

- **User request:** Run the UAT agent on the latest local version and fix issues, especially Vikram’s updated note on desktop and mobile.
- **Acceptance:** Preserve the approved four paragraphs and Vikram Chopra signature. Keep the paper treatment, readable handwritten body, complete ink within paper and a single-line signature on compact phones. Preserve desktop paper opening where the viewport supports comfortable reading.
- **Verified fixes:** Tablet canvas shrank 25px handwriting to about 19.9px with a large heading-to-paper gap. Use natural-height HTML through 1023px and for landscape heights up to 740px. Phone 320px signature wrapped onto two lines; use responsive 28–38px signature and nowrap. Preserve the 24px static body. Update obsolete portrait text-fitting fixtures to landscape geometry.
- **Evidence:** Independent visual, UX-copy and brief-compliance reviews and rechecks; docs/uat/2026-11-30-founder-note/report.md, viewport-matrix.json and before/after screenshots. All 233 tests and build pass. Browser emulation only; no deployment.


### 2026-11-30 · Ten annotated page corrections

Source: ten user-authored browser comments and annotated screenshots in this chat. Local implementation only; no production release requested.

1. **Opening:** Increase the hero height so its patterned background extends behind the builder cards. Retain the supplied Variant-inspired strata reference; add slight hover motion and keep reduced motion static. Supersedes the previous compact, motionless pattern direction.
2. **Builders:** Show upper torsos and prevent work/name text from ever covering a head. Use separate caption/photo layout rows with contained image painting, rather than an overlay.
3. **Problems:** Preserve distinct no-openings, no-matches and recruitment-service error states. Left-align their content/retry with the listing destination, now labelled “View problems”. Retry must recover after a service failure.
4. **Ecosystem:** Hide Previous at the physical first position and Next at the physical last position. Stop at the ends; this supersedes looping for this rail only. All cards stretch to the tallest content without an arbitrary fixed body height.
5. **Benefits:** Apply the earlier six-item, image-free grid direction and exact supplied copy; keep “How we take care of you”. Recovered source details are in docs/life-galleries-2026-11-30.md. Use consistent insets, fine rules and title/body spacing.
6. **Life:** Center “Life at Cars24”, remove section subtext, and apply the earlier Thriving / Wellbeing / Diversity, Inclusivity & Equity card-to-gallery direction. Use only supported stories and truthful image context; document missing topics rather than substituting unrelated photos.
7. **Founder:** Cap paper width at 840px, retain negative space and the gray surround, and preserve the exact approved note/signature. Remove the inherited negative bottom margin that covered the next heading.
8. **Values:** Restore the Forward drawing animations and original hover cursors/tags. Retain Cars24 blue, soften borders, preserve pause/keyboard and reduced-motion behavior.
9. **FAQ:** Desktop left heading stays sticky; questions stack in the right column. Scroll selects the relevant answer until explicit interaction switches to exclusive manual selection. Phones stack heading above questions.
10. **Footer:** Restore main’s footer reveal, retain the large cropped monogram and legal links, and ensure the title remains below the fixed navigation at true document end.

Evidence: docs/uat/2026-11-30-annotations/. The independent visual, copy and brief reviewers checked source and screenshots; the coordinator owned browser interaction and fixes. Browser emulation does not establish physical-device or screen-reader acceptance.

### 2026-12-01 · Field interaction and compact section refinements

Source: ten direct user browser comments and annotated images in this chat, including the Journal of Field Conditions reference.

1. Hero: use real cursor-local strata perturbation with radius and entropy properties, rather than ambient translation. Defaults from the supplied reference: 60px / 0.10. Show the discreet properties on hover/focus; reduced motion stays static.
2. Builder cards: match the light-blue image/card surface so the rounded and caption/photo boundaries do not expose a white seam. Preserve separate caption/photo rows and torso crop.
3. Problems: light-gray section, left-aligned title and categories, light underline on each category. Landing cards say “View problem”. Move “View problems” from the bottom into the title row, right-aligned on wider screens; compact phones stack the action.
4. Ecosystem: heading exactly “The Ecosystem”; reduce card insets.
5. Reduce the empty gap before Know more and shrink every ecosystem card consistently. Retain equal content-driven height and aligned actions.
6. Remove Explore Forward from this section. Source attribution remains in project documents.
7. Life overview: equal fixed-height images with cover cropping, superseding the prior full-composition overview direction. Use Higgsfield for the Inclusion image. Popup imagery continues to preserve full composition. Generated editorial imagery is labelled, without implying an actual employee event or new policy.
8. Founder: bring the opening sheet closer to its title and move Keep scrolling onto the lower-left paper clearance. Preserve approved copy, signature, 840px cap, gray surround and opening/open-hold behavior.
9. Remove the visible Pause artwork CTA; this supersedes the earlier visible-pause requirement. Retain reduced-motion, hidden-tab and offscreen stopping.
10. Retain the Forward hover phrases in black, with the original value-specific cursor interactions.

Verified UAT fix, not an inferred preference: compact-phone problem arrows crossed the active card text. Navigation now occupies a separate row through 600px. At 320px, the navigation begins 16px below the active card. Evidence and the complete acceptance matrix: docs/uat/2026-12-01-refinements/.

### 2026-12-01 · Latest local desktop/mobile UAT

- **Request:** Run UAT and fix remaining layout/interaction issues, especially hero hover, builder cards and Vikram’s note.
- **Acceptance:** Preserve the approved note, torso composition and visual overlap while keeping hero and carousel interactions reachable; recheck desktop/mobile and reduced-motion transitions.
- **Verified fixes:** Transparent builder wrappers blocked Join us and lower hero hover; they now pass pointer events through while cards/controls remain interactive. Legacy service-error styling repeated a second paragraph; only the empty panel is visible. Role action names, Inclusion image disclosure and generic gallery-failure wording were corrected for accessibility and accuracy.
- **Evidence:** `docs/uat/2026-12-01-latest-uat/report.md`, all 12 portrait captures, settled desktop/phone note captures, computed accessibility-tree inspection and route/interaction checks. Local only; no deployment.

### 2026-12-01 · Left-anchored problem rail

- **Source:** User browser annotation on Problems you could work on after the latest local UAT.
- **Acceptance:** First card anchors to the left section gutter; narrower cards with 12–16px gaps; no progressive blur; equal content-driven height based on the longest visible brief. Chevron availability follows physical scroll position. This supersedes the centered, looping depth treatment for problem cards only.
- **Implementation:** 320px maximum card width (viewport minus 40px on narrow phones), 16px gaps, stretch-aligned natural height, bounded native horizontal scrolling. Previous hidden at start; Next hidden at end; filtering resets to left. Builder portrait treatment is unchanged.
- **Verification:** Desktop and 390px browser captures in `docs/uat/2026-12-01-latest-uat/problem-rail/`; seven originals, no clones, no blur, equal 299px measured heights at checked widths. End navigation, category empty state and reset checked. `tests/problem-navigation.test.mjs` covers boundaries/reset/all-fit controls. All 244 tests, build and diff check pass. Local only.

### 2026-12-01 · Life popup padding and radius

- **Source:** User annotation on the Thriving gallery: “The padding and the rounded radius.”
- **Interpretation applied:** Replace flush image/square reading-card edges with a consistent inner inset and rounded card. Keep photo and caption aligned and preserve the complete image composition.
- **Implementation:** Outer radius 24px and inset 24px on desktop; outer radius 20px and inset 16px on phones. Image radius 16px/12px. Shared image/text edges, with 24px/20px separation before caption. Applies to all Life galleries, scoped away from job and builder dialogs.
- **Evidence:** `docs/uat/2026-12-01-latest-uat/life-popup-spacing/desktop.jpg` and `mobile.jpg`; computed padding/radius checked. Phone reading width and scroll width both 326px, with no horizontal content overflow. Local only.

### 2026-12-01 · Life gallery chevron motion

- **Source:** User annotation: clicking a gallery chevron should animate the cards as they scroll.
- **Acceptance:** Previous/Next slides smoothly between Life stories. Opening and width-driven repositioning stay instant; reduced motion stays instant. Preserve selected-story semantics during intermediate frames.
- **Implementation:** Life galleries opt into smooth scrolling through the shared popup carousel. Height changes from newly loaded photos no longer cancel the horizontal animation; width changes still realign. Other popup types retain their existing navigation behavior.
- **Evidence:** Actual browser scroll events recorded multiple intermediate positions on desktop (0→940) and phone (336→672, 49 events). Reduced-motion Previous immediately returned to story 2 at scroll 336. Desktop samples saved in `docs/uat/2026-12-01-latest-uat/life-popup-spacing/scroll-samples-desktop.json`. Added destination/reduced-motion regression coverage in `tests/role-carousel.test.mjs`. Local only.

### 2026-12-01 · FAQ, founder transition, values heading and overview badge

- **Source:** User browser annotations: equal question top padding open/collapsed; center Keep scrolling below paper; reduce negative space before values; rename the values heading (interpreted as “Our values”); remove the Illustrative image overview tag.
- **Acceptance:** FAQ question top inset stays 24px in either state, including the first item. Cue sits centered 16px below the animated paper, outside its ink, with space reserved on shorter desktops. Tighten the founder pin’s trailing space and use 48px top padding for the following section. Heading is “Our values”. No visible illustration badge on the Life overview.
- **Implementation:** Removed inherited first-question zero inset. Founder pin height follows content with 80px cue clearance, compact 56px cue centered under paper, and responsive stage space reserved. Exact approved note remains unchanged. The overview image description stays available to accessibility tools and the existing gallery credit remains; only the visible overview badge is removed.
- **Evidence:** `docs/uat/2026-12-01-latest-uat/final-spacing/`. At 1280×800 the cue begins 16px below paper and ends at 778px, inside the viewport. FAQ computed closed/open/neighbor top padding all 24px. At 390px the overview description is visually hidden at 1×1px and the static letter remains readable. These directions supersede the earlier lower-left/on-paper cue and earlier visible overview-badge requirement. Local only.

### 2026-12-01 · Mobile UAT, final problem controls and Life dates

- **Source:** User requests desktop/mobile UAT and consistent mobile padding, slightly stronger hero hover, chevrons over the problem cards, less bottom/builder spacing, one clean tab underline with selected blue, and no dates in the Thriving popup.
- **Acceptance:** Overlay bounded problem arrows with text clearance; continuous department baseline (one horizontal row on phones); reduced builder and problem trailing padding. Hero remains cursor-local but responds slightly more visibly. Suppress the date row for all Thriving stories; other galleries keep their date treatment.
- **Implementation:** Problem card side insets 28px clear edge arrows, 16px gaps remain; builder rail/section bottom insets 24px, problems bottom 40px. Hero entropy .16 with radius 60. Thriving presentation omits date rows without deleting source dates. New directions supersede the earlier separate problem-control row and disconnected per-tab underlines.
- **Evidence:** `docs/uat/2026-12-01-final-pass/report.md`, ten-size matrix, settled founder images, FAQ measurements and current gallery/hero captures. Source-reviewed keyboard all-fit fallback and gallery height/width resizing have regression checks. Local only; no deployment.

### 2026-12-01 · Rigorous mobile polish goal and GSAP arrivals

- **Source:** Explicit request to set a goal, activate sub-agents and make padding, spacing, typography and carousel handling consistent across mobile devices. Follow-up asks for subtle GSAP motion across headings/header/carousels, a more visible hero field and Ecosystem-like grayscale Life images with color on hover/focus.
- **Acceptance:** Verify real phone layouts, standardize equivalent reading roles and introduction gaps, retain functional inset differences and approved copy, preserve navigation/gesture/reduced-motion behavior and reconcile independent reviews before readiness.
- **Implementation:** One shared heading/content gap instead of compounded Ecosystem paint padding; FAQ introduction 24px; handheld standard card copy 16px/24px; static founder heading uses shared hierarchy with 48px section padding; values cards use 24px phone insets. Role actions wrap under enlarged text. Values permit pinch zoom and Inclusion’s accessible name matches its visible action. GSAP finite reveals animate inner content without changing carousel roots; header has a small entrance/shadow. Hero entropy .28/radius60 supersedes the earlier .10/.16 settings. Life overview grayscale becomes color on fine-pointer hover or keyboard focus; popup photos stay full-color and reduced motion remains static/instant.
- **Evidence:** `docs/uat/2026-12-01-mobile-polish/report.md`, independent acceptance record, 13-size matrix, all twelve 320px builder captures, before/after role-action enlargement, grayscale/hover captures and motion/reduced-motion checks. 249 tests, build and diff checks pass. Browser emulation only; physical-device/native swipe validation remains a stated limit. No deployment.

## 1 December 2026 · Ecosystem brand backgrounds approved

- **Scope:** Vehicle Info, CarInfo and Team-BHP ecosystem logo panels and corresponding company dialogs.
- **User direction:** Vehicle Info brand blue with white lettering, CarInfo teal with the white logo, Team-BHP red with the white logo. User reviewed the three images and instructed “So let's update these.”
- **Acceptance rule:** Use the approved treatments; retain the Vehicle Info coloured symbol from the supplied blue-background variant. Preserve logo proportions and the original Team-BHP tachometer, lettering and tagline. Keep the existing photo-to-logo interaction.
- **Evidence:** [Approved previews and source notes](../brand/2026-12-01-review/README.md). Team-BHP red #D71920 was proposed and accepted in this review; a dedicated red-background guideline remains unavailable.

### 2026-12-01 · Left titles, founder field and builder viewport density

- **Source:** Direct user feedback in this chat: left-align The Ecosystem and Life at Cars24, retain the rest; add the hero line pattern, perturbation and system entropy over the founder gray background without clashing with the note opening. Follow-up: about five builder cards visible on desktop/tablet; on mobile one centered card and half of each adjacent card.
- **Acceptance:** Both titles follow their section’s left content edge at all widths. The founder surround reuses the original strata geometry and bounded pointer response with static reduced-motion/touch rendering. Keep paper animation, text and cue above the decorative layer; no interception of scrolling or controls. At widths 768px and above, show five builder portraits; below 768px show the centered-card/two-half-neighbor composition. Preserve all 12 builders, torso crop and accessible carousel controls.
- **Implementation:** Shared field renderer mounted on the existing sticky founder pin; passive canvas and SVG fallback behind content, radius 60px / entropy .16. Scoped heading alignment and builder width/gap/caption rules in the December refinement stylesheet.
- **Evidence:** `docs/uat/2026-12-01-founder-field/` contains independent visual, UX-copy and brief-compliance reviews plus coordinated validation. This direction supersedes the large three-card desktop builder viewport. Local review only.


### 2026-12-01 · Builder viewport correction during UAT

- **Source:** User reviewed the five-full-card version and requested “3 cards and half of the 4th and 5th card on the left and right,” plus padding/spacing checks.
- **Acceptance:** Desktop/tablet show three complete cards and half of the two outer neighbors. This supersedes five complete cards in the immediately preceding entry. Mobile retains one centered card and half of both neighbors. Check caption/photo spacing, outer rail padding and hero-to-card separation after resizing.
- **Implementation:** Desktop/tablet width uses `(100vw - 64px) / 3.52` with a 16px gap, accounting for the existing depth shift. Mobile width is unchanged.
- **Evidence:** `docs/uat/2026-12-01-founder-field/` final visual recheck.

### 2026-12-01 · Compact hero and smooth portrait regeneration

- **Source:** User requests less top spacing in the hero, less space above people’s heads, shorter cards and full image regeneration through Higgsfield for a smooth background.
- **Acceptance:** Opening height follows its content instead of a tall minimum stage. Keep a clear compact gap after Join us, shorter caption/photo areas and tightly framed upper-body portraits. Regenerate all 12 image assets with identity references, one smooth pale-blue background and consistent framing; preserve person/story mapping. Desktop/tablet and mobile visibility rules from the immediately preceding correction still apply.
- **Implementation/evidence:** `src/styles/december-refinements.css`, new `-smooth-v4.webp` portrait series, `docs/builder-smooth-2026-12-01.md` and final visual recheck under `docs/uat/2026-12-01-founder-field/`. Generated portraits remain AI recreations; no release authorized by this correction.

### 2026-12-01 · Full-width benefits grid and transition spacing

- **Source:** User browser annotation on How we take care of you: extend the grid edge to edge, align Own a piece of Forward correctly and correct the bottom padding relative to surrounding sections; invoke UAT.
- **Acceptance:** Grid rules reach both viewport edges while the first column’s text aligns with the section heading gutter. Preserve the six approved benefits and responsive three/two/one-column layout. Use a single shared section gap between the grid bottom and Life at Cars24, avoiding doubled trailing/leading padding.
- **Implementation:** Grid moved outside the constrained heading container; breakpoint-aware edge cell insets preserve text gutters. Support trailing and Life leading padding each use half the shared section spacing token.
- **Evidence:** Independent visual, copy and compliance rechecks in `docs/uat/2026-12-01-founder-field/`; local only.

### 2026-12-01 · Exact founder-note replacement

- **Source:** User supplied a new four-paragraph founder note and instructed “Update this write-up exactly,” retaining Vikram’s signature.
- **Acceptance:** Preserve the supplied capitalization, numbers and wording, including “Our Mission,” “$100Bn,” “10 quarters,” and the final phrase “audacity is the only mode.” Do not editorially substitute “moat” for “mode.” Keep the four paragraph breaks and Vikram Chopra’s existing signature below them.
- **Implementation:** Replaced only the four `data-paper-paragraph` contents in `src/sections/career-06-letter.html`. Both the handwritten canvas texture and readable HTML fallback use this source. This supersedes the earlier approved note content referenced in prior UAT reports.


### 2026-12-01 · Builder FAQ definition

- **Source:** User supplied replacement copy for “What is a builder?” with an annotated FAQ screenshot.
- **Scope:** FAQ item 02 only.
- **Acceptance:** Preserve the supplied two paragraphs, bold opening sentence, “org first engineering mindset,” designer/engineer examples, hub staff and ground operations, HRBP, fungible skills and systems that prevent recurring problems.
- **Evidence:** `src/sections/02-09-faq.html`, panel `faq-panel-1`.

### 2026-12-01 · Compassionate Policy financial assistance

- **Source:** Direct user correction with the Compassionate Policy screenshot: this is a financial-assistance fund, not a leave policy; it provides grants and salary advances for medical needs, accidents, losses and weddings. User requested synthesized copy.
- **Scope:** Compassionate Policy card in “How we take care of you”.
- **Acceptance:** Describe the fund and both forms of financial assistance, covering all four supplied circumstances. Retain the card title and existing grid layout; do not introduce leave entitlements or unprovided eligibility rules.
- **Implementation:** “A financial-assistance fund offering grants and salary advances for medical needs, accidents, losses and weddings.”
- **Evidence:** `src/sections/career-04-support.html`. This correction supersedes the earlier exact-copy requirement for this card’s description.


### 2026-12-01 · FAQ consolidation, document reader and Frontier direction

- **Source:** Current FAQ planning/review chat and the user-supplied Frontier URL.
- **Scope:** Future FAQ content, bot memory and document reader. Documentation only in this task; no application copy replaced.
- **Acceptance:** Fold reporting into Flatland; merge company/individual growth; explain becoming a builder across functions including hub/ground staff; preserve transition/aspiration qualifiers. Cover the ownership ecosystem, digital/physical growth cycle, first principles and concrete consumer AI. Show “Fuel your curiosity” on source hover/focus; exact section on every popup open; free scroll and Back to linked section; scrollable section tags. All three source PDFs may be public. Include Frontier as a builder-work reference on the careers page. Do not publish uncertain transcript figures or invent hiring/location policies.
- **Evidence:** `docs/faq/faq-review-draft.md`, `docs/faq/memory/`, `docs/faq/frontier-integration.md`; initial plan addendum. Ten proposed page questions and wording remain for review; Frontier placement is proposed.


### 1 December 2026 · Founder paper and line-field labels

- Scope: desktop founder letter and the hero/founder interactive line backgrounds.
- User correction: desktop must show the same warm paper texture as smaller viewports while retaining the paper animation. Remove the perturbation radius and system entropy hover overlay from both line fields.
- Acceptance: the animated desktop sheet retains its ivory texture through folding and opening; line movement remains interactive, with no diagnostic labels rendered.
- Evidence: `src/runtime/paper-letter-scene.js`, `src/runtime/hero-strata-field.js`, `src/styles/hero-strata-field.css`; local browser comparison of the HTML fallback and desktop WebGL scene.


### 1 December 2026 · Responsive Life at Cars24 cards

- Scope: the three Life at Cars24 overview cards.
- User correction: show three cards with no chevrons when space permits; smaller viewports use a horizontal carousel with a partial neighboring card and chevrons.
- Acceptance: desktop retains three columns; tablet shows approximately 2.5 cards when space permits, phones show one card and part of the next; controls appear only with horizontal overflow. Touch scrolling, keyboard controls and each gallery popup remain usable.
- Evidence: `src/sections/career-05-life.html`, `src/styles/life-galleries.css`, `src/runtime/life-galleries.js`.


### 1 December 2026 · Centered builder card in color

- Scope: the builder carousel below the opening headline.
- User correction: the card in focus should also be highlighted in color.
- Acceptance: the centered `.is-active` card displays its portrait and caption surface in full color without requiring hover; the color follows the centered card as the rail moves, including touch/keyboard navigation. Neighboring cards retain their existing grayscale and hover/focus reveal.
- Evidence: annotated browser screenshot supplied in chat; `src/styles/december-refinements.css` and `src/styles/builder-studio.css`.


### 1 December 2026 · Opening pattern behind builder cards

- Scope: the opening strata field and builder carousel.
- User correction: let the header pattern overflow behind the cards.
- Acceptance: the same continuous line field extends from the headline through the builder rail, behind its opaque cards and controls, and fades before the following section. Preserve the carousel layout and interactions.
- Evidence: annotated browser screenshot in chat; `src/runtime/hero-strata-field.js` and `src/styles/hero-strata-field.css`.


### 1 December 2026 · Stable problem-card hover and half-height opening pattern

- Scope: landing problem cards and hero pattern behind the builder carousel.
- User correction: fix problem cards breaking on hover; the pattern should extend only halfway down the visible builder cards, not through their full height.
- Acceptance: resting, hover and keyboard-focus states preserve the same 24px block / 28px inline padding, title wrapping, card dimensions and action position. The hero canvas and SVG fallback end at the builder rail/card vertical midpoint and fade there; the lower card area and Frontier row have no pattern. Preserve navigation, active-card color, touch/reduced-motion behavior and founder paper animation.
- Evidence: independent visual review reproduced padding changing from 28px to 24px on hover, causing title reflow; fixes in `src/styles/december-refinements.css`, `src/runtime/hero-strata-field.js`, `src/styles/hero-strata-field.css`. Current review records: `docs/uat/2026-12-01-hover-pattern/`. This supersedes the earlier full-height field acceptance rule.


### 1 December 2026 · Remove Frontier row and align Ecosystem rail

- Scope: builder footer and Ecosystem overview carousel.
- User correction: remove the “See what our builders shipped at Frontier” / “Explore Frontier” row; align Ecosystem cards with the heading on larger viewports, allowing cards to move beyond that content grid during scrolling.
- Acceptance: no Frontier promotional row remains beneath builder cards; Ecosystem first card starts at the heading’s left content edge at rest, including viewports wider than the container maximum. Retain a full-width scrolling rail and existing controls/dialogs. This supersedes the earlier Frontier-row placement.
- Evidence: two annotated browser screenshots in chat; `src/sections/career-01-invitation.html`, `src/styles/problems-ecosystem-refinements.css`.


### 2026-12-01 · Apply consolidated ten-question FAQ

- **Source:** User instruction to update the FAQ section from the full conversation.
- **Scope:** `src/sections/02-09-faq.html`; consolidate from eight to ten questions using `docs/faq/faq-review-draft.md`.
- **Acceptance:** Reporting is part of Flatland; personal/company growth is one answer; becoming a builder includes hubs/ground operations; cover the ownership ecosystem, consumer AI, first principles and ownership. Include the exact Frontier link in the builder-work answer. Retain uncertainty around role-specific hiring/work arrangements and exclude unverified financial/competitor claims. Keep current FAQ interaction and responsive layout.
- **Implementation:** Ten answers applied locally; documentation and structured records aligned. No deployment or bot activation included.


### 1 December 2026 · Shadow clearance, empty toolbar and inset care grid

- Scope: builder shadow, problem section trailing space and benefits grid.
- User corrections: do not clip the builder-card shadow; remove excess blank padding under problem cards; keep the care grid aligned to its title rather than extending its rules to the page edges.
- Acceptance: 64px bottom paint clearance inside the builder scrolling rail; hero field remains tied to actual card content midpoint despite asymmetric rail padding. Empty live-status toolbar occupies no visual height/margin while status announcements and clear/retry actions remain functional. Benefits grid shares its heading container and edge text aligns to the title at desktop/tablet/phone widths.
- Evidence: annotated screenshots in chat; `src/styles/december-refinements.css`, `src/runtime/hero-strata-field.js`, `src/sections/career-04-support.html`. This supersedes the full-width care-grid rule.


### 1 December 2026 · Boxed benefits grid with equal inner padding

- Scope: How we take care of you.
- User correction: retain the outer vertical box lines and add padding around the first/last column copy, including Own a piece of Forward and Fitness & Wellness.
- Acceptance: grid remains inside the section title container; left/right outer borders complete the box; every cell receives equal 32px inline padding (24px on phones). This supersedes the prior zero-padding edge-cell text alignment; the grid border, rather than its cell text, aligns to the title.
- Evidence: annotated screenshot in chat; `src/styles/december-refinements.css`.
