# Roles Skill and role-card copy · 30 November 2026

Implemented at the user's request after reviewing the original/proposed three-card table and receiving the corrected section heading and more descriptive headline direction. All seven current public openings were checked through the production read-only API list and individual role descriptions on 30 November 2026. Existing source records: [15 November role provenance](uat/2026-11-15/preproduction-copy.md).

The latest heading is **Problems you could work on**, superseding **Choose your problem**. Card actions use **View role details** on both homepage and listing. Shared problem headings in role details inherit the same editorial mapping; official job titles and descriptions remain intact.

## Copy mapping

| Official role | Original title | Original supporting copy | Updated title | Updated supporting copy |
| --- | --- | --- | --- | --- |
| Builder - Evaluation Engineer | Help people trust the cars they buy | Inspect cars at customer sites and document their condition, giving the team accurate findings to work from. | Improve the quality of cars through reliable inspections | Identify issues and document each car’s condition clearly, so the team can make better sourcing decisions. |
| Builder - Key Accounts | Build lasting relationships with key accounts | Build dealer relationships in the field and turn partner leads into car-sourcing opportunities, helping grow the procurement network. | Build dealer trust to bring more cars onto CARS24 | Build relationships with dealers and sourcing partners, turning their car leads into opportunities to grow our supply. |
| Builder - Retail Associate | Help people find the right car | Call prospective customers, follow up on leads and use negotiation to help turn interest into sales. | Turn buyer interest into a car purchase | Call prospective buyers, follow up on leads and support negotiations to help them choose their next car. |
| Builder - Procurement Associate | Help dealers buy through our auctions | Engage dealers in car auctions, encourage competitive bids and build repeat transactions to grow activity on the platform. | Build auction trust so more dealers transact, more often | Help dealers participate confidently in our auctions, place bids and return for their next purchase. |
| Builder - Listing | Make the right cars easier to discover | Help sellers list their cars and coordinate buyer conversations, making it easier to move from an enquiry to a completed transaction. | Make it easier for car sellers to find a buyer | Help sellers list their cars and connect with buyers, keeping enquiries and negotiations moving towards a sale. |
| Builder - Closure | Help buyers complete a purchase | Guide buyers through listed cars, answer questions and support negotiations so they can complete their purchase. | Help buyers move from car enquiries to a purchase | Guide buyers through listed cars, clarify the details and support negotiations so they can move ahead with confidence. |
| Builder - Procurement | Find the right cars at the right value | Review inspection reports, photos, videos and service records to spot risks and inconsistencies before procurement decisions are made. | Spot car-condition risks before sourcing decisions are made | Review inspection reports, photos, videos and service records to uncover damage or inconsistencies before sourcing decisions are made. |

## Reusable skill

Installed at `~/.codex/skills/roles-skill/SKILL.md`, displayed as **Roles Skill**, and mirrored at [the repository copy](../.agents/skills/roles-skill/SKILL.md). Invoke as `$roles-skill`. Keep the two copies aligned when updating this learning. The skill explains problem-first headlines, concise mechanism/purpose copy, role boundaries, original/proposed review tables, and clear next actions. It does not authorize deployment.

## Validation

- Current public feed: seven openings; all seven current job descriptions read. No applicant data accessed or applications submitted.
- Independent UX writing sub-agent reviewed the role distinctions and remaining four rewrites.
- Required production build passed; existing Three.js/paper chunk-size advisory remains.
- Full suite: 229 tests passed, zero failed. Existing checks updated for new editorial strings and CTA; title normalization and department-independent mapping checked for all seven reviewed roles.
- Skill validator passed. Installed and repository skill files match.
- Local browser: updated heading and all seven title/summary/action pairs rendered. Card and headline dimensions showed no clipping at desktop and 390px width; mobile document width equalled the 390px viewport. Opened the Evaluation Engineer role from its card and verified the matching new heading, original official title and existing application-availability state. Closed details and reset viewport override.
- No deployment performed.
