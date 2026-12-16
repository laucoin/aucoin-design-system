import "@awesome.me/webawesome/dist/components/icon/icon.js";
import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html } from "lit";

import "./callout.js";
import type { AdsCallout } from "./callout.js";

type CalloutArguments = AdsCallout & { message: string; titleSlot: string; iconSlot: string };

const meta: Meta<CalloutArguments> = {
	title: "Composants/ads-callout",
	component: "ads-callout",
	args: {
		message: "Les modifications des dix dernières minutes seront perdues si vous quittez cette page.",
		titleSlot: "",
		iconSlot: "",
		title: "Saisie non enregistrée",
		variant: "warning",
		icon: "",
		withoutIcon: false,
	},
	argTypes: {
		message: { control: "text", description: "Slot par défaut : message", table: { category: "slots" } },
		titleSlot: {
			control: "text",
			description: "Slot `title` : remplace l'attribut `title`",
			table: { category: "slots" },
		},
		iconSlot: {
			control: "text",
			description: "Slot `icon` : nom d'une icône, à la place de celle de la variante",
			table: { category: "slots" },
		},
		title: { control: "text", description: "Titre du message.", table: { category: "attributes" } },
		variant: { control: "select", options: ["neutral", "brand", "success", "warning", "danger"] },
		icon: {
			control: "text",
			description: "Nom d'une icône pleine de Font Awesome Free. Par défaut, celle de la variante.",
			table: { category: "attributes" },
		},
		withoutIcon: { name: "without-icon", control: "boolean" },
		"without-icon": { table: { disable: true } },
	} as Meta<CalloutArguments>["argTypes"] & object,
	render: (args) =>
		html`<ads-callout variant=${args.variant} title=${args.title} icon=${args.icon} ?without-icon=${args.withoutIcon}
			>${args.titleSlot ? html`<h3 slot="title">${args.titleSlot}</h3>` : ""}${
				args.iconSlot ? html`<wa-icon slot="icon" name=${args.iconSlot}></wa-icon>` : ""
			}${args.message}</ads-callout
		>`,
};

export default meta;

export const Playground: StoryObj<CalloutArguments> = {};
