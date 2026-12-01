# Ecosystem brand-card review — 1 December 2026

Status: approved by the user on 1 December 2026 and applied locally to ecosystem logo panels and company dialogs. Existing photo-to-logo interaction retained. No deployment performed.

- Vehicle Info: original brand-blue variant exported from Global Brand Book, node 3735:945; blue #456DFF. White wordmark with the source tricolour app symbol retained.
- CarInfo: original all-white variant exported from node 3762:427; teal #13C2C2 from the source brand-green surface.
- Team-BHP: requested white-on-red treatment, proposed red #D71920. Shared source only supplies the black/red raster logo (node 1969:568). Native SVG filter preserves the supplied pixels and transparency while displaying the foreground white. This retains source raster softness. No dedicated red-background brand guideline was supplied.

All review cards are 1000 × 680, with proportional centred artwork at 56% card width. PNGs rendered from the corresponding SVGs using resvg. A generated Team-BHP draft was rejected because it changed the tachometer, lettering and tagline; the review PNG uses the original source artwork instead.

Source file: https://www.figma.com/design/SSpyY68NcPz25QYpXmTnLt/Global-Brand-Book
Prior reference evidence: ../2026-11-30/README.md

## Implementation validation

- `npm run build` passed; existing Vite chunk-size advisory remains.
- `npm test` passed: 249 tests, zero failures.
- Rendered Chrome checks at 1440px and 375px: all three card logos and dialog logos loaded; exact approved background colours computed; revealed logos remain unblurred; no document horizontal overflow.
- Visually inspected the three desktop card screenshots saved alongside this file. Mobile card screenshots are also retained.
