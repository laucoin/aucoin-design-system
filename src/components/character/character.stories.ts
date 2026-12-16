import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html } from "lit";
import { ifDefined } from "lit/directives/if-defined.js";

import "./character.js";
import type { AdsCharacter } from "./character.js";

type CharacterArguments = Pick<AdsCharacter, "name" | "lang"> & { label?: string; size: string };

const meta: Meta<CharacterArguments> = {
	title: "Composants/ads-character",
	component: "ads-character",
	args: { name: "hermes", lang: "", size: "96px" },
	argTypes: {
		name: { control: "inline-radio", options: ["athena", "hephaestus", "hermes", "nemesis"] },
		label: { control: "text" },
		lang: { control: "select", options: ["", "fr", "en"] },
		size: { control: "text", name: "--ads-character-size", table: { category: "css custom properties" } },
	},
	render: ({ name, label, lang, size }) =>
		html`<ads-character
			name=${name}
			label=${ifDefined(label)}
			lang=${lang}
			style="--ads-character-size: ${size}"
		></ads-character>`,
};

export default meta;

export const Playground: StoryObj<CharacterArguments> = {};
