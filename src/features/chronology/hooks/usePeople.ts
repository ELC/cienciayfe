import { useLoaderData } from "@tanstack/react-router";
import { useMemo } from "react";

import { type Person, peopleOf } from "../data/index.js";

/** Every scientist as the timeline draws them, in the page's language. */
export function usePeople(): Person[] {
  const { scientists } = useLoaderData({ from: "/$lang/chronology" });
  return useMemo(() => peopleOf(scientists), [scientists]);
}
