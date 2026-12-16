import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html } from "lit";
import { ifDefined } from "lit/directives/if-defined.js";

import "./format-number.js";
import type { AdsFormatNumber } from "./format-number.js";

const meta: Meta<AdsFormatNumber> = {
	title: "Composants/ads-format-number",
	component: "ads-format-number",
	args: { value: 1234.5, type: "currency", currency: "EUR", lang: "" },
	argTypes: {
		value: { control: "number" },
		type: { control: "inline-radio", options: ["decimal", "currency", "percent"] },
		currency: { control: "text" },
		minimumFractionDigits: { control: { type: "number", min: 0, max: 20 } },
		maximumFractionDigits: { control: { type: "number", min: 0, max: 20 } },
		lang: { control: "select", options: ["", "fr", "en"] },
	},
	render: (args) =>
		html`Total :
			<ads-format-number
				value=${ifDefined(args.value)}
				type=${args.type}
				currency=${args.currency}
				minimum-fraction-digits=${ifDefined(args.minimumFractionDigits)}
				maximum-fraction-digits=${ifDefined(args.maximumFractionDigits)}
				lang=${args.lang}
			></ads-format-number>`,
};

export default meta;

export const Playground: StoryObj<AdsFormatNumber> = {};
