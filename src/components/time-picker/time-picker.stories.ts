import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html } from "lit";

import "./time-picker.js";
import type { AdsTimePicker } from "./time-picker.js";

const meta: Meta<AdsTimePicker> = {
	title: "Composants/ads-time-picker",
	component: "ads-time-picker",
	args: {
		label: "Heure du rendez-vous",
		hint: "De 8 h à 18 h",
		error: "",
		name: "heure",
		value: "",
		min: "08:00",
		max: "18:00",
		step: 30,
		required: true,
		disabled: false,
		readonly: false,
		size: "medium",
		withClear: true,
		withoutLabel: false,
		lang: "",
	},
	argTypes: {
		label: { control: "text" },
		hint: { control: "text" },
		error: { control: "text" },
		name: { control: "text" },
		value: { control: "text" },
		min: { control: "text" },
		max: { control: "text" },
		step: { control: { type: "number", min: 5 } },
		required: { control: "boolean" },
		disabled: { control: "boolean" },
		readonly: { control: "boolean" },
		size: { control: "inline-radio", options: ["small", "medium", "large"] },
		withClear: { control: "boolean" },
		withoutLabel: { control: "boolean" },
		lang: { control: "select", options: ["", "fr", "en", "en-GB"] },
	},
	render: (args) =>
		html`<ads-time-picker
			label=${args.label}
			hint=${args.hint}
			error=${args.error}
			name=${args.name ?? ""}
			value=${args.value}
			min=${args.min}
			max=${args.max}
			step=${args.step}
			?required=${args.required}
			?disabled=${args.disabled}
			?readonly=${args.readonly}
			size=${args.size}
			?with-clear=${args.withClear}
			?without-label=${args.withoutLabel}
			lang=${args.lang}
		></ads-time-picker>`,
};

export default meta;

export const Playground: StoryObj<AdsTimePicker> = {};
