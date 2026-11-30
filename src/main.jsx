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
import "./styles/about-iceberg.css";
import "./styles/builder-values.css";

initializeContextMenuBlock();

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);

import "./styles/about-company-hero.css";

import "./styles/iceberg-spacing.css";
