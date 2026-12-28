import { z } from "zod";

import { TextSchema as text } from "@shared";

import { NavLinkId } from "./ids.gen.js";

/**
 * The site navigation's words: its accessible name and, from each feature's
 * `nav` text, one label per link.
 */
export const NavigationContentSchema = z.strictObject({
  label: text,
  links: z.record(z.enum(NavLinkId), text),
});

export type NavigationContent = z.infer<typeof NavigationContentSchema>;
