import { existsSync } from "node:fs";
import path from "node:path";

/** @type {import("eslint").Rule.RuleModule} */
export default {
  meta: {
    type: "problem",
    docs: {
      description: "Require the given files to exist next to the linted file",
    },
    schema: [
      {
        type: "object",
        properties: {
          files: { type: "array", items: { type: "string" }, minItems: 1 },
        },
        required: ["files"],
        additionalProperties: false,
      },
    ],
    messages: { missing: "Missing {{ file }} next to {{ source }}." },
  },
  create(context) {
    const dir = path.dirname(context.filename);
    const source = path.relative(context.cwd, context.filename);
    return {
      Program(node) {
        for (const file of context.options[0].files) {
          if (!existsSync(path.join(dir, file))) {
            context.report({
              node,
              messageId: "missing",
              data: { file, source },
            });
          }
        }
      },
    };
  },
};
