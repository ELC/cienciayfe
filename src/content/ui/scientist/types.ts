import { z } from "zod";

import { TextSchema as text } from "@shared";

export const AppendixContentSchema = z.strictObject({
  jump: text,
  title: text,
  biography: text,
  contributions: text,
  faith: text,
  controversies: text,
  references: text,
});

export const NeighborsContentSchema = z.strictObject({
  title: text,
  previous: text,
  next: text,
});

export const TimelineContentSchema = z.strictObject({
  label: text,
});

/** The page's UI copy, kept out of components for translation. */
export const ScientistContentSchema = z.strictObject({
  notFound: text,
  back: text,
  appendix: AppendixContentSchema,
  epilogueTitle: text,
  neighbors: NeighborsContentSchema,
  timeline: TimelineContentSchema,
  openGallery: text,
  closeGallery: text,
});

export type ScientistContent = z.infer<typeof ScientistContentSchema>;
