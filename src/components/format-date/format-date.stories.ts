import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html, nothing } from "lit";

import "./format-date.js";
import type { AdsFormatDate } from "./format-date.js";

const number = { control: "select", options: [undefined, "numeric", "2-digit"] } as const;

const meta: Meta<AdsFormatDate> = {
	title: "Composants/ads-format-date",
	component: "ads-format-date",
	args: { date: "2026-10-31", timeZone: "", lang: "" },
	argTypes: {
		date: { control: "select", options: ["2026-10-31", "2026-10-31T14:30", "2026-10-31T13:30:00Z", ""] },
		weekday: { control: "select", options: [undefined, "long", "short", "narrow"] },
		year: number,
		month: { control: "select", options: [undefined, "long", "short", "narrow", "numeric", "2-digit"] },
		day: number,
		hour: number,
		minute: number,
		timeZone: { control: "select", options: ["", "Europe/Paris", "America/New_York", "Asia/Tokyo"] },
		lang: { control: "select", options: ["", "fr", "en", "en-GB"] },
	},
	render: (args) =>
		html`<ads-format-date
			date=${args.date}
			weekday=${args.weekday ?? nothing}
			year=${args.year ?? nothing}
			month=${args.month ?? nothing}
			day=${args.day ?? nothing}
			hour=${args.hour ?? nothing}
			minute=${args.minute ?? nothing}
			time-zone=${args.timeZone}
			lang=${args.lang}
		></ads-format-date>`,
};

export default meta;

export const Playground: StoryObj<AdsFormatDate> = {};
