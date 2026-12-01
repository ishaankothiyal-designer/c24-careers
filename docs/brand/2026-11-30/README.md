# Partner brands — verified reference, 30 November 2026

Purpose: user-requested study of the supplied Global Brand Book sections, reusable source reference, and replacement of Team-BHP, Vehicle Info and CarInfo logos in the Careers ecosystem carousel and its company dialogs. This is a scoped reading of three supplied sections, not a review of every page in the Global Brand Book. The user explicitly requested memory retention. No deployment requested.

## Source map

| Reference | Figma source | Local evidence |
| --- | --- | --- |
| Cars24 partner lockups | [1969:533](https://www.figma.com/design/SSpyY68NcPz25QYpXmTnLt/Global-Brand-Book?node-id=1969-533) | `partner-lockups.png`, `partner-lockups-context.txt` |
| Vehicle Info brand guideline | [3735:67](https://www.figma.com/design/SSpyY68NcPz25QYpXmTnLt/Global-Brand-Book?node-id=3735-67) | `vehicle-info-guideline.png`, `vehicle-info-node-map.xml` |
| CarInfo brand guideline | [3762:40](https://www.figma.com/design/SSpyY68NcPz25QYpXmTnLt/Global-Brand-Book?node-id=3762-40) | `carinfo-guideline.png`, `carinfo-context.txt` |

Read through Figma MCP design context and screenshots on the date above. Local screenshots are reference evidence only; implementation uses original individual assets returned by design context. Download URLs are temporary and are not used in the app.

## Asset manifest and decisions

| Brand | Exact source node | Local asset (under `public/img/brand-book/`) | Implementation |
| --- | --- | --- | --- |
| Team-BHP | [1969:568](https://www.figma.com/design/SSpyY68NcPz25QYpXmTnLt/Global-Brand-Book?node-id=1969-568), `TEAM BHP LOGO black 1` | `team-bhp.png`, 704 × 251 | Original tachometer, black/red TEAM-BHP.COM wordmark and embedded tagline, on white. No dedicated Team-BHP guideline was supplied; do not infer typography or a wider palette from this lockup. |
| Vehicle Info | [3735:877](https://www.figma.com/design/SSpyY68NcPz25QYpXmTnLt/Global-Brand-Book?node-id=3735-877), primary light-background `Main` | `vehicle-info.svg`, 547.887 × 88.259 | Original tricolour car icon and black two-word wordmark; use the primary light-background asset unchanged. |
| CarInfo | [3762:409](https://www.figma.com/design/SSpyY68NcPz25QYpXmTnLt/Global-Brand-Book?node-id=3762-409), primary light-background `Main` | `carinfo.svg`, 388.491 × 82.4715 | Original teal steering-wheel mark and blue wordmark, on white, unchanged. |

Source dimensions and SVG root attributes are retained; CSS scales the image proportionally. The full lockup with Cars24 is reference evidence, not the asset for independent company cards. Existing photographs, company copy, page typography, Explore Forward destination, rail controls and ticker stay in place. The same new logo is used in the associated dialog to avoid showing a superseded identity after activation. Older downloaded Forward assets remain available as provenance but these three old logos are no longer referenced by this section.

## Vehicle Info rules

- **Name:** Vehicle Info, two words, both capitalised. The naming page rejects Vehicleinfo, VehicleInfo and VI. Source: [3735:976](https://www.figma.com/design/SSpyY68NcPz25QYpXmTnLt/Global-Brand-Book?node-id=3735-976).
- **Logo:** use the original mark; preserve aspect ratio and proportions. Use an approved light/dark/brand-blue configuration appropriate to its surface. Digital minimum display height is 32px; print minimum is 15mm. SVG and PNG are specified.
- **Clear space:** the construction section uses the V letter height; the usage section says icon height. The implementation uses the larger icon-height space on each side, with a 268px minimum on these cards so the wider Vehicle Info mark remains at least 32px high on a 320px viewport. Sources: [construction 3735:270](https://www.figma.com/design/SSpyY68NcPz25QYpXmTnLt/Global-Brand-Book?node-id=3735-270), [usage 3735:864](https://www.figma.com/design/SSpyY68NcPz25QYpXmTnLt/Global-Brand-Book?node-id=3735-864).
- **Palette:** Primary Blue `#456DFF`; Deep Blue `#0F172B`; White `#FFFFFF`; soft tones Mist `#F1F5F9`, Line `#E2E8F0`, Slate `#62748E`. These are recorded brand values, not replacements for Careers tokens.
- **Typography:** Metropolis for brand communications; display 60–72px, headline 40–48px, subheadline 24–32px, body 15–16px, caption 12–13px. System monospace is specified for vehicle numbers and technical data. Source: [3735:996](https://www.figma.com/design/SSpyY68NcPz25QYpXmTnLt/Global-Brand-Book?node-id=3735-996).
- **Avoid:** distortion, recolouring, drop shadows, disassembly, low contrast, gradients on the mark, added effects, stretching, outlines, added copy, blur and rotation. Do not turn ordinary card headings into recreated wordmarks.

## CarInfo rules

- **Name:** CarInfo, one word, following the logo. Primary mark is teal with a blue wordmark. Approved examples show light, dark and brand-green backgrounds; this implementation uses the original light version.
- **Logo:** preserve proportions; 32px digital and 15mm print minimum; use SVG/PNG. Construction clear space is C height, while usage prose says icon height. Use the more generous icon height. Avoid distortion, recolouring, shadows, disassembly, low contrast, rearrangement, effects, stretching, outline, extra copy, blur and rotation.
- **Typography:** Manrope for brand communications, with the same displayed size ranges as Vehicle Info. Careers retains its own surrounding Geist typography.
- **Observed palette:** the primary swatch is bound to `carsinfo/300-✦` with fallback `#13C2C2`, Deep Blue swatch `#14386F`; displayed gradients run `#00D1D6` → `#0094A8` and `#0B5598` → `#192757`. Tonal swatches include `#D3FCFB`, `#6AFBFB`, `#45EEEE`, `#30E0E0`, `#15D1D1`, `#13C2C2`, `#17A4A8`, `#206975`, `#15303B`, `#12242B`.
- **Source issues:** the primary green label prints `#456DFF` and blue RGB values; the Deep Blue RGB/CMYK rows repeat unrelated values; gradient labels include unrelated neutral hex values. Intro, body sample and partner-lockup labels also retain VehicleInfo/Vehicle info wording. Treat these as unresolved source inconsistencies. Do not copy them into brand rules as settled facts or rewrite the upstream file. Use the exact logo asset without recolouring.

## Motion and application

The Forward photograph still rushes/blur-zooms away on pointer hover or keyboard focus. These three brand marks fade in on white, stay sharp and retain their proportions throughout; the former logo blur/scale is removed for them because the supplied guidelines prohibit effects on the mark. Reduced motion removes the outgoing photo zoom/blur. Card marks are decorative to assistive technology because each card has an adjacent brand heading; dialog marks have brand alt text.

No new colour or font tokens are introduced. Logo colours are embedded in exact supplied assets. Surrounding surfaces and text reuse Careers white/ink/blue and existing typography tokens. The generic token-map link in the Figma workflow does not override the supplied subsidiary brand artwork.

## Validation

Browser review at 320, 375, 390, 414, 768, 1024, 1280 and 1440px found no document horizontal overflow. All three original assets decoded. Card geometry preserved native aspect ratios within subpixel rounding; the widest Vehicle Info mark measured 32.4px high at 320px, with 32.4px horizontal clear space on each side. Vehicle Info and CarInfo meet the 32px digital minimum across these widths. Team-BHP retains its original aspect ratio with generous surrounding space.

Reviewed the sharp keyboard-focus reveal, Team-BHP and CarInfo card artwork, CarInfo desktop dialog, and Vehicle Info mobile dialog; all three company dialogs opened and closed with keyboard controls. Confirmed the new brand wrappers compute to `filter: none` and `transform: none`, so hover/focus cannot blur or scale the logo. Reduced-motion browser emulation was checked and reset, as was the temporary viewport override. The Vehicle Info mobile dialog uses a 32.1px minimum-height sizing allowance to avoid subpixel rounding below the specified 32px minimum.

Production build and regression suite are run from this repository; see the accompanying task result. Physical touch-device behavior is not established by desktop browser emulation. Full independent UAT was not invoked. No deployment performed.
