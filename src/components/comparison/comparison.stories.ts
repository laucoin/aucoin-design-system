import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html } from "lit";

import "./comparison.js";
import type { AdsComparison } from "./comparison.js";

/** Image dessinée sur place : la story ne charge rien d'ailleurs. */
function drawing(background: string, ink: string): string {
	const shapes = `<rect width="800" height="450" fill="${background}"/><path d="M100 400V200L400 60l300 140v200z" fill="${ink}"/>`;
	return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="800" height="450">${shapes}</svg>`)}`;
}

const meta: Meta<AdsComparison> = {
	title: "Composants/ads-comparison",
	component: "ads-comparison",
	args: { position: 50, handleLabel: "", lang: "" },
	argTypes: {
		position: { control: { type: "range", min: 0, max: 100 } },
		handleLabel: { control: "text" },
		lang: { control: "select", options: ["", "fr", "en"] },
		before: { control: false },
		after: { control: false },
	},
	render: (args) =>
		html`<ads-comparison position=${args.position} handle-label=${args.handleLabel} lang=${args.lang}>
			<img slot="before" src=${drawing("gainsboro", "dimgray")} alt="Façade avant les travaux" />
			<img slot="after" src=${drawing("lightblue", "brown")} alt="Façade repeinte" />
		</ads-comparison>`,
};

export default meta;

export const Playground: StoryObj<AdsComparison> = {};
