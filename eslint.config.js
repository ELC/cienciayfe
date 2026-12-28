import js from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";
import tseslint from "typescript-eslint";

import { rules } from "./eslint/index.js";

export default defineConfig(
  globalIgnores([
    "dist",
    "src/app/routeTree.gen.ts",
    "src/content/ui/navigation/*.gen.ts",
  ]),
  js.configs.recommended,
  tseslint.configs.recommended,
  ...rules,
);
