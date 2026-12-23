import type { ReactElement } from "react";

import {
  ClosingSection,
  FeaturedSection,
  HeroSection,
  IntroSection,
} from "./components/index.js";

import "./page.scss";

export function HomePage(): ReactElement {
  return (
    <div className="home-page">
      <HeroSection />
      <IntroSection />
      <FeaturedSection />
      <ClosingSection />
    </div>
  );
}
