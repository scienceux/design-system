import tsparser from "@typescript-eslint/parser";

// NOTE: esquery strips backslash escapes inside [attr=/regex/] selectors,
// so this pattern uses character classes ([(]) instead of \( and avoids \b and \s (Pitfall P9).
const RAW_COLOUR =
  "#[0-9a-fA-F]{3,8}|rgba?[(]|hsla?[(]|oklch[(]|oklab[(]|lab[(]|lch[(]|color-mix[(]";

export default [
  {
    ignores: [
      ".tokens-build/**",
      "src/styles/generated/**",
      "tests/**",
      "node_modules/**",
      ".next/**",
      "drizzle/**",
    ],
  },
  {
    files: ["**/*.{ts,tsx}"],
    languageOptions: {
      parser: tsparser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    rules: {
      "no-restricted-syntax": [
        "error",
        {
          selector: `Literal[value=/${RAW_COLOUR}/]`,
          message:
            "Raw colour literal. Use a design-token utility (bg-surface-page, text-text-primary, …).",
        },
        {
          selector: `TemplateElement[value.raw=/${RAW_COLOUR}/]`,
          message: "Raw colour literal in a template string.",
        },
        {
          selector: 'JSXAttribute[name.name="style"]',
          message:
            "Inline style attribute is banned; colour must come from the token pipeline (D-16).",
        },
      ],
    },
  },
];
