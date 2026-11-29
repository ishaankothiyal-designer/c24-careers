# UAT feedback and acceptance rules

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
