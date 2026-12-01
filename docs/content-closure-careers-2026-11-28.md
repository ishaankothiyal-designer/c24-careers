# Careers content closure · 28 November 2026

Scope: apply the clearest local copy direction from the brief, current source-backed programme facts and later user instructions. These are implemented editorial choices for review, not stakeholder approval. No layout, animation, filter logic, routes or hosting changes are included.

## Applied copy

| Surface | Current copy / decision |
| --- | --- |
| Hero | **The next CARS24 is yours to build.** |
| Hero support | We’re rebuilding car ownership and CARS24 itself around AI. Join the people turning that ambition into products, tools and businesses. |
| Hero actions | Explore open roles → existing roles section; Explore builder stories → existing builder section. The founder letter stays in the page. |
| Metadata | The next CARS24 is yours to build. Explore the people, products and open roles behind our global consumer AI ambition from India. |
| Company heading | The company you’ll help build |
| Company body | CARS24 builds technology for buying, selling and owning cars. LOANS24, CarInfo, VehicleInfo and Team-BHP are part of the wider ecosystem. |
| Company ambition | Our next ambition is to build a global consumer AI company from India. |
| Ambition section | The ambition behind the work. Five convictions for people who build, learn and take responsibility. |
| Learning body | Develop your skills by turning ideas into tools, products and services people use. |
| Founder wrapper | A note from Vikram. On ambition, discipline and care. |
| First FAQ answer | No. Apply for the role that fits your skills. Building here means taking responsibility for a problem and working with others to solve it. |
| Closing | The work ahead. **Build something you can stand behind.** Explore the open roles. Find the work you want to take responsibility for. |
| Closing support/action | Tell your hiring contact what support would help you take part. Explore open roles. |

## Gaps closed

- Hero now leads with personal agency and explains the AI work directly. India/global ambition remains visible in the early company overview. Categories remain in the role-discovery section rather than the hero.
- Canonical systems-thinking heading, introduction, four step titles and four bodies match the current About `v2/content.json` thinking object exactly. Only text changed; copied iceberg art, scene controls and choreography are untouched.
- The seven landing programme summaries match `src/support-programmes.json` exactly, including education support, health camps and frontline career opportunities. Detail bodies, eligibility notes, sources and images are unchanged. Existing programme checks now verify the landing summaries against that source data.
- Public portfolio names align with About: LOANS24 and VehicleInfo replace the earlier finance/legal and spaced app labels. The short overview is a selected sample of the wider ecosystem; it does not claim legal subsidiary status or imply that only four brands exist.
- The stale “Create 100 founders” FAQ reference is removed. The five exact Careers anchor headings remain intact, including “Opportunity is Not a Prerequisite”. Their section heading identifies them as ambitions; About’s later supplied corporate values remain a distinct framework.
- The learning card describes learning through work without promising a training programme or implying that skills are irrelevant to hiring.
- The founder wrapper is clear; the attributed excerpt and signature are preserved exactly.
- Life photographs are introduced as “Life at Cars24”. The closing asks candidates to choose work they want to own and retains practical participation-support wording.
- The official About link remains `https://www.cars24.com/about-us/`; a local-preview link was not substituted into production content. Cross-preview routing is an integration choice rather than unfinished copy.

## Preserved decisions

The current section order stays unchanged because this task closes content only. The existing approved anchors, role taxonomy, official titles, application requirements, programme qualifications, sourced builder stories and attributed numerical story claims are retained. No quotes, metrics, recruitment guarantees or live Frontier demos were invented. The older brief audit is historical; this note records which content gaps it identified are now closed.

The document title stays exactly `Cars24 Careers`: the local launcher validates that title to identify the correct preview. The description is updated; neither the launcher contract nor route-specific role titles changed.

## External content and acceptance

- Gaurav’s upstream job-description/category work requires the source owner. Website copy and mappings cannot establish that Darwinbox has changed.
- Yuvika’s Frontier collection requires actual titles, owners, descriptions and destinations before curation. No unverified collection or “33 live demos” count is displayed. This remains a nonblocking later content addition.
- BICI/TPHP is not expanded by guesswork. The page uses the confirmed public portfolio names instead; no placeholder remains for those acronyms.
- The optional founder origin narrative requires an approved source before replacement. The existing attributed letter is retained, so its absence does not block this content version.
- Responsive wrapping, visual parity, live openings and production revision still require their separate checks. Content closure does not claim rendered acceptance, publication or stakeholder sign-off.

## Verification

Final checks after the copy edits: `npm run build` passed; `npm test` passed 200/200 with zero failures; `git diff --check` passed. The existing lazy paper-scene bundle-size warning remains. Direct source checks confirm the canonical iceberg title/introduction/four title-body pairs match About exactly, the complete attributed letter article/signature matches HEAD unchanged, and `src/support-programmes.json` has no changes. The existing programme test now checks all seven landing summaries against that source data.

The new prose passes the no-ai-slop editing checks: concrete claims only; no unsupported numerical promises, manufactured quotes, defensive hero framing or invented benefits. Exact supplied anchor labels and attributed prose are preserved. These source and editorial checks do not replace rendered review.
