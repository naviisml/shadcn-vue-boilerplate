import js from "@eslint/js"
import { defineConfig } from "eslint/config"
import pluginImport from "eslint-plugin-import"
import pluginVue from "eslint-plugin-vue"
import globals from "globals"

export default defineConfig([
  {
    files: [
      "workspaces/**/src/js/**/*.{js,mjs,cjs,vue}",
      "src/**/*.{js,mjs,cjs,vue}"
    ],
    languageOptions: {
      parserOptions: {
        ecmaVersion: "latest",
        sourceType: "module"
      }
    },
    plugins: {
      js,
      import: pluginImport
    },
    extends: [
      "js/recommended"
    ],
    rules: {
      quotes: [
        "error",
        "double",
        {
          avoidEscape: true
        }
      ],
      "vue/html-quotes": [
        "error",
        "double"
      ],
      semi: [
        "error",
        "never"
      ],
      indent: [
        "error",
        2
      ],
      "vue/html-indent": [
        "error",
        2,
        {
          attribute: 1,
          baseIndent: 1,
          alignAttributesVertically: true
        }
      ],
      "vue/first-attribute-linebreak": [
        "error",
        {
          singleline: "beside",
          multiline: "below"
        }
      ],
      "vue/max-attributes-per-line": [
        "error",
        {
          "singleline": 1,
          "multiline": {
            "max": 1
          }
        }
      ],
      "vue/html-closing-bracket-newline": [
        "error",
        {
          singleline: "never",
          multiline: "always"
        }
      ],
      "import/order": [
        "error",
        {
          groups: [
            "builtin",
            "external",
            "internal"
          ],
          alphabetize: {
            order: "asc",
            caseInsensitive: true
          },
          "newlines-between": "always"
        }
      ],
      "object-curly-spacing": [
        "error",
        "always"
      ],
      "space-in-parens": [
        "error",
        "never"
      ],
      "import/namespace": "off",
      "import/named": "off",
      "import/no-unresolved": "off"
    }
  },
  {
    files: [
      "**/*.{js,mjs,cjs,vue}"
    ],
    languageOptions: {
      globals: globals.browser
    }
  },
  pluginVue.configs["flat/essential"]
], {
  ignores: [
    "dist/",
    "node_modules/",
    "workspaces/"
  ]
})
