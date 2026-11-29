export function initializeLifeCarousel() {
  document.querySelectorAll('[data-life-carousel]').forEach(root => {
    if (root.dataset.lifeReady) return;
    root.dataset.lifeReady = 'true';
    const track = root.querySelector('.life-carousel__track');
    const slides = [...track.children];
    const previous = root.querySelector('[data-life-previous]');
    const next = root.querySelector('[data-life-next]');
    const status = root.querySelector('[data-life-status]');
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let active = 0;
    const position = slide => Math.min(slide.offsetLeft - slides[0].offsetLeft, Math.max(0, track.scrollWidth - track.clientWidth));
    const update = () => {
      active = slides.reduce((best, slide, index) => Math.abs(position(slide) - track.scrollLeft) < Math.abs(position(slides[best]) - track.scrollLeft) ? index : best, 0);
      previous.disabled = track.scrollLeft <= 2;
      next.disabled = track.scrollLeft >= track.scrollWidth - track.clientWidth - 2;
      status.textContent = `${active + 1} of ${slides.length}`;
    };
    const go = index => track.scrollTo({ left: position(slides[Math.max(0, Math.min(slides.length - 1, index))]), behavior: motion.matches ? 'instant' : 'smooth' });
    previous.addEventListener('click', () => go(active - 1));
    next.addEventListener('click', () => go(active + 1));
    track.addEventListener('scroll', update, { passive: true });
    track.addEventListener('keydown', event => {
      if (event.target !== track) return;
      const index = { ArrowLeft: active - 1, ArrowRight: active + 1, Home: 0, End: slides.length - 1 }[event.key];
      if (index === undefined) return;
      event.preventDefault(); go(index);
    });
    new ResizeObserver(update).observe(track);
    update();
  });
}
