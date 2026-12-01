# How builders move forward · reference update · 30 November 2026

User screenshot: “Screenshot 2026-11-30 at 5.12.10 PM.png”. Exact matching five-card source found in the previously retrieved Forward `forward-v4` checkout, `/tmp/c24-forward-source/index.html`, values section (lines 904–916), based on https://github.com/shaktiarora-cars24/Forward/tree/forward-v4. Its headings and five original drawing functions (`doppler`, `vai`, `vfirst`, `vwindows`, `vseen`) match the supplied image.

Local Careers adaptation: retain “How builders move forward” heading; replace the former illustrated rail and slogans with five outlined cards. Desktop uses three cards then two wide cards; tablet two columns; phone one column. Exact reference titles retained. Drawings use Careers blue, local typography and responsive canvas dimensions. Imported only the five relevant functions and their helpers, not the Forward app or navigation. Canvas art is decorative; all card headings are semantic live HTML. Pause/play control, reduced-motion static art, hidden-tab and offscreen pausing are supported. Existing manual rail utility functions remain available to their tests but this section uses a grid.

Files: `src/sections/career-11-builder-values.html`, `src/styles/builder-values.css`, `src/runtime/builder-value-art.js`, integration in `src/runtime/builder-values.js`. The About Us project is unchanged; this is an intentional Careers-only reference update superseding the formerly shared presentation.

Closing follow-up: replace “The work ahead”/pixel-text composition and its two paragraphs with “Come build with us.”, “Help turn a $100Bn ambition into products people use. Explore roles across Cars24 and find a problem to own.”, and Careers primary “Join us ↗” linking to `/careers/`. Pixel runtime remains dormant for legacy reuse, with no canvas or activation attribute in the new closing.

## Reference recheck · 30 November 2026, evening

User supplied “Screenshot 2026-11-30 at 7.43.24 PM.png” and linked https://forward-v4.vercel.app/#careers. Rechecked the current live five-card section and drawing source. The live reference now calls the section “Turn potential to impact”; the requested screenshot and Careers heading remain “How builders move forward”. Retained the screenshot heading and exact five titles rather than importing unrelated page content.

The current editorial theme passed `staticOnly: true` to the drawing runtime and hid the pause toolbar. Restored live pointer-responsive drawings and the pause/play control by removing the theme-based static flag and the retired values-specific hiding/padding reset. Reduced motion still draws a static composition. Hidden tabs and offscreen drawings stop their animation loop. Removed pointer/button listeners on disposal and clear the initialization marker so the section can mount again safely. Static warm-up now ends at the live animation time to avoid a backwards jump in ring age.

Validation: rendered widths 320, 375, 390, 414, 768, 1024, 1280 and 1440px; no horizontal overflow or card-heading clipping. Desktop retains 3+2, tablet 2+2+1, phone one column. Browser click pause and Space-key resume updated the label and pressed state correctly. Lifecycle regression covers animation in the editorial theme, pause/resume, reduced motion, hidden tabs, offscreen pausing and cleanup. No deployment in this task.
