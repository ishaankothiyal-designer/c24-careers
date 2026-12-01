# Independent visual and responsive UAT — 30 November 2026

Local app: http://localhost:5173/. Reviewer: visual_uat. Chrome extension browser through CUA; IAB unavailable to this reviewer. No product files changed. Review included parent fixes arriving by hot reload.

## Result

No remaining material visual defects found in this pass. Initial letter contrast defect and foundation drift were reported, fixed by coordinator, and visually rechecked. This is bounded browser acceptance evidence, not accessibility certification or physical-device testing.

## Actual rendered viewport coverage

| Viewport | Evidence inspected |
|---|---|
|320×740|Hero; builders; roles and horizontal filters; ecosystem; support; life photo/caption; letter; values; FAQ. No page overflow.|
|375×812|Closing Join us block and footer. No page overflow.|
|390×844|Values stacked cards; builder rail navigation; builder popup; company popup. No page overflow.|
|414×896|Ecosystem rail, complete first card and controls. No page overflow.|
|768×1024|Builder rail, controls and roles boundary. No page overflow.|
|834×1112|Builder/roles transition and filter strip. No page overflow.|
|1024×768|Five values cards in intended 3+2 grid with static line drawings. No page overflow.|
|1280×800|Letter contrast fix and readable body/signature. No page overflow.|
|1440×1000|All active sections and true footer end; ecosystem pointer hover; builder direct route and popup. No page overflow.|
|844×390|Short landscape header, ecosystem heading/CTA and rail start. No page overflow.|

Viewport width and document scrollWidth were equal at every tested width. Horizontal partial cards are intentional rail peeks, not document overflow. Temporary viewport override reset before handback.

## Verified resolved findings

|Initial finding|Resolution evidence|
|---|---|
|Letter intro white on near-white foundation, making heading and supporting copy nearly invisible|Coordinator changed intro colors; dark heading and muted subheading visibly readable at320 and1280. Letter body and signature remain intact.|
|Builder portrait rounded corners inconsistent with sharp foundation|Rechecked320 and768 screenshots: portraits square within sharp cards.|
|Stepped role filter chips despite non-pixel foundation|Rechecked320 and834: rectangular filters; latest rendered listing uses pressed buttons.|
|Absent project media rendered placeholder frame|Direct route -> Next project to Nishant: story begins with title and prose, no placeholder frame or placeholder text.|
|Builder alias mismatch|Escape from direct-route popup returns /#builders and actual builder rail; ordinary popup dismissal returned to /#builder and focus returned to Manvi trigger.|

## Interaction and route checks

- Direct /builders/manvi-mehrotra/ opens correct full project popup. Refresh preserves story. Next project changes URL to /builders/nishant-arora/ and correct content. Escape dismisses popup. Popup close receives visible focus ring; after ordinary card dismissal focus returned to original Manvi trigger.
- Manual builder next/previous controls advanced counter from Builders1–1 to2–2 on phone and returned; builder cards remain clickable. Endpoint wrapping added and rechecked below.
- Company next advanced counter to2of8; previous returned1of8. Loans24 Know more opens readable popup on390; Escape dismisses it.
- Actual CDP pointer mouse movement verified Cars24, Loans24 and Insure24 photo-to-logo brand hover states on1440. Mouse departure restores photo. Existing hover interaction preserved.
- /careers/ direct navigation and refresh render listing. Searching a nonmatching keyword renders explicit No matching roles fallback. Clearing search restores7 roles. Engineering department button reaches no-match fallback and exposes Clear filters. No application submitted.
- FAQ expanded/collapsed state works on320; Flatland opened and previously expanded founder answer closed. Question headings now H3 in accessibility tree.
- True footer end reached at1440: scrollY7092.5, computed maximum7092, footer bottom999.8 in1000px viewport. Closing Join us block and footer also visually inspected375.
- Active page sequence visually confirmed: hero, builder rail, key problems, ecosystem, support, life, static letter, five values, FAQ, closing CTA, footer. Iceberg absent. No empty Iceberg-sized gap observed.
- Life photos loaded after native lazy loading. Rechecked settled state rather than interpreting initial image delay as missing media. Complete photo proportions preserved, carousel captions readable.

## Non-blocking observations

1. Resolved P3 visual consistency: /careers/ no-match pixel artwork was removed by coordinator. Final DOM recheck confirms no empty-state SVG.
2. P3 density: phone builder cards reserve substantial empty space between short summaries and bottom-aligned portrait because all cards share height for the longest summary. Measured Manvi card at320: name bottom1018.664 to portrait top1189.914 =171.25px; card537.86px high and262.4px wide. Readability and controls remain intact; optional compact mobile height strategy could reduce scroll without changing carousel behavior.

## Evidence and limitations

CUA screenshots were captured inline in tool outputs for the above viewport/route states. Screenshot API returns JPEG bytes but documented browser API in this session provides no local filesystem save capability; no fabricated evidence filenames are claimed. Physical iOS/Android devices, touch inertia, browser zoom200%, screen-reader announcements, full tab-order traversal and contrast instrumentation were not comprehensively tested. Short landscape checked section/header reachability, not every card at that orientation. This pass does not claim all sections at every matrix size; each active section was visually checked on representative phone and desktop layouts, with intermediate-width stress samples.

## Final wrapping recheck after user clarification

At390×844, all four landing rails now wrap through manual controls without autoplay. Previous from initial position reached actual horizontal maximum; Next returned scrollLeft0:

|Rail|Previous endpoint measured|Next endpoint|
|---|---:|---:|
|Builders|3759.5 of3760px|0|
|Roles|1870 of1870px|0|
|Ecosystem|2376.5 of2376px (subpixel rounding)|0|
|Life|4671 of4671px|0|

Builder viewport Home then ArrowLeft wrapped to maximum; ArrowRight returned0. Direct Manvi popup Previous wrapped to /builders/suraj-hatwal/; refresh rendered correct Suraj story with no placeholder. Next wrapped to Manvi. Escape dismissed to /#builders. Live first role popup Previous wrapped to last role a6ad6faa9243f8; Next returned first role a6a425523b4d48. Evaluation Engineer displayed Applications unavailable in existing role integration; application flow was not submitted or certified. Swipe endpoint behavior was not physically touch-tested. Final empty-state SVG absence confirmed. Viewport override reset again after final checks.

No-overflow/empty rail check: landing Engineering filter gives explicit No matching roles recovery panel. Previous role and Next role buttons both disabled and hidden (zero-height), empty track width/scrollWidth0. Screenshot confirms no inert arrow controls in the empty result area. Existing builders/company/life have overflow in tested viewports, so their no-overflow runtime branch was not artificially simulated.
