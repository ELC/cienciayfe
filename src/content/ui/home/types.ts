import { z } from "zod";

import { PageMetaSchema, TextSchema } from "@shared";

const QuizTextSchema = z.strictObject({
  heading: TextSchema,
  prompt: TextSchema,
  start: TextSchema,
  next: TextSchema,
  skip: TextSchema,
});

const VerdictsSchema = z
  .strictObject({
    excellent: TextSchema,
    good: TextSchema,
    fair: TextSchema,
    low: TextSchema,
  })
  .describe("By share of the best possible score, from highest to lowest.");

const ScoreTextSchema = z
  .strictObject({
    points: TextSchema,
    outOf: TextSchema,
    correct: TextSchema,
    verdicts: VerdictsSchema,
    retry: TextSchema,
  })
  .describe('Read as "{hits} {outOf} {total} {correct}": "3 de 5 aciertos".');

const RevealLinesSchema = z.strictObject({
  question: TextSchema,
  title: TextSchema,
  lede: TextSchema,
});

const RevealTextSchema = z.strictObject({
  afterPlaying: RevealLinesSchema,
  afterSkipping: RevealLinesSchema,
  cta: TextSchema,
});

const HomeNavSchema = z.strictObject({ home: TextSchema });

export const HomeContentSchema = z.strictObject({
  meta: PageMetaSchema,
  nav: HomeNavSchema,
  quiz: QuizTextSchema,
  score: ScoreTextSchema,
  reveal: RevealTextSchema,
});

export type HomeContent = z.infer<typeof HomeContentSchema>;
