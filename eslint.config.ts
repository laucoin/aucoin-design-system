import js from "@eslint/js";
import prettier from "eslint-config-prettier";
import lit from "eslint-plugin-lit";
import wc from "eslint-plugin-wc";
import { defineConfig } from "eslint/config";
import tseslint from "typescript-eslint";

export default defineConfig(
	js.configs.recommended,
	tseslint.configs.strictTypeChecked,
	tseslint.configs.stylisticTypeChecked,
	{ languageOptions: { parserOptions: { projectService: true } } },
	{ plugins: { lit, wc }, extends: ["lit/flat/recommended", "wc/flat/best-practice"] },
	prettier,
);
