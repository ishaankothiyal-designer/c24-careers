# Careers cards · CARS24 type and colour, Forward composition

Confirmed user direction, 30 November 2026: “Other than the typography and color tokens (those need to be Cars24), the rest should be inspired from the forward pages.” This supersedes the earlier square-card/no-shadow proposal for the repeated content cards. Existing manual loops, accessible popups, exact partner marks and scoped ecosystem hover interactions remain authoritative.

## Sources studied

- Local CSPL-CARS24/turbo-ui checkout: `packages/theme/src/font-tokens.ts`, `tailwind-config.ts`, `color-tokens.ts`; `packages/components/service-card/src/styles.ts`, `video-card/src/index.tsx`, `story-card/src/index.tsx` and `compact-car-card/src/index.tsx`.
- [Forward Careers](https://forward-v4.vercel.app/#careers), inspected live in the browser in light and dark modes. Local Forward snapshot at `/tmp/c24-forward-source/index.html`, branch `forward-v4`, commit `e9440483587ac1f6c0f3c42c1f553e989d5ae3a8`, supplies `.dc-card`, `.biz-card`, `.biz-body`, `.val` and `.ct-grid` anatomy.

Turbo cards consistently separate stronger titles from regular descriptions and smaller metadata. Dense service/inventory cards use compact sizes (11–16px); those dimensions are not copied literally onto long editorial Careers stories. The Careers mapping uses larger existing Turbo font tokens while retaining the same hierarchy.

| Careers role | Turbo source | Applied style |
|---|---|---|
| Builder, role, company and care titles | `fs-200`, `semibold`, `leading-130` | Geist 20px / 26px, 600 |
| Company and care descriptions | `base`, `normal`, default leading | Geist 16px / 21.76px, 400 |
| Builder bylines, role metadata and photo captions | `sm`, `normal`, default leading | Geist 14px / 19.04px, 400 |
| Builder department label | `xs`, `semibold`, `leading-130` | Geist 12px / 15.6px, 600 |
| Card action links | `base`, `medium`, default leading | Geist 16px / 21.76px, 500 |
| Large illustrated values titles | `2xl`, `semibold`, `leading-130` | Geist 24px / 31.2px, 600 |

Card text uses normal tracking rather than the page's tight display-heading tracking. Source-mapped colour aliases remain `--cf-brand` (brand-blue.300), `--cf-ink` (neutral.950), `--cf-muted` (neutral.600), `--cf-line` (neutral.300) and `--cf-paper` (white). Approved partner logos preserve their own artwork colours.

Forward supplies the 22px card shells, 14px inset portrait corners, 20px outlined values cards, quiet soft shadows, comfortable insets, monochrome media, 368:266 ecosystem image ratio, bottom-aligned portraits/actions, fine care-grid dividers and existing photo-to-logo reveal. The twelve Careers builders, long-form stories and role data remain intact. The latest manual looping rails remain in place; this composition pass does not revive Forward's autoplay/depth/blur carousel.

Implementation: `src/styles/forward-card-system.css`, loaded after legacy overrides. This is an explicit token snapshot and CSS adapter for the inherited native HTML, not a claim of a full @cspl component migration. No dependency or theme switcher was added. Page-level hero/section typography is outside this card refinement.

## Validation

Production build and 227 existing tests passed. Settled browser widths 320, 375, 390, 414, 768, 1024, 1280 and 1440px had document widths equal to their viewport widths. Computed typography checked against the mapping above; builder and company cards visually reviewed on phone and desktop. Builder popup activation and company detail dialog checked. Builder and ecosystem previous controls reached their final physical positions (3857/3857px and 1806.5/1807px at 1440px); next returned to the start. Existing ecosystem photo-to-logo reveal remained visible through card interaction. Keyboard focus ring and the actual Turbo chevrons remain in place. Physical-device gestures were not separately rerun for this CSS-only refinement. No production deployment.
