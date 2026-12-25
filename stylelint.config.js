/** BEM in kebab-case: block__element--modifier. */
const bemPattern =
  /^[a-z][a-z0-9]*(-[a-z0-9]+)*(__[a-z0-9]+(-[a-z0-9]+)*)?(--[a-z0-9]+(-[a-z0-9]+)*)?$/;

export default {
  extends: ["stylelint-config-standard-scss"],
  rules: {
    "at-rule-disallowed-list": [
      ["media", "container"],
      {
        message:
          "Use intrinsic CSS grid sizing instead of media/container queries",
      },
    ],
    "selector-class-pattern": [
      bemPattern,
      {
        resolveNestedSelectors: true,
        message: "Class names must follow BEM (block__element--modifier)",
      },
    ],
    "selector-max-type": [
      0,
      {
        // Stylelint misreads view-transition pseudo-class arguments as tags.
        ignoreTypes: ["root", "page-turn", "page-turn-back"],
        message: "Style elements through BEM classes, not tag selectors",
      },
    ],
    "selector-max-id": [
      0,
      { message: "Style elements through BEM classes, not id selectors" },
    ],
  },
  overrides: [
    {
      files: ["src/styles/_reset.scss"],
      rules: { "selector-max-type": null },
    },
  ],
};
