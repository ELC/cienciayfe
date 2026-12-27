import { createFileRoute } from "@tanstack/react-router";

import { ChronologyPage } from "@features";

import { seoContent } from "../data/index.js";
import { pageHead } from "../head.js";

export const Route = createFileRoute("/cronologia")({
  head: () => pageHead(seoContent.chronology, { path: "cronologia/" }),
  component: ChronologyPage,
});
