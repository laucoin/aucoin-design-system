import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html } from "lit";

import "./timeline.js";
import type { AdsTimeline } from "./timeline.js";

const meta: Meta<AdsTimeline> = {
	title: "Composants/ads-timeline",
	component: "ads-timeline",
	args: {
		start: "2026-10-01",
		end: "2026-10-31",
		ranges: [
			{ start: "2026-09-25", end: "2026-10-05", label: "Camille", variant: "brand" },
			{ start: "2026-10-03", end: "2026-10-14", label: "Dominique", variant: "success" },
			{ start: "2026-10-10", end: "2026-10-20", label: "Alix", variant: "warning" },
			{ start: "2026-10-28", end: "2026-10-30", label: "Claude", variant: "danger" },
			{ start: "2026-11-02", end: "2026-11-08", label: "Sacha", variant: "neutral" },
		],
		label: "Disponibilités en octobre",
		withLegend: true,
		withDates: false,
		lang: "",
	},
	argTypes: {
		start: { control: "text" },
		end: { control: "text" },
		ranges: { control: "object" },
		label: { control: "text" },
		withLegend: { control: "boolean" },
		withDates: { control: "boolean" },
		lang: { control: "select", options: ["", "fr", "en"] },
	},
	render: (args) =>
		html`<ads-timeline
			start=${args.start}
			end=${args.end}
			.ranges=${args.ranges}
			label=${args.label}
			?with-legend=${args.withLegend}
			?with-dates=${args.withDates}
			lang=${args.lang}
		></ads-timeline>`,
};

export default meta;

export const Playground: StoryObj<AdsTimeline> = {};
