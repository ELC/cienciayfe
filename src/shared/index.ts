export type { AppFeature, AppNavEntry, AppNavFeature } from "./appFeature.js";
export { hasNav } from "./appFeature.js";
export { usePageViewTracking } from "./analytics.js";
export { routerBasename } from "./config.js";
export {
  isVerifiedReference,
  scholarReference,
  unverifiedReference,
} from "./reference.js";
export type { Controversy, Portrait, Scientist } from "./scientists/index.js";
export {
  ControversySchema,
  Field,
  fieldLabels,
  fieldStyle,
  formatLifespan,
  formatLifespanAndField,
  MAX_HOOK_LENGTH,
  PortraitSchema,
  ScientistCollection,
  ScientistListSchema,
  ScientistSchema,
  scientists,
} from "./scientists/index.js";
export type {
  NonEmptyArray,
  Reference,
  References,
  ScholarCitation,
  UnverifiedReference,
  VerifiedReference,
} from "./types.js";
export {
  nonEmptyArray,
  ReferenceSchema,
  ReferencesSchema,
  ScholarCitationSchema,
  TextSchema,
  UnverifiedReferenceSchema,
  VerifiedReferenceSchema,
} from "./types.js";
