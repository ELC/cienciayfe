import { createFileRoute } from "@tanstack/react-router";

import { CatalogPage } from "@features";

export const Route = createFileRoute("/catalogo/")({ component: CatalogPage });
