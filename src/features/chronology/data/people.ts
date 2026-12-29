import type { Reference } from "@reference";
import {
  type Field,
  type LifeEvent,
  mentionPattern,
  type Scientist,
  ScientistCollection,
} from "@scientist";

/** A scientist as the timeline draws them. */
export type Person = {
  slug: string;
  name: string;
  /** Surname, used as the label on the chart. */
  short: string;
  born: number;
  died: number;
  portrait: string;
  field: Field;
  events: LifeEvent[];
  /** The denomination's source, numbered first among the life's notes. */
  lead: Reference;
  /** Slugs this person's stories mention, or that mention them. */
  links: string[];
};

const STILL_ALIVE = new Date().getFullYear();

const surname = (name: string): string => name.split(" ").at(-1) ?? name;

const mentionedSlugs = (person: Person): string[] =>
  person.events.flatMap((event) =>
    [...event.story.matchAll(mentionPattern)].map((match) => match[2] ?? ""),
  );

function link(person: Person, other: Person): void {
  if (!person.links.includes(other.slug)) person.links.push(other.slug);
}

/** Every scientist as the timeline draws them, by birth year. */
export function peopleOf(scientists: readonly Scientist[]): Person[] {
  const people: Person[] = new ScientistCollection(scientists).byBirthYear.map(
    (scientist) => ({
      slug: scientist.slug,
      name: scientist.personal.name,
      short: surname(scientist.personal.name),
      born: scientist.personal.born,
      died: scientist.personal.died ?? STILL_ALIVE,
      portrait: scientist.personal.portrait.src,
      field: scientist.personal.field,
      events: scientist.life,
      lead: scientist.epilogue.denomination.reference,
      links: [],
    }),
  );
  for (const person of people) {
    for (const slug of mentionedSlugs(person)) {
      const other = people.find((candidate) => candidate.slug === slug);
      if (other && other !== person) {
        link(person, other);
        link(other, person);
      }
    }
  }
  return people;
}
