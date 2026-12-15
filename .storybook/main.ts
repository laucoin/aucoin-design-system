import type { StorybookConfig } from "@storybook/web-components-vite";

const config: StorybookConfig = {
	stories: ["../src/**/*.mdx", "../src/**/*.stories.ts"],
	addons: ["@storybook/addon-docs"],
	framework: "@storybook/web-components-vite",
	core: { disableTelemetry: true },
};

export default config;
