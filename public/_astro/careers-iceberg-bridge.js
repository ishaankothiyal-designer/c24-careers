// Loaded as a native module script, like the existing Base runtime. Imports
// between public assets stay outside Vite's source-module transform pipeline.
import { i as gsap, r as ScrollTrigger } from './live-dither.56UUjvFN.js';

window.dispatchEvent(new CustomEvent('careers:iceberg-runtime-ready', {
  detail: { gsap, ScrollTrigger },
}));
