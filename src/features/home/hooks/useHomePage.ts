import { useLoaderData } from "@tanstack/react-router";

import type { HomePageData } from "../route.js";

/** What the home page shows, in its language. */
export function useHomePage(): HomePageData {
  return useLoaderData({ from: "/$lang/" });
}
