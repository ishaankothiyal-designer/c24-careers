# Iceberg spacing and scroll stability — 30 November 2026

User reports uneven top/bottom spacing and jitter on About and Careers.

## Source findings

- Pin clearance previously added 16px, then the outer section added another 16px; the heading added a further top inset. Scene/footer insets were also independently defined.
- Resize handlers intentionally ignored touch browser-chrome height changes, but CSS still used live 100dvh to resize the pinned scene. The pin's measurement and the painted scene could diverge during scrolling.
- Boolean scrub forwarded raw input directly; phase attributes used raw ScrollTrigger progress. An unconditional font-ready rebuild could also tear down an already-correct active scene.

## Implementation

- One header/tab clearance plus 24px top gap; one 24px frame bottom inset. About includes its floating tabs, Careers includes its site header only. Shared byte-identical iceberg-spacing.css removes duplicated inner top/bottom spacing. Tablet rows retain one 24px gap; mobile keeps its static illustration/list structure.
- Measure viewport and scene height together in pixels at build time. Animated frame/scene CSS uses those same values until a genuine layout rebuild. Static/mobile keeps its fixed viewport frame and reachable content.
- Use 0.35-second GSAP scrub smoothing. Phase labels follow actual timeline time, including catch-up and reverse scroll; unchanged phases do not rewrite DOM attributes every frame.
- Skip font-ready rebuilds when the content measurement has not changed. Preserve duration, artwork positions, bottom fade, external runway, reduced-motion fallback and cleanup.

## Verification

Behavioral tests cover frozen touch geometry, scrub setting and phase synchronization, reverse scrolling, redundant phase writes, font readiness, resize/orientation, mobile/reduced-motion fallback and runway cleanup. Build/test results are recorded in the PR update. Live rendered scroll/spacing acceptance remains pending; do not claim visual completion from these mocks and source checks.


## Supplied desktop screenshot: final-state composition

The user supplies a rendered screenshot of the deepest reveal with all four steps. Checked Figma reference frame 131:2307 and its iceberg instance 131:2311: the iceberg's upper region is intentionally out of frame, and its final body segment ends at y≈592 inside an 882px illustration viewport. Preserve this supplied artwork/crop behavior; do not reduce the final translation to artificially fill the frame. The actual composition defect is the right column: an expanding second grid row leaves its heading and all steps packed at the top. Desktop animated scenes now center the heading/intro/list as one natural-height grid group. The figure occupies the full scene as an independently positioned left visual, so centering copy does not shrink or recrop the illustration. Restore a 32px introduction-to-list gap; leave compact/mobile structure, scene/runway duration, fades and smoothing unchanged. The screenshot is rendered evidence of the pre-fix state; post-fix visual acceptance remains pending.
