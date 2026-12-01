# December 1 annotated refinements

Local review target: http://127.0.0.1:5174/. No production deployment or hosting change was requested or performed.

## Acceptance

| Comment | Implemented behavior | Evidence |
| --- | --- | --- |
| 1 | Actual cursor-local perturbation of the existing SVG line geometry. Radius defaults to 60px, entropy 0.10; CSS/data properties configure them. Discreet readout appears on fine-pointer hover/focus. Strength reached 1.000 on hover and settled to 0.000 after leaving. No ambient drift. | hero-field-1440.jpg; tests/hero-strata-field.test.mjs |
| 2 | Shared light-blue studio surface across portrait card, caption and photo region. Photo top blends into that surface; no white backing exposed. Existing torso composition and separate reading row retained. | builder-seam-390.jpg |
| 3 | Gray Problems section; left-aligned heading/categories, underlined filters, heading-row View problems destination, landing-card View problem actions. Listing role semantics and destinations retained. | problems-1440.jpg; problems-320.jpg; role-card tests |
| 4–5 | The Ecosystem title, 16px card body insets and compact paragraph/action spacing. All eight cards stretch to the longest content, with aligned Know more baselines. Desktop card height is now 475.65px versus about 507.65px in the previous pass. | ecosystem-1440-final.jpg; all eight action tops 728.59px at review position |
| 6 | Removed Explore Forward from the visible ecosystem section; source URLs remain in attribution documents. | current section source; ecosystem-1440-final.jpg |
| 7 | Three equal Life image rows, 220px on desktop/tablet and 200px on phones, object-fit cover. Generated Inclusion image created through Higgsfield and integrated in overview/popup. Overview and popup visibly identify it as illustrative; alt identifies fictional AI imagery. Popup image remains uncropped. | life-1440.jpg; life-390.jpg; inclusion-popup-390.jpg; asset provenance in docs/life-galleries-2026-11-30.md |
| 8 | Static title/paper gap is 24px; animated desktop gap approximately 27–32px. Paper retains its 840px cap and complete approved text. Keep scrolling sits within the lower-left blank margin, clear of body and signature. | founder-1440.jpg; founder-390.jpg; viewport-matrix.json |
| 9 | Removed the visible artwork-pause toolbar. Runtime safely handles no button while retaining reduced motion, hidden-tab/offscreen pausing and disposal. | section source; values lifecycle tests |
| 10 | Original five hover phrases remain, now black on light pills; cursor icons keep Cars24 blue. | values-hover-1440.jpg |

## Rendered checks and fixes

Inspected 320, 375, 390, 414, 768, 834, 1024, 1280, 1440 widths plus 844×390 short landscape. All matrix records report zero horizontal document overflow. Every overview image row matched its target height, all eight company cards had equal heights, and all twelve builder captions remained separate from portrait painting.

Independent visual review caught a remaining phone issue that width-only checks missed: midpoint problem arrows crossed the active reading area. They now occupy a dedicated row through 600px, with 48px targets and 16px separation below the card at 320px. The updated screenshot was independently accepted. Desktop keeps side navigation. Earlier problems-320.jpg shows the header layout; use problems-controls-320-final.jpg for final control placement.

The ecosystem's earlier screenshot preceded restored action alignment. The final named screenshot is authoritative and was independently reviewed with all-eight-card geometry.

The generated Inclusion popup at 390px preserves the full illustration, complete disclosure, CareHer text and reachable close control. It does not establish additional policy or programme claims. Broader unprovided culture-story dependencies remain in the existing source ledger.

Reduced-motion check at 1440px: hero field strength 0.000 and inactive, readout hidden, static founder note, no visible pause CTA. Browser media/viewport overrides were cleared afterward. Live role reads were retained; no application was submitted.

## Asset generation

Higgsfield GPT Image 2.6, high quality, 2K, requested 16:9. Job d59dbb1c-8f82-44f1-838c-f502ce9e7ff7 completed. Optimized web asset: public/img/life/inclusion-higgsfield-2026-12-01.webp, 1600×905. Original PNG retained locally under output/life-inclusion-2026-12-01/. This is a fictional collaborative workplace illustration, not a photograph of Cars24 employees or a policy event.

## Validation and limits

Independent visual, UX-copy and brief-compliance reviewers rechecked source and captures. The coordinator owned the browser and final integration. No unresolved material issue remains within the reviewed changes. This is browser viewport emulation, not physical-device, cross-browser or screen-reader certification.

`npm test`: **242 passed, zero failures**. `npm run build`: passed, with the existing lazy Three.js size warning. `git diff --check`: passed. The local preview remains open with test overrides cleared. Existing production URL/project remain unchanged.
