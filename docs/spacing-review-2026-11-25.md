# Section spacing review · 25 November 2026

Scope: current local Careers landing page, all editorial sections and adjacent boundaries. Changes are local; no deployment.

Browser navigation to the local preview was denied by the origin permission gate during this request. This is a source/cascade review and corrective pass, not a rendered visual sign-off. No alternate browser surface or screenshot workaround was used after the denial.

## Shared rhythm

Existing tokens retained: section insets `clamp(48px, 6.25vw, 96px)`; introduction-to-content gap `clamp(24px, 3vw, 40px)`; column gap `clamp(24px, 4vw, 64px)`; card insets 24px desktop and 20px phone. Section inset is measured on each side of a divider, not the entire distance between two sections’ content. Controls end with zero extra bottom margin. Section headers collapse at 900px; the approved principle card grid retains its 4/2/1 breakpoints.

## Section and boundary findings

| Section / connection | Source finding and correction | Remaining review |
| --- | --- | --- |
| Navigation → hero | Hero inner padding previously stacked 140–167px above content on top of an 81/65px navigation reservation. Inner inset now uses the shared 48–96px section token. | Render headline/art proportions and first fold at narrow/short screens. |
| Hero → AI builder stories | Builder retained a 24px top override for its former position after the ambition stickers. Uses shared inset now. Pixel-art fade/overlap is preserved. | Check painted art-to-divider distance, not just element boxes. |
| AI stories → company | Both now use shared section insets; builder controls no longer add section-end margin. | Inspect long story cards and last View more card against the company heading. |
| Company overview | Paragraph margins were added to the flex column gap. Reset margins, retain one 24px text gap; title/body keep shared columns. About link keeps a 44px target and left alignment. | Render paragraph wrapping and mobile whitespace. |
| Company → roles | Company now shares roles’ section inset and standard column-collapse breakpoint. Role intro uses the shared content gap. | Inspect filter/card separation with real API data and failure state. |
| Roles → support | Removed extra toolbar bottom margin; source role cards/application behavior remain unchanged. | Real cards and error/retry content may alter the final content edge. |
| Support → photos | Support and photos now share section inset and heading columns; all heading/body default margins are reset. | Check last programme card and first photo together. |
| Photos | Caption gap and track/control gap now match the other carousels; last toolbar adds no bottom margin. Full photos remain contained. | Judge letterboxing and actual event-photo composition on desktop and phone. |
| Photos → letter | Photo exit is normalized. Static letter uses the same top inset, content gap and bottom inset. | Animated desktop letter’s entrance is retained pending actual visual inspection. |
| Letter → FAQ | Existing animated exit overlap retained. Static letter’s extra pin padding is removed so only the defined exit inset remains. | Inspect open/folded states and the FAQ arrival under motion and reduced motion. |
| FAQ → working principles | Shared section inset; principles introduction aligned to equal columns and the same mobile collapse as support/values. | Check expanded FAQ lengths and divider distance. |
| Working principles → values | Both use shared section insets. Values heading-to-sticker distance now matches principles heading-to-grid distance. Existing 4/2/1 cards and sticker paint clearance retained. | Check long value labels and organic silhouette text clearance visually. |
| Values → closing | Values formerly used its own compact bottom spacing; now uses the same section exit as the closing entrance. | Judge final sticker/art transition and closing display scale. |
| Closing → footer | Closing keeps standard section inset. Footer reveal/large intentionally cropped C24 geometry left intact. | Check document-end reveal, legal row and short landscape viewport. |

## Verification

Build, automated tests and diff check are run after this change. These cannot validate the rendered aesthetic result. Required visual follow-up: phone 320/390/414, tablet 768/834/1024, desktop 1280/1440, plus short landscape, inspecting both each section and both sides of every divider. Retain normal motion and reduced-motion checks for the letter and footer.

Final source validation: `npm run build` passed; `npm test` passed 191/191; `git diff --check` passed. The pre-existing lazy paper-scene bundle-size warning remains. Visual acceptance stays open because preview access was denied.
