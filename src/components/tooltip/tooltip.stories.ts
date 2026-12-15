import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html } from "lit";

import "../button/button.js";
import "./tooltip.js";
import type { AdsTooltip } from "./tooltip.js";

type TooltipArguments = AdsTooltip & { text: string };

const meta: Meta<TooltipArguments> = {
	title: "Composants/ads-tooltip",
	component: "ads-tooltip",
	args: { text: "Définitif, sans corbeille", for: "delete", placement: "top", open: false, disabled: false },
	argTypes: {
		text: { control: "text", description: "Slot par défaut : texte court", table: { category: "slots" } },
		for: { control: "text" },
		placement: { control: "inline-radio", options: ["top", "right", "bottom", "left"] },
		open: { control: "boolean" },
		disabled: { control: "boolean" },
	},
	parameters: { layout: "centered" },
	render: (args) =>
		html`<ads-button id="delete">Supprimer</ads-button>
			<ads-tooltip for=${args.for ?? ""} placement=${args.placement} ?open=${args.open} ?disabled=${args.disabled}
				>${args.text}</ads-tooltip
			>`,
};

export default meta;

export const Playground: StoryObj<TooltipArguments> = {};
