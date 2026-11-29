# Careers/About consistency and live-job restoration

User direction: Careers is the source of truth for shared typography, section gutters/padding and spacing. About retains its viewport-height frames and natural-height closing CTA. Port the refined About iceberg and five-value presentation into Careers, while preserving the existing Careers conviction content. No deployment. Existing local changes must be retained.

Delegated groups:

| Group | Ownership | Intended result |
| --- | --- | --- |
| Local job browsing | Vite development API bridge and read-only role UI | Real jobs/details from the existing public production API when direct credentials are unavailable. No candidate-write proxy. |
| About shared styles | About-only parity stylesheet | Careers typography/spacing roles govern both pages; About layout ordering, original artwork and review baseline remain. |
| Careers iceberg | Runtime, scene HTML/CSS and exact blue assets | Current five-stage artwork/fades, 1–4 badges, responsive static mobile, stable pinning and full viewport frame. |
| Careers five convictions | Scoped gallery presentation and bounded carousel | Smaller shadowed art above titles and copy, no enclosing silhouettes, centered intro, manual responsive rail/grid and nearby controls. |
| Independent source audit | Read-only review | Check remaining confirmed source defects, shared scroll behavior and test coverage. |

Credential finding: GitHub PR #2 records credentials in Vercel, not source. The available Vercel sign-in returns 403 for the Careers project, so no secret values were retrieved or written. The public production jobs API is functioning. A development-only public read fallback restores role browsing without copying server credentials. Direct production recruitment integration is unchanged; local submission remains unavailable until full direct credentials are supplied.

External content tasks (Frontier demos, upstream job descriptions, approved optional founder narrative) retain their source dependencies. Source/build checks do not close pending live visual review. Browser access was previously rejected by automatic approval review; no workaround is authorized.

## Completed integration

All delegated implementation groups are integrated. Values CSS is loaded last in Careers. Independent review found a higher-specificity legacy negative margin on the values list; the exact selector now resets margin-block to zero in the new stylesheet. No other confirmed source blockers were identified.

Fresh checks: Careers 208/208 tests passed, production build passed (existing lazy paper-letter chunk-size warning remains); About 42/42 tests passed, production build passed (138 public files / 12.77 MiB). Fifteen shared typography declarations were compared directly and match exactly. Careers diff whitespace check passed.

Live read-only HTTP verification: localhost /api/jobs HTTP200 with seven original published jobs and the published-read-only source marker. A returned original ID resolves to HTTP200 with readOnly=true, supported=false and no application fields. Updated Careers values CSS/blue iceberg assets and About parity CSS serve HTTP200. No candidate submission was made.

The full runtime visual/responsive acceptance remains open; source checks and HTTP verification are not a rendered browser pass. Production has not been deployed or modified, no credentials were copied, and the About Version1 snapshot remains unchanged.


## Compact value titles and padding audit

The five conviction headings now use a scoped 22–24px size (clamp(1.375rem,1.6vw,1.5rem)) with line-height 1.2, mirrored in About. Section headings, body copy, family and weight are unchanged. Removed value-card bottom inset duplicated by the gallery's own paint-clearance padding. Audited section-rhythm/responsive-layout/production-polish layers: retain the canonical Careers section insets, panel insets and carousel focus/shadow clearance. Live visual acceptance is still pending; source checks do not close the layout goal.
