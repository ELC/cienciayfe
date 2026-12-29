import { fuzzyMatcher } from "@shared";

import type { Field } from "./field.js";
import type { ListedScientist } from "./scientist.js";
import type { ScientistSummary } from "./types.js";

/** Wraps around at the ends of the list. */
export type BirthNeighbors<T> = { previous: T; next: T };

type Matcher<T> = (query: string) => ReadonlySet<T>;

/** Scientists, or their summaries, ordered by birth year. */
export class ScientistCollection<T extends ListedScientist> {
  readonly byBirthYear: readonly T[];
  #matcher: Matcher<T> | undefined;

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

  /**
   * The scientists whose name, in any language, matches the query, forgiving
   * minor misspellings. An empty query matches everyone.
   */
  search<S extends ScientistSummary>(
    this: ScientistCollection<S>,
    query: string,
  ): ReadonlySet<S> {
    this.#matcher ??= fuzzyMatcher(this.byBirthYear, (s) => s.names);
    return this.#matcher(query);
  }
}
