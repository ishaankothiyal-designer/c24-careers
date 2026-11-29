import { initializeCompanyHero } from './runtime/company-hero.js';
import { initializeBuilderValues } from './runtime/builder-values.js';
import { initializeCareersIceberg } from './runtime/careers-iceberg.js';
import {initializeSupportDialog, initializeBuilderSelection} from './runtime/support-dialog.js';
import { careersPage } from './careers-page.js';
import { initializeLiveJobs } from './runtime/live-jobs.js';
import { roleDetailPage } from './role-detail.js';
import { initializeRoleDialog } from './runtime/role-dialog.js';
import { initializeClosingPixels } from './runtime/closing-pixels.js';
import { useEffect, useRef } from 'react';
import { initializePaperLetter } from './runtime/paper-letter.js';
import { initializeFaq } from './runtime/faq.js';
import { initializeConsent } from './runtime/consent.js';
import sectionIndex from './sections.json';
import pageSections from './page-sections.js';
import { initializeCraftWork } from './runtime/craft-work.js';
import { initializeBuilderPixels } from './runtime/builder-pixels.js';
import { ACTIVE_NAVBAR } from './navbar-config.js';
import { initializeCraftField } from './runtime/craft-field.js';
import { initializeCraftButtons } from './runtime/craft-buttons.js';
import { initializeSocietyFooter } from './runtime/society-footer.js';
import { initializeExchangeDither } from './runtime/exchange-dither.js';
import { initializeLifeCarousel } from './runtime/life-carousel.js';
import { configureSmoothScrolling } from './runtime/smooth-scroll.js';
import { initializeProjectDrawer } from './runtime/project-drawer.js';
import { routePath, siteLinks } from './site-routing.js';
import { initializePageTransition } from './runtime/page-transition.js';

// Original semantic sections are kept as separate editable source files.
// Only the fragments listed in page-sections.js are included in the client.
const sections = pageSections;
const page = sectionIndex.reduce((state, item, index) => {
  const wasMain = sectionIndex[index - 1]?.main;
  if (item.main && !wasMain) state += '<main>';
  if (!item.main && wasMain) state += '</main>';
  const fragment = sections['./sections/' + item.file];
  // Preserve inactive versions as inert templates: no hidden focus targets or runtime binding.
  if (item.navbarVersion && item.navbarVersion !== ACTIVE_NAVBAR) {
    return state + `<template data-preserved-navbar="${item.navbarVersion}">${fragment}</template>`;
  }
  return state + fragment;
}, '');

const base = document.querySelector('meta[name="site-base"]')?.content || '/';
const pathname = routePath(location.pathname, base);
const header = page.split('<main>')[0];
const footer = page.split('</main>')[1]?.replace(/href="#/g, 'href="/#') || '';
const initialRole = roleDetailPage(pathname, '', '');
const detail = careersPage(initialRole ? '/careers/' : pathname, header, footer);
const html = siteLinks(detail?.html || page, base);

export function App() {
  const started = useRef(false);
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    const dismissTransition = initializePageTransition();
    if (detail) {
      document.title = detail.title || 'Open roles | Cars24 Careers';
      document.querySelector('meta[name="description"]')?.setAttribute('content', pathname.startsWith('/careers') ? 'Explore Cars24 roles by department and find a problem to own.' : 'Meet the Cars24 builders and explore the workflows, tools and automation they built.');
    }
    initializeRoleDialog({ base, initialPath: initialRole ? pathname : null });
    for (const initialize of [initializeSupportDialog, initializeBuilderSelection, initializeBuilderValues, initializeCompanyHero, initializeProjectDrawer, initializeLiveJobs, initializePaperLetter,
      initializeClosingPixels, initializeLifeCarousel, initializeCraftField, initializeCraftButtons,
      initializeCraftWork, initializeBuilderPixels,
      initializeExchangeDither, initializeSocietyFooter,
      initializeConsent, initializeFaq]) {
      try { initialize(); }
      catch (error) {
        dismissTransition();
        console.warn(`${initialize.name} unavailable; continuing with the page.`, error);
      }
    }
    // Source modules initialize against the restored semantic DOM. The visual
    // runtime retains the captured GSAP, Lenis, and WebGL implementations.
    for (const src of [
      ...(ACTIVE_NAVBAR === 'Navbar-V1' ? ['/_astro/Nav.astro_astro_type_script_index_0_lang.BTi8Y4C0.js'] : []),
      '/_astro/Base.astro_astro_type_script_index_0_lang.BUtqXeGZ.js?heading-roll=responsive-lines-v3',
    ]) {
      const script = document.createElement('script');
      script.type = 'module';
      script.src = src;
      script.addEventListener('load', () => {
        configureSmoothScrolling();
        initializeCareersIceberg().catch(error => console.warn('Iceberg animation unavailable; keeping the complete static section.', error));
      }, {once:true});
      script.addEventListener('error',dismissTransition,{once:true});
      document.body.appendChild(script);
    }
  }, []);
  return <div className="page-root" dangerouslySetInnerHTML={{ __html: html }} />;
}
