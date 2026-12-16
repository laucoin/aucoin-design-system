import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html, nothing } from "lit";

import "./slider.js";
import type { AdsSlider } from "./slider.js";

type SliderArguments = AdsSlider & { unit: string; labelSlot: string; hintSlot: string; reference: string };

const meta: Meta<SliderArguments> = {
	title: "Composants/ads-slider",
	component: "ads-slider",
	args: {
		label: "Distance maximale",
		hint: "Autour du chantier",
		error: "",
		name: "distance",
		value: 20,
		required: false,
		disabled: false,
		readonly: false,
		size: "medium",
		min: 0,
		max: 100,
		step: 10,
		range: false,
		minValue: 20,
		maxValue: 60,
		minLabel: "",
		maxLabel: "",
		withMarkers: true,
		withTooltip: true,
		withoutLabel: false,
		lang: "",
		unit: "km",
		labelSlot: "",
		hintSlot: "",
		reference: "0 km, 50 km, 100 km",
	},
	argTypes: {
		label: { control: "text" },
		hint: { control: "text" },
		error: { control: "text" },
		name: { control: "text" },
		value: { control: "number" },
		required: { control: "boolean" },
		disabled: { control: "boolean" },
		readonly: { control: "boolean" },
		size: { control: "select", options: ["small", "medium", "large"] },
		min: { control: "number" },
		max: { control: "number" },
		step: { control: "number" },
		range: { control: "boolean" },
		minValue: { control: "number" },
		maxValue: { control: "number" },
		minLabel: { control: "text" },
		maxLabel: { control: "text" },
		withMarkers: { control: "boolean" },
		withTooltip: { control: "boolean" },
		withoutLabel: { control: "boolean" },
		lang: { control: "select", options: ["", "fr", "en"] },
		valueFormatter: { control: false },
		unit: { control: "text", description: "Unité ajoutée ici par `valueFormatter`" },
		labelSlot: { control: "text", description: "Slot label", table: { category: "slots" } },
		hintSlot: { control: "text", description: "Slot hint", table: { category: "slots" } },
		reference: {
			control: "text",
			description: "Slot reference : repères séparés par une virgule",
			table: { category: "slots" },
		},
	},
	render: (args) =>
		html`<ads-slider
			label=${args.label}
			hint=${args.hint}
			error=${args.error}
			name=${args.name ?? nothing}
			value=${args.value}
			?required=${args.required}
			?disabled=${args.disabled}
			?readonly=${args.readonly}
			size=${args.size}
			min=${args.min}
			max=${args.max}
			step=${args.step}
			?range=${args.range}
			min-value=${args.minValue}
			max-value=${args.maxValue}
			min-label=${args.minLabel}
			max-label=${args.maxLabel}
			?with-markers=${args.withMarkers}
			?with-tooltip=${args.withTooltip}
			?without-label=${args.withoutLabel}
			lang=${args.lang}
			.valueFormatter=${args.unit ? (value: number) => `${value.toLocaleString("fr")} ${args.unit}` : undefined}
			>${args.labelSlot ? html`<span slot="label">${args.labelSlot}</span>` : nothing}${
				args.hintSlot ? html`<span slot="hint">${args.hintSlot}</span>` : nothing
			}${args.reference
				.split(",")
				.filter(Boolean)
				.map((text) => html`<span slot="reference">${text.trim()}</span>`)}</ads-slider
		>`,
};

export default meta;

export const Playground: StoryObj<SliderArguments> = {};
