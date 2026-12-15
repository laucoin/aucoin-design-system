import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html } from "lit";
import { ifDefined } from "lit/directives/if-defined.js";

import "../icon/icon.js";
import "./button.js";
import type { AdsButton } from "./button.js";

type ButtonArguments = AdsButton & { label: string; startIcon: string; endIcon: string };

const meta: Meta<ButtonArguments> = {
	title: "Composants/ads-button",
	component: "ads-button",
	args: {
		label: "Enregistrer",
		startIcon: "",
		endIcon: "",
		variant: "brand",
		appearance: "solid",
		size: "medium",
		type: "button",
		disabled: false,
		loading: false,
		block: false,
		name: "",
		value: "",
		href: "",
		target: "",
		rel: "",
	},
	argTypes: {
		label: { control: "text", description: "Slot par défaut : libellé", table: { category: "slots" } },
		startIcon: { control: "text", description: "Slot `start` : nom d'une icône", table: { category: "slots" } },
		endIcon: { control: "text", description: "Slot `end` : nom d'une icône", table: { category: "slots" } },
		variant: { control: "select", options: ["neutral", "brand", "success", "warning", "danger"] },
		appearance: { control: "inline-radio", options: ["solid", "outlined", "text"] },
		size: { control: "inline-radio", options: ["small", "medium", "large"] },
		type: { control: "inline-radio", options: ["button", "submit", "reset"] },
		target: { control: "select", options: ["", "_self", "_blank", "_parent", "_top"] },
		download: { control: "text" },
		lang: { control: "inline-radio", options: ["fr", "en"] },
	},
	render: (args) =>
		html`<ads-button
			variant=${args.variant}
			appearance=${args.appearance}
			size=${args.size}
			type=${args.type}
			?disabled=${args.disabled}
			?loading=${args.loading}
			?block=${args.block}
			name=${args.name}
			value=${args.value}
			href=${args.href}
			target=${args.target}
			rel=${args.rel}
			download=${ifDefined(args.download)}
			lang=${ifDefined(args.lang)}
			>${args.startIcon ? html`<ads-icon slot="start" name=${args.startIcon}></ads-icon>` : ""}${args.label}${
				args.endIcon ? html`<ads-icon slot="end" name=${args.endIcon}></ads-icon>` : ""
			}</ads-button
		>`,
};

export default meta;

export const Playground: StoryObj<ButtonArguments> = {};
