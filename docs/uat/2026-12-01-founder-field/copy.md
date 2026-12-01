# UX-copy review · 1 December 2026

Independent source review for the local Careers update. Browser ownership remains with the visual reviewer; this pass does not claim independent rendered or screen-reader testing.

## Result

No material copy or accessible-name defect identified in the requested change. Acceptance of actual line-pattern/paper/readout separation depends on the visual evidence in this run.

| Area | Evidence and result |
| --- | --- |
| Section titles | `career-00-company.html` retains “The Ecosystem”; `career-05-life.html` retains “Life at Cars24”. Alignment changes add no new copy or redundant subtitle. Both sections retain unique heading IDs and `aria-labelledby`. |
| Founder note | `career-06-letter.html` retains the approved four paragraphs beginning “Our ambition is to build a $100 billion consumer AI company.”, the closing “Audacity is the only moat.” and Vikram Chopra signature. Its article remains labelled “A note from Vikram Chopra”. The only task-specific HTML hook is `data-founder-strata` on the pin wrapper. |
| Decorative field | The canvas and property readout created by `hero-strata-field.js` both use `aria-hidden="true"`; the canvas has `pointer-events:none`. No new control or instruction competes with reading the note. |
| Property readout | Reuses the existing hero wording “PERTURBATION RADIUS 60PX · SYSTEM ENTROPY 0.16”. This is decorative reference styling requested by the user, shown only on fine-pointer activation; it does not assert a product or hiring fact. Founder placement is bottom-right. Visual reviewer was asked to check separation from the paper and scroll cue, especially shorter viewports. Reduced-motion CSS hides it. |
| Ecosystem journey | Company “Know more” buttons retain company-specific accessible labels and existing source-backed company descriptions; this task changes no company facts, marks or URLs. |
| Life journey | Thriving and Wellbeing buttons name their gallery; the longer Inclusion accessible name expands Diversity, Inclusivity and Equity. The illustration retains its explicit generated/fictional alt and associated illustrative description. Gallery headings, story labels, Previous/Next story and close names remain specific. |
| Related role journey | Landing role links say “View problem” and include the official role title in accessible names; listing links say “View role details”. No-match, no-openings and recruitment-service failure text remain distinct, with a labelled retry. This task changes none of those strings. |

## Scope limits

Copy and state logic inspected in section sources, `live-jobs.js`, `life-galleries.js`, `content-popup.js` and `popup-shell.js`, against the repository feedback log and README. Live interaction, wrapping, focus behavior and contrast require the separate visual/frontend review. Underlying hiring availability and historical policy/company claims were preserved, not independently reverified against external services. Existing documented Life story coverage gaps remain dependencies; this update invents no events or policy terms. No submissions or external messages were sent.

The working tree contains substantial work predating this request. Comparisons to Git HEAD include that earlier work, so they were not treated as proof that every visible diff belongs to this change. The current approved feedback, user request and task-specific source hooks were used to assess preservation.

## Expanded-scope final recheck

The user's later feedback expanded this run to tight, smooth-background builder portraits and the full-width six-benefit grid. Rechecked the final source after integration, independently of the visual pass.

- **Six benefits preserved exactly:** Own a piece of Forward; Compassionate Policy; Future Fund; Fitness & Wellness; Flexible Hours; Mission Elevate. All six complete paragraph strings match the approved implementation read at the start of this task. An explicit source assertion compared each heading/body pair in order and passed.
- **Support semantics preserved:** one section labelled by `support-title`; heading remains “How we take care of you” inside its container; grid is now its sibling outside the container. Six semantic `article` elements each retain an `h3` followed by a paragraph. Container/grid/article tags balance. No new benefits, eligibility rules, links or actions were introduced.
- **Twelve portrait labels:** all twelve updated `smooth-v4.webp` image filenames match the person named in their alt text, visible name and project action. Alts truthfully describe upper-body portraits in a Cars24 T-shirt. Project summaries, roster order and linked project paths remain intact. Provenance explicitly describes the assets as AI reference edits, not documentary photography; the alt copy does not add unsupported event or outcome claims.
- **Headings and note:** rechecked “The Ecosystem”, “Life at Cars24”, “A note from our founder”, all four approved note paragraphs, the final line and Vikram Chopra signature. No wording regression.
- **Minor markup cleanup:** identified a duplicate, identical `style` attribute on Suraj's builder article. Coordinator removed it; rechecked the article now has exactly one `style` attribute. No content impact or remaining finding.
- **Visual-review coordination:** the visual reviewer separately reported founder readout clear of paper/cue at 1024×800 and 1280×900, reduced motion hiding the readout with strength zero, and visible pointer response. They also identified fallback field anchoring for coordinator correction. Those are attributed reviewer results, not independent browser evidence from this copy pass.

Final copy/semantic verdict: no unresolved material defect found within the inspected expanded scope. Browser wrapping, final full-width grid padding, generated-image/card blending and paper-opening separation require the visual review evidence. Underlying benefit policy eligibility and individual likeness remain outside this source-only verification.
