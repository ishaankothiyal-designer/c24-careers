# About Us and Careers: brief-to-implementation audit

> Content follow-up completed locally on 28 November 2026 after this audit. The shared iceberg text, visible About India/AI ambition, Careers hero/support, brand terminology, programme summaries, founder wrapper and stale FAQ explanation are now aligned. See `content-closure-careers-2026-11-28.md`, `content-directions-2026-11-28.md`, and About's `docs/v2/content-closure-2026-11-28.md`. The audit tables below preserve the pre-edit findings; their content rows are superseded by the closure notes. About navigation, artwork clipping, runtime acceptance and source-owner dependencies remain separate.

Reviewed 28 November 2026. Scope: current local About V2 and Careers checkouts, recorded stakeholder direction, both November 27 analysis PDFs, and subsequent direct user corrections. This audit does not change website source or publish either page.

## Result and evidence boundary

The main stakeholder direction is implemented in both codebases. Current About navigation does not implement the latest request to remove page stacking and activate tabs at the viewport midpoint. The shared iceberg animation is ported to Careers, but its text has diverged from About. Several later copy proposals remain unselected or unapplied.

Both local processes were listening when inspected: About on 4318 and Careers on 5180. Browser access was rejected with “MCP tool call requires approval, but approval policy is never.” Direct loopback HTTP checks are unavailable from this session. Listening processes and unit checks do not prove that the current pages render correctly, that live recruitment works, or that production includes these changes.

Fresh checks: Careers production build passed, 200/200 tests passed, whitespace check passed. About production build passed (93 public files, 8.04 MiB), 19/19 tests passed. The known Careers paper-scene bundle warning remains. About chapter tests still assert the older stacking behavior; passing them does not satisfy the newer navigation request.

“Implemented” below means confirmed in current source, supported by applicable checks. It does not mean visually approved or deployed. “Partial” identifies an actual remaining implementation or alignment gap. Proposed copy is distinguished from approved direction.

## Sources and precedence

