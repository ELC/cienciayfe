import requireBarrel from "./require-barrel.js";
import requireFiles from "./require-files.js";

/** @type {import("eslint").Linter.Config} */
export const customRules = {
  plugins: {
    local: {
      meta: { name: "local" },
      rules: { "require-barrel": requireBarrel, "require-files": requireFiles },
    },
  },
};
