import { initializeIceberg } from './about-iceberg.js';

const READY_EVENT = 'careers:iceberg-runtime-ready';
let runtimePromise, controller;

export function loadSharedIcebergRuntime() {
  if (runtimePromise) return runtimePromise;
  runtimePromise = new Promise((resolve, reject) => {
    const base = document.querySelector('meta[name="site-base"]')?.content || '/';
    const script = document.createElement('script');
    script.type = 'module';
    script.src = `${base.replace(/\/?$/, '/')}_astro/careers-iceberg-bridge.js`;
    const cleanup = () => {
      clearTimeout(timer);
      window.removeEventListener(READY_EVENT, ready);
      script.removeEventListener('error', failed);
    };
    const ready = event => {
      if (!event.detail?.gsap || !event.detail?.ScrollTrigger) return;
      cleanup();
      resolve(event.detail);
    };
    const failed = () => {
      cleanup();
      script.remove();
      reject(new Error('Shared iceberg animation runtime could not load.'));
    };
    const timer = setTimeout(failed, 15000);
    window.addEventListener(READY_EVENT, ready);
    script.addEventListener('error', failed, { once: true });
    document.head.appendChild(script);
  }).catch(error => {
    runtimePromise = undefined;
    throw error;
  });
  return runtimePromise;
}

// The native script bridge reuses Base's exact module URL and therefore its
// GSAP/ScrollTrigger instance, without importing a public file from Vite source.
export async function initializeCareersIceberg() {
  if (!document.querySelector('.thinking-section .iceberg-figure')) return;
  if (controller) return controller;
  const { gsap, ScrollTrigger } = await loadSharedIcebergRuntime();
  if (controller) return controller;
  controller = initializeIceberg(gsap, ScrollTrigger);
  ScrollTrigger.refresh();
  window.lenis?.resize?.();
  return controller;
}
