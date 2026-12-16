import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html, nothing } from "lit";

import "./date-time-picker.js";
import type { AdsDateTimePicker } from "./date-time-picker.js";

const isWeekend = (day: string) => [0, 6].includes(new Date(`${day}T00:00Z`).getUTCDay());

const meta: Meta<AdsDateTimePicker> = {
	title: "Composants/ads-date-time-picker",
	component: "ads-date-time-picker",
	args: {
		label: "Début de l'intervention",
		hint: "Du lundi au vendredi, à partir du 1er octobre",
		error: "",
		name: "debut",
		value: "2026-10-14",
		withTime: true,
		timeRequired: false,
		timeStep: 30,
		min: "2026-10-01",
		max: "",
		isDateDisabled: "Week-ends" as unknown as typeof isWeekend,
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
		withTime: { control: "boolean" },
		timeRequired: { control: "boolean" },
		timeStep: { control: { type: "number", min: 5 } },
		min: { control: "text" },
		max: { control: "text" },
		firstDayOfWeek: { control: "select", options: [undefined, 0, 1, 6] },
		isDateDisabled: {
			control: "select",
			options: ["Aucun jour", "Week-ends"],
			mapping: { "Aucun jour": undefined, "Week-ends": isWeekend },
		},
		required: { control: "boolean" },
		disabled: { control: "boolean" },
		readonly: { control: "boolean" },
		size: { control: "inline-radio", options: ["small", "medium", "large"] },
		withClear: { control: "boolean" },
		withoutLabel: { control: "boolean" },
		lang: { control: "select", options: ["", "fr", "en", "en-GB"] },
	},
	render: (args) =>
		html`<ads-date-time-picker
			label=${args.label}
			hint=${args.hint}
			error=${args.error}
			name=${args.name ?? ""}
			value=${args.value}
			?with-time=${args.withTime}
			?time-required=${args.timeRequired}
			time-step=${args.timeStep}
			min=${args.min}
			max=${args.max}
			first-day-of-week=${args.firstDayOfWeek ?? nothing}
			.isDateDisabled=${args.isDateDisabled}
			?required=${args.required}
			?disabled=${args.disabled}
			?readonly=${args.readonly}
			size=${args.size}
			?with-clear=${args.withClear}
			?without-label=${args.withoutLabel}
			lang=${args.lang}
		></ads-date-time-picker>`,
};

export default meta;

export const Playground: StoryObj<AdsDateTimePicker> = {};
