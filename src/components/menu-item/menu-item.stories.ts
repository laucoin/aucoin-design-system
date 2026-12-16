import "@awesome.me/webawesome/dist/components/button/button.js";
import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html, nothing } from "lit";

import "../menu/menu.js";
import type { AdsMenuItem } from "./menu-item.js";

type MenuItemArguments = AdsMenuItem & { content: string; icon: string; details: string; submenu: string };

const meta: Meta<MenuItemArguments> = {
	title: "Composants/ads-menu-item",
	component: "ads-menu-item",
	parameters: { docs: { story: { height: "240px" } } },
	args: {
		content: "Dupliquer",
		details: "⌘D",
		submenu: "",
		value: "duplicate",
		variant: "neutral",
		type: "normal",
		checked: false,
		disabled: false,
		href: "",
		target: "",
		rel: "",
	},
	argTypes: {
		content: { control: "text", description: "Slot par défaut : texte", table: { category: "slots" } },
		icon: {
			control: "select",
			options: ["Aucune", "Copier", "Corbeille"],
			mapping: {
				Aucune: nothing,
				Copier: html`<wa-icon slot="icon" name="copy"></wa-icon>`,
				Corbeille: html`<wa-icon slot="icon" name="trash"></wa-icon>`,
			},
			description: "Slot icon",
			table: { category: "slots" },
		},
		details: { control: "text", description: "Slot details", table: { category: "slots" } },
		submenu: { control: "text", description: "Slot submenu : une action", table: { category: "slots" } },
		value: { control: "text" },
		variant: { control: "select", options: ["neutral", "danger"] },
		type: { control: "select", options: ["normal", "checkbox"] },
		checked: { control: "boolean" },
		disabled: { control: "boolean" },
		href: { control: "text" },
		target: { control: "select", options: ["", "_blank", "_self"] },
		rel: { control: "text" },
	},
	render: (args) =>
		html`<ads-menu open>
			<wa-button slot="trigger">Actions</wa-button>
			<ads-menu-item
				value=${args.value ?? nothing}
				variant=${args.variant}
				type=${args.type}
				?checked=${args.checked}
				?disabled=${args.disabled}
				href=${args.href ?? nothing}
				target=${args.target ?? nothing}
				rel=${args.rel ?? nothing}
				>${args.icon}${args.content}${
					args.details ? html`<span slot="details">${args.details}</span>` : nothing
				}${args.submenu ? html`<ads-menu-item slot="submenu">${args.submenu}</ads-menu-item>` : nothing}</ads-menu-item
			>
		</ads-menu>`,
};

export default meta;

export const Playground: StoryObj<MenuItemArguments> = {
	args: { icon: "Copier" },
	// Contraste mesuré une fois le menu affiché
	play: async () => {
		await new Promise((resolve) => requestAnimationFrame(resolve));
		await Promise.all(document.getAnimations().map((animation) => animation.finished));
	},
};
