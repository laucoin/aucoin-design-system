import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html } from "lit";

import "./format-duration.js";
import type { AdsFormatDuration } from "./format-duration.js";

const meta: Meta<AdsFormatDuration> = {
	title: "Composants/ads-format-duration",
	component: "ads-format-duration",
	args: { value: "PT1H30M", start: "", end: "", format: "long", withWeeks: false, lang: "" },
	argTypes: {
		value: { control: "text" },
		start: { control: "text" },
		end: { control: "text" },
		format: { control: "inline-radio", options: ["long", "short", "narrow"] },
		withWeeks: { control: "boolean" },
		lang: { control: "select", options: ["", "fr", "en"] },
	},
	render: (args) =>
		html`<ads-format-duration
			value=${args.value}
			start=${args.start}
			end=${args.end}
			format=${args.format}
			?with-weeks=${args.withWeeks}
			lang=${args.lang}
		></ads-format-duration>`,
};

export default meta;

export const Playground: StoryObj<AdsFormatDuration> = {};
