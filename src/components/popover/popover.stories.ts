import "@awesome.me/webawesome/dist/components/button/button.js";
import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html, nothing } from "lit";

import "./popover.js";
import type { AdsPopover } from "./popover.js";

type PopoverArguments = AdsPopover & { content: string; "--ads-popover-max-width": string };

const meta: Meta<PopoverArguments> = {
	title: "Composants/ads-popover",
	component: "ads-popover",
	args: {
		content: "Le taux réduit s'applique aux logements de plus de deux ans.",
		for: "taux",
		open: false,
		placement: "bottom",
		label: "Taux de TVA",
		"--ads-popover-max-width": "",
	},
	argTypes: {
		content: { control: "text", description: "Slot par défaut : contenu", table: { category: "slots" } },
		for: { control: "text" },
		open: { control: "boolean" },
		placement: { control: "select", options: ["bottom", "top", "start", "end"] },
		label: { control: "text" },
		"--ads-popover-max-width": { control: "text" },
	},
	render: (args) =>
		html`<wa-button id=${args.for ?? ""}>Quel taux choisir ?</wa-button>
			<ads-popover
				for=${args.for ?? nothing}
				?open=${args.open}
				placement=${args.placement}
				label=${args.label}
				style=${
					args["--ads-popover-max-width"] ? `--ads-popover-max-width: ${args["--ads-popover-max-width"]}` : nothing
				}
				>${args.content}</ads-popover
			>`,
};

export default meta;

export const Playground: StoryObj<PopoverArguments> = {};
