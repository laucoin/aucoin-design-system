import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html } from "lit";
import { ifDefined } from "lit/directives/if-defined.js";

import "./tag.js";
import type { AdsTag } from "./tag.js";

type TagArguments = AdsTag & { text: string };

const meta: Meta<TagArguments> = {
	title: "Composants/ads-tag",
	component: "ads-tag",
	args: {
		text: "Plomberie",
		variant: "neutral",
		appearance: "soft",
		size: "medium",
		removable: true,
	},
	argTypes: {
		text: { control: "text", description: "Slot par défaut : texte", table: { category: "slots" } },
		variant: { control: "select", options: ["neutral", "brand", "success", "warning", "danger"] },
		appearance: { control: "inline-radio", options: ["solid", "soft", "outlined"] },
		size: { control: "inline-radio", options: ["small", "medium", "large"] },
		removable: { control: "boolean" },
		removeLabel: { name: "remove-label", control: "text" },
		lang: { control: "inline-radio", options: ["fr", "en"] },
		"remove-label": { table: { disable: true } },
	} as Meta<TagArguments>["argTypes"] & object,
	render: (args) =>
		html`<ads-tag
			variant=${args.variant}
			appearance=${args.appearance}
			size=${args.size}
			?removable=${args.removable}
			remove-label=${ifDefined(args.removeLabel)}
			lang=${ifDefined(args.lang)}
			>${args.text}</ads-tag
		>`,
};

export default meta;

export const Playground: StoryObj<TagArguments> = {};
