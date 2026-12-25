import type { Field } from "./disciplinaryField.js";
import { type Scientist, ScientistListSchema } from "./types.js";

/** Wraps around at the ends of the list. */
export type BirthNeighbors = { previous: Scientist; next: Scientist };

export class ScientistCollection {
  readonly byBirthYear: readonly Scientist[];

  constructor(scientists: Scientist[]) {
    ScientistListSchema.parse(scientists);
    this.byBirthYear = scientists.toSorted(
      (a, b) => a.personal.born - b.personal.born,
    );
  }

  get featured(): Scientist[] {
    return this.byBirthYear.filter((s) => s.editorial.featured);
  }

  random(): Scientist {
    return this.byBirthYear[
      Math.floor(Math.random() * this.byBirthYear.length)
    ];
  }

  bySlug(slug: string): Scientist | null {
    return this.byBirthYear.find((s) => s.slug === slug) ?? null;
  }

  neighbors(scientist: Scientist): BirthNeighbors {
    const index = this.byBirthYear.findIndex((s) => s.slug === scientist.slug);
    const count = this.byBirthYear.length;
    const previousIndex = (index - 1 + count) % count;
    const nextIndex = (index + 1) % count;
    return {
      previous: this.byBirthYear[previousIndex],
      next: this.byBirthYear[nextIndex],
    };
  }

  byField(field: Field): Scientist[] {
    return this.byBirthYear.filter((s) => s.personal.field === field);
  }
}
