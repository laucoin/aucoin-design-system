import type { Preview } from "@storybook/web-components-vite";
import { GLOBALS_UPDATED, SET_GLOBALS } from "storybook/internal/core-events";
import { addons } from "storybook/preview-api";

import "../src/i18n.js";
import { setIconBasePath } from "../src/icons.js";

import "@awesome.me/webawesome/dist/styles/themes/default.css";
import "@laucoin/aucoin-design-tokens/css/tokens.css";
import "@laucoin/aucoin-design-tokens/css/dark.css";
import "@laucoin/aucoin-design-tokens/fonts/fonts.css";
import "../src/theme/theme.css";
import "../src/theme/light.css";
import "../src/theme/dark.css";
import "./preview.css";

interface PageSettings {
	brand?: string;
	mode?: string;
	locale?: string;
}

const initialGlobals = { brand: "teal", mode: "light", locale: "fr" };

// Relatif à la page : le Storybook en ligne vit aussi sous /X.Y.Z/ et /pr-preview/pr-N/
setIconBasePath("icons");

// Comme une application : la couleur du logiciel, le mode et la langue sont posés sur <html>, aussi sur les pages sans
// story (Introduction)
function applyPageSettings(globals: PageSettings): void {
	const root = document.documentElement;
	root.dataset.brand = globals.brand ?? initialGlobals.brand;
	root.dataset.theme = globals.mode ?? initialGlobals.mode;
	root.lang = globals.locale ?? initialGlobals.locale;
}

applyPageSettings(initialGlobals);
const channel = addons.getChannel();
for (const event of [SET_GLOBALS, GLOBALS_UPDATED]) {
	channel.on(event, ({ globals }: { globals: PageSettings }) => {
		applyPageSettings(globals);
	});
}

const preview: Preview = {
	globalTypes: {
		brand: {
			description: "Couleur du logiciel",
			toolbar: {
				title: "Couleur",
				icon: "paintbrush",
				items: [
					{ value: "teal", title: "Sarcelle" },
					{ value: "blue", title: "Bleu" },
					{ value: "indigo", title: "Indigo" },
					{ value: "terracotta", title: "Terre cuite" },
				],
				dynamicTitle: true,
			},
		},
		mode: {
			description: "Mode clair ou sombre",
			toolbar: {
				title: "Mode",
				icon: "circlehollow",
				items: [
					{ value: "light", title: "Clair", icon: "sun" },
					{ value: "dark", title: "Sombre", icon: "moon" },
				],
				dynamicTitle: true,
			},
		},
		locale: {
			description: "Langue des libellés internes",
			toolbar: {
				title: "Langue",
				icon: "globe",
				items: [
					{ value: "fr", title: "Français" },
					{ value: "en", title: "English" },
				],
				dynamicTitle: true,
			},
		},
	},
	initialGlobals,
	parameters: {
		backgrounds: { disabled: true },
		docs: { toc: true },
		// Toute violation axe fait échouer le test de la story
		a11y: { test: "error" },
	},
	tags: ["autodocs"],
};

export default preview;
