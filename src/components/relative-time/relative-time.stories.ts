import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html } from "lit";

import "./relative-time.js";
import type { AdsRelativeTime } from "./relative-time.js";

const day = 86_400_000;

const meta: Meta<AdsRelativeTime> = {
	title: "Composants/ads-relative-time",
	component: "ads-relative-time",
	args: { date: new Date(Date.now() - 3 * day).toISOString(), format: "long", sync: false, lang: "" },
	argTypes: {
		date: { control: "text" },
		format: { control: "inline-radio", options: ["long", "short", "narrow"] },
		sync: { control: "boolean" },
		lang: { control: "select", options: ["", "fr", "en"] },
	},
	render: (args) =>
		html`<ads-relative-time
			date=${args.date}
			format=${args.format}
			?sync=${args.sync}
			lang=${args.lang}
		></ads-relative-time>`,
};

export default meta;

export const Playground: StoryObj<AdsRelativeTime> = {};
