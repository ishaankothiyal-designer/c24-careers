import {initializeLifeGalleries} from './life-galleries.js';
import { createDepthCarousel } from './depth-carousel.js';

export function initializeLifeCarousel() {
  initializeLifeGalleries();
  document.querySelectorAll('[data-life-carousel]').forEach(root=>{
    if(root.dataset.lifeReady)return;
    root.dataset.lifeReady='true';
    const track=root.querySelector('.life-carousel__track');
    createDepthCarousel({root,track,cards:[...track.children],
      previous:root.querySelector('[data-life-previous]'),next:root.querySelector('[data-life-next]'),
      status:root.querySelector('[data-life-status]'),label:'Life at Cars24',overlap:.02,
    });
  });
}
