# UI/UX Pro Max application · 30 November 2026

Scope: overall local Careers design after removing the Iceberg model. Current brand/typography, sharp editorial cards, retained manual carousels, approved copy and partner brands remain authoritative; Pro Max does not replace them with another theme.

Ran the installed `ui-ux-pro-max/scripts/search.py` database for:

- UX: `carousel navigation keyboard accessibility responsive motion` (five results: keyboard navigation, skip links, motion sensitivity/reduced motion, heading hierarchy).
- Landing: `editorial careers recruitment hierarchy whitespace cards` (three results: clear hierarchy, a focused primary action repeated at meaningful stages, spacious mobile-first composition).
- React: `accessibility keyboard focus responsive` (three results: dialog focus restoration, visible form labels, semantic controls).

Applied acceptance checks: keyboard-accessible carousel controls with Turbo UI icons and 48px targets; clear heading/CTA hierarchy; no new decorative motion or autoplay; photo-to-logo hover remains an explicit scoped exception with reduced-motion support; preserve native vertical scroll; inspect focus traps/restoration, real loading/empty/error states, readable responsive card anatomy, and direct routes/refresh. Independent UAT findings and coordinator fixes are recorded alongside this note.

Coordinator fixes from the independent loop: fixed the letter intro's white-on-pale contrast; restored reference values drawings as static artwork; removed placeholder-only project media; preserved a real #builders alias for existing shared-link dismissal; removed rounded portrait masks and stepped filter remnants; nested FAQ questions as H3 below the section H2; changed empty-state headings to direct “No open roles right now” / “No matching roles”. No replacement font, palette or unrelated UI library was introduced.
