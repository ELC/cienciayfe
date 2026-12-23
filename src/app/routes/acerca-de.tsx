import { createFileRoute } from "@tanstack/react-router";

import { AboutPage } from "@features";

export const Route = createFileRoute("/acerca-de")({ component: AboutPage });
