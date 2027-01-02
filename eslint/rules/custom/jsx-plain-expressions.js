const isNegativeNumber = (node) =>
  node.type === "UnaryExpression" &&
  node.operator === "-" &&
  node.argument.type === "Literal" &&
  typeof node.argument.value === "number";

const isLiteral = (node) => node.type === "Literal" || isNegativeNumber(node);

const isPlainReference = (node) =>
  node.type === "Identifier" ||
  (node.type === "MemberExpression" &&
    isPlainReference(node.object) &&
    (!node.computed || isPlainArgument(node.property)));

const isPlainArgument = (node) => isLiteral(node) || isPlainReference(node);

const isPlainCall = (node) =>
  node.type === "CallExpression" &&
  isPlainReference(node.callee) &&
  node.arguments.every(isPlainArgument);

const isJsxElement = (node) => node.type === "JSXElement";

const isGuardedElement = (node) =>
  node.type === "LogicalExpression" &&
  node.operator === "&&" &&
  node.left.type === "Identifier" &&
  isJsxElement(node.right);

const isPlainValue = (node) =>
  node.type === "JSXEmptyExpression" ||
  isPlainArgument(node) ||
  isPlainCall(node) ||
  isGuardedElement(node);

/** @type {import("eslint").Rule.RuleModule} */
export default {
  meta: {
    type: "suggestion",
    docs: {
      description:
        "Allow only variables, literals, simple calls and `flag && <El />` " +
        "inside JSX braces",
    },
    schema: [],
    messages: {
      expression:
        "Move this expression to a named variable before return; JSX braces " +
        "hold only variables, literals, calls on them, or `flag && <El />`.",
    },
  },
  create(context) {
    const check = (node) => {
      if (!isPlainValue(node)) {
        context.report({ node, messageId: "expression" });
      }
    };

    return {
      JSXExpressionContainer: (node) => check(node.expression),
      JSXSpreadAttribute: (node) => check(node.argument),
      JSXSpreadChild: (node) => check(node.expression),
    };
  },
};
