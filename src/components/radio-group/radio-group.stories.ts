import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html, nothing } from "lit";

import "../radio/radio.js";
import "./radio-group.js";
import type { AdsRadioGroup } from "./radio-group.js";

const meta: Meta<AdsRadioGroup> = {
	title: "Composants/ads-radio-group",
	component: "ads-radio-group",
	args: {
		label: "Livraison",
		hint: "Gratuite en agence",
		error: "",
		name: "livraison",
		value: null,
		required: true,
		disabled: false,
		readonly: false,
		size: "medium",
		orientation: "vertical",
		withoutLabel: false,
		lang: "",
	},
	argTypes: {
		label: { control: "text" },
		hint: { control: "text" },
		error: { control: "text" },
		name: { control: "text" },
		value: { control: "select", options: [null, "agence", "domicile", "relais"] },
		required: { control: "boolean" },
		disabled: { control: "boolean" },
		readonly: { control: "boolean" },
		size: { control: "select", options: ["small", "medium", "large"] },
		orientation: { control: "select", options: ["vertical", "horizontal"] },
		withoutLabel: { control: "boolean" },
		lang: { control: "select", options: ["", "fr", "en"] },
	},
	render: (args) =>
		html`<ads-radio-group
			label=${args.label}
			hint=${args.hint}
			error=${args.error}
			name=${args.name ?? nothing}
			value=${args.value ?? nothing}
			?required=${args.required}
			?disabled=${args.disabled}
			?readonly=${args.readonly}
			size=${args.size}
			orientation=${args.orientation}
			?without-label=${args.withoutLabel}
			lang=${args.lang}
		>
			<ads-radio value="agence">En agence</ads-radio>
			<ads-radio value="domicile">À domicile</ads-radio>
			<ads-radio value="relais">En point relais</ads-radio>
		</ads-radio-group>`,
};

export default meta;

export const Playground: StoryObj<AdsRadioGroup> = {};
