export function initializeProblemFilters() {
  const root = document.querySelector('#problems');
  if (!root || root.dataset.filtersReady) return;
  root.dataset.filtersReady = 'true';
  const buttons = [...root.querySelectorAll('[data-problem-filter]')];
  const cards = [...root.querySelectorAll('[data-problem-craft]')];
  const status = root.querySelector('[role="status"]');
  const carousel = initializeProblemCarousel(root, cards);
  buttons.forEach(button => button.addEventListener('click', () => {
    const craft = button.dataset.problemFilter;
    buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    let count = 0;
    cards.forEach(card => {
      card.hidden = craft !== 'All' && card.dataset.problemCraft !== craft;
      if (!card.hidden) count++;
    });
    status.textContent = `${count} ${count === 1 ? 'problem' : 'problems'} · ${craft === 'All' ? 'All crafts' : craft}`;
    carousel?.reset();
    window.dispatchEvent(new Event('resize'));
  }));
}

export function initializeProblemCarousel(root, cards, prefix = 'problem') {
  const track = root.querySelector(`#${prefix}-track`);
  if (!track) return;
  const previous = root.querySelector(`.${prefix}-carousel__previous`);
  const next = root.querySelector(`.${prefix}-carousel__next`);
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const visible = () => cards.filter(card => !card.hidden);
  const maximum = () => Math.max(0, track.scrollWidth - track.clientWidth);
  const stops = () => {
    const items = visible(), start = items[0]?.offsetLeft || 0;
    return [...new Set([0, ...items.map(card => Math.min(card.offsetLeft - start, maximum())), maximum()])].sort((a,b) => a-b);
  };
  const update = () => {
    const focusedControl = document.activeElement === previous || document.activeElement === next;
    previous.hidden = previous.disabled = track.scrollLeft <= 2 || maximum() <= 2;
    next.hidden = next.disabled = track.scrollLeft >= maximum()-2 || maximum() <= 2;
    if (document.activeElement === previous && previous.hidden && !next.hidden) next.focus({preventScroll:true});
    if (document.activeElement === next && next.hidden && !previous.hidden) previous.focus({preventScroll:true});
    if (focusedControl && previous.hidden && next.hidden) track.focus({preventScroll:true});
  };
  const go = (left, instant = false) => {
    track.scrollTo({left, behavior:instant || motion.matches ? 'instant' : 'smooth'});
    update();
  };
  const step = direction => go(direction > 0
    ? stops().find(left => left > track.scrollLeft+2) ?? maximum()
    : stops().findLast(left => left < track.scrollLeft-2) ?? 0);
  previous.addEventListener('click', () => step(-1));
  next.addEventListener('click', () => step(1));
  track.addEventListener('scroll', update, {passive:true});
  track.addEventListener('keydown', event => {
    if (event.target !== track || !['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
    event.preventDefault();
    if (event.key === 'Home') go(0);
    else if (event.key === 'End') go(maximum());
    else step(event.key === 'ArrowRight' ? 1 : -1);
  });
  const observer = new ResizeObserver(update);
  observer.observe(track);
  root.dataset.carouselLoop = 'false';
  update();
  return {reset(){go(0,true);}, destroy(){observer.disconnect();}};
}
