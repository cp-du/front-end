// eslint.config.js
import js from "@eslint/js";
import tseslint from "typescript-eslint";
import vue from "eslint-plugin-vue";
import vueParser from "vue-eslint-parser";
import prettierPlugin from "eslint-plugin-prettier";
import prettierConfig from "eslint-config-prettier";
import globals from "globals";
import { existsSync, readFileSync } from "node:fs";

function loadAutoImportGlobals(filePath) {
  if (!existsSync(filePath)) {
    return {};
  }

  try {
    const config = JSON.parse(readFileSync(filePath, "utf8"));
    return config.globals || {};
  } catch {
    return {};
  }
}

// 各应用只使用自己的自动导入声明；路径相对于配置文件，兼容从子目录运行 ESLint。
const autoImportConfigs = ["apps/main-app", "apps/system-app", "packages/pc-ui"].map((directory) => ({
  files: [`${directory}/src/**/*.{ts,js,tsx,jsx,vue}`],
  languageOptions: {
    globals: loadAutoImportGlobals(new URL(`./${directory}/.eslintrc-auto-import.json`, import.meta.url))
  }
}));

export default [
  /**
   * 1. 忽略
   */
  {
    ignores: ["**/dist/**", "**/iconfont/**", "**/node_modules/**", ".*", "service/**", "scripts/**", "**/*.d.ts"]
  },

  /**
   * 2. JS 基础规则
   */
  js.configs.recommended,

  /**
   * 3. TS 推荐规则（Flat Config）
   */
  ...tseslint.configs.recommended,

  /**
   * 4. Vue3 官方 Flat Config（重点 ✅）
   */
  ...vue.configs["flat/recommended"],

  /**
   * 5. 通用规则
   */
  {
    files: ["apps/**/*.{ts,js,tsx,jsx,vue}", "packages/**/*.{ts,js,tsx,jsx,vue}"],
    languageOptions: {
      parser: vueParser,
      parserOptions: {
        parser: tseslint.parser, // 让 <script lang="ts"> 生效
        ecmaVersion: "latest",
        sourceType: "module"
      },
      globals: {
        ...globals.browser
      }
    },
    plugins: {
      prettier: prettierPlugin
    },
    rules: {
      /**
       * 基础
       */
      "no-console": "warn",
      "no-debugger": "warn",
      "no-var": "error",

      /**
       * TS
       */
      "@typescript-eslint/no-explicit-any": "off",
      "@typescript-eslint/no-unused-vars": "warn",
      "@typescript-eslint/allowObjectTypes": "off",
      "@typescript-eslint/no-empty-object-type": "off",
      "@typescript-eslint/no-unused-expressions": "off",
      "@typescript-eslint/ban-ts-comment": "off",
      /**
       * Vue（常用优化）
       */
      "vue/multi-word-component-names": "off", // 允许单文件组件名
      "vue/no-v-html": "off",
      "no-case-declarations": "off" // 允许 switch case 中声明变量（常见于 Vue 模板中的 v-if）
    }
  },

  /**
   * 6. 关闭和 Prettier 冲突
   */
  ...autoImportConfigs,
  prettierConfig
];
