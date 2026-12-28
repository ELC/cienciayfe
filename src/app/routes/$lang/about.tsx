import { createFileRoute } from "@tanstack/react-router";

import { AboutPage, aboutRoute } from "@features/about";

export const Route = createFileRoute("/$lang/about")({
  ...aboutRoute,
  component: AboutPage,
});
