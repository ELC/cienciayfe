import {
  blaisePascal,
  galileoGalilei,
  georgesLemaitre,
  gregorMendel,
  isaacNewton,
  jamesClerkMaxwell,
  johannesKepler,
  michaelFaraday,
  nicolasCopernico,
  robertBoyle,
} from "./scientists/index.js";
import {
  DetailsSchema,
  type Detail,
  type Epilogue,
  EpiloguesSchema,
  GalleriesSchema,
  type HistoricalImage,
  type LifeEvent,
  LivesSchema,
  type ScientistData,
} from "./types.js";

/** Transposed per kind, so each kind (e.g. mentions) validates as a whole. */
const scientists: Record<string, ScientistData> = {
  "nicolas-copernico": nicolasCopernico,
  "johannes-kepler": johannesKepler,
  "galileo-galilei": galileoGalilei,
  "blaise-pascal": blaisePascal,
  "robert-boyle": robertBoyle,
  "isaac-newton": isaacNewton,
  "michael-faraday": michaelFaraday,
  "gregor-mendel": gregorMendel,
  "james-clerk-maxwell": jamesClerkMaxwell,
  "georges-lemaitre": georgesLemaitre,
};

function column<Key extends keyof ScientistData>(
  key: Key,
): Record<string, ScientistData[Key]> {
  return Object.fromEntries(
    Object.entries(scientists).map(([slug, data]) => [slug, data[key]]),
  );
}

const lives = LivesSchema.parse(column("life"));
const galleries = GalleriesSchema.parse(column("gallery"));
const epilogues = EpiloguesSchema.parse(column("epilogue"));
const details = DetailsSchema.parse(column("detail"));

export function lifeOf(slug: string): LifeEvent[] {
  return lives[slug] ?? [];
}

export function galleryOf(slug: string, event: LifeEvent): HistoricalImage[] {
  return galleries[slug]?.[`${event.year}-${event.kind}`] ?? [];
}

export function epilogueOf(slug: string): Epilogue {
  const epilogue = epilogues[slug];
  if (!epilogue) throw new Error(`No epilogue for scientist "${slug}"`);
  return epilogue;
}

export function detailOf(slug: string): Detail {
  const detail = details[slug];
  if (!detail) throw new Error(`No detail for scientist "${slug}"`);
  return detail;
}
