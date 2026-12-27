import type { LinkOptions, RegisteredRouter } from "@tanstack/react-router";
import { z } from "zod";

import { TextSchema as text } from "@shared";

export const AppContentSchema = z.strictObject({
  navLabel: text,
  nav: z.strictObject({
    home: text,
    catalog: text,
    randomScientist: text,
    chronology: text,
    about: text,
  }),
});

export type AppContent = z.infer<typeof AppContentSchema>;

export const NavEntrySchema = z.strictObject({
  label: text,
  link: z.custom<LinkOptions<RegisteredRouter, string, "/">>(),
});

export type NavEntry = z.infer<typeof NavEntrySchema>;
