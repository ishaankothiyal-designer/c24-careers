# Careers design foundation v0.1

**Latest card direction · 30 November:** CARS24 Turbo typography and colour tokens; Forward-inspired card composition, rounded shells, inset imagery and soft shadows. This supersedes the square/no-shadow card entries in the historical proposal below. Current mapping, source study and validation: [Forward card system](forward-card-system.md).

Status: proposed, awaiting review with Ishaan. Date: 30 November 2026.

Local review: `/?design-system`. The main page receives the editorial foundation with manual carousels and ecosystem hover interactions. No deployment has been performed. The existing stable production URL and Vercel project remain the deployment target. The UAT skill, installed copy and acceptance criteria have deliberately not been changed; the user asked to review this direction first.

## Direction

A restrained editorial Careers experience: strong CARS24 typography, open sections, clear grids, original people photography and enough space for the content. The reference informs composition; it does not replace CARS24's identity.

### Authority

1. Current user direction: retain CARS24 typography and colours; retire all prior pixel-style guidance; remove transitions and micro animations; use sharp card corners.
2. CARS24 brand typography and colour rules.
3. Turbo UI foundations and control/accessibility conventions, with an explicit `radius.none` override for Careers cards.
4. Reference-derived composition proposals below, pending review.

The earlier pixel direction is superseded. New work must not reintroduce pixel typography, dithering, stepped button silhouettes, pixel portraits, scrambled text or decorative pixel fields. Legacy assets and source modules remain available as history, but visual controllers are no longer initialized by the app. This is not yet a full migration of the inherited site to @cspl components.

## Studied references

