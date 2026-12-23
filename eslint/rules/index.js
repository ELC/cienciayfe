import { architectureBoundaries } from "./architecture-boundaries.js";
import { barrelImports } from "./barrel-imports.js";
import { complexityLimits } from "./complexity-limits.js";
import { customRules } from "./custom/index.js";
import { eslintFolderBarrels } from "./eslint-folder-barrels.js";
import { featureBarrels } from "./feature-barrels.js";
import { nodeGlobals } from "./node-globals.js";
import { restrictedSyntax } from "./restricted-syntax.js";
import { typeDefinitions } from "./type-definitions.js";

/** Order matters: featureBarrels overrides barrelImports' no-restricted-imports for feature barrels. */
export const rules = [
  customRules,
  complexityLimits,
  restrictedSyntax,
  typeDefinitions,
  nodeGlobals,
  eslintFolderBarrels,
  architectureBoundaries,
  barrelImports,
  featureBarrels,
];
