import { createFileRoute, redirect } from "@tanstack/react-router";

import { scientists } from "@shared";

/** Replaces this URL with the drawn scientist's, so back skips the draw. */
export const Route = createFileRoute("/catalogo/random")({
  beforeLoad: () => {
    throw redirect({
      to: "/catalogo/$slug/",
      params: { slug: scientists.random().slug },
      replace: true,
    });
  },
});
