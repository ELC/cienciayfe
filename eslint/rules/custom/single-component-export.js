const pascalCase = /^[A-Z][A-Za-z0-9]*$/;
const functionTypes = new Set([
  "FunctionDeclaration",
  "ArrowFunctionExpression",
  "FunctionExpression",
]);
const elementTypes = new Set([
  "ReactElement",
  "ReactNode",
  "JSX.Element",
  "React.ReactElement",
  "React.ReactNode",
]);
const jsxTypes = new Set(["JSXElement", "JSXFragment"]);

function typeName(typeName) {
  return typeName.type === "TSQualifiedName"
    ? `${typeName.left.name}.${typeName.right.name}`
    : typeName.name;
}

function annotatedAsElement(fn) {
  const annotation = fn.returnType?.typeAnnotation;
  return (
    annotation?.type === "TSTypeReference" &&
    elementTypes.has(typeName(annotation.typeName))
  );
}

/** Whether the function's own body (not nested functions) returns JSX. */
function returnsJsx(node) {
  if (node === null || typeof node !== "object") {
    return false;
  }
  if (node.type === "ReturnStatement") {
    return jsxTypes.has(node.argument?.type);
  }
  return Object.entries(node).some(
    ([key, child]) =>
      key !== "parent" &&
      !functionTypes.has(child?.type) &&
      (Array.isArray(child) ? child.some(returnsJsx) : returnsJsx(child)),
  );
}

/** PascalCase, or returns a React element. */
function isComponent(name, fn) {
  if (
    pascalCase.test(name) ||
    annotatedAsElement(fn) ||
    jsxTypes.has(fn.body.type)
  ) {
    return true;
  }
  return fn.body.type === "BlockStatement" && returnsJsx(fn.body);
}

function exportedComponents(declaration) {
  if (declaration?.type === "FunctionDeclaration" && declaration.id !== null) {
    return isComponent(declaration.id.name, declaration)
      ? [declaration.id]
      : [];
  }
  if (declaration?.type !== "VariableDeclaration") {
    return [];
  }
  return declaration.declarations
    .filter(
      (d) =>
        d.id.type === "Identifier" &&
        functionTypes.has(d.init?.type) &&
        isComponent(d.id.name, d.init),
    )
    .map((d) => d.id);
}

/** @type {import("eslint").Rule.RuleModule} */
export default {
  meta: {
    type: "suggestion",
    docs: {
      description: "Allow at most one exported React component per file",
    },
    schema: [],
    messages: {
      extra:
        "{{ name }} is a second exported component; move it to its own component folder.",
    },
  },
  create(context) {
    const components = [];
    const collect = (node) =>
      components.push(...exportedComponents(node.declaration));
    return {
      ExportNamedDeclaration: collect,
      ExportDefaultDeclaration: collect,
      "Program:exit"() {
        for (const id of components.slice(1)) {
          context.report({
            node: id,
            messageId: "extra",
            data: { name: id.name },
          });
        }
      },
    };
  },
};
