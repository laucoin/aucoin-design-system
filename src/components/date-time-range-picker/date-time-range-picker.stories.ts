import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html, nothing } from "lit";

import "./date-time-range-picker.js";
import type { AdsDateTimeRangePicker } from "./date-time-range-picker.js";

const isWeekend = (day: string) => [0, 6].includes(new Date(`${day}T00:00Z`).getUTCDay());

const meta: Meta<AdsDateTimeRangePicker> = {
	title: "Composants/ads-date-time-range-picker",
	component: "ads-date-time-range-picker",
	args: {
		label: "Période du chantier",
		hint: "Début et fin un jour ouvré",
		error: "",
		name: "periode",
		value: "2026-10-12T09:00/2026-10-16T17:00",
		startLabel: "",
		endLabel: "",
		withTime: true,
		timeRequired: false,
		timeStep: 30,
		startTimeLabel: "",
		endTimeLabel: "",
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
		startLabel: { control: "text" },
		endLabel: { control: "text" },
		withTime: { control: "boolean" },
		timeRequired: { control: "boolean" },
		timeStep: { control: { type: "number", min: 5 } },
		startTimeLabel: { control: "text" },
		endTimeLabel: { control: "text" },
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
		html`<ads-date-time-range-picker
			label=${args.label}
			hint=${args.hint}
			error=${args.error}
			name=${args.name ?? ""}
			value=${args.value}
			start-label=${args.startLabel}
			end-label=${args.endLabel}
			?with-time=${args.withTime}
			?time-required=${args.timeRequired}
			time-step=${args.timeStep}
			start-time-label=${args.startTimeLabel}
			end-time-label=${args.endTimeLabel}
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
		></ads-date-time-range-picker>`,
};

export default meta;

export const Playground: StoryObj<AdsDateTimeRangePicker> = {};
