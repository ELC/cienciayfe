import { createFileRoute } from "@tanstack/react-router";

import { AboutPage } from "@features";

import { seoContent } from "../data/index.js";
import { pageHead } from "../head.js";

export const Route = createFileRoute("/acerca-de")({
  head: () => pageHead(seoContent.about, { path: "acerca-de/" }),
  component: AboutPage,
});