- [Ivan Gorbunov / Codrops, 21 February 2025](https://tympanus.net/codrops/2025/02/21/designer-spotlight-ivan-gorbunov/): inspected article text and rendered Manu Bañó showcase. Adopt the clean grid, purposeful composition, fine dividers, restraint and prioritisation of imagery/content. The article discusses mixed sans/serif typography and motion experiments; those do not transfer because CARS24 type and static interactions are explicit constraints. The Codrops article's own page chrome is not the target visual language. Not all embedded project videos were reviewed end to end.
- [Forward Careers](https://forward-v4.vercel.app/#careers): inspected rendered hero and complete accessible section structure. Useful for broad narrative bands, typographic confidence, photographic focus and a practical careers flow. Do not import Forward branding, font choices, motion, metrics or unverified employment claims.

## Foundations

| Area | Guiding rule |
| --- | --- |
| Typography | Keep local Geist and the current CARS24 responsive heading roles. No serif pairing or pixel display face. Body text stays regular, controls medium; hierarchy comes from scale, placement and space. |
| Colour | Keep CARS24 brand blue, white and existing neutral family. Use blue for actions, links and selective emphasis. Partner logos retain their own exact approved colours and proportions. |
| Grid | Align related text and images to shared edges. Split editorial introductions on larger screens and stack on small screens. Use `minmax(0,1fr)` tracks. Avoid decorative card nesting. |
| Rhythm | Use Turbo spacing steps: 8, 16, 24, 32, 48, 80 and 120. Values describe spacing, not the retired pixel-art aesthetic. Section rhythm should feel generous, with narrower reading widths for body copy. |
| Cards | All cards and their media use zero radius. No perspective, blur, hover tilt or floating shadow. A fine neutral border is enough where framing is useful. |
| Controls | Clear labels, immediate selected/disabled/error feedback, visible focus and at least 44px interaction targets. No stepped clip paths. |
| Photography | Use existing original people/workplace photography with honest captions. No generated employee portraits, random stock imagery or decorative pixel rendering. |
| Motion | No CSS transitions or animations, JS choreography, autoplay, parallax, smooth scrolling, hover transforms or text reveals. Content must be readable immediately. Native scrolling and immediate filter/dialog/tab actions remain functional. |
| Responsive | Collapse content according to reading order. Maintain readable text, original image proportions, reachable controls and no document overflow. |

## Token provenance and implementation boundary

Inspected local Turbo UI source at `/Users/a39236/Desktop/AI Workflow/Testing DLS 3.0/Design system poc - NIHAL/turbo-ui/packages/theme/src/`:

- `color-tokens.ts`: `brand-blue.300 = #4736FE`, `neutral.950 = #0A0A0A`, `neutral.600 = #525252`, `neutral.300 = #D4D4D4`, `neutral.50 = #FAFAFA`.
- `font-tokens.ts`: `lg = 1.125rem`, `sm = .875rem`, `2xl = 1.5rem`.
- `design-tokens.ts`: spacing steps and `allBorderRadiusTokens.none = 0`.
- `tailwind-config.ts`: Geist family.

The foundation stylesheet contains a small named CSS snapshot of inspected values, while the existing responsive type scale remains in `src/styles/typography.css`. It adds no UI dependency. This inherited app has no installed @cspl packages; samples use semantic native HTML and are review specimens, not a claim that production components have been migrated. A full package migration is separate implementation work after the visual direction is agreed. No theme switcher is added to this single-brand Careers review.

## Changes in this proposal

- Dedicated responsive specimen at `/?design-system`: principles, typography, colour, controls, card treatment and a photographic careers composition.
- App no longer loads the captured Base/GSAP/Lenis script or initializes pixel, WebGL, paper, depth carousel or footer choreography.
- Builder projects become a sharp-corner static grid; project activation remains wired.
- Letter uses its complete readable DOM fallback without a scroll runway or animated paper.
- Existing company/life/role carousel actions snap immediately.
- Global CSS disables transitions/animations, including pseudo-elements. Buttons lose pixel outlines; card/media corners become square.
- Old section CSS/modules remain in source as a staged migration boundary. Do not mistake dormant animation tests/assets for active product requirements.

## Review decisions

Review these together before promoting this proposal into UAT rules:

1. Is the overall restraint and amount of white space right for Careers?
2. Is the existing heading scale strong enough, and is blue emphasis balanced?
3. Should builder stories stay in a static grid or become a manually navigated, immediate photo rail?
4. Are thin framed cards appropriate for values, or should those become open editorial rows?
5. Agree the full-page layout and imagery direction, then update the repository UAT skill and installed copy together.

The current main page is a foundation reset, not a completed redesign of every section. Final composition and component migration remain subject to this review.

## Validation for this draft

- Production build passes; `npm test` passes all 221 tests after updating two carousel expectations from smooth motion to immediate navigation.
- Review specimen checked at actual viewport widths 320, 375, 414, 768, 1024, 1280 and 1440: no document horizontal overflow. Main page checked at the same widths with no document horizontal overflow.
- Desktop specimen and 390px specimen visually inspected; interactive tab changes verified.
- Builder project popup opening/closing verified. Careers listing renders its local read fallback; search empty state and clearing search verified. Role detail popup opening/closing verified. No application was submitted; live job freshness and submission integration were not revalidated.
- Full independent UAT was deliberately not invoked before the requested review. Physical-device and assistive-technology testing are not established by these checks.

## 30 November follow-up: preserve carousels and hover interactions

Latest explicit user correction supersedes the static builder-grid and disabled-hover parts of this proposal. Keep manual horizontal carousels for builders, roles, ecosystem and life photos, with touch/trackpad scrolling, keyboard navigation, visible previous/next controls and existing popups. The builders retain all twelve approved people. Keep sharp corners, current typography and non-pixel buttons. Autoplay and old depth/blur choreography remain retired. The five values stay in the specifically requested 3+2 card grid.

The ecosystem photo-to-logo hover/focus interaction is explicitly retained, including Cars24, Loans24 and Insure24. It is a scoped exception to the global motion reset; reduced motion swaps without zoom/blur or transitions.

Navigation controls use the actual Turbo UI IcoMoon font and `chevron-left-small-outline` (`ec56`), `chevron-small-right-outline` (`ec5f`) glyphs copied from the inspected `packages/theme/src/icons.ts` and `icomoon.ttf`. `src/design-system/turbo-icons.js` and `src/styles/turbo-navigation.css` adapt these exact assets to the legacy semantic HTML. This is not an installation of @cspl components; no new library is introduced. Source: local CSPL-CARS24/turbo-ui checkout under Testing DLS 3.0/Design system poc - NIHAL.

Validation for the follow-up: production build and 221 tests pass. Browser verified builder Next movement, Home/End navigation with disabled end control, project-popup activation, company Next, role Next, Life photo Next, exact icon font rendering and 48×48 control geometry. Verified actual mouse hover on Cars24, Loans24 and Insure24 reaches photograph opacity 0 and logo opacity 1. Responsive document widths equal viewport widths at 320, 390, 768, 1024 and 1440px while the builder rail remains horizontally scrollable. Physical-device swipe was not separately tested.

## Confirmed looping navigation · 30 November 2026

User clarified that both carousel wraparound and iterative UAT fixes are required. This supersedes the bounded endpoint portion of earlier manual-carousel notes. The four active homepage rails and shared role/project/programme popups wrap manually in both directions; Home/End remain explicit endpoints, zero/single/no-overflow collections remain stable, and no autoplay is introduced. Deliberate outward edge touch wraps, with native vertical/pinch/cancel handling preserved. This is logical wraparound navigation, not a seamless cloned infinite strip.
