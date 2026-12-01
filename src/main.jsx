import React from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App.jsx";
import { initializeContextMenuBlock } from './runtime/context-menu.js';
import "./styles.css";
import "./styles/careers-sliders.css";
import "./styles/brand.css";
import "./styles/review-content.css";
import "./styles/review-letter-footer.css";
import "./styles/review-sliders.css";
import "./styles/ai-adoption.css";
import "./styles/review-layout-oct20.css";
import "./styles/builder-detail.css";
import "./styles/review-home-oct21.css";
import "./styles/careers-page.css";
import "./styles/project-drawer.css";
import "./styles/story-flow.css";
import "./styles/responsive-layout.css";
import "./styles/role-detail.css";
import "./styles/ambition-stack.css";
import "./styles/typography.css";
import "./styles/hero-copy-wrap.css";
import "./styles/ambition-mobile-cards.css";
import "./styles/production-polish.css";
import "./styles/feedback-nov13.css";
import "./styles/role-carousel.css";
import "./styles/preproduction-polish.css";

import "./styles/feedback-nov25.css";
import "./styles/section-rhythm.css";
import "./styles/builder-values.css";

initializeContextMenuBlock();

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);

import "./styles/about-company-hero.css";


import "./styles/forward-builders.css";

import "./styles/support-benefits.css";

// Editorial foundation must remain last while legacy section styles are retired.
import "./styles/careers-foundation.css";

import "./styles/turbo-navigation.css";

// Latest direction: CARS24 type/colour with Forward card composition.
import "./styles/forward-card-system.css";

// Full-bleed builder portraits and shared side navigation.
import "./styles/builder-studio.css";

// Compact, bold opening with a subtle strata-line background.
import "./styles/hero-strata.css";
import "./styles/landscape-letter.css";

// Candidate questions: wide, numbered accordion.
import "./styles/faq.css";

// Annotated desktop/mobile refinements, 30 November.
import "./styles/annotation-refinements.css";

import "./styles/footer-motion.css";
import "./styles/life-galleries.css";

// December feedback: local field response, compact cards and closer founder paper.
import "./styles/problems-ecosystem-refinements.css";
import "./styles/hero-strata-field.css";
import "./styles/founder-spacing.css";
import "./styles/december-refinements.css";
import "./styles/mobile-polish.css";
