
import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
import pluginReact from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import storybook from "eslint-plugin-storybook";
import { defineConfig } from "eslint/config";

export default defineConfig([
  {
    ignores: [
      "node_modules/**",
      "dist/**",
      "storybook-static/**",
      "coverage/**",
      "cypress/screenshots/**",
      "cypress/videos/**",
    ],
  },
  {
    files: ["**/*.{js,mjs,cjs,ts,mts,cts,jsx,tsx}"],
    plugins: { js },
    extends: ["js/recommended"],
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
  },

  // TypeScript
  tseslint.configs.recommended,

  // React
  pluginReact.configs.flat.recommended,
  pluginReact.configs.flat["jsx-runtime"],

  // React Hooks
  {
    files: ["src/**/*.{ts,tsx}"],
    extends: [reactHooks.configs.flat.recommended],
  },

  // React Refresh
  {
    files: ["src/**/*.{jsx,tsx}"],
    ignores: [
      "**/*.stories.*",
      "**/*.test.*",
      "**/*.spec.*",
    ],
    extends: [reactRefresh.configs.vite],
  },

  // Storybook
  ...storybook.configs["flat/recommended"],

  // React version detection
  {
    settings: {
      react: {
        version: "detect",
      },
    },
  },
]);
