import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html } from "lit";

import "./qr-code.js";
import type { AdsQrCode } from "./qr-code.js";

const meta: Meta<AdsQrCode> = {
	title: "Composants/ads-qr-code",
	component: "ads-qr-code",
	args: { value: "https://exemple.fr/invitation/42", label: "Lien d'invitation", size: 128, errorCorrection: "M" },
	argTypes: {
		value: { control: "text" },
		label: { control: "text" },
		size: { control: { type: "number", min: 64 } },
		errorCorrection: { control: "inline-radio", options: ["L", "M", "Q", "H"] },
	},
	render: (args) =>
		html`<ads-qr-code
			value=${args.value}
			label=${args.label}
			size=${args.size}
			error-correction=${args.errorCorrection}
		></ads-qr-code>`,
};

export default meta;

export const Playground: StoryObj<AdsQrCode> = {};
