import { requestProject } from './project-drawer.js';
import { createDepthCarousel } from './depth-carousel.js';

export function initializeForwardBuilders() {
  const root=document.querySelector('#builder.forward-builders');
  if(!root||root.dataset.ready)return;
  root.dataset.ready='true';
  return createDepthCarousel({root,track:root.querySelector('.dc-stage'),cards:[...root.querySelectorAll('.dc-card')],
    previous:root.querySelector('[data-forward-previous]'),next:root.querySelector('[data-forward-next]'),
    status:root.querySelector('.forward-builders__status'),label:'Builder',overlap:0,
    onOpen:card=>requestProject(card.dataset.builderHref,card),
  });
}
