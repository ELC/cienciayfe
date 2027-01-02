const isJsx = (node) =>
  node.type === "JSXElement" || node.type === "JSXFragment";

/** @type {import("eslint").Rule.RuleModule} */
export default {
  meta: {
    type: "suggestion",
    docs: { description: "Disallow JSX in either branch of a ternary" },
    schema: [],
    messages: {
      ternary:
        "Don't pick elements with a ternary; render a component that " +
        "returns null when it has nothing to show.",
    },
  },
  create(context) {
    return {
      ConditionalExpression(node) {
        if (isJsx(node.consequent) || isJsx(node.alternate)) {
          context.report({ node, messageId: "ternary" });
        }
      },
    };
  },
};
