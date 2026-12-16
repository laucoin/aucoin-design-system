import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html, nothing } from "lit";

import "./color-picker.js";
import type { AdsColorPicker } from "./color-picker.js";

type ColorPickerArguments = AdsColorPicker & { labelSlot: string; hintSlot: string };

const meta: Meta<ColorPickerArguments> = {
	title: "Composants/ads-color-picker",
	component: "ads-color-picker",
	args: {
		label: "Couleur de l'étiquette",
		hint: "Visible dans la liste des chantiers",
		error: "",
		name: "couleur",
		value: "#0f6466",
		required: false,
		disabled: false,
		readonly: false,
		size: "medium",
		withoutLabel: false,
		lang: "",
		format: "hex",
		opacity: false,
		open: false,
		withoutFormatToggle: false,
		swatches: [
			{ color: "#0f6466", label: "Pétrole" },
			{ color: "#b4532a", label: "Terre cuite" },
			{ color: "#3d4a9e", label: "Indigo" },
		],
		labelSlot: "",
		hintSlot: "",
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
		withoutLabel: { control: "boolean" },
		lang: { control: "select", options: ["", "fr", "en"] },
		format: { control: "select", options: ["hex", "rgb", "hsl"] },
		opacity: { control: "boolean" },
		open: { control: "boolean" },
		withoutFormatToggle: { control: "boolean" },
		swatches: { control: "object" },
		labelSlot: { control: "text", description: "Slot label", table: { category: "slots" } },
		hintSlot: { control: "text", description: "Slot hint", table: { category: "slots" } },
	},
	render: (args) =>
		html`<ads-color-picker
			label=${args.label}
			hint=${args.hint}
			error=${args.error}
			name=${args.name ?? nothing}
			value=${args.value ?? ""}
			?required=${args.required}
			?disabled=${args.disabled}
			?readonly=${args.readonly}
			size=${args.size}
			?without-label=${args.withoutLabel}
			lang=${args.lang}
			format=${args.format}
			?opacity=${args.opacity}
			?open=${args.open}
			?without-format-toggle=${args.withoutFormatToggle}
			.swatches=${args.swatches}
			>${args.labelSlot ? html`<span slot="label">${args.labelSlot}</span>` : nothing}${
				args.hintSlot ? html`<span slot="hint">${args.hintSlot}</span>` : nothing
			}</ads-color-picker
		>`,
};

export default meta;

export const Playground: StoryObj<ColorPickerArguments> = {};
