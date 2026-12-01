# Compact bold hero · 30 November 2026

The user requested the horizontal wave-line pattern from their supplied Variant screenshot, used very subtly behind the existing $100Bn consumer AI headline, with reduced padding and extremely bold typography. The linked https://variant.com/community currently redirected to authentication, so its underlying design was not assumed; the attached screenshot supplied the actual pattern evidence.

UI/UX Pro Max's typography search returned the bold editorial/type-as-hero direction. A separate Typography Agent verified that local Geist Variable supports real 100–900 weights and recommended hero-only 850, tightened tracking, responsive sizes and explicit accent-line wrapping. Existing Geist and CARS24 blue are retained. No replacement fonts were added.

Implementation: `src/styles/hero-strata.css` is loaded last by `src/main.jsx`. It overrides the legacy stage's art-reservation padding, the inner foundation padding and the global 550 heading weight only for this opening. The headline uses 850, desktop `clamp(64px,8.4vw,112px)` / .98 line-height / -.055em tracking, and mobile `clamp(32px,10vw,64px)` / 1.02 / -.05em. The header retains clearance, with roughly 40–56px of desktop stage padding and 32px/28px on mobile.

`public/img/hero/strata-lines.svg` is an original local vector pattern made of horizontal lines with small sinusoidal displacements, inspired by the screenshot. It is a CSS decorative background at 13% opacity with top/bottom fade and a white center veil. It has no motion or pointer handling and adds no canvas/controller. The Join us link remains unchanged.

Browser verification: 1280px font 107.52px and computed weight 850, total hero 462.9px; 768px font64.5px; 390px font39px; 320px font32px. Desktop/tablet use two lines; mobile uses three. Document width equals viewport at every tested size. Device emulation was cleared after inspection. Build and all 227 tests passed. No production deployment.
