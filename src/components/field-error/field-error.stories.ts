import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html } from "lit";

import "./field-error.js";
import type { AdsFieldError } from "./field-error.js";

type FieldErrorArguments = AdsFieldError & { content: string };

const meta: Meta<FieldErrorArguments> = {
	title: "Composants/ads-field-error",
	component: "ads-field-error",
	args: { content: "La date de fin précède la date de début : changez l'une des deux." },
	argTypes: {
		content: { control: "text", description: "Slot par défaut : message", table: { category: "slots" } },
	},
	render: (args) => html`<ads-field-error>${args.content}</ads-field-error>`,
};

export default meta;

export const Playground: StoryObj<FieldErrorArguments> = {};
