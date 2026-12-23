import type { Field } from "./disciplinaryField.js";
import { type Scientist, ScientistListSchema } from "./types.js";

export class ScientistCollection {
  /** Sorted by birth year. */
  readonly all: readonly Scientist[];

  constructor(scientists: Scientist[]) {
    ScientistListSchema.parse(scientists);
    this.all = scientists.toSorted((a, b) => a.born - b.born);
  }

  get featured(): Scientist[] {
    return this.all.filter((s) => s.featured);
  }

  random(): Scientist {
    return this.all[Math.floor(Math.random() * this.all.length)];
  }

  bySlug(slug: string): Scientist | null {
    return this.all.find((s) => s.slug === slug) ?? null;
  }

  byField(field: Field): Scientist[] {
    return this.all.filter((s) => s.field === field);
  }
}
