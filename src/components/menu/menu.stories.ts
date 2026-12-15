import "@awesome.me/webawesome/dist/components/button/button.js";
import "@awesome.me/webawesome/dist/components/divider/divider.js";
import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html } from "lit";

import "./menu.js";
import type { AdsMenu } from "./menu.js";

type MenuArguments = AdsMenu & { trigger: string; content: string };

const meta: Meta<MenuArguments> = {
	title: "Composants/ads-menu",
	component: "ads-menu",
	parameters: { docs: { story: { height: "320px" } } },
	args: {
		trigger: "Actions du devis",
		content: "Dupliquer",
		open: false,
		placement: "bottom-start",
		size: "medium",
	},
	argTypes: {
		trigger: { control: "text", description: "Slot trigger : le bouton", table: { category: "slots" } },
		content: {
			control: "text",
			description: "Slot par défaut : texte de la première action",
			table: { category: "slots" },
		},
		open: { control: "boolean" },
		placement: {
			control: "select",
			options: [
				"bottom-start",
				"bottom",
				"bottom-end",
				"top-start",
				"top",
				"top-end",
				"right-start",
				"right",
				"right-end",
				"left-start",
				"left",
				"left-end",
			],
		},
		size: { control: "select", options: ["small", "medium", "large"] },
	},
	render: (args) =>
		html`<ads-menu ?open=${args.open} placement=${args.placement} size=${args.size}>
			<wa-button slot="trigger">${args.trigger}</wa-button>
			<ads-menu-item value="duplicate">${args.content}</ads-menu-item>
			<ads-menu-item value="pdf" href="#devis" target="_blank">Ouvrir le PDF</ads-menu-item>
			<ads-menu-item value="archive" disabled>Archiver</ads-menu-item>
			<ads-menu-item value="follow" type="checkbox" checked>Suivre</ads-menu-item>
			<ads-menu-item
				>Envoyer
				<ads-menu-item slot="submenu" value="client">Au client</ads-menu-item>
				<ads-menu-item slot="submenu" value="accountant">Au comptable</ads-menu-item>
			</ads-menu-item>
			<wa-divider></wa-divider>
			<ads-menu-item value="delete" variant="danger">Supprimer le devis</ads-menu-item>
		</ads-menu>`,
};

export default meta;

export const Playground: StoryObj<MenuArguments> = {};
