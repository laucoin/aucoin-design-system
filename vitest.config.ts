import { storybookTest } from "@storybook/addon-vitest/vitest-plugin";
import { playwright } from "@vitest/browser-playwright";
import { defineConfig } from "vitest/config";

// Deux projets dans Chromium : les tests des modules, et chaque story Storybook, contrôlée par axe
// Un objet par projet : Vitest complète chaque configuration de navigateur avec le nom de son projet
function chromium() {
	return {
		enabled: true,
		headless: true,
		// Navigateur réglé en anglais : les libellés restent en français sans lang sur la page
		provider: playwright({ contextOptions: { locale: "en-US" } }),
		instances: [{ browser: "chromium" as const }],
	};
}

export default defineConfig({
	// Dépendances préparées avant les tests : Vite ne recharge pas une page en plein test
	optimizeDeps: { entries: ["src/**/*.ts", ".storybook/preview.ts"] },
	test: {
		passWithNoTests: true,
		projects: [
			{
				extends: true,
				test: { name: "modules", include: ["src/**/*.test.ts"], browser: chromium() },
			},
			{
				extends: true,
				plugins: [storybookTest({ configDir: ".storybook" })],
				test: { name: "storybook", browser: chromium() },
			},
		],
	},
});
