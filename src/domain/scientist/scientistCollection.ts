import type { Field } from "./field.js";
import type { ScientistSummary } from "./types.js";

/** Wraps around at the ends of the list. */
export type BirthNeighbors<T> = { previous: T; next: T };

/** Scientists, or their summaries, ordered by birth year. */
export class ScientistCollection<T extends ScientistSummary> {
  readonly byBirthYear: readonly T[];

  constructor(scientists: readonly T[]) {
    this.byBirthYear = scientists.toSorted(
      (a, b) => a.personal.born - b.personal.born,
    );
  }

  get featured(): T[] {
    return this.byBirthYear.filter((s) => s.editorial.featured);
  }

  random(): T {
    return this.byBirthYear[
      Math.floor(Math.random() * this.byBirthYear.length)
    ];
  }

  bySlug(slug: string): T | null {
    return this.byBirthYear.find((s) => s.slug === slug) ?? null;
  }

  neighbors(slug: string): BirthNeighbors<T> {
    const index = this.byBirthYear.findIndex((s) => s.slug === slug);
    const count = this.byBirthYear.length;
    const previousIndex = (index - 1 + count) % count;
    const nextIndex = (index + 1) % count;
    return {
      previous: this.byBirthYear[previousIndex],
      next: this.byBirthYear[nextIndex],
    };
  }

  byField(field: Field): T[] {
    return this.byBirthYear.filter((s) => s.personal.field === field);
  }
}
