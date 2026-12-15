import type { StorybookConfig } from "@storybook/web-components-vite";

const fontAwesomeSvgs = "../node_modules/@fortawesome/fontawesome-free/svgs";

const config: StorybookConfig = {
	stories: ["../src/**/*.mdx", "../src/**/*.stories.ts"],
	// Les icônes servies comme le ferait une application, sans le jeu brands
	staticDirs: [
		{ from: `${fontAwesomeSvgs}/solid`, to: "icons/solid" },
		{ from: `${fontAwesomeSvgs}/regular`, to: "icons/regular" },
	],
	addons: ["@storybook/addon-docs", "@storybook/addon-a11y", "@storybook/addon-vitest"],
	framework: "@storybook/web-components-vite",
	core: { disableTelemetry: true },
};

export default config;
