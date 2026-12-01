# Landscape founder note · 30 November 2026

Local evaluation implementing the user’s screenshot feedback. No production deployment.

## Visual direction

A 3:2 landscape sheet with subtly curled corners, warm ivory cotton texture and Caveat Medium handwriting. The heading and subtitle share a row above the sheet. The original excerpt and Motterdam typeset signature remain intact. This is a handwritten typographic treatment, not a reproduction of Vikram’s actual handwriting. Phones use a taller sheet to keep the body readable.

## Texture provenance

- Generator: Higgsfield, GPT Image 2.6, high quality, 2K, requested 3:2.
- Job: `9c3ea062-01aa-4aa8-a3e7-2b448f84f6dc`, completed.
- Result: https://d8j0ntlcm91z4.cloudfront.net/user_3EUMy908K1syOlrGcNJfJc53bTl/hf_20261130_140158_9c3ea062-01aa-4aa8-a3e7-2b448f84f6dc.png
- Original: `tmp/letter-review/ivory-original.png`, 2048×1360.
- Web asset: `public/img/letter/ivory-paper-higgsfield.webp`, approximately 184KB; used by both CSS fallback and WebGL canvas texture.
- Brief: edge-to-edge blank pale ivory cotton stock, fine cellulose grain, faint broad handling/fold traces, clean readable center, no text, grid, objects, stains or harsh shadows.

## Motion and fallback

Restored the retained lazy VAT/Three.js paper controller. Geometry and normals are adapted to landscape proportions. Existing scroll progress, handwriting reveal, signature reveal and open-hold behavior remain. A fresh entrance resets only after retreating completely above the section. Existing paper-crumple attribution remains intact. Phones, short landscape viewports, reduced motion and asset/WebGL failure show HTML. Texture failure alone keeps a plain warm sheet.

## Evaluation

- At 1280×720, observed intermediate folded pose, full opening, all three paragraphs and signature inside the sheet. Canvas ink bottom 407.8px within sheet height 459px; fit scale 0.921.
- Reverse scroll within section retained fold value 0 and complete writing; retreat above reset fold to 1 and writing to 0.
- At 390×844, phone fallback activated, sheet width 350px, body 25px; document width and scroll width both 390px.
- Reduced motion activated the HTML fallback, hid canvas and retained sheet opacity 1. Browser media/viewport overrides reset after checking.
- Browser console: no warnings/errors observed in the checked scene.
- `npm run build`: passed, with the expected lazy Three.js chunk-size warning.
- `npm test`: 229 passed, 0 failed, including the existing paper-open-hold regression.

The animated paper reads darker than the flat fallback because the retained lighting shades its folds. The texture and handwriting establish a more personal note, while the landscape shape gives paragraphs a comfortable reading measure. Physical-device and cross-browser coverage were not part of this focused local evaluation.


## Follow-up: centered composition and larger type

User browser feedback supersedes the original title/subtitle row: heading now reads “A note from our founder”, centered above the paper; subtitle removed. Body sizing now follows the rendered sheet width (4.2%, bounded 28–46px), with 1.28 leading and proportional paper insets. Signature is 6.5% of sheet width (bounded 44–70px; 42px on phones). The full paragraph/signature group is vertically centered in the canvas and HTML fallback. Body remains left-aligned and signature right-aligned. At the reviewed 1082px-wide viewport, canvas fit scale was 0.979, body ~37.7px and signature ~58.4px. Complete ink bottom 570.1px within 611.4px sheet height. Phone width 390px retained 350px sheet, 25px body, 42px signature and no horizontal overflow. Build and all 229 tests passed again.


## Latest correction: negative space

The user found the enlarged type excessive. Superseding the preceding follow-up, body is now 3.2% of paper width (25–35px) and signature 5% (36–52px), with wider 7.5% paper insets and 1.4 body leading. At the same desktop review size, body is 29.35px, signature 45.86px and padding 68.78px. The complete ink group fits naturally at scale 1 and remains vertically centered, with visible blank paper surrounding it. Phone sizes are 24px/38px, with 40px vertical and 28px horizontal insets. Build and 229 tests passed.
