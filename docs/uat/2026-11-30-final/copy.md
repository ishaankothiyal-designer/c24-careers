# Independent UX-copy UAT · 30 November 2026

Reviewer: UX-copy agent. Source review only; browser ownership is reserved for the independent visual reviewer. The coordinator must reconcile rendered evidence and recheck fixes before claiming final readiness. No product files were edited by this reviewer.

## Scope and authority

Read the repository AGENTS.md, README.md, UAT skill and learned guidance, current `docs/uat/feedback.md`, active homepage sections, job-card renderer and categories, role/listing/detail/application code, company source record and builder story source notes. Later user corrections take precedence: landing problem-card designations are removed; full titles remain in accessible names and details; card CTA is Learn more; hero uses the user's $100Bn wording; work comes before builder name. Older requests to visibly repeat the official title on homepage cards are superseded.

## Findings

| ID | Impact | Finding and source evidence | Recommended correction | Status |
|---|---|---|---|---|
| COPY-01 | P2 · misleading recovery guidance | `src/runtime/live-jobs.js` `jobsEmptyStateHtml()` and `render()` use “Try a different keyword, location or department” for both `/careers/` and the homepage problem-filter empty state. The homepage has no keyword or location controls, only categories. | Keep keyword/location guidance on the listing; use category-only recovery guidance on the homepage, e.g. “Try another category, or view all open roles.” | Resolved in source recheck: initializer passes `listing`; both template and render branch now use category-only homepage guidance and preserve listing guidance. |
| COPY-02 | P3 · documentation drift | README's “UAT-reviewed careers update · 15 November” contains unmarked current-sounding claims about pixel arrows, Flatland ambition cards and illustrations. Later “Run npm test…” paragraph says the letter uses its original scroll-driven animation and alternate builder portraits load on interaction. Final “Editorial foundation” paragraph describes square corners and retired animation controllers although the current page has rounded depth cards and GSAP. These statements can mislead future QA/development despite correct visitor-facing copy. | Mark historical sections explicitly as superseded and update current behavior to static letter fallback, single studio portrait treatment, rounded cards, shared GSAP rails, current hero. Preserve historical evidence separately. | Resolved in source recheck: historical section is explicitly superseded; current letter/studio/GSAP/rounded-card and hero descriptions now match active behavior. |

## Source checks that pass

- Hero retains exactly the user-selected ambition phrase and Join us action. Closing supports the ambition as an ambition, without inventing an achieved valuation.
- The twelve builder cards describe the existing sourced work and use concise body copy. Name follows the work statement. No department/designation eyebrow remains on the card face. Project popup destinations are retained.
- `liveJobCard(job, false)` renders problem → work summary → Learn more. Official titles remain in the unique `aria-label`, API data and role detail view. Listing cards retain their official titles. The renderer escapes supplied title, ID and department values.
- Problem-filter categories are the requested All, Engineering, Design, Product, Data Science/AI and Others. They are an editorial navigation mapping, without rewriting source departments.
- Role details retain official title, locations and source employment/experience facts. Missing descriptions and role load errors have direct visitor-facing messages and retry paths.
- Application availability is explicit. Unsupported/read-only roles show a disabled action, rather than a working Apply promise. Form labels remain visible, required fields use native required semantics, and uncertain submission outcomes explicitly avoid telling candidates to resubmit blindly.
- FAQ uses cautious, useful language: hiring stages vary by role; locations/work arrangements must be checked per opening; ownership is discussed during hiring. No fabricated hiring timeline or assessment sequence was introduced.
- Company Know more and problem Learn more wording differ intentionally within the user's named scope. Company detail/opening links remain intact. Explore Forward's destination remains the supplied external Forward URL.
- Life labels distinguish the older awards/running images, invitations, summary artwork and shared meme. They do not rename the September 2025 running image as Vikram’s Run Circle. Numbered caption spans are removed; the live slide status is retained for assistive technology.
- Vikram letter identifies itself as an excerpt and its signature as typeset. It does not imply a new photographed handwritten original.
- The five values retain the exact user-specified titles. Their source names were not replaced with newly invented slogans.

## Content dependencies, not new UI defects

- Forward company descriptions and benefit statements are preserved from the user-requested imported source. `docs/forward-companies-source.md` explicitly records them as reproduced source claims, not independently substantiated facts. This pass does not certify claims such as subscriber counts, rankings, insurance comparison scope, employee policies or acquisition chronology.
- Studio portraits are AI recreations, with provenance and human likeness/brand-mark acceptance limitations recorded in `docs/builder-studio-2026-11-30.md`. This copy pass does not certify likeness.
- Required-location application mappings remain an established engineering dependency; no policy or technical mapping has been invented to advertise submission readiness.

## Recheck outcome

COPY-01 and COPY-02 are resolved on source reinspection. `jobsEmptyStateHtml(listing)` and the subsequent render override agree; the homepage no longer suggests absent keyword/location controls. README labels the 15 November snapshot and square/static proposal as superseded, and describes the current static letter, single studio portraits, shared GSAP depth rails, rounded cards and 850-weight hero.

The focused rendering/state/detail tests passed 22/22 after the changes. The independent visual reviewer/coordinator still owns actual rendered framing, category recovery and action placement across the viewport matrix. Screen-reader phrasing has been inspected at source level; no assistive-technology runtime session was performed by this reviewer. No remaining visitor-facing copy defect was found in the reviewed source scope.