1. Stakeholder feedback pasted into the coordinating chat: builders/AI positioning; short affirmative hero; Flatland; AI earlier/values later; role categories; brands; photos; mobile behavior; living pages.
2. [Careers feedback analysis and copy proposal](https://chatgpt.com/library?file_id=libfile_e24d9ed57ae881d1bee675c69fc901f9&account_id=d12a7296-5790-4bf1-beb5-5741534ea7b7), 10 pages. Published November 27 but its page observations are from November 24. It must not be read as a current completion report.
3. [About Us and Careers analysis](https://chatgpt.com/library?file_id=libfile_5f3474680f1c81d1b2321da7f18d1c45&account_id=d12a7296-5790-4bf1-beb5-5741534ea7b7), all 22 pages. Headlines, the fourth principle refinement and exact sequence are proposals, with selection explicitly open.
4. Latest direct corrections recorded in About docs: supplied nine logos with CarTruth replacing New Auto; supplied About-only corporate-value titles; manual-only finite values; typography consistency; remove stacking and align tab behavior.
5. [Latest About navigation patch](https://chatgpt.com/library?file_id=libfile_93653c751ae881d1a7022b1063207f41&account_id=d12a7296-5790-4bf1-beb5-5741534ea7b7), read in full. This is a proposed file change, not evidence that it was applied. Current source still contains the earlier stacking implementation.
6. Current implementation and repository feedback/task docs, rather than older review statements, determine statuses below.

Latest direct corrections take precedence over conflicting PDF recommendations. Do not restore New Auto, infinite values scrolling, old four-card Careers principles, or original About ambition cards solely to make an older document match.

## Careers: implemented

| Requirement | Status | Evidence |
| --- | --- | --- |
| Short affirmative builder-led hero | Implemented | `src/sections/02-00-hero.html`: Build what’s next. From India, for the world. Supporting copy explicitly states global consumer AI ambition. |
| AI builder evidence early; ambition anchors late | Implemented | `src/sections.json` / `src/page-sections.js`: builder stories follow hero; values near the end. |
| Engineering, Design, Product, Data Science/AI, Others | Implemented on website | `src/role-categories.js`; `src/runtime/live-jobs.js`. Specialist title precedence and operational Others routing checked; upstream data not altered. |
| Preserve official openings, titles and application data | Implemented in source | Nonmutating classification/sorting and existing recruitment checks; real feed still needs runtime verification. |
| Concise company introduction with businesses and AI ambition | Implemented | `src/sections/career-00-company.html`. Grey inset panel in `src/styles/section-rhythm.css`. |
| Five original ambition anchors as the principal card headings | Implemented | `src/sections/career-02-ambition.html`. Numerical secondary headings and duplicate captions removed. |
| Retained Flatland illustrations and organic sticker silhouettes | Implemented | Same fragment and existing illustration styles; final visual family approval remains open. |
| Event photo carousel: Mission Elevate, Founders’ Awards, time together | Implemented | `src/sections/career-05-life.html`; `src/runtime/life-carousel.js`. Native horizontal scroll, buttons, keyboard, boundary and reduced-motion handling. |
| Hidden photo scrollbar and full-width rails | Implemented | `src/styles/feedback-nov25.css`; Life rail outside the heading/control containers. Builder, roles, support and values also have viewport-width rails and inset first/last alignment. |
| Additional values paint clearance | Implemented | `src/styles/section-rhythm.css`: extra vertical space for silhouette/shadow/hover painting. |
| Remove section dividers, including below FAQ | Implemented | General adjacent-section border removed; remaining working-principles top border removed from `src/styles/feedback-nov13.css`. Component/accordion borders retained. |
| Shared spacing and header-aware anchor handling | Implemented | `src/styles/section-rhythm.css`; `src/runtime/smooth-scroll.js`. Responsive and actual scroll positions still require browser acceptance. |
| About iceberg animation port and Vite loader correction | Implemented in source/tests | `src/runtime/about-iceberg.js`, `src/runtime/careers-iceberg.js`, `public/_astro/careers-iceberg-bridge.js`. Choreography matches About except host integration. Text parity is partial, below. |

## About: implemented

| Requirement | Status | Evidence |
| --- | --- | --- |
| Distinct About opening and company explanation | Implemented | `v2/content.json:3`: Cars were the beginning; ownership/finance/information/safety/AI deployment introduction. It is a local proposal choice, not proof of stakeholder headline sign-off. |
| Ecosystem and AI before systems thinking and values | Implemented | `v2/app.js:19`: Hero → ecosystem → AI → thinking → values → careers invitation → footer. |
| Nine current supplied company identities | Implemented | `v2/content.json:80`: CARS24, Deployment.inc, Crashfree India, LOANS24, ALBA CARS, VehicleInfo, CarInfo, Team-BHP, CarTruth. New Auto was removed by later direct instruction. |
| Original local logos, names, concise descriptions | Implemented | `v2/assets/companies`, `v2/app.js:22`, explicit `scripts/build.mjs` asset list. Current nine SVGs parse and are included unchanged in the bundle. |
| Responsive company carousel and bounded navigation | Implemented | `v2/companies-carousel.js`; `v2/reference-layout.css`. Keyboard and boundaries tested; actual device geometry not verified. |
| Company outbound destinations | Partial | Eight destinations supplied; Deployment.inc has no approved URL and intentionally no dummy action. |
| Latest city artwork connected and bundled | Implemented | Active `ai-expansion.webp` / 960px variant in `v2/app.js:23`, rather than older unused city/telescope alternatives. Full uncropped desktop layout remains partial. |
| Four-layer systems-thinking scene | Implemented | `v2/iceberg.js`; current thinking text in `v2/content.json:16`. |
| Five supplied About value SVGs with exact current titles/subtexts | Implemented | `v2/content.json:38`, `v2/assets/values`, `v2/app.js:32`. These are a later About-only override. |
| Smaller value art, shadows, no card outline, centered heading | Implemented in source | `v2/story-refinement.css:55`; `v2/section-rhythm.css`: paint clearance. Rendered confirmation pending. |
| No infinite values loop and no autoplay | Implemented | `v2/values-carousel.js`; manual bounded swipe/trackpad, arrows and keyboard; no duplicate sequence/autoplay controller or play button. |
| Shared AI typography and section scale | Implemented in source | AI inherits the common heading/body rules. Ecosystem retains later compact card overrides; visual consistency still needs inspection. |
| Preserve V1, complete media and fallback/reduced-motion behavior | Implemented by current checks | Both versions build; original assets available; existing video safety tests pass. The earlier missing-video checkout blocker is resolved. |

## Exact gaps and remaining alignment

| Priority | Item | Current finding | Next action |
| --- | --- | --- | --- |
| P1 | Remove About page stacking | `v2/app.js:1`/`:41` still imports and invokes `initializeChapterStack`; `v2/chapter-stack.css:5` still pins chapter layers. | Apply/reconcile the latest normal-flow navigation patch. Keep the independent iceberg pin behavior intact. |
| P1 | About active-tab timing | `v2/app.js:56` reads below header plus tab bar plus 24px; latest request says viewport midpoint. | Use actual section bounds around the viewport midpoint; verify forward/reverse scroll and links. |
| P1 | About navigation departure | Current state uses last sticky displacement or section bottom minus viewport height (`v2/app.js:64`). | Match latest requested last-section-top/header-tab boundary behavior. |
| P1 | Desktop AI artwork clearance | `v2/reference-layout.css:34` still clips a positioned image inside remaining grid space; `v2/chapter-stack.css:25` fixes desktop chapter height. | Remove the conflicting frame/crop when normal flow is restored, then inspect full composition at short and wide desktop sizes. Amount of actual cropping is unverified. |
| P1 | Shared iceberg copy | Animation matches, but Careers intro and all four step bodies remain older wording than About. | Synchronize `src/sections/career-03-how-we-work.html` to the current approved About text, or explicitly document intentional page-specific copy. |
| P1 | Shared AI/India narrative | Careers visibly states global consumer AI from India. About has global-product ambition, but its India/world bridge is unused data and the full wording is currently metadata-only. | Put one concise visible India-to-world statement back into the About narrative if the original positioning remains required. |
| P2 | Careers proposed copy | Hero, founder wrapper, programme summaries, FAQ and some action labels are still earlier versions. Proposed Careers headline is The next CARS24 is yours to build; final pairing remains open in the PDF. | Select final copy deliberately; do not describe unselected wording differences as approved defects. More specific programme facts already exist in detail data. |
| P2 | Founder-target wording | Careers removed numerical claims from value cards but first expanded FAQ still says Create 100 founders. | Decide whether to retain an explicitly sourced ambition or use the revised founder-experience answer; currently inconsistent with the latest proposed FAQ. |
| P2 | Brand terminology | Careers uses Cars24 Financial Services and Vehicle Info; About uses the newer public LOANS24/VehicleInfo and broader nine-entity scope. | Align terminology. A four-brand summary need not duplicate all nine cards. |
| Decision | Different five-card frameworks | Careers retains ambition anchors; About uses user-supplied corporate values. Later direct About-only correction explicitly supersedes the PDF shared-set proposal. | Preserve the override; clarify the distinction in the shared narrative rather than automatically replacing either set. |
| Decision | Cross-page About destination | Careers points to official cars24.com/about-us; About points to existing Careers deployment. They do not navigate between both local preview versions. | Choose companion review/final destination before changing production links. This is not evidence that the current official link is broken. |
| Validation | Real vacancies and applications | Website taxonomy is implemented; live `/api/jobs` could not be inspected from this session. | Verify current feed/filtering and supported application paths with approved server-side configuration. Do not infer a current config error from blocked local network access. |
| Validation | Visual/responsive acceptance | Browser connection was rejected; screenshots and actual forward/reverse scroll were not verified. | Review both pages on phones, tablet, desktop and short landscape, including full slider edges, tabs, letter/iceberg boundaries and long headings. |
| External | Gaurav’s upstream job-description taxonomy | Not established by website mappings or tests. | Confirm Darwinbox records/descriptions with source owner. |
| External | Yuvika’s Frontier collection | Not supplied as a verified page collection. | Curate after delivery. It remains a nonblocking content follow-up; do not invent 33 live demos. |
| External | Deployment.inc public URL | Missing in current approved input. | Supply verified destination; keep current no-link state until then. |
| External/optional | Founder origin narrative | No approved replacement source verified. PDF says absence alone is not failed acceptance. | Preserve existing attributed letter; only replace with approved text. |
| Release | Current review package and publication | Earlier draft for Vikram predates later edits. No current production revision or sent review verified. | Refresh the brief after acceptance, share via an authorized destination, and deploy through each existing project only when authorized. |

## Current page comparison

| Surface | Careers | About |
| --- | --- | --- |
| Hero | Build what’s next. From India, for the world. | Cars were the beginning. |
| Core job | Builder invitation, work evidence, real opportunities | Company breadth, ecosystem, AI direction |
| Portfolio | Concise four-name summary | Nine supplied logo/company cards |
| AI | Real builder stories near the top, explicit India-to-world ambition | Ecosystem followed by AI context/judgment narrative and city art |
| Systems thinking | Copied iceberg runtime, older body text | Same runtime, updated body text |
| Five cards | Original ambition anchors | Later user-supplied corporate values |
| Current order | Hero → builder stories → company → roles → support → photos → letter → FAQs → iceberg → anchors → closing → footer | Hero → ecosystem → AI → iceberg → corporate values → careers invitation → footer |

The pages need related positioning and interaction quality, not identical content or section sequences. Later direct instructions explain several intentional differences from the original PDF.
