import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html } from "lit";

import "./duration-picker.js";
import type { AdsDurationPicker } from "./duration-picker.js";

const meta: Meta<AdsDurationPicker> = {
	title: "Composants/ads-duration-picker",
	component: "ads-duration-picker",
	args: {
		label: "Temps passé",
		hint: "Trajet compris",
		error: "",
		name: "duree",
		value: "P1DT3H30M",
		units: "days hours minutes",
		withoutSteppers: false,
		required: true,
		disabled: false,
		readonly: false,
		size: "medium",
		withClear: false,
		withoutLabel: false,
		lang: "",
	},
	argTypes: {
		label: { control: "text" },
		hint: { control: "text" },
		error: { control: "text" },
		name: { control: "text" },
		value: { control: "text" },
		units: {
			control: "select",
			options: ["days hours minutes", "hours minutes", "minutes", "years months days", "hours minutes seconds"],
		},
		withoutSteppers: { control: "boolean" },
		required: { control: "boolean" },
		disabled: { control: "boolean" },
		readonly: { control: "boolean" },
		size: { control: "inline-radio", options: ["small", "medium", "large"] },
		withClear: { control: "boolean" },
		withoutLabel: { control: "boolean" },
		lang: { control: "select", options: ["", "fr", "en"] },
	},
	render: (args) =>
		html`<ads-duration-picker
			label=${args.label}
			hint=${args.hint}
			error=${args.error}
			name=${args.name ?? ""}
			value=${args.value}
			units=${args.units}
			?without-steppers=${args.withoutSteppers}
			?required=${args.required}
			?disabled=${args.disabled}
			?readonly=${args.readonly}
			size=${args.size}
			?with-clear=${args.withClear}
			?without-label=${args.withoutLabel}
			lang=${args.lang}
		></ads-duration-picker>`,
};

export default meta;

export const Playground: StoryObj<AdsDurationPicker> = {};
