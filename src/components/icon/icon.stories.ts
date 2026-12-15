import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html } from "lit";

import "./icon.js";
import type { AdsIcon } from "./icon.js";

const meta: Meta<AdsIcon> = {
	title: "Composants/ads-icon",
	component: "ads-icon",
	args: { name: "house", variant: "solid", label: "" },
	argTypes: {
		name: { control: "text" },
		variant: { control: "inline-radio", options: ["solid", "regular"] },
		label: { control: "text" },
	},
	render: ({ name, variant, label }) => html`<ads-icon name=${name} variant=${variant} label=${label}></ads-icon>`,
};

export default meta;

export const Playground: StoryObj<AdsIcon> = {};
