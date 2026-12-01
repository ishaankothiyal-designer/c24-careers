# Careers company section · 30 November 2026

Reference: https://forward-v4.vercel.app/ (live HTML retrieved 30 November 2026), “Company cards (V3 copy)” and company ticker. Images copied from the existing local reference checkout `/tmp/c24-forward-source/assets/`, sourced from https://github.com/shaktiarora-cars24/Forward/tree/forward-v4 (the same reference used for builder stories).

Eight cards in source order: Cars24, Loans24, Insure24, CarInfo, Vehicle Info, Team-BHP, Crashfree India and Deployment. Short descriptions and expanded text are retained verbatim from Forward. Source claims are reproduced reference content, not independently verified corporate or product facts. No ownership or additional-company claims added.

Adaptation: centre Careers heading, existing Careers introduction and About Cars24 destination, Geist type, existing ink/blue/white tokens, rounded outlined cards, monochrome Forward photographs, manual carousel navigation and native company detail dialogs. The illustrated banner is replaced by the requested company cards. A compact continuous ticker follows the cards, with a pause button, hover/focus pause, offscreen/hidden-document pause and a fully visible static wrap under reduced motion. Duplicate ticker content is hidden from assistive technology.

Scope: company section only. Existing in-progress builder-story and hero changes are preserved. No deployment requested or performed.

Validation: `npm run build` passed; `npm test` passed (220 tests). Browser layout checks at 320, 375, 390, 414, 768, 1024, 1280 and 1440 CSS px confirmed centred text, viewport-width section bounds, no document horizontal overflow, and 44 × 44 carousel controls. Desktop and 390 px dialog visually reviewed. Opened all eight detail dialogs and verified Escape close; confirmed keyboard End reaches the track end and disables Next, and Home returns to the start. Verified ticker pause button state and static wrapped reduced-motion presentation. Physical-device touch behavior was not separately tested.

30 November browser-annotation correction: remove both Careers introduction paragraphs. Keep the centred heading and existing About destination, now using the stepped black Careers Craft primary CTA. Cards and ticker remain in place.

30 November follow-up (browser comments 1–3): heading is now “The ecosystem you’ll help build”; the stepped CTA reads “Explore Forward ↗” and opens https://forward-v4.vercel.app/#top in a new tab. All eight original colour `*-logo.webp` assets were retrieved directly from the live Forward `/assets/` path. Cards reproduce Forward’s pointer-entry-origin photo blur/zoom → colour-logo reveal, including its timings and keyboard focus behavior. Hover is restricted to hover-capable pointers; reduced motion removes zoom/blur and uses an opacity crossfade. Careers typography, card geometry, content and detail dialogs remain in place.

Validation: browser checks at 320, 375, 390, 414, 768, 1024, 1280 and 1440px found no document horizontal overflow. All eight logo images decoded after traversing the rail. Pointer hover and keyboard-focus logo reveals were verified, along with the Loans24 dialog and Escape close. Reduced-motion transforms were verified as `none`. No deployment performed.

30 November Figma brand-book correction: the three Forward-sourced logos for Team-BHP, Vehicle Info and CarInfo are superseded in the cards and company dialogs by exact assets from the user-supplied Global Brand Book. The three new marks fade in sharply on white; photograph blur/zoom remains. Source-node mapping, local evidence, naming/type/palette guidance, source inconsistencies and validation: [Partner brand reference](brand/2026-11-30/README.md).
