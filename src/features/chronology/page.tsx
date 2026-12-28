import { ClientOnly } from "@tanstack/react-router";
import { type ReactElement, useState } from "react";

import { Timeline, ZoomControls } from "./components/index.js";
import { DEFAULT_ZOOM } from "./layout/index.js";

import { useChronologyPage } from "./hooks/index.js";
import "./page.scss";

/** The timeline is laid out from its measured size: browser only. */
const placeholder = <div className="chronology-page__placeholder" />;

export function ChronologyPage(): ReactElement {
  const [zoom, setZoom] = useState(DEFAULT_ZOOM);
  const {
    text: { page: content },
  } = useChronologyPage();
  return (
    <section className="chronology-page">
      <h1 className="chronology-page__title">{content.title}</h1>
      <p className="chronology-page__lead">{content.lead}</p>
      <ClientOnly fallback={placeholder}>
        <Timeline zoom={zoom} />
        <ZoomControls zoom={zoom} onZoom={setZoom} />
      </ClientOnly>
    </section>
  );
}
