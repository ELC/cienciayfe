import { useLoaderData } from "@tanstack/react-router";

import type { AboutPageData } from "../route.js";

/** What the about page shows, in its language. */
export function useAboutPage(): AboutPageData {
  return useLoaderData({ from: "/$lang/about" });
}
