import { createFileRoute } from "@tanstack/react-router";

import { ChronologyPage, chronologyRoute } from "@features/chronology";

export const Route = createFileRoute("/$lang/chronology")({
  ...chronologyRoute,
  component: ChronologyPage,
});
