import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html, nothing } from "lit";

import "../select/select.js";
import "./option.js";
import type { AdsOption } from "./option.js";

type OptionArguments = AdsOption & { content: string; start: string; end: string };

const meta: Meta<OptionArguments> = {
	title: "Composants/ads-option",
	component: "ads-option",
	args: { content: "Charpente", value: "charpente", disabled: false, selected: true, start: "", end: "" },
	argTypes: {
		content: { control: "text", description: "Slot par défaut : texte", table: { category: "slots" } },
		value: { control: "text" },
		disabled: { control: "boolean" },
		selected: { control: "boolean" },
		start: { control: "text", description: "Slot start", table: { category: "slots" } },
		end: { control: "text", description: "Slot end", table: { category: "slots" } },
	},
	render: (args) =>
		html`<ads-select label="Métier" name="metier" open>
			<ads-option value=${args.value} ?disabled=${args.disabled} ?selected=${args.selected}
				>${args.start ? html`<span slot="start">${args.start}</span>` : nothing}${args.content}${
					args.end ? html`<span slot="end">${args.end}</span>` : nothing
				}</ads-option
			>
			<ads-option value="plomberie">Plomberie</ads-option>
		</ads-select>`,
};

export default meta;

export const Playground: StoryObj<OptionArguments> = {};
