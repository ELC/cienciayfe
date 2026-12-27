import { createFileRoute, redirect } from "@tanstack/react-router";

import { scientists } from "@shared";

import { appContent, seoContent } from "../../data/index.js";

/**
 * Replaces this URL with the drawn scientist's, so back skips the draw. Drawn
 * in the browser: a prerendered draw would be the same for every visitor.
 */
export const Route = createFileRoute("/catalogo/random")({
  ssr: false,
  head: () => ({
    meta: [
      { title: `${appContent.nav.randomScientist} | ${seoContent.siteName}` },
      { name: "robots", content: "noindex, noai, noimageai" },
    ],
  }),
  beforeLoad: () => {
    throw redirect({
      to: "/catalogo/$slug/",
      params: { slug: scientists.random().slug },
      replace: true,
    });
  },
});
