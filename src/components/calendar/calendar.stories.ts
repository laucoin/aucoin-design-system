import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html, nothing } from "lit";

import "./calendar.js";
import type { AdsCalendar } from "./calendar.js";

const isWeekend = (day: string) => [0, 6].includes(new Date(`${day}T00:00Z`).getUTCDay());

const meta: Meta<AdsCalendar> = {
	title: "Composants/ads-calendar",
	component: "ads-calendar",
	args: {
		value: "",
		month: "2026-10",
		min: "2026-10-05",
		max: "",
		rangeStart: "2026-10-13",
		rangeEnd: "2026-10-16",
		disabled: false,
		isDateDisabled: "Week-ends" as unknown as typeof isWeekend,
		lang: "",
	},
	argTypes: {
		value: { control: "text" },
		month: { control: "text" },
		min: { control: "text" },
		max: { control: "text" },
		rangeStart: { control: "text" },
		rangeEnd: { control: "text" },
		firstDayOfWeek: { control: "select", options: [undefined, 0, 1, 6] },
		disabled: { control: "boolean" },
		isDateDisabled: {
			control: "select",
			options: ["Aucun jour", "Week-ends"],
			mapping: { "Aucun jour": undefined, "Week-ends": isWeekend },
		},
		lang: { control: "select", options: ["", "fr", "en"] },
	},
	render: (args) =>
		html`<ads-calendar
			value=${args.value}
			month=${args.month}
			min=${args.min}
			max=${args.max}
			range-start=${args.rangeStart}
			range-end=${args.rangeEnd}
			first-day-of-week=${args.firstDayOfWeek ?? nothing}
			?disabled=${args.disabled}
			.isDateDisabled=${args.isDateDisabled}
			lang=${args.lang}
		></ads-calendar>`,
};

export default meta;

export const Playground: StoryObj<AdsCalendar> = {};
