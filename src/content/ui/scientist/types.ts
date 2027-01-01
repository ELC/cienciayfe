import { z } from "zod";

import { TextSchema } from "@shared";

export const AppendixContentSchema = z.strictObject({
  jump: TextSchema,
  title: TextSchema,
  biography: TextSchema,
  contributions: TextSchema,
  faith: TextSchema,
  controversies: TextSchema,
  references: TextSchema,
});

export const NeighborsContentSchema = z.strictObject({
  title: TextSchema,
  previous: TextSchema,
  next: TextSchema,
});

export const TimelineContentSchema = z.strictObject({
  label: TextSchema,
});

export const ScientistContentSchema = z
  .strictObject({
    notFound: TextSchema,
    back: TextSchema,
    appendix: AppendixContentSchema,
    epilogueTitle: TextSchema,
    neighbors: NeighborsContentSchema,
    timeline: TimelineContentSchema,
    openGallery: TextSchema,
    closeGallery: TextSchema,
  })
  .describe("The page's UI copy, kept out of components for translation.");

export type ScientistContent = z.infer<typeof ScientistContentSchema>;
