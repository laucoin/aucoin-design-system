import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html, nothing } from "lit";

import "./number-input.js";
import type { AdsNumberInput } from "./number-input.js";

type NumberInputArguments = AdsNumberInput & {
	start: string;
	end: string;
};

const meta: Meta<NumberInputArguments> = {
	title: "Composants/ads-number-input",
	component: "ads-number-input",
	args: {
		label: "Nombre de participants",
		hint: "De 1 à 10",
		error: "",
		name: "participants",
		value: "3",
		required: false,
		disabled: false,
		readonly: false,
		size: "medium",
		placeholder: "",
		min: 1,
		max: 10,
		step: 1,
		withoutSteppers: false,
		withoutLabel: false,
		lang: "",
		start: "",
		end: "pers.",
	},
	argTypes: {
		label: { control: "text" },
		hint: { control: "text" },
		error: { control: "text" },
		name: { control: "text" },
		value: { control: "text" },
		required: { control: "boolean" },
		disabled: { control: "boolean" },
		readonly: { control: "boolean" },
		size: { control: "select", options: ["small", "medium", "large"] },
		placeholder: { control: "text" },
		min: { control: "number" },
		max: { control: "number" },
		step: { control: "text" },
		withoutSteppers: { control: "boolean" },
		withoutLabel: { control: "boolean" },
		lang: { control: "select", options: ["", "fr", "en"] },
		start: { control: "text", description: "Slot start", table: { category: "slots" } },
		end: { control: "text", description: "Slot end", table: { category: "slots" } },
	},
	render: (args) =>
		html`<ads-number-input
			label=${args.label}
			hint=${args.hint}
			error=${args.error}
			name=${args.name ?? nothing}
			value=${args.value ?? nothing}
			?required=${args.required}
			?disabled=${args.disabled}
			?readonly=${args.readonly}
			size=${args.size}
			placeholder=${args.placeholder}
			min=${args.min ?? nothing}
			max=${args.max ?? nothing}
			step=${args.step}
			?without-steppers=${args.withoutSteppers}
			?without-label=${args.withoutLabel}
			lang=${args.lang}
			>${args.start ? html`<span slot="start">${args.start}</span>` : nothing}${
				args.end ? html`<span slot="end">${args.end}</span>` : nothing
			}</ads-number-input
		>`,
};

export default meta;

export const Playground: StoryObj<NumberInputArguments> = {};
