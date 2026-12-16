import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html, nothing } from "lit";

import "./input.js";
import type { AdsInput } from "./input.js";

type InputArguments = AdsInput & {
	labelSlot: string;
	hintSlot: string;
	start: string;
	end: string;
	autofocus: boolean;
};

const meta: Meta<InputArguments> = {
	title: "Composants/ads-input",
	component: "ads-input",
	args: {
		label: "Adresse e-mail",
		hint: "Pour recevoir le devis",
		error: "",
		name: "email",
		value: "",
		required: true,
		disabled: false,
		readonly: false,
		size: "medium",
		type: "email",
		placeholder: "",
		withClear: false,
		passwordToggle: false,
		mask: "",
		minlength: undefined,
		maxlength: undefined,
		pattern: undefined,
		autocomplete: "email",
		inputmode: undefined,
		autofocus: false,
		withoutLabel: false,
		lang: "",
		labelSlot: "",
		hintSlot: "",
		start: "",
		end: "",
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
		type: { control: "select", options: ["text", "email", "password", "search", "tel", "url"] },
		placeholder: { control: "text" },
		withClear: { control: "boolean" },
		passwordToggle: { control: "boolean" },
		mask: { control: "text" },
		minlength: { control: "number" },
		maxlength: { control: "number" },
		pattern: { control: "text" },
		autocomplete: { control: "text" },
		inputmode: { control: "select", options: [undefined, "text", "numeric", "decimal", "tel", "email", "url"] },
		autofocus: { control: "boolean" },
		withoutLabel: { control: "boolean" },
		lang: { control: "select", options: ["", "fr", "en"] },
		labelSlot: { control: "text", description: "Slot label", table: { category: "slots" } },
		hintSlot: { control: "text", description: "Slot hint", table: { category: "slots" } },
		start: { control: "text", description: "Slot start", table: { category: "slots" } },
		end: { control: "text", description: "Slot end", table: { category: "slots" } },
	},
	render: (args) =>
		html`<ads-input
			label=${args.label}
			hint=${args.hint}
			error=${args.error}
			name=${args.name ?? nothing}
			value=${args.value ?? nothing}
			?required=${args.required}
			?disabled=${args.disabled}
			?readonly=${args.readonly}
			size=${args.size}
			type=${args.type}
			placeholder=${args.placeholder}
			?with-clear=${args.withClear}
			?password-toggle=${args.passwordToggle}
			mask=${args.mask}
			minlength=${args.minlength ?? nothing}
			maxlength=${args.maxlength ?? nothing}
			pattern=${args.pattern ?? nothing}
			autocomplete=${args.autocomplete ?? nothing}
			inputmode=${args.inputmode ?? nothing}
			?autofocus=${args.autofocus}
			?without-label=${args.withoutLabel}
			lang=${args.lang}
			>${args.labelSlot ? html`<span slot="label">${args.labelSlot}</span>` : nothing}${
				args.hintSlot ? html`<span slot="hint">${args.hintSlot}</span>` : nothing
			}${args.start ? html`<span slot="start">${args.start}</span>` : nothing}${
				args.end ? html`<span slot="end">${args.end}</span>` : nothing
			}</ads-input
		>`,
};

export default meta;

export const Playground: StoryObj<InputArguments> = {};
