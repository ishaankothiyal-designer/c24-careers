# UX copy and accessible naming review · 1 December 2026

Independent source review for the active local Careers task. Product files were not edited by this reviewer. Browser ownership remained with the visual reviewer.

## Result

No new material copy or accessible-name defect was verified in the reviewed source. This is a source/content pass, not a screen-reader or physical-device certification.

| Journey | Evidence | Assessment |
| --- | --- | --- |
| Hero → problems | `src/sections/02-00-hero.html` | “Join us” links to the problem section. Approved headline and company target wording retained. |
| Builder cards → projects | `src/runtime/forward-builders.js`, `src/runtime/depth-carousel.js` | Card activation requests the matching builder project; active-card state and current-item semantics are separate from decorative color. The latest color change does not replace accessible labels. |
| Problems → role details | `src/runtime/live-jobs.js`, `src/role-problems.js` | “View problem” on landing and “View role details” on listing describe the corresponding next step. Accessible link names retain both problem headline and official role title. Reviewed role summaries remain intact. |
| Role filtering and recovery | `src/runtime/live-jobs.js` | Loading, no matches, no openings, service failure and timeout have distinct messages; reset and retry actions correspond to their behavior. Results use busy/status semantics. No new claims about hiring availability introduced. |
| Role application availability | `src/runtime/role-dialog.js`, `src/runtime/live-role.js` | Unavailable applications use a disabled action plus an explanatory notice. Supported roles use “Apply for this role”. Location mapping limitations remain explicit; this review did not submit applications or validate backend delivery. |
| Life overview carousel | `src/sections/career-05-life.html`, `src/runtime/life-galleries.js` | Previous/Next controls identify the Life at Cars24 cards and reference the overview rail. Each pillar keeps its specific gallery action and popup destination. |
| Life popup stories and errors | `src/runtime/life-galleries.js`, `src/runtime/content-popup.js` | Popup headings use per-story IDs; Close labels retain the collection name. “This image couldn’t load” and “Try again” reflect an image retry. Thriving dates stay omitted in presentation; other source dates are preserved. |
| Inclusion image disclosure | `src/sections/career-05-life.html`, `src/life-galleries.js` | Existing screen-reader description and popup image credit disclose generated editorial imagery. No real employee event is invented. |

## Validation

Ran `node --test tests/life-galleries.test.mjs tests/role-cards.test.mjs tests/role-summary.test.mjs tests/live-jobs-states.test.mjs tests/live-role-detail.test.mjs tests/content-popup.test.mjs`: 36 passed, 0 failed.

Read the repository UAT workflow, learned guidance, `docs/uat/feedback.md`, AGENTS.md and README. Earlier guidance requiring a visible official role title on landing cards is superseded in the current documented implementation by official titles in accessible names and role details; no editorial rewrite was inferred from this hover/layout task.

## Limits

Rendered truncation, focus order, touch gestures, and control hit areas belong to the visual interaction pass. Live recruitment API availability, third-party policy accuracy, resume delivery and external application processing were not independently established. No form submission, deployment or content-source rewrite was performed.
