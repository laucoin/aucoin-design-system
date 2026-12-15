import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html, nothing } from "lit";

import "./checkbox.js";
import type { AdsCheckbox } from "./checkbox.js";

type CheckboxArguments = AdsCheckbox & { content: string };

const meta: Meta<CheckboxArguments> = {
	title: "Composants/ads-checkbox",
	component: "ads-checkbox",
	args: {
		content: "J'accepte les conditions d'utilisation",
		checked: false,
		indeterminate: false,
		name: "conditions",
		value: "oui",
		required: true,
		disabled: false,
		hint: "",
		error: "",
		size: "medium",
		lang: "",
	},
	argTypes: {
		content: { control: "text", description: "Slot par défaut : libellé", table: { category: "slots" } },
		checked: { control: "boolean" },
		indeterminate: { control: "boolean" },
		name: { control: "text" },
		value: { control: "text" },
		required: { control: "boolean" },
		disabled: { control: "boolean" },
		hint: { control: "text" },
		error: { control: "text" },
		size: { control: "select", options: ["small", "medium", "large"] },
		lang: { control: "select", options: ["", "fr", "en"] },
	},
	render: (args) =>
		html`<ads-checkbox
			?checked=${args.checked}
			?indeterminate=${args.indeterminate}
			name=${args.name ?? nothing}
			value=${args.value}
			?required=${args.required}
			?disabled=${args.disabled}
			hint=${args.hint}
			error=${args.error}
			size=${args.size}
			lang=${args.lang}
			>${args.content}</ads-checkbox
		>`,
};

export default meta;

export const Playground: StoryObj<CheckboxArguments> = {};
