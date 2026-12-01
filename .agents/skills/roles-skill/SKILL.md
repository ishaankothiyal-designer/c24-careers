---
name: roles-skill
description: Write or restructure careers role cards as specific problems candidates could work on, using the actual role context and concise supporting copy. Use for role-card titles, summaries and next actions; preserve published job facts and application flows.
---

# Roles Skill

Translate a job's responsibilities into a problem a candidate can understand and act on. Lead with the outcome the business needs, then explain how this role contributes. Avoid generic HR language, duty lists and vague aspirations.

## Writing approach

- Read the actual role description and identify the audience, problem, concrete work and intended outcome. A title or department alone is insufficient evidence for new responsibilities.
- Make the headline descriptive enough to stand on its own: action + specific problem or outcome, with the mechanism when it clarifies the role. Prefer roughly 6–12 plain words; clarity matters more than a hard limit.
- Use one short supporting sentence, usually 15–25 words, explaining the work and why it matters. Add context rather than repeating the title or listing every task.
- Keep roles distinguishable even when they share a department. Explain the business challenge without turning every job into a software-engineering or systems-design role.
- Use a descriptive next action matching its destination. For CARS24 role cards, use **View role details**; opening details is the next step before applying.
- Preserve official role titles, requirements, locations, application restrictions, attribution and source/application URLs. Editorial problem titles do not rename jobs in the source system.
- When showing proposals, map official role, original title, original supporting copy, proposed title and proposed supporting copy. When changes are authorized, apply the shared copy across card surfaces and verify dependent detail headings.
- Check hierarchy and readability in the existing UI: headline first, supporting sentence second, one obvious action. Keep the full copy readable on small screens. Apply UI UX Pro Max when available for interface review without imposing a new visual system.

## CARS24 learning · 30 November 2026

The latest requested section heading is **Problems you could work on**. It supersedes the earlier **Choose your problem** proposal.

Examples shaping the approved direction:

| Role | Problem headline | Supporting copy |
| --- | --- | --- |
| Evaluation Engineer | Improve the quality of cars through reliable inspections | Identify issues and document each car’s condition clearly, so the team can make better sourcing decisions. |
| Key Accounts | Build dealer trust to bring more cars onto CARS24 | Build relationships with dealers and sourcing partners, turning their car leads into opportunities to grow our supply. |
| Procurement Associate | Build auction trust so more dealers transact, more often | Help dealers participate confidently in our auctions, place bids and return for their next purchase. |

Role boundaries matter:

- Evaluation Engineer performs customer-site inspections and records findings. Do not promise ownership of designing the entire inspection system without a matching role brief.
- Key Accounts builds sourcing-partner relationships and car supply; Procurement Associate grows dealer auction participation and repeat transactions. Dealer trust connects both, but their outcomes differ.
- Procurement reviews inspection media and service records for vehicle-condition risks. It must not inherit Procurement Associate’s dealer-auction copy.
- Retail Associate engages prospective buyers through calls, follow-up and negotiation; Listing helps sellers list and connect with buyers; Closure guides buyers through listed cars and purchase completion.

These examples are dated editorial guidance, not proof that future vacancies have the same scope. Verify the current owning job source before extending mappings. For the Careers repository, shared copy lives in `src/role-problems.js`, rendering in `src/runtime/live-jobs.js`, and corrections in `docs/uat/feedback.md`.

## Validation and boundaries

Check that each reviewed role has distinct, source-grounded copy; normal title-format changes resolve consistently; unfamiliar roles do not acquire invented responsibilities; markup is escaped; and the existing role-detail/application destinations remain intact. Run the repository's required checks for implementation changes.

Show the original/proposed mapping before editing when requested. Existing authorization to implement does not require another copy-approval step. Skill use does not authorize publication or deployment. Delegate a UX writing review when the user requests it or the active task already authorizes it.
