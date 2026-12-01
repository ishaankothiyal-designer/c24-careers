import {carouselCanMove} from './carousel-loop.js';
export function initializeCompanyHero() {
  const root = document.querySelector('#company.company-section');
  if (!root || root.dataset.companyReady) return;
  root.dataset.companyReady = 'true';
  const track = root.querySelector('.company-track');
  const cards = [...track.children];
  root.querySelectorAll('.company-card__media').forEach(media => {
    media.addEventListener('pointerenter', event => {
      const box = media.getBoundingClientRect();
      media.style.setProperty('--ox', `${(event.clientX - box.left) / box.width * 100}%`);
      media.style.setProperty('--oy', `${(event.clientY - box.top) / box.height * 100}%`);
    });
  });
  const previous = root.querySelector('[data-company-previous]');
  const next = root.querySelector('[data-company-next]');
  const status = root.querySelector('[data-company-status]');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const position = card => Math.min(card.offsetLeft - cards[0].offsetLeft, track.scrollWidth - track.clientWidth);
  let active = 0;
  const update = () => {
    active = cards.reduce((best, card, i) => Math.abs(position(card) - track.scrollLeft) < Math.abs(position(cards[best]) - track.scrollLeft) ? i : best, 0);
    const maximum = Math.max(0, track.scrollWidth-track.clientWidth);
    previous.hidden = previous.disabled = !carouselCanMove(maximum) || track.scrollLeft <= 2;
    next.hidden = next.disabled = !carouselCanMove(maximum) || track.scrollLeft >= maximum-2;
    if (previous.hidden && document.activeElement === previous && !next.hidden) next.focus({preventScroll:true});
    if (next.hidden && document.activeElement === next && !previous.hidden) previous.focus({preventScroll:true});
    status.textContent = `${active + 1} of ${cards.length} companies`;
  };
  const go = index => track.scrollTo({ left: position(cards[Math.max(0, Math.min(cards.length - 1, index))]), behavior: 'instant' });
  root.dataset.carouselLoop='false';
  const step = direction => {
    const maximum = Math.max(0,track.scrollWidth-track.clientWidth);
    const stops = [...new Set([0,...cards.map(position),maximum])].sort((a,b)=>a-b);
    const left = direction > 0 ? stops.find(value=>value>track.scrollLeft+2) ?? maximum : stops.findLast(value=>value<track.scrollLeft-2) ?? 0;
    track.scrollTo({left,behavior:motion.matches?'instant':'smooth'});
    update();
  };
  previous.addEventListener('click', () => step(-1));
  next.addEventListener('click', () => step(1));
  track.addEventListener('scroll', update, { passive: true });
  track.addEventListener('keydown', event => {
    if (event.target !== track) return;
    const index = { ArrowLeft: active - 1, ArrowRight: active + 1, Home: 0, End: cards.length - 1 }[event.key];
    if (index === undefined) return;
    event.preventDefault();
    if(event.key.startsWith('Arrow'))step(event.key==='ArrowRight'?1:-1);else go(index);
  });
  new ResizeObserver(update).observe(track);
  update();

  const dialog = root.querySelector('.company-dialog');
  const detail = dialog.querySelector('[data-company-detail]');
  let opener;
  root.addEventListener('click', event => {
    const button = event.target.closest('[data-company-open]');
    if (!button) return;
    const template = document.getElementById(`company-detail-${button.dataset.companyOpen}`);
    if (!template) return;
    opener = button;
    detail.replaceChildren(template.content.cloneNode(true));
    dialog.showModal();
  });
  dialog.querySelector('.company-dialog__close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => opener?.focus({ preventScroll: true }));
}
