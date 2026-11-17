export default {
  extends: ["stylelint-config-standard"],
  ignoreFiles: ["src/styles/generated/**"], // the generated token CSS is exempt (D-16)
  rules: {
    "import-notation": "string",
    "at-rule-no-unknown": [
      true,
      {
        ignoreAtRules: [
          "theme",
          "custom-variant",
          "utility",
          "source",
          "plugin",
        ],
      },
    ],
    "color-no-hex": true,
    "color-named": "never",
    "function-disallowed-list": [
      "rgb",
      "rgba",
      "hsl",
      "hsla",
      "oklch",
      "oklab",
      "lab",
      "lch",
    ],
  },
};
