import { z } from "zod";

import { TextSchema as text } from "@shared";

export const NavigationLinksSchema = z.strictObject({
  home: text,
  catalog: text,
  randomScientist: text,
  chronology: text,
  about: text,
});

export type NavigationLinks = z.infer<typeof NavigationLinksSchema>;

/** The site navigation's words: its accessible name and link labels. */
export const NavigationContentSchema = z.strictObject({
  label: text,
  links: NavigationLinksSchema,
});

export type NavigationContent = z.infer<typeof NavigationContentSchema>;
