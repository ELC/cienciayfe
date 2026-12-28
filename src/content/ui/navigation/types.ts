import type { LinkOptions, RegisteredRouter } from "@tanstack/react-router";
import { z } from "zod";

import type { Language } from "@i18n";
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

export type NavLinkOptions = LinkOptions<RegisteredRouter, string, "/">;

/** A feature's entry in the site navigation; its label is in its `nav`. */
export type NavLink = {
  id: NavLinkId;
  link: (language: Language) => NavLinkOptions;
};
