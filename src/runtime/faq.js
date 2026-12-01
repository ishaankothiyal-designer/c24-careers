// In reading mode, the question nearest the reading line opens as it arrives.
// Any explicit interaction hands control to the reader for this page visit.
export function activeFaqIndex(tops, readingLine) {
  let active = 0;
  tops.forEach((top, index) => { if (top <= readingLine) active = index; });
  return active;
}

export function initializeFaq() {
  document.querySelectorAll('[data-faq]').forEach(list => {
    if (list.dataset.initialized) return;
    list.dataset.initialized = 'true';
    list.dataset.mode = 'scroll';
    const buttons = [...list.querySelectorAll('.faq__btn')];
    if (!buttons.length) return;
    let current = -1, frame = 0;
    function open(index) {
      if (index === current) return;
      current = index;
      buttons.forEach((button, i) => {
        const expanded = i === index;
        button.setAttribute('aria-expanded', String(expanded));
        const panel = document.getElementById(button.getAttribute('aria-controls'));
        if (panel) {
          panel.setAttribute('aria-hidden', String(!expanded));
          panel.inert = !expanded;
        }
      });
    }
    open(Math.max(0, buttons.findIndex(button => button.getAttribute('aria-expanded') === 'true')));
    buttons.forEach((button, index) => {
      button.addEventListener('click', () => {
        list.dataset.mode = 'manual';
        open(index);
      });
      // Keep keyboard reading stable when focus moves among the questions.
      button.addEventListener('focus', () => { list.dataset.mode = 'manual'; });
    });
    function update() {
      frame = 0;
      if (list.dataset.mode !== 'scroll') return;
      const bounds = list.getBoundingClientRect();
      if (bounds.top > innerHeight || bounds.bottom < 80) return;
      open(activeFaqIndex(buttons.map(button => button.getBoundingClientRect().top), Math.max(120, innerHeight * .35)));
    }
    function request() { if (!frame) frame = requestAnimationFrame(update); }
    addEventListener('scroll', request, {passive:true});
    addEventListener('resize', request, {passive:true});
    request();
  });
}
