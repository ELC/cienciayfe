import { architectureBoundaries } from "./architecture-boundaries.js";
import { barrelImports } from "./barrel-imports.js";
import { commentLength } from "./comment-length.js";
import { complexityLimits } from "./complexity-limits.js";
import { customRules } from "./custom/index.js";
import { eslintFolderBarrels } from "./eslint-folder-barrels.js";
import { featureBarrels } from "./feature-barrels.js";
import { fileLength } from "./file-length.js";
import { noAny } from "./no-any.js";
import { nodeGlobals } from "./node-globals.js";
import { reactComponents } from "./react-components.js";
import { restrictedSyntax } from "./restricted-syntax.js";
import { schemaDescriptions } from "./schema-descriptions.js";
import { translations } from "./translations.js";
import { typeDefinitions } from "./type-definitions.js";

/** Order matters: featureBarrels overrides barrelImports for barrels. */
export const rules = [
  customRules,
  commentLength,
  complexityLimits,
  fileLength,
  restrictedSyntax,
  typeDefinitions,
  noAny,
  nodeGlobals,
  reactComponents,
  schemaDescriptions,
  eslintFolderBarrels,
  architectureBoundaries,
  barrelImports,
  ...featureBarrels,
  translations,
];
