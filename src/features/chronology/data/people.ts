import { localize } from "@i18n";
import {
  type Field,
  type LifeEvent,
  mentionPattern,
  type ScientistCollection,
  scientists,
} from "@shared";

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

function peopleOf(collection: ScientistCollection): Person[] {
  const people: Person[] = collection.byBirthYear.map((scientist) => ({
    slug: scientist.slug,
    name: scientist.personal.name,
    short: surname(scientist.personal.name),
    born: scientist.personal.born,
    died: scientist.personal.died ?? STILL_ALIVE,
    portrait: scientist.personal.portrait.src,
    field: scientist.personal.field,
    events: scientist.life,
    links: [],
  }));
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

/** Every scientist as the timeline draws them, once per language. */
export const people = localize((language) => peopleOf(scientists[language]));
