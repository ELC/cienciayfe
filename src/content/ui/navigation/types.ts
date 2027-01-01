import type { LinkOptions, RegisteredRouter } from "@tanstack/react-router";
import { z } from "zod";

import type { Language } from "@i18n";
import { TextSchema } from "@shared";

import { NavLinkId } from "./ids.gen.js";

export const NavigationContentSchema = z.strictObject({
  label: TextSchema.describe("The navigation's accessible name."),
  links: z
    .record(z.enum(NavLinkId), TextSchema)
    .describe("One label per link, from each feature's `nav` text."),
});

export type NavigationContent = z.infer<typeof NavigationContentSchema>;

export type NavLinkOptions = LinkOptions<RegisteredRouter, string, "/">;

/** A feature's entry in the site navigation; its label is in its `nav`. */
export type NavLink = {
  id: NavLinkId;
  link: (language: Language) => NavLinkOptions;
};
