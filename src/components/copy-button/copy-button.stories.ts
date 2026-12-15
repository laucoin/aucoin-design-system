import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html } from "lit";
import { ifDefined } from "lit/directives/if-defined.js";

import "./copy-button.js";
import type { AdsCopyButton } from "./copy-button.js";

const meta: Meta<AdsCopyButton> = {
	title: "Composants/ads-copy-button",
	component: "ads-copy-button",
	args: {
		value: "https://aucoin.fr/invitation/4821",
		copyLabel: "",
		successLabel: "",
		errorLabel: "",
		disabled: false,
	},
	argTypes: {
		value: { control: "text" },
		copyLabel: { name: "copy-label", control: "text" },
		successLabel: { name: "success-label", control: "text" },
		errorLabel: { name: "error-label", control: "text" },
		disabled: { control: "boolean" },
		lang: { control: "inline-radio", options: ["fr", "en"] },
		"copy-label": { table: { disable: true } },
		"success-label": { table: { disable: true } },
		"error-label": { table: { disable: true } },
	} as Meta<AdsCopyButton>["argTypes"] & object,
	parameters: { layout: "centered" },
	render: (args) =>
		html`<ads-copy-button
			value=${args.value}
			copy-label=${args.copyLabel}
			success-label=${args.successLabel}
			error-label=${args.errorLabel}
			?disabled=${args.disabled}
			lang=${ifDefined(args.lang)}
		></ads-copy-button>`,
};

export default meta;

export const Playground: StoryObj<AdsCopyButton> = {};
