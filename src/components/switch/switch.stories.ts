import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html, nothing } from "lit";

import "./switch.js";
import type { AdsSwitch } from "./switch.js";

type SwitchArguments = AdsSwitch & { content: string };

const meta: Meta<SwitchArguments> = {
	title: "Composants/ads-switch",
	component: "ads-switch",
	args: {
		content: "Recevoir les alertes",
		checked: false,
		name: "alertes",
		value: "oui",
		required: false,
		disabled: false,
		hint: "Par e-mail, une fois par jour au plus",
		error: "",
		size: "medium",
		lang: "",
	},
	argTypes: {
		content: { control: "text", description: "Slot par défaut : libellé", table: { category: "slots" } },
		checked: { control: "boolean" },
		name: { control: "text" },
		value: { control: "text" },
		required: { control: "boolean" },
		disabled: { control: "boolean" },
		hint: { control: "text" },
		error: { control: "text" },
		size: { control: "select", options: ["small", "medium", "large"] },
		lang: { control: "select", options: ["", "fr", "en"] },
	},
	render: (args) =>
		html`<ads-switch
			?checked=${args.checked}
			name=${args.name ?? nothing}
			value=${args.value}
			?required=${args.required}
			?disabled=${args.disabled}
			hint=${args.hint}
			error=${args.error}
			size=${args.size}
			lang=${args.lang}
			>${args.content}</ads-switch
		>`,
};

export default meta;

export const Playground: StoryObj<SwitchArguments> = {};
