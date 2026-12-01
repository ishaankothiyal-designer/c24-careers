import { initializeSupportDialog, requestSupport } from './support-dialog.js';

/** Functional content remains available without any animation controller. */
export function initializeStaticCareers() {
  document.querySelector('.transition')?.remove();
  initializeSupportDialog();
  document.addEventListener('click', event => {
    const support = event.target.closest('[data-support-program]');
    if (support) requestSupport(support.dataset.supportProgram, support);
  });
  document.addEventListener('keydown', event => {
    const support = event.target.closest('[data-support-program]');
    if (support && !['BUTTON','A'].includes(support.tagName) && ['Enter',' '].includes(event.key)) {
      event.preventDefault(); requestSupport(support.dataset.supportProgram, support);
    }
  });
}
