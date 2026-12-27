import type { LifeEvent } from "./types.js";

/** `[Name](slug)` in a story links to another scientist's page. */
export const mentionPattern = /\[(.+?)\]\(([a-z0-9-]+)\)/g;

function mentionedSlugs(events: LifeEvent[]): Set<string> {
  return new Set(
    events.flatMap((event) =>
      [...event.story.matchAll(mentionPattern)].map((match) => match[2]),
    ),
  );
}

type MentionGraph = Map<string, Set<string>>;

/**
 * No documented link to others yet. Known ties (docs/research): Mendel:
 * Doppler, Unger, Darwin, Nägeli; Lemaître: Einstein, Eddington, Friedmann,
 * Hubble.
 */
const awaitingConnections = new Set(["gregor-mendel", "georges-lemaitre"]);

function graphProblems(graph: MentionGraph): string[] {
  return [...graph].flatMap(([slug, mentions]) => [
    ...(mentions.size === 0 && !awaitingConnections.has(slug)
      ? [`${slug} doesn't mention any other scientist`]
      : []),
    ...[...mentions].flatMap((other) => {
      if (other === slug || !graph.has(other)) {
        return [`${slug} mentions unknown or self slug "${other}"`];
      }
      return graph.get(other)?.has(slug) === true
        ? []
        : [`${slug} mentions ${other}, but ${other} doesn't mention ${slug}`];
    }),
  ]);
}

/** Each scientist mentions another, and every mention is mutual. */
export function mentionProblems(lives: Record<string, LifeEvent[]>): string[] {
  const graph: MentionGraph = new Map(
    Object.entries(lives).map(([slug, events]) => [
      slug,
      mentionedSlugs(events),
    ]),
  );
  return graphProblems(graph);
}
