import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html } from "lit";

import "../button/button.js";
import "./button-group.js";
import type { AdsButtonGroup } from "./button-group.js";

const meta: Meta<AdsButtonGroup> = {
	title: "Composants/ads-button-group",
	component: "ads-button-group",
	args: { label: "Mise en forme", orientation: "horizontal" },
	argTypes: {
		label: { control: "text" },
		orientation: { control: "inline-radio", options: ["horizontal", "vertical"] },
	},
	render: (args) =>
		html`<ads-button-group label=${args.label} orientation=${args.orientation}>
			<ads-button appearance="outlined">Gras</ads-button>
			<ads-button appearance="outlined">Italique</ads-button>
			<ads-button appearance="outlined">Barré</ads-button>
		</ads-button-group>`,
};

export default meta;

export const Playground: StoryObj<AdsButtonGroup> = {};
