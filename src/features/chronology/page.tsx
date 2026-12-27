import { type ReactElement, useState } from "react";

import { Timeline, ZoomControls } from "./components/index.js";
import { chronologyContent } from "./data/index.js";
import { DEFAULT_ZOOM } from "./layout/index.js";

import "./page.scss";

const { page: content } = chronologyContent;

export function ChronologyPage(): ReactElement {
  const [zoom, setZoom] = useState(DEFAULT_ZOOM);
  return (
    <section className="chronology-page">
      <h1 className="chronology-page__title">{content.title}</h1>
      <p className="chronology-page__lead">{content.lead}</p>
      <Timeline zoom={zoom} />
      <ZoomControls zoom={zoom} onZoom={setZoom} />
    </section>
  );
}
