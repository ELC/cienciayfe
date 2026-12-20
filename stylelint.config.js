/** BEM: block, block__element, block--modifier, block__element--modifier (kebab-case). */
const bemPattern = /^[a-z][a-z0-9]*(-[a-z0-9]+)*(__[a-z0-9]+(-[a-z0-9]+)*)?(--[a-z0-9]+(-[a-z0-9]+)*)?$/;

export default {
  extends: ["stylelint-config-standard-scss"],
  rules: {
    "at-rule-disallowed-list": [
      ["media", "container"],
      { message: "Use intrinsic CSS grid sizing instead of media/container queries" },
    ],
    "selector-class-pattern": [
      bemPattern,
      {
        resolveNestedSelectors: true,
        message: "Class names must follow BEM (block__element--modifier)",
      },
    ],
  },
};
