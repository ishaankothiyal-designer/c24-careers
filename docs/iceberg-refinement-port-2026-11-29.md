# Refined About iceberg port to Careers

User requested the current About iceberg visual refinement on Careers, while keeping Careers as typography/spacing source of truth. The existing Careers anchor remains `#working-principles`; section content is unchanged.

Replaced the old purple layered triangle with the supplied blue SVG top/body/waterline assets from About, copied locally to `public/img/iceberg/`. The literal section fallback and exported renderer use the same markup. Existing numbered 1–4 sticker badges and scroll cue are retained.

Desktop uses the artwork on the left and heading/intro/cumulative steps on the right. Tablet centers the artwork above a cumulative two-column list. Mobile is always static, with the iceberg along the right edge and all four rows present. Mobile rows do not stretch to fill remaining space. The copied illustration geometry is responsive; type follows Careers tokens: `--type-h2`, `--type-body`, desktop `--type-h3`, compact 16px/14px step roles, shared heading weights/line heights and `--pad-x` gutters.

Uses the existing Careers GSAP/ScrollTrigger bridge, not another runtime. Pin clearance is header +16px, since Careers has no About story tabs. Desktop pin distance remains 125vh; tablet retains its longer existing sequence. The track traverses the five current About positions with persistent bottom fade, cumulative copy, surface fade and reverse scrubbing. Touch browser height-only resize does not reset the playhead. Genuine layout and preference changes rebuild once and clean up.

The section frame is exactly 100dvh. Extra animation scroll distance lives in an aria-hidden sibling runway, removed for static/reduced-motion and on disposal. Native inner scrolling is enabled for oversized static content via `data-lenis-prevent`; original dataset state is restored on disposal. Lenis is explicitly resized after initial runtime insertion and rebuild/preference/font/disposal changes so its scroll limit includes the runway immediately.

Files: `src/runtime/about-iceberg.js`, `src/runtime/careers-iceberg.js`, `src/styles/about-iceberg.css`, `src/sections/career-03-how-we-work.html`, `public/img/iceberg/*.svg`, `tests/about-iceberg.test.mjs`. Existing `src/main.jsx` already imports the stylesheet; no new import required.

Validation: targeted iceberg/loader checks pass; full suite at this integration point passed 203 tests, production build passed. Vite's existing paper-letter lazy chunk warning remains. Browser access was not attempted under the known approval denial; no live visual/scroll acceptance is claimed. No deployment or About edits were made by this task.
