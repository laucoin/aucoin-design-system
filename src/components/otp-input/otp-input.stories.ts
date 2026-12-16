import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html, nothing } from "lit";

import "./otp-input.js";
import type { AdsOtpInput } from "./otp-input.js";

type OtpInputArguments = AdsOtpInput & { labelSlot: string; hintSlot: string };

const meta: Meta<OtpInputArguments> = {
	title: "Composants/ads-otp-input",
	component: "ads-otp-input",
	args: {
		label: "Code de connexion",
		hint: "Envoyé par SMS au 06 •• •• •• 42",
		error: "",
		name: "code",
		value: "",
		required: true,
		disabled: false,
		readonly: false,
		size: "medium",
		length: 6,
		type: "numeric",
		autosubmit: false,
		withoutLabel: false,
		lang: "",
		labelSlot: "",
		hintSlot: "",
	},
	argTypes: {
		label: { control: "text" },
		hint: { control: "text" },
		error: { control: "text" },
		name: { control: "text" },
		value: { control: "text" },
		required: { control: "boolean" },
		disabled: { control: "boolean" },
		readonly: { control: "boolean" },
		size: { control: "select", options: ["small", "medium", "large"] },
		length: { control: "number" },
		type: { control: "select", options: ["numeric", "alphanumeric"] },
		autosubmit: { control: "boolean" },
		withoutLabel: { control: "boolean" },
		lang: { control: "select", options: ["", "fr", "en"] },
		labelSlot: { control: "text", description: "Slot label", table: { category: "slots" } },
		hintSlot: { control: "text", description: "Slot hint", table: { category: "slots" } },
	},
	render: (args) =>
		html`<ads-otp-input
			label=${args.label}
			hint=${args.hint}
			error=${args.error}
			name=${args.name ?? nothing}
			value=${args.value}
			?required=${args.required}
			?disabled=${args.disabled}
			?readonly=${args.readonly}
			size=${args.size}
			length=${args.length}
			type=${args.type}
			?autosubmit=${args.autosubmit}
			?without-label=${args.withoutLabel}
			lang=${args.lang}
			>${args.labelSlot ? html`<span slot="label">${args.labelSlot}</span>` : nothing}${
				args.hintSlot ? html`<span slot="hint">${args.hintSlot}</span>` : nothing
			}</ads-otp-input
		>`,
};

export default meta;

export const Playground: StoryObj<OtpInputArguments> = {};
