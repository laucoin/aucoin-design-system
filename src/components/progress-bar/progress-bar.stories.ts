import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html } from "lit";
import { ifDefined } from "lit/directives/if-defined.js";

import "./progress-bar.js";
import type { AdsProgressBar } from "./progress-bar.js";

type ProgressBarArguments = AdsProgressBar & { text: string };

const meta: Meta<ProgressBarArguments> = {
	title: "Composants/ads-progress-bar",
	component: "ads-progress-bar",
	args: { text: "40 %", value: 40, indeterminate: false, label: "Envoi des photos", variant: "brand" },
	argTypes: {
		text: { control: "text", description: "Slot par défaut : texte affiché", table: { category: "slots" } },
		value: { control: { type: "range", min: 0, max: 100 } },
		indeterminate: { control: "boolean" },
		label: { control: "text" },
		variant: { control: "select", options: ["brand", "success", "warning", "danger"] },
		lang: { control: "inline-radio", options: ["fr", "en"] },
	},
	render: (args) =>
		html`<ads-progress-bar
			value=${args.value}
			?indeterminate=${args.indeterminate}
			label=${args.label}
			variant=${args.variant}
			lang=${ifDefined(args.lang)}
			>${args.text}</ads-progress-bar
		>`,
};

export default meta;

export const Playground: StoryObj<ProgressBarArguments> = {};
