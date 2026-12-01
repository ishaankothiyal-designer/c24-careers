# Builder portraits: smooth background and tighter framing

1 December 2026. Generated through the connected Higgsfield plugin using GPT Image 2.6, high quality, 2k, 4:5. Twelve independent jobs completed successfully; the complete set was presented together in one Higgsfield gallery.

The supplied existing studio-v2 generation for each person served as the identity reference. Prompt direction: retain face, hair, skin tone, glasses, expression, navy Cars24 T-shirt and crossed-arm stance; frame head and upper torso through the waist, with head top near 8% and no reserved copy area. Replace the prior gradient with a smooth, uniform pale-blue studio surface, targeting #f0f6fc, with no floor, vignette, seams or background shadows. HTML copy remains outside the photo row.

These are AI reference edits of previously approved generated portraits, not new documentary photographs. Faces, accessories and generated small shirt marks should receive human likeness/brand acceptance. The existing reference appearance was preserved as the input rather than inferred from each name.

## Assets and QA

- Card assets: `public/img/builders/<slug>-smooth-v4.webp`, all 1280×1600, quality 92 WebP, about 141–200 KiB each. Original 1792×2240 PNGs, source and generated contact sheets, prompt, indexed jobs and output URLs are retained in `output/builder-smooth-2026-12-01/`.
- Permitted local processing was format conversion and proportional resizing only. No local painting, background replacement, color fill, face retouching or crop was applied to delivery images.
- Inspected all twelve sources in `sources.jpg` and generated outputs in `contact-sheet.jpg`: the new set consistently removes legs/feet, retains complete heads and crossed arms, and places heads close to the top with no large empty copy region. Backgrounds appear smooth, without the former explicit gradient or seams.
- Generated color is approximate: top-edge medians range from #e4f0fc to #e8f2fc rather than exact #f0f6fc. To eliminate a caption/photo boundary, use each measured top-edge color for that card surface. The top-center and left-edge median RGB values are in `asset-metrics.json` and `generation-record.json`; no visual claim of mathematically identical pixels is made.
- Card placement, any center-top CSS crop, monochrome-to-color behavior and final responsive rendering are the coordinator's integration responsibility. No HTML or CSS was edited by this image-generation task.

## Generation and sampled background records

| Builder slug | Source studio-v2 job | Smooth-v4 job | Top-edge median | WebP bytes |
| --- | --- | --- | --- | ---: |
| manvi-mehrotra | `c9a10847-2d0e-42dd-88ba-bf8093091f79` | `7d123597-9b75-41e5-a17a-a842e8969d77` | `#e4f0fc` | 174,550 |
| nishant-arora | `9c49c95e-5726-47af-be53-45bdba4536f0` | `f1ccdb2c-09a1-4eff-92b3-8ee18fcf5adb` | `#e5f1fd` | 154,430 |
| saumy-omar | `692565d9-aae0-404b-a4c0-72acb50a5574` | `2abd5202-7fa7-47b2-a897-49f9ff7afb40` | `#e5f1fd` | 204,762 |
| ayush-gupta | `87ac84c4-b8a5-42a9-b1e4-917c44c93e8e` | `e9c7db2e-e0af-473d-b8b1-a36258fc7bce` | `#e7f3fc` | 193,240 |
| vishal-thakur | `dd93898e-b690-40e7-ae9d-b37d02fddd4b` | `8ff2a59e-8f91-4f76-a2e8-59e96a16c753` | `#e6f2fc` | 179,188 |
| anshul-sharma | `2557302b-032e-421f-8ecd-d377aad7c4f2` | `10f90acd-d831-421b-a0d2-06063a559027` | `#e6f2fe` | 144,464 |
| ayush-upadhyay | `8fb1e9b9-0304-430d-bce5-68df7f301db3` | `08031b38-82d5-4091-8608-6c7455c84018` | `#e7f3fd` | 168,076 |
| priyanshu-jha | `0afe6666-994f-4ca0-af50-c8c197afc249` | `9b75bb37-6f17-46d2-8829-2fddebaabbe5` | `#e6f2fc` | 172,914 |
| gaurav-saxena | `23116e21-4e8d-45a8-9dd6-1752b7267678` | `ec88d8dc-e962-412a-8d93-a779006b3a26` | `#e6f2fc` | 168,840 |
| nikhil-meena | `439e9116-2838-4e2c-9ef2-440d6a08d9c5` | `192edf76-c9e7-459a-a16a-551eae4905cf` | `#e8f2fc` | 168,546 |
| shyamal-anand | `efa09b62-ac8a-48f4-951a-7d142b0e92b0` | `7649c914-4253-42c6-bb86-80c246ec575e` | `#e6f2fe` | 163,658 |
| suraj-hatwal | `c7cc8dd1-0736-4e0a-bd6a-2ca791497188` | `403b0a70-0d9f-4b8e-a26f-3e626e8cb365` | `#e4f2fd` | 177,998 |

Full prompt and result URLs: `output/builder-smooth-2026-12-01/generation-record.json`. Background medians are sampled from the delivered WebP top eight rows across full width; top-center uses the central third of the top sixteen rows, and left-edge uses the leftmost eight columns over full height.

No deployment performed.
