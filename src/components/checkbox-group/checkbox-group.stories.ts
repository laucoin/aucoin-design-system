import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html, nothing } from "lit";

import "../checkbox/checkbox.js";
import "./checkbox-group.js";
import type { AdsCheckboxGroup } from "./checkbox-group.js";

const meta: Meta<AdsCheckboxGroup> = {
	title: "Composants/ads-checkbox-group",
	component: "ads-checkbox-group",
	args: {
		label: "Corps de métier",
		hint: "Deux au plus",
		error: "",
		name: "metiers",
		value: [],
		required: true,
		min: undefined,
		max: 2,
		disabled: false,
		orientation: "vertical",
		size: "medium",
		withoutLabel: false,
		lang: "",
	},
	argTypes: {
		label: { control: "text" },
		hint: { control: "text" },
		error: { control: "text" },
		name: { control: "text" },
		value: { control: "object" },
		required: { control: "boolean" },
		min: { control: "number" },
		max: { control: "number" },
		disabled: { control: "boolean" },
		orientation: { control: "select", options: ["vertical", "horizontal"] },
		size: { control: "select", options: ["small", "medium", "large"] },
		withoutLabel: { control: "boolean" },
		lang: { control: "select", options: ["", "fr", "en"] },
	},
	render: (args) =>
		html`<ads-checkbox-group
			label=${args.label}
			hint=${args.hint}
			error=${args.error}
			name=${args.name ?? nothing}
			.value=${args.value}
			?required=${args.required}
			min=${args.min ?? nothing}
			max=${args.max ?? nothing}
			?disabled=${args.disabled}
			orientation=${args.orientation}
			size=${args.size}
			?without-label=${args.withoutLabel}
			lang=${args.lang}
		>
			<ads-checkbox value="charpente">Charpente</ads-checkbox>
			<ads-checkbox value="plomberie">Plomberie</ads-checkbox>
			<ads-checkbox value="electricite">Électricité</ads-checkbox>
		</ads-checkbox-group>`,
};

export default meta;

export const Playground: StoryObj<AdsCheckboxGroup> = {};
