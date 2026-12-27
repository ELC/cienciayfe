import { createFileRoute } from "@tanstack/react-router";

import { HomePage } from "@features";

import { seoContent } from "../data/index.js";
import { pageHead } from "../head.js";

export const Route = createFileRoute("/")({
  head: () => pageHead(seoContent.home, { path: "" }),
  component: HomePage,
});
