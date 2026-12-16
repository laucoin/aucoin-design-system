import "@awesome.me/webawesome/dist/components/icon/icon.js";
import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html } from "lit";
import { ifDefined } from "lit/directives/if-defined.js";
import { keyed } from "lit/directives/keyed.js";

import "../toast/toast.js";
import "./toast-item.js";
import type { AdsToastItem } from "./toast-item.js";

type ToastItemArguments = AdsToastItem & { message: string; titleSlot: string; iconSlot: string };

const meta: Meta<ToastItemArguments> = {
	title: "Composants/ads-toast-item",
	component: "ads-toast-item",
	args: {
		message: "Le devis est parti chez Mme Durand.",
		titleSlot: "",
		iconSlot: "",
		title: "Devis envoyé",
		variant: "success",
		duration: 0,
		withoutIcon: false,
	},
	argTypes: {
		message: { control: "text", description: "Slot par défaut : message court", table: { category: "slots" } },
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
		title: { control: "text", description: "Titre de la notification.", table: { category: "attributes" } },
		variant: { control: "select", options: ["neutral", "brand", "success", "warning", "danger"] },
		duration: { control: { type: "number", min: 0, step: 1000 } },
		withoutIcon: { name: "without-icon", control: "boolean" },
		"without-icon": { table: { disable: true } },
		closeLabel: { name: "close-label", control: "text" },
		"close-label": { table: { disable: true } },
		lang: { control: "inline-radio", options: ["fr", "en"] },
	} as Meta<ToastItemArguments>["argTypes"] & object,
	// Une notification fermée ne se réaffiche pas : chaque réglage en ajoute une autre
	render: (args) =>
		html`${keyed(
			{},
			html`<ads-toast
				><ads-toast-item
					variant=${args.variant}
					title=${args.title}
					duration=${args.duration}
					?without-icon=${args.withoutIcon}
					close-label=${ifDefined(args.closeLabel)}
					lang=${ifDefined(args.lang)}
					>${args.titleSlot ? html`<span slot="title">${args.titleSlot}</span>` : ""}${
						args.iconSlot ? html`<wa-icon slot="icon" name=${args.iconSlot}></wa-icon>` : ""
					}${args.message}</ads-toast-item
				></ads-toast
			>`,
		)}`,
};

export default meta;

export const Playground: StoryObj<ToastItemArguments> = {
	// axe mesure le contraste une fois l'apparition finie
	play: async () => {
		await Promise.all(document.getAnimations().map((animation) => animation.finished));
	},
};
