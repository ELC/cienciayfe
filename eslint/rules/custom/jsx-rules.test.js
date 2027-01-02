import { describe, it } from "node:test";

import { RuleTester } from "eslint";

import jsxMapComponent from "./jsx-map-component.js";
import jsxNoTernary from "./jsx-no-ternary.js";
import jsxPlainExpressions from "./jsx-plain-expressions.js";

RuleTester.describe = describe;
RuleTester.it = it;

const tester = new RuleTester({
  languageOptions: {
    ecmaVersion: "latest",
    sourceType: "module",
    parserOptions: { ecmaFeatures: { jsx: true } },
  },
});

const bad = (code, messageId) => ({ code, errors: [{ messageId }] });

tester.run("jsx-plain-expressions", jsxPlainExpressions, {
  valid: [
    "<A value={value} />",
    "<A value={props.value} />",
    "<A value={1} label='x' />",
    "<A value={-1} />",
    "<A value={items[index]} />",
    "<A key={list.keyOf(item)} />",
    "<A>{list.render(item)}</A>",
    "<A {...hidden} />",
    "<A {...hiddenIf(merged)} />",
    "<A>{open && <Menu />}</A>",
    "<A>{/* note */}</A>",
  ],
  invalid: [
    bad("<A value={a ? b : c} />", "expression"),
    bad("<A value={`x${y}`} />", "expression"),
    bad("<A value={a + 1} />", "expression"),
    bad("<A onClick={() => go()} />", "expression"),
    bad("<A style={{ color }} />", "expression"),
    bad("<A value={f(g(x))} />", "expression"),
    bad("<A value={f(a + 1)} />", "expression"),
    bad("<A>{a.b && <Menu />}</A>", "expression"),
    bad("<A>{open && 'text'}</A>", "expression"),
    bad("<A value={items[i + 1]} />", "expression"),
    bad("<A {...{ hidden }} />", "expression"),
  ],
});

tester.run("jsx-map-component", jsxMapComponent, {
  valid: [
    "items.map((item) => <Item key={item.id} item={item} />)",
    "items.map((item) => <li key={item}>{item}</li>)",
    "items.map((item) => item.id)",
    "items.map((item) => { const id = item.id; return id; })",
  ],
  invalid: [
    bad("items.map((item) => { return <Item item={item} />; })", "component"),
    bad("items.map((item) => <>{item}</>)", "component"),
    bad("items.map((item) => (item ? <A /> : <B />))", "component"),
    bad("items.map(function (item) { return <A />; })", "component"),
  ],
});

tester.run("jsx-no-ternary", jsxNoTernary, {
  valid: [
    "const name = open ? 'a' : 'b';",
    "const menu = open && <Menu />;",
    "function M() { if (open) return <A />; return <B />; }",
  ],
  invalid: [
    bad("const menu = open ? <Menu /> : null;", "ternary"),
    bad("const menu = open ? null : <Menu />;", "ternary"),
    bad("const body = life ? <A /> : <></>;", "ternary"),
  ],
});
