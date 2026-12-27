import { readFileSync } from "node:fs";

import { parse } from "@typescript-eslint/parser";

/** What a value can't be worked out from the file alone, e.g. an import. */
export const UNKNOWN = Symbol("unknown");

function constsOf(program) {
  const consts = new Map();
  for (const statement of program.body) {
    const declaration =
      statement.type === "ExportNamedDeclaration"
        ? statement.declaration
        : statement;
    if (declaration?.type !== "VariableDeclaration") continue;
    for (const { id, init } of declaration.declarations) {
      if (id.type === "Identifier" && init) consts.set(id.name, init);
    }
  }
  return consts;
}

function concat(left, right) {
  const strings = typeof left === "string" && typeof right === "string";
  return strings ? left + right : UNKNOWN;
}

function keyOf(property, value) {
  if (property.computed) return value(property.key);
  return property.key.type === "Identifier"
    ? property.key.name
    : property.key.value;
}

function objectOf(node, value) {
  const object = {};
  for (const property of node.properties) {
    if (property.type === "SpreadElement") {
      const spread = value(property.argument);
      if (typeof spread === "object") Object.assign(object, spread);
      continue;
    }
    const key = keyOf(property, value);
    if (typeof key === "string") object[key] = value(property.value);
  }
  return object;
}

function arrayOf(node, value) {
  return node.elements.flatMap((element) => {
    if (element?.type !== "SpreadElement") return [value(element)];
    const spread = value(element.argument);
    return Array.isArray(spread) ? spread : [UNKNOWN];
  });
}

function memberOf(node, value) {
  const object = value(node.object);
  const key = node.computed ? value(node.property) : node.property.name;
  if (typeof object !== "object" || typeof key !== "string") return UNKNOWN;
  return object[key] ?? UNKNOWN;
}

/**
 * Evaluates a data file's literals, `+`-joined strings, spreads and
 * top-level consts; anything else is `UNKNOWN`.
 */
function evaluatorOf(program) {
  const consts = constsOf(program);
  const memo = new Map();
  const value = (node) => {
    switch (node?.type) {
      case "Literal":
        return node.value;
      case "TemplateLiteral":
        return node.expressions.length === 0
          ? node.quasis[0].value.cooked
          : UNKNOWN;
      case "BinaryExpression":
        return node.operator === "+"
          ? concat(value(node.left), value(node.right))
          : UNKNOWN;
      case "ObjectExpression":
        return objectOf(node, value);
      case "ArrayExpression":
        return arrayOf(node, value);
      case "MemberExpression":
        return memberOf(node, value);
      case "TSAsExpression":
      case "TSSatisfiesExpression":
        return value(node.expression);
      case "Identifier":
        return constOf(node.name);
      default:
        return UNKNOWN;
    }
  };
  const constOf = (name) => {
    if (!consts.has(name)) return UNKNOWN;
    if (!memo.has(name)) memo.set(name, value(consts.get(name)));
    return memo.get(name);
  };
  return constOf;
}

/** The value of the top-level const `name` in `program`. */
export function constIn(program, name) {
  return evaluatorOf(program)(name);
}

export function parseFile(file) {
  const code = readFileSync(file, "utf8");
  return parse(code, { sourceType: "module", ecmaVersion: "latest" });
}
