import { createFileRoute } from "@tanstack/react-router";

import { randomRoute } from "@features/catalog";

export const Route = createFileRoute("/$lang/catalog/random")(randomRoute);
