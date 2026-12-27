export { scientists } from "./data/index.js";
export { Field, fieldLabels } from "./field/index.js";
export { useScientists } from "./hooks.js";
export {
  fieldColorStyle,
  formatLifespan,
  formatLifespanAndField,
  galleryOf,
  MAX_HOOK_LENGTH,
} from "./scientist.js";
export { ScientistCollection } from "./scientistCollection.js";
export type { Controversy, Portrait, Scientist } from "./types.js";
export {
  ControversySchema,
  PortraitSchema,
  ScientistListSchema,
  ScientistSchema,
} from "./types.js";
export type {
  Claim,
  Detail,
  Epilogue,
  HistoricalImage,
  LifeEvent,
  StoryMoment,
} from "./types.js";
export { LifeEventKind } from "./types.js";
export { lifeEventKindLabels } from "./kinds/index.js";
export { mentionPattern } from "./life/index.js";
