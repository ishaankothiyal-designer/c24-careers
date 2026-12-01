# Annotated Careers refinements · 30 November 2026

Local repository: `/Users/a39236/Desktop/AI Workflow/Careers Page V3 `.
Review target: http://127.0.0.1:5174/. Existing production project and domain remain unchanged; no deployment was requested or performed.

The ten user-authored browser annotations and screenshots control this pass. They extend the active UAT task. Source/visual, UX-copy and brief-compliance reviewers worked independently; the coordinator owned product integration, browser testing and fixes. All earlier unrelated local changes were retained.

## Annotation acceptance

| # | Request and final result | Evidence |
| --- | --- | --- |
| 1 | Taller opening extends its horizontal strata behind the builder cards. The original local SVG based on the supplied Variant reference remains; fine-pointer hover drifts it subtly over seven seconds. Reduced motion disables the animation. Cards overlap the patterned area by about 70–112px across the tested widths while staying clear of Join us. | opening-1440.jpg, opening-390.jpg, viewport-matrix.json; hero CSS + annotation-refinements.css |
| 2 | Every builder has a dedicated caption row and a separate clipped photo row. No image can paint under the work description/name. All twelve keep the existing studio source, upper-torso crop and monochrome/color reveal. | opening-390.jpg; all matrix records portraitsSeparate true; source composition in annotation-refinements.css |
| 3 | Valid empty results and service failures have distinct visible messages. Error shows a titled state with Try again, aligned with View problems. The destination remains the careers listing. Network-blocked service failure and successful retry were tested; a separately intercepted valid `{jobs:[]}` response showed No open roles right now. All interception/blocking was cleared and live reads restored. | jobs-error-390.jpg; jobs-empty-390.jpg; live-jobs-states.test.mjs |
| 4 | Company navigation is bounded: Previous hidden at start, Next hidden at end, both visible between; Home/End work and the rail does not wrap. Native flex stretch gives every card the tallest content-driven height, with action aligned at its bottom. Focus transfers to the remaining arrow if an activated arrow disappears. | company-last-1440.jpg; viewport equal-height records; company-navigation.test.mjs |
| 5 | Recovered exact prior image-free six-benefit brief. Its approved copy was already present and remains unchanged. Applied consistent insets, fine grid rules, brand-colour titles and readable title/body spacing. | support-1440.jpg; docs/life-galleries-2026-11-30.md records prior chat/screenshot evidence |
| 6 | Centered Life at Cars24 heading, no introduction, three pillar choices with separate galleries. Thriving and Wellbeing each use three sourced stories; Inclusion uses the supported CareHer text story. Photos preserve proportions and dates. | life-1440-final.jpg; wellbeing-popup-390-final.jpg; inclusion-popup-320-final.jpg |
| 7 | Founder paper has an 840px cap in both static and animated paths. Approved four paragraphs and signature preserved, gray surround retained. Removed an inherited -12vh bottom margin which was covering the next section heading. | letter-1440-final.jpg; reduced-motion-note-1440.jpg |
| 8 | Restored Forward's five drawing-specific hover cursors/tags, cursor easing, edge fade, tilt, animation phases and per-frame motion. Kept Cars24 accent and softened borders to the shared line token. Pause, keyboard resume, reduced motion and offscreen stopping remain. | values-hover-1440-final.jpg; builder-value-art.test.mjs |
| 9 | FAQ has a sticky left heading and one right-hand question stack on desktop, with a stacked phone layout. Scrolling opened question four; manually selecting question two then scrolling retained only question two. Long question text owns a shrinking/wrapping column separate from its number/icon. | faq-manual-1440.jpg; faq-reading.test.mjs; final source review |
| 10 | Re-enabled main's existing footer reveal runtime. Explicit title/monogram/legal rows prevent overlap; title clears fixed navigation, the large cropped monogram remains, and legal links stay visible at true document end. | footer-1440-final.jpg; footer-390-final.jpg; footer-reveal.test.mjs |

## Responsive and interaction checks

Matrix widths: 320, 375, 390, 414, 768, 834, 1024, 1280, 1440; added 844×390 short landscape. All recorded zero document horizontal overflow. Card-to-CTA clearance stayed positive, all twelve caption/photo rows were separate, all eight company cards had equal heights at each size, and founder paper never exceeded its cap.

The matrix's geometry checks were followed by settled visual captures for key sections. Rapid initial footer captures taken during its reveal were discarded; only the final named footer screenshots support painted acceptance.

- Pattern hover reported opening-strata-drift at seven seconds with changing transform; reduced motion reported animation none.
- Company first position: previous hidden / next visible. End: previous visible / next hidden, at measured scroll maximum. Height spread was zero within each viewport.
- Thriving Previous looped from first to third story without switching pillar. Escape restored focus to Explore Thriving gallery. Wellbeing and Inclusion opened their own content. Single-story Inclusion has no redundant navigation.
- Phone Wellbeing popup now uses a natural 321.8px media-and-caption card rather than an 844px white sheet. The image retains its 326×183.4px native composition, close is 44px, navigation controls 48px. Inclusion's longest label and copy fit at 320px with zero dialog overflow.
- Reduced motion at 1440×900: static founder paper at 840px, article opacity 1, canvas hidden, value animation control hidden, footer progress complete, no document overflow. Preference and viewport overrides were cleared afterward.
- No real application or external message was submitted.

## Content limits

The requested Life information structure is implemented using available evidence. The fuller storyboard remains unpopulated for several requested learning sessions, dedicated Run Circle/gym imagery, mental/emotional support photography and broader inclusion stories. Those missing assets were not replaced with unrelated photographs or invented policy claims. The Inclusion pillar currently presents CareHer; it does not establish a comprehensive inclusion archive. See the source ledger and follow-through document for the exact outstanding topics.

The Variant community source had previously required sign-in; the supplied screenshot and existing local SVG are the reference evidence. No claim is made that the original private animation implementation was retrieved.

## Validation

`npm test`: **239 passed, zero failures**. `npm run build`: passed; existing lazy Three.js chunk-size warning remains. Added behavioral coverage for bounded company endpoints and responsive no-movement cases; extended error-state assertions, FAQ auto/manual selection, Life collections and values hover/lifecycle checks. Existing source/application tests remained passing.

This is desktop browser emulation, not physical-device or assistive-technology certification. No production review or release is claimed. The final local preview is open at the homepage with live reads restored and all temporary browser test overrides cleared.
