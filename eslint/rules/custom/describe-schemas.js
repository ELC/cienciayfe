/** @type {import("eslint").Rule.RuleModule} */
export default {
  meta: {
    type: "suggestion",
    docs: {
      description: "Document schemas with .describe() or .meta(), not comments",
    },
    schema: [],
    messages: {
      comment:
        "Document schemas with .describe() or .meta() instead of comments.",
    },
  },
  create(context) {
    const { sourceCode } = context;

    const isSchemaDeclarator = (node) =>
      node.type === "VariableDeclarator" && /Schema$/.test(node.id.name ?? "");

    const documentsSchema = (comment) => {
      const next = sourceCode.getTokenAfter(comment);
      if (!next) return false;
      let node = sourceCode.getNodeByRangeIndex(next.range[0]);
      while (node) {
        if (isSchemaDeclarator(node)) return true;
        const declaration = node.declaration ?? node;
        if (declaration.type === "VariableDeclaration") {
          return declaration.declarations.some(isSchemaDeclarator);
        }
        node = node.parent;
      }
      return false;
    };

    return {
      Program() {
        for (const comment of sourceCode.getAllComments()) {
          if (documentsSchema(comment)) {
            context.report({ loc: comment.loc, messageId: "comment" });
          }
        }
      },
    };
  },
};
