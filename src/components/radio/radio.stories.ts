import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html } from "lit";

import "../radio-group/radio-group.js";
import "./radio.js";
import type { AdsRadio } from "./radio.js";

type RadioArguments = AdsRadio & { content: string };

const meta: Meta<RadioArguments> = {
	title: "Composants/ads-radio",
	component: "ads-radio",
	args: { content: "Retrait en agence", value: "retrait", disabled: false, appearance: "default" },
	argTypes: {
		content: { control: "text", description: "Slot par défaut : libellé", table: { category: "slots" } },
		value: { control: "text" },
		disabled: { control: "boolean" },
		appearance: { control: "select", options: ["default", "button"] },
	},
	render: (args) =>
		html`<ads-radio-group label="Livraison" name="livraison">
			<ads-radio value=${args.value} ?disabled=${args.disabled} appearance=${args.appearance}
				>${args.content}</ads-radio
			>
			<ads-radio value="domicile" appearance=${args.appearance}>À domicile</ads-radio>
		</ads-radio-group>`,
};

export default meta;

export const Playground: StoryObj<RadioArguments> = {};
