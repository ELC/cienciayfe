export { usePageViewTracking } from "./analytics.js";
export { citationUrl } from "./citation.js";
export { routerBasename } from "./config.js";
export type {
  Claim,
  Controversy,
  Detail,
  Epilogue,
  HistoricalImage,
  LifeEvent,
  Portrait,
  Scientist,
  StoryMoment,
} from "./scientists/index.js";
export {
  ControversySchema,
  Field,
  fieldLabels,
  fieldColorStyle,
  formatLifespan,
  formatLifespanAndField,
  galleryOf,
  LifeEventKind,
  lifeEventKindLabels,
  MAX_HOOK_LENGTH,
  mentionPattern,
  PortraitSchema,
  ScientistCollection,
  ScientistListSchema,
  ScientistSchema,
  scientists,
} from "./scientists/index.js";
export type { NonEmptyArray, Reference, References } from "./types.js";
export { nonEmptyArray, ReferenceSchema, TextSchema } from "./types.js";
