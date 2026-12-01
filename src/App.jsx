import { FoundationReview } from './design-system/FoundationReview.jsx';
import { initializeBuilderValues } from './runtime/builder-values.js';
import { initializeForwardBuilders } from './runtime/forward-builders.js';
import { initializeStaticCareers } from './runtime/static-careers.js';
import { initializeHeroStrataField } from './runtime/hero-strata-field.js';
import { initializePageScrollMotion } from './runtime/page-scroll-motion.js';
import { initializeSocietyFooter } from './runtime/society-footer.js';
import { initializePaperLetter } from './runtime/paper-letter.js';
import { initializeCompanyHero } from './runtime/company-hero.js';
import { careersPage } from './careers-page.js';
import { initializeLiveJobs } from './runtime/live-jobs.js';
import { roleDetailPage } from './role-detail.js';
import { initializeRoleDialog } from './runtime/role-dialog.js';
import { useEffect, useRef } from 'react';
import { initializeFaq } from './runtime/faq.js';
import { initializeConsent } from './runtime/consent.js';
import sectionIndex from './sections.json';
import pageSections from './page-sections.js';
import { ACTIVE_NAVBAR } from './navbar-config.js';
import { initializeLifeCarousel } from './runtime/life-carousel.js';
import { initializeProjectDrawer } from './runtime/project-drawer.js';
import { routePath, siteLinks } from './site-routing.js';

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
    if (new URLSearchParams(location.search).has('design-system')) return;
    return initializePageScrollMotion();
  }, []);
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    if (new URLSearchParams(location.search).has('design-system')) return;
    document.documentElement.dataset.careersFoundation = 'editorial';
    initializeStaticCareers();
    if (detail) {
      document.title = detail.title || 'Open roles | Cars24 Careers';
      document.querySelector('meta[name="description"]')?.setAttribute('content', pathname.startsWith('/careers') ? 'Explore Cars24 roles by department and find a problem to own.' : 'Meet the Cars24 builders and explore the workflows, tools and automation they built.');
    }
    initializeRoleDialog({ base, initialPath: initialRole ? pathname : null });
    // Editorial interactions plus the requested, lazily loaded paper opening.
    // Legacy smooth scrolling and page transitions stay unloaded.
    for (const initialize of [initializeHeroStrataField, initializePaperLetter, initializeBuilderValues, initializeForwardBuilders, initializeCompanyHero, initializeProjectDrawer,
      initializeLiveJobs, initializeLifeCarousel, initializeConsent, initializeFaq, initializeSocietyFooter]) {
      try { initialize(); }
      catch (error) { console.warn(`${initialize.name} unavailable; continuing with the page.`, error); }
    }
  }, []);
  if (new URLSearchParams(location.search).has('design-system')) return <FoundationReview />;
  return <div className="page-root" dangerouslySetInnerHTML={{ __html: html }} />;
}
