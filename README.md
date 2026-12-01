# C24 Careers

[Live app: c24-careers-chi.vercel.app](https://c24-careers-chi.vercel.app)

Production releases are made from `main` to the existing Vercel project after the requested UAT pass. Verify the project's actual Production Branch setting before relying on a Git-triggered release. The stable production URL remains the live app above.

The prior private `staging-mynk` preview is a separate historical review workflow. Its `preview/worker.js` compatibility source remains, but it is not the production deployment target.

## Vercel deployment

The checked-in `vercel.json` configures Vite, `npm ci`, `npm run build`, and the `dist/client` output directory. It also rewrites builder and careers routes to the app shell. The application runs at the domain root with `site-base` set to `/`; no repository subpath transformation is needed.

Before deploying, run `npm run build` and `npm test`. Use the existing Vercel project's configured Git integration or deploy from a checkout linked to that project. Check the project's Production Branch setting before relying on a push to publish; this setting is managed in Vercel, not in this repo. If using the Vercel CLI, link to the existing project before running `vercel --prod`; do not create a replacement project.

After deployment, verify the home page, `/careers/`, and a `/builders/<slug>/` detail page, including direct visits and refreshes. Share the stable live URL above for production reviews.

The workflow in `.github/workflows/ci.yml` runs build and regression checks on pushes to `main`, pull requests, and manual runs. It does not publish the site. The former automatic GitHub Pages deployment has been removed.

Builder cards open projects in an accessible swipeable popup. Shared `/builders/<slug>/` URLs open the matching project popup over the homepage. See [Code ownership and dependency audit](docs/code-ownership.md) for editing locations and inherited dependencies.

## Historical UAT snapshot · 15 November 2026 (superseded)

This paragraph describes the historical 15 November version. The 30 November card and hero directions below supersede its visuals and motion. That version used Flatland sticker illustrations and the AI-led invitation, a responsive 4/2/1 working-principle grid, selected builder stories with an illustrated inline View more card, and shared swipeable role/project/programme popups. Popup images stay complete inside shorter centered frames; pixel arrows sit at the viewport sides, inactive previews blur subtly, and short horizontal drags snap smoothly. Ambition cards read phrase → illustration → headline → subtext, with a brief one-time arrival and subtle fine-pointer hover response; reduced motion keeps them still. Role cards use a compact text-only layout with source-grounded work summaries, aligned role-detail links and full facts in the details. Programme images retain their full proportions. Independent visual/responsive, UX-copy and brief-compliance reviews are recorded under [the UAT records](docs/uat/2026-11-15/); explicit corrections and acceptance rules live in [the feedback log](docs/uat/feedback.md).

Invoke **UAT agent** or **UAT** to run the workflow in [the repository skill](.agents/skills/uat-agent/SKILL.md). It reviews and fixes the active task; deployment requires explicit authorization for that release.

Start locally with `npm run dev` and review `http://127.0.0.1:5173/`. Live role fetching requires the server-only Darwinbox environment configuration described below. Private Slack/PDF feedback archives and local output packages are retained locally and excluded from this public source repository.

## Local development

```sh
npm ci
npm run dev
```

For a production build, run `npm run build`. To review it locally, run `npm run preview`.

The build emits static entry documents for `/careers/`, legacy role previews, and builder URLs. The Sites build wrapper is retained for compatibility; Vercel publishes `dist/client` and deploys the Node functions in `api/`. Do not run the legacy GitHub Pages postprocessor for Vercel.

The homepage and `/careers/` now load public Darwinbox openings through server-side routes. Role dialogs show live descriptions and the job's application requirements. Key Accounts and Listing retain contact/resume submission in a separate application popup. Required-location roles show their approved location choices but remain unavailable for submission until engineering supplies the verified Darwinbox location field mapping. Applicants are not redirected to an external application flow. See [Darwinbox integration](docs/darwinbox-integration.md) for server-only environment variables, local development, field mapping, resume limits, verification boundaries, and submission handling. Legacy `preview-*` links remain illustrative and cannot accept applications. Original source URLs remain in `src/role-previews.json`.

Role-card problem statements are maintained in `src/role-problems.js`, using the official title and department with a general department fallback for new roles. This is local editorial mapping, with no AI API dependency. Official Darwinbox titles remain in the job API, accessible card names and role details. Card geography/department text is maintained in `roleCardContext()` in `src/role-labels.js`.

Use [Roles Skill](.agents/skills/roles-skill/SKILL.md) (`$roles-skill`) for problem-first role-card writing. The section heading is “Problems you could work on”; landing cards use “View problem”, while listing cards use “View role details”. The “View problems” action sits beside the section heading on wider screens and below it on compact phones. The [30 November mapping](docs/roles-skill-2026-11-30.md) records all seven rewrites, current role-source checks and validation. The installed skill at `~/.codex/skills/roles-skill` mirrors the repository copy.

Fonts and core media are local. The twelve builder cards use Higgsfield upper-torso portraits, a shared light-blue studio surface, separate centered work/name captions and a user-controlled GSAP carousel with progressive depth and blur. The problem rail uses bounded native scrolling, left-aligned 320px maximum cards, 16px gaps and equal content-driven heights without blur. Builder and ecosystem rails retain side chevrons; problem controls overlay the rail edges and hide at the corresponding physical ends, with text insets clearing the arrows. The Ecosystem uses equal, content-driven cards with compact insets and aligned Know more actions. Portrait provenance and verification are recorded in [Builder studio portraits](docs/builder-studio-2026-11-30.md). Third-party license files remain with their assets, including the paper-crumple VAT and Three.js notices. The expected lazy Three.js chunk size warning does not fail the build.

Run `npm test` after building for route, hosting, loading and performance regressions. The letter uses the restored scroll-driven paper opening on a landscape sheet, with a Higgsfield ivory paper texture, Caveat handwriting and a typeset signature. It stays open after unfolding during each section visit. Phones and tablets through 1023px, landscape viewports up to 740px tall, reduced motion and WebGL failure receive readable HTML. Texture provenance and evaluation are in `docs/landscape-letter-2026-11-30.md`. Builder cards use one local studio portrait each. Shared GSAP rails animate on user interaction and switch immediately for reduced motion; native vertical reading and pinch zoom are preserved.

## Partner brand references

The source-linked [Team-BHP, Vehicle Info and CarInfo brand reference](docs/brand/2026-11-30/README.md) records the user-supplied Figma books, exact logo nodes, local assets, usage rules and unresolved source inconsistencies. Use these assets for the Careers ecosystem section in preference to the older Forward logo tiles.

## Life at Cars24

Three pillar cards open dedicated popup galleries: Thriving; Wellbeing; Diversity, Inclusivity & Equity. Overview images use equal-height cover crops; popup images retain their complete composition. The Inclusion illustration is generated editorial imagery and is labelled in the overview and popup; it does not depict an actual employee event. The [source ledger](docs/life-galleries-2026-11-30.md) records supported stories, provenance and missing topics. The earlier [concept plan](docs/life-at-cars24-concept-plan-2026-11-30.md) provides context; the current implementation uses the available sourced material.

## Editorial foundation and current direction · 1 December 2026

The original foundations are documented in [Careers design foundations](docs/design-system/README.md); open `/?design-system` locally to review the specimen. Later annotations supersede the square/static proposal: retain Cars24 Geist and color, rounded Forward-inspired cards, user-controlled GSAP depth carousels and ecosystem photo-to-logo hover/focus. The opening uses a bold 850-weight headline with the original strata drawing and cursor-local perturbation, configurable through radius and entropy properties (defaults: 60px and 0.28). It has no ambient drift, and reduced motion retains the static drawing. The founder note preserves the approved copy and 840px paper cap, with a closer heading and an centered desktop scroll cue below the paper. The latest refinement record is [the 1 December review](docs/uat/2026-12-01-refinements/report.md); it records its tested scope and limitations. Local review does not imply deployment.

### 1 December opening and founder refinement

The opening now uses content-driven height and a compact gap into shorter builder cards. Desktop and tablet viewports show three complete cards with half of the two outer neighbors; phones show one centered card and half of each neighbor. All twelve portraits were recreated through Higgsfield with tight upper-body framing and smooth pale-blue surfaces; per-image card colors match the sampled image edge. The complete card shares the existing monochrome-to-color interaction so caption/photo surfaces remain continuous. [Portrait provenance](docs/builder-smooth-2026-12-01.md) records source references and AI recreation limits.

The Ecosystem and Life at Cars24 titles follow the left section gutter. The founder section reuses the opening’s strata geometry and local pointer response over its gray surround, behind the independent paper animation. Reduced motion keeps a static field and readable note. The [UAT record](docs/uat/2026-12-01-founder-field/report.md) records independent review, fixes and verified limits. These updates are local and have not been deployed.
