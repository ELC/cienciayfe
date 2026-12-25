import { existsSync } from "node:fs";
import path from "node:path";

const barrelNames = ["index.ts", "index.tsx", "index.js", "index.scss"];

/** @type {import("eslint").Rule.RuleModule} */
export default {
  meta: {
    type: "problem",
    docs: {
      description:
        "Require a barrel file in every folder under the root (src/ by default)",
    },
    schema: [
      {
        type: "object",
        properties: { root: { type: "string" } },
        additionalProperties: false,
      },
    ],
    messages: {
      missing:
        "Folder {{ folder }} has no barrel file (index.ts, index.tsx, index.js or index.scss).",
    },
  },
  create(context) {
    const root = path.resolve(context.cwd, context.options[0]?.root ?? "src");
    return {
      Program(node) {
        for (
          let dir = path.dirname(context.filename);
          dir.startsWith(root + path.sep);
          dir = path.dirname(dir)
        ) {
          if (!barrelNames.some((name) => existsSync(path.join(dir, name)))) {
            context.report({
              node,
              messageId: "missing",
              data: { folder: path.relative(context.cwd, dir) },
            });
          }
        }
      },
    };
  },
};
