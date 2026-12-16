import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html } from "lit";

import "./stepper.js";
import type { AdsStepper } from "./stepper.js";

const meta: Meta<AdsStepper> = {
	title: "Composants/ads-stepper",
	component: "ads-stepper",
	args: {
		active: "travaux",
		orientation: "horizontal",
		linear: false,
		clickable: false,
		label: "Demande de devis",
		lang: "",
	},
	argTypes: {
		active: { control: "select", options: ["client", "travaux", "photos", "envoi"] },
		orientation: { control: "select", options: ["horizontal", "vertical"] },
		linear: { control: "boolean" },
		clickable: { control: "boolean" },
		label: { control: "text" },
		lang: { control: "select", options: ["", "fr", "en"] },
	},
	render: (args) =>
		html`<ads-stepper
			active=${args.active}
			orientation=${args.orientation}
			?linear=${args.linear}
			?clickable=${args.clickable}
			label=${args.label}
			lang=${args.lang}
		>
			<ads-step name="client" completed>Client</ads-step>
			<ads-step name="travaux">Travaux<span slot="description">Charpente et couverture</span></ads-step>
			<ads-step name="photos">Photos</ads-step>
			<ads-step name="envoi">Envoi</ads-step>
		</ads-stepper>`,
};

export default meta;

export const Playground: StoryObj<AdsStepper> = {};
