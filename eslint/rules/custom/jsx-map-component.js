const isJsx = (node) =>
  node?.type === "JSXElement" || node?.type === "JSXFragment";

const returnsJsx = (node) => {
  if (node === null || typeof node !== "object") return false;
  if (node.type === "ReturnStatement") return containsJsx(node.argument);
  if (node.type?.includes("Function")) return false;
  return Object.entries(node).some(
    ([key, value]) =>
      key !== "parent" &&
      (Array.isArray(value) ? value.some(returnsJsx) : returnsJsx(value)),
  );
};

const containsJsx = (node) => {
  if (node === null || typeof node !== "object") return false;
  if (isJsx(node)) return true;
  if (node.type?.includes("Function")) return false;
  return Object.entries(node).some(
    ([key, value]) =>
      key !== "parent" &&
      (Array.isArray(value) ? value.some(containsJsx) : containsJsx(value)),
  );
};

const isElement = (node) => node.type === "JSXElement";

const isMapCall = (node) =>
  node.callee.type === "MemberExpression" &&
  !node.callee.computed &&
  node.callee.property.name === "map";

/** @type {import("eslint").Rule.RuleModule} */
export default {
  meta: {
    type: "suggestion",
    docs: {
      description:
        "A map that renders elements returns one element, with no body",
    },
    schema: [],
    messages: {
      component:
        "Return one element straight from the arrow, with no body; move " +
        "row logic into a component: `items.map((item) => <Item ... />)`.",
    },
  },
  create(context) {
    return {
      CallExpression(node) {
        const [callback] = node.arguments;
        if (!isMapCall(node) || !callback?.type.includes("Function")) return;
        const { body } = callback;
        const rendersJsx =
          body.type === "BlockStatement" ? returnsJsx(body) : containsJsx(body);
        if (!rendersJsx) return;
        const plain =
          callback.type === "ArrowFunctionExpression" && isElement(body);
        if (!plain) context.report({ node: callback, messageId: "component" });
      },
    };
  },
};
