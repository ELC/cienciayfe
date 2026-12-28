import { createFileRoute } from "@tanstack/react-router";

import {
  ScientistNotFound,
  ScientistPage,
  scientistRoute,
} from "@features/scientist";

export const Route = createFileRoute("/$lang/catalog/$slug")({
  ...scientistRoute,
  component: ScientistPage,
  notFoundComponent: ScientistNotFound,
});
