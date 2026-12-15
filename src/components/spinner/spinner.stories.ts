import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html } from "lit";
import { ifDefined } from "lit/directives/if-defined.js";

import "./spinner.js";
import type { AdsSpinner } from "./spinner.js";

const meta: Meta<AdsSpinner> = {
	title: "Composants/ads-spinner",
	component: "ads-spinner",
	args: { label: "" },
	argTypes: {
		label: { control: "text" },
		lang: { control: "inline-radio", options: ["fr", "en"] },
	},
	render: ({ label, lang }) => html`<ads-spinner label=${label} lang=${ifDefined(lang)}></ads-spinner>`,
};

export default meta;

export const Playground: StoryObj<AdsSpinner> = {};
