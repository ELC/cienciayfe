import { createFileRoute } from "@tanstack/react-router";

import { ChronologyPage } from "@features";

export const Route = createFileRoute("/cronologia")({
  component: ChronologyPage,
});
