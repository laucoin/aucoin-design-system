import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html, nothing } from "lit";

import "./textarea.js";
import type { AdsTextarea } from "./textarea.js";

const meta: Meta<AdsTextarea> = {
	title: "Composants/ads-textarea",
	component: "ads-textarea",
	args: {
		label: "Votre demande",
		hint: "Lieu, dates et nombre de personnes",
		error: "",
		name: "demande",
		value: "",
		required: false,
		disabled: false,
		readonly: false,
		size: "medium",
		placeholder: "",
		rows: 3,
		resize: "auto",
		minlength: undefined,
		maxlength: 200,
		withCount: true,
		withoutLabel: false,
		lang: "",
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
		rows: { control: "number" },
		resize: { control: "select", options: ["auto", "vertical", "none"] },
		minlength: { control: "number" },
		maxlength: { control: "number" },
		withCount: { control: "boolean" },
		withoutLabel: { control: "boolean" },
		lang: { control: "select", options: ["", "fr", "en"] },
	},
	render: (args) =>
		html`<ads-textarea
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
			rows=${args.rows}
			resize=${args.resize}
			minlength=${args.minlength ?? nothing}
			maxlength=${args.maxlength ?? nothing}
			?with-count=${args.withCount}
			?without-label=${args.withoutLabel}
			lang=${args.lang}
		></ads-textarea>`,
};

export default meta;

export const Playground: StoryObj<AdsTextarea> = {};
