import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html } from "lit";
import { ifDefined } from "lit/directives/if-defined.js";
import { styleMap } from "lit/directives/style-map.js";

import "./split-panel.js";
import type { AdsSplitPanel } from "./split-panel.js";

type SplitPanelArguments = AdsSplitPanel & { minimum: string; maximum: string };

function resetPosition(event: Event): void {
	const panel = (event.target as HTMLElement).parentElement?.querySelector("ads-split-panel");
	if (panel) panel.position = 50;
}

const meta: Meta<SplitPanelArguments> = {
	title: "Composants/ads-split-panel",
	component: "ads-split-panel",
	args: { position: 50, orientation: "horizontal", snap: "", disabled: false, label: "", lang: "" },
	argTypes: {
		position: { control: { type: "range", min: 0, max: 100 } },
		orientation: { control: "inline-radio", options: ["horizontal", "vertical"] },
		primary: { control: "inline-radio", options: [undefined, "start", "end"] },
		snap: { control: "text" },
		disabled: { control: "boolean" },
		label: { control: "text" },
		lang: { control: "select", options: ["", "fr", "en"] },
		minimum: {
			control: "text",
			name: "--ads-split-panel-min",
			description: "Plus petite taille du panneau `primary`, ou du premier sans `primary`.",
			table: { category: "css custom properties" },
		},
		maximum: {
			control: "text",
			name: "--ads-split-panel-max",
			description: "Plus grande taille de ce même panneau.",
			table: { category: "css custom properties" },
		},
	},
	render: (args) =>
		html`<ads-split-panel
				style=${styleMap({
					blockSize: "16rem",
					"--ads-split-panel-min": args.minimum || null,
					"--ads-split-panel-max": args.maximum || null,
				})}
				position=${args.position}
				orientation=${args.orientation}
				primary=${ifDefined(args.primary)}
				snap=${ifDefined(args.snap)}
				?disabled=${args.disabled}
				label=${args.label}
				lang=${args.lang}
			>
				<p slot="start">Liste des devis</p>
				<p slot="end">Devis n° 12</p>
			</ads-split-panel>
			<button type="button" @click=${resetPosition}>Partager l'espace en deux</button>`,
};

export default meta;

export const Playground: StoryObj<SplitPanelArguments> = {};
