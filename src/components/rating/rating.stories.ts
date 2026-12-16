import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html, nothing } from "lit";

import "./rating.js";
import type { AdsRating } from "./rating.js";

type RatingArguments = AdsRating & { hintSlot: string };

const meta: Meta<RatingArguments> = {
	title: "Composants/ads-rating",
	component: "ads-rating",
	args: {
		label: "Qualité de l'accueil",
		hint: "De 1 à 5 étoiles",
		error: "",
		name: "accueil",
		value: 3.5,
		max: 5,
		precision: 0.5,
		required: false,
		disabled: false,
		readonly: false,
		size: "medium",
		withoutLabel: false,
		lang: "",
		hintSlot: "",
	},
	argTypes: {
		label: { control: "text" },
		hint: { control: "text" },
		error: { control: "text" },
		name: { control: "text" },
		value: { control: "number" },
		max: { control: "number" },
		precision: { control: "select", options: [1, 0.5] },
		required: { control: "boolean" },
		disabled: { control: "boolean" },
		readonly: { control: "boolean" },
		size: { control: "select", options: ["small", "medium", "large"] },
		withoutLabel: { control: "boolean" },
		lang: { control: "select", options: ["", "fr", "en"] },
		hintSlot: { control: "text", description: "Slot hint", table: { category: "slots" } },
	},
	render: (args) =>
		html`<ads-rating
			label=${args.label}
			hint=${args.hint}
			error=${args.error}
			name=${args.name ?? nothing}
			value=${args.value}
			max=${args.max}
			precision=${args.precision}
			?required=${args.required}
			?disabled=${args.disabled}
			?readonly=${args.readonly}
			size=${args.size}
			?without-label=${args.withoutLabel}
			lang=${args.lang}
			>${args.hintSlot ? html`<span slot="hint">${args.hintSlot}</span>` : nothing}</ads-rating
		>`,
};

export default meta;

export const Playground: StoryObj<RatingArguments> = {};
