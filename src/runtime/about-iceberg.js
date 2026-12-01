// Refined About iceberg port, 29 November 2026. Uses Careers shared runtime.

export function renderIceberg() {
  return `<figure class="iceberg-figure"><svg class="iceberg-drawing" viewBox="0 0 814 882" role="img" aria-label="The visible tip of an iceberg sits above four increasingly deep layers beneath the surface.">
    <defs><linearGradient id="iceberg-surface-fade" x1="0" y1="0" x2="0" y2="1"><stop stop-color="white"/><stop offset="1" stop-color="white" stop-opacity="0"/></linearGradient><linearGradient id="iceberg-depth-fade" x1="0" y1="0" x2="0" y2="1"><stop stop-color="white" stop-opacity="0"/><stop offset="1" stop-color="white"/></linearGradient></defs>
    <g data-ice-track>
      <image href="/img/iceberg/top.svg" x="98.5" y="152" width="617.5" height="492.437"/>
      <image href="/img/iceberg/iceberg-base.svg" x="98.5" y="644" width="617.5" height="1183.635"/>
      <image href="/img/iceberg/iceberg-waterline.svg" x="0" y="642" width="814" height="7.374"/>
    </g>
    <rect class="iceberg-surface-fade" width="814" height="296" fill="url(#iceberg-surface-fade)" opacity="0"/>
    <rect class="iceberg-depth-fade" y="645" width="814" height="237" fill="url(#iceberg-depth-fade)"/>
  </svg></figure>`;
}
// Scroll owns the sequence. All semantic copy remains in the ordered list;
// short/reduced-motion layouts render the complete scene without pinning.
const controllers = new WeakMap();
const badgeShapes = [
  'M28 3 35 10 45 9 46 19 53 28 46 35 47 45 37 46 28 53 21 46 11 47 10 37 3 28 10 21 9 11 19 10Z',
  'M8 7H48V20Q37 28 48 36V49H8V36Q19 28 8 20Z',
  'M9 8Q28 1 47 8L51 25 47 48Q28 55 9 48L5 31Z',
  'M28 4Q43 4 50 13V33Q49 44 28 53 7 44 6 33V13Q13 4 28 4Z',
 ];
