import type { NonEmptyArray, Reference } from "@shared";

export const Field = {
  Astronomy: "astronomy",
  Physics: "physics",
  Chemistry: "chemistry",
  Mathematics: "mathematics",
  Biology: "biology",
  Cosmology: "cosmology",
} as const;

export type Field = (typeof Field)[keyof typeof Field];

export const fieldLabels: Record<Field, string> = {
  [Field.Astronomy]: "Astronomía",
  [Field.Physics]: "Física",
  [Field.Chemistry]: "Química",
  [Field.Mathematics]: "Matemáticas",
  [Field.Biology]: "Biología",
  [Field.Cosmology]: "Cosmología",
};

export interface Controversy {
  title: string;
  summary: string;
  references: NonEmptyArray<Reference>;
}

export interface Portrait {
  src: string;
  alt: string;
  attribution: string;
}

export interface Scientist {
  slug: string;
  name: string;
  born: number;
  died?: number;
  field: Field;
  hook: string;
  portrait: Portrait;
  references: NonEmptyArray<Reference>;
  controversies: Controversy[];
  verified: boolean;
  featured: boolean;
}

export const MAX_HOOK_LENGTH = 120;

export function assertHooksFit(scientists: Scientist[]): void {
  const tooLong = scientists.filter((s) => s.hook.length > MAX_HOOK_LENGTH);
  if (tooLong.length === 0) return;
  const details = tooLong.map((s) => `${s.slug} (${s.hook.length})`).join(", ");
  throw new Error(`Hooks longer than ${MAX_HOOK_LENGTH} characters: ${details}`);
}

export function formatLifespan(scientist: Scientist): string {
  return `${scientist.born}–${scientist.died ?? ""}`;
}
