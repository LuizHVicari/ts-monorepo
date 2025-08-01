import js from "@eslint/js"
import eslintConfigPrettier from "eslint-config-prettier"
import turboPlugin from "eslint-plugin-turbo"
import tseslint from "typescript-eslint"
import unusedImports from "eslint-plugin-unused-imports"
import prettier from "eslint-plugin-prettier"
import importPlugin from "eslint-plugin-import"
import globals from "globals"

/**
 * A shared ESLint configuration for the repository.
 *
 * @type {import("eslint").Linter.Config}
 * */
export const config = [
  js.configs.recommended,
  eslintConfigPrettier,
  ...tseslint.configs.recommended,
  {
    languageOptions: {
      globals: {
        ...globals.es2021,
      },
    },
    plugins: {
      turbo: turboPlugin,
      "unused-imports": unusedImports,
      prettier,
      import: importPlugin,
      "@typescript-eslint": tseslint.plugin,
    },
    rules: {
      "turbo/no-undeclared-env-vars": "warn",
      "no-unused-vars": "off",
      "@typescript-eslint/no-unused-vars": [
        "error", 
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_" }
      ],
      "unused-imports/no-unused-imports": "warn",
      "@typescript-eslint/explicit-function-return-type": [
        "error", 
        { allowExpressions: true }
      ],
      "@typescript-eslint/no-explicit-any": "warn",
      "prettier/prettier": "warn",
    },
  },
  {
    ignores: ["dist/**", "build/**", "node_modules/**"],
  },
]