export function renderIcebergNumber(index = 0) {
  const number = Math.max(0, Math.min(3, Math.floor(Number(index) || 0)));
  const shape = badgeShapes[number];
  return `<svg viewBox="0 0 58 58" aria-hidden="true" focusable="false"><path class="step-sticker-shadow" d="${shape}" transform="translate(2 2)"/><path class="step-sticker-paper" d="${shape}"/></svg><span>${number + 1}</span>`;
}
export function initializeIceberg(gsap, ScrollTrigger) {
  const figure = document.querySelector('.iceberg-figure');
  if (!figure) return () => {};
  if (controllers.has(figure)) return controllers.get(figure);
  const section = figure.closest('.thinking-section');
  const stage = section.querySelector(':scope > .wrap');
  const steps = [...section.querySelectorAll('.thinking-steps > li')];
  const numbers = steps.map(step => step.querySelector('.step-num'));
  const originalNumbers = numbers.map(number => number?.innerHTML);
  const hadSceneClass = stage.classList.contains('thinking-scene');
  const originalLenisPrevent = section.dataset.lenisPrevent;
  const track = figure.querySelector('[data-ice-track]');
  const drawing = figure.querySelector('.iceberg-drawing');
  const surfaceFade = figure.querySelector('.iceberg-surface-fade');
  const depthFade = figure.querySelector('.iceberg-depth-fade');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const touch = matchMedia('(hover: none) and (pointer: coarse)');
  let scene = null, runway = null, resizeFrame = null, disposed = false, layout = null, lastPhase = null;
  gsap.registerPlugin(ScrollTrigger);
  stage.classList.add('thinking-scene');
  numbers.forEach((number, index) => {
    if (!number) return;
    number.innerHTML = renderIcebergNumber(index);
  });
  steps.forEach((step, index) => { step.dataset.iceStep = String(index); });

  const headerHeight = () => Math.ceil(document.querySelector('#Navbar-V2')?.getBoundingClientRect().height || 80);
  // Careers has no story tabs: clear only its existing site header.
  const pinClearance = () => headerHeight() + 24;
  const phaseIndex = progress => progress < .14 ? 0 : progress < .36 ? 1 : progress < .58 ? 2 : 3;
  const syncPhase = progress => {
    const index = phaseIndex(progress);
    if (index === lastPhase) return;
    lastPhase = index;
    section.dataset.activeIceStep = String(index);
    figure.dataset.revealPhase = ['events', 'patterns', 'structures', 'assumptions'][index];
  };
  const resetAttributes = () => {
    lastPhase = null;
    delete section.dataset.icebergScene;
    delete section.dataset.activeIceStep;
    delete section.dataset.icebergScroll;
    delete figure.dataset.revealMode;
    delete figure.dataset.revealPhase;
    delete section.dataset.icebergPinned;
    if (originalLenisPrevent === undefined) delete section.dataset.lenisPrevent;
    else section.dataset.lenisPrevent = originalLenisPrevent;
    section.style.removeProperty('--iceberg-cover-height');
  };
  const build = () => {
    scene?.revert();
    runway?.remove(); runway = null;
    resetAttributes();
    const viewportHeight = innerHeight;
    const pinTop = pinClearance();
    layout = { width: innerWidth, height: viewportHeight, pinTop };
    const available = Math.max(0, viewportHeight - pinTop - 24);
    // A pin uses one measured viewport, not a CSS dvh value that can mutate
    // independently while touch browser chrome expands/collapses.
    section.style.setProperty('--iceberg-viewport-height', `${viewportHeight}px`);
    section.style.setProperty('--iceberg-scene-height', `${available}px`);
    section.style.setProperty('--iceberg-header-space', `${pinTop}px`);
    // Apply the candidate layout before measuring. A scene that grows beyond
    // the usable viewport falls back to the complete normal-flow document.
    const candidate = innerWidth >= 901 ? 'desktop' : 'compact';
    section.dataset.icebergScene = candidate;
    section.dataset.activeIceStep = '0';
    const fits = stage.getBoundingClientRect().height <= available + 2 && stage.scrollHeight <= available + 2;
    const mode = reduced.matches ? 'reduced' : innerWidth <= 600 ? 'static' : fits ? candidate : 'static';
    section.dataset.icebergScene = mode;
    section.dataset.icebergScroll = mode;
    figure.dataset.revealMode = mode;
    drawing?.setAttribute('viewBox', mode === 'static' || mode === 'reduced' ? '0 0 814 1828' : '0 0 814 882');
    scene = gsap.context(() => {
      if (mode === 'reduced' || mode === 'static') {
        // Tall static content scrolls inside its fixed frame, using native
        // input rather than being intercepted by the page's Lenis instance.
        section.dataset.lenisPrevent = '';
        gsap.set(steps, { opacity: 1, x: 0, y: 0 });
        if (track) gsap.set(track, { y: 0 });
        figure.dataset.revealPhase = 'all';
        delete section.dataset.activeIceStep;
        return;
      }
      section.style.setProperty('--iceberg-cover-height', `${stage.getBoundingClientRect().height}px`);
      // Initialise immediately, before the first ScrollTrigger update.
      if (surfaceFade) gsap.set(surfaceFade, { opacity: 0 });
      if (depthFade) gsap.set(depthFade, { opacity: 1 });
      if (mode === 'desktop' || mode === 'compact') {
        gsap.set(steps[0], { opacity: 1, x: 0, y: 0 });
        gsap.set(steps.slice(1), { opacity: 0, x: 0, y: 6 });
      }
      syncPhase(0);
      const timelineDuration = mode === 'desktop' ? 1 : 1.8;
      const scrollDistance = Math.round(mode === 'desktop' ? viewportHeight * 1.25 : viewportHeight + stage.getBoundingClientRect().height);
      runway = document.createElement('div');
      runway.className = 'iceberg-scroll-runway';
      runway.setAttribute('aria-hidden', 'true');
      runway.style.height = `${scrollDistance}px`;
      section.after(runway);
      const timeline = gsap.timeline({
        // Phase labels follow the rendered (smoothed) playhead, including
        // its final catch-up frames after wheel/touch input has stopped.
        onUpdate() { syncPhase(this.time()); },
        scrollTrigger: {
          trigger: stage,
          start: () => `top top+=${pinTop}`,
          end: () => `+=${scrollDistance}`,
          pin: stage,
          pinSpacing: false,
          scrub: .35,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: self => { section.dataset.icebergPinned = String(self.isActive && self.progress < .7); },
          onToggle: self => { section.dataset.icebergPinned = String(self.isActive && self.progress < .7); },
        },
      });
      // Move the supplied continuous artwork through the five Figma screens.
      // The scroll duration and cumulative text reveals retain the existing pace.
      if (surfaceFade) timeline.to(surfaceFade, { opacity: 1, duration: .16, ease: 'none' }, 0);
      // Keep the bottom mask fixed and visible while the artwork moves beneath it.
      if (track) {
        [349, 649, 946, 1236].forEach((offset, index) => {
          timeline.to(track, { y: -offset, duration: .16, ease: 'none' }, index === 0 ? 0 : .14 + (index - 1) * .22);
        });
      }
      steps.slice(1).forEach((step, index) => {
        timeline.to(step, { opacity: 1, y: 0, duration: .14, ease: 'none' }, .14 + index * .22);
      });
      // Desktop gets a brief reading pause rather than another full scene of scrolling.
      timeline.to({}, { duration: timelineDuration - .76 }, .76);
    }, section);
    layout.contentHeight = stage.scrollHeight;
  };
  const resize = () => {
    if (disposed) return;
    // Touch browser chrome changes innerHeight during ordinary scrolling.
    // Keep the current pin/spacer and playhead until real layout metrics change.
    const sameLayout = layout && innerWidth === layout.width && pinClearance() === layout.pinTop;
    if (sameLayout && (touch.matches || innerHeight === layout.height)) return;
    cancelAnimationFrame(resizeFrame);
    resizeFrame = requestAnimationFrame(() => {
      if (disposed) return;
      build(); ScrollTrigger.refresh(); globalThis.window?.lenis?.resize?.();
    });
  };
  const preference = () => { build(); ScrollTrigger.refresh(); globalThis.window?.lenis?.resize?.(); };
  reduced.addEventListener('change', preference);
  addEventListener('resize', resize, { passive: true });
  build();
  document.fonts?.ready?.then(() => { if (!disposed && stage.scrollHeight !== layout?.contentHeight) { build(); ScrollTrigger.refresh(); globalThis.window?.lenis?.resize?.(); } });
  const dispose = () => {
    disposed = true;
    cancelAnimationFrame(resizeFrame);
    reduced.removeEventListener('change', preference);
    removeEventListener('resize', resize);
    scene?.revert();
    runway?.remove(); runway = null;
    resetAttributes();
    drawing?.setAttribute('viewBox', '0 0 814 882');
    section.style.removeProperty('--iceberg-header-space');
    section.style.removeProperty('--iceberg-scene-height');
    section.style.removeProperty('--iceberg-viewport-height');
    if (!hadSceneClass) stage.classList.remove('thinking-scene');
    steps.forEach(step => { delete step.dataset.iceStep; });
    numbers.forEach((number, index) => { if (number) number.innerHTML = originalNumbers[index]; });
    globalThis.window?.lenis?.resize?.();
    controllers.delete(figure);
  };
  controllers.set(figure, dispose);
  return dispose;
}
