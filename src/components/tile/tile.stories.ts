import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html, nothing } from "lit";

import "../badge/badge.js";
import "../icon/icon.js";
import "./tile.js";
import type { AdsTile } from "./tile.js";

type TileArguments = AdsTile & { description: string; titleSlot: string; icon: string; badge: string };

const meta: Meta<TileArguments> = {
	title: "Composants/ads-tile",
	component: "ads-tile",
	args: {
		title: "Devis",
		href: "#devis",
		target: null,
		rel: null,
		disabled: false,
		description: "Créer et suivre vos devis",
		titleSlot: "",
		icon: "file-lines",
		badge: "3 à relire",
	},
	argTypes: {
		title: { control: "text" },
		href: { control: "select", options: ["#devis", null] },
		target: { control: "select", options: [null, "_blank"] },
		rel: { control: "text" },
		disabled: { control: "boolean" },
		description: { control: "text", description: "Slot par défaut", table: { category: "slots" } },
		titleSlot: { control: "text", description: "Slot `title`", table: { category: "slots" } },
		icon: { control: "text", description: "Slot `icon` : nom d'une icône", table: { category: "slots" } },
		badge: { control: "text", description: "Slot `badge`", table: { category: "slots" } },
	},
	render: (args) =>
		html`<ads-tile
			title=${args.title}
			href=${args.href ?? nothing}
			target=${args.target ?? nothing}
			rel=${args.rel ?? nothing}
			?disabled=${args.disabled}
			style="max-width: 24rem"
			>${args.titleSlot ? html`<span slot="title">${args.titleSlot}</span>` : ""}${
				args.icon ? html`<ads-icon slot="icon" name=${args.icon}></ads-icon>` : ""
			}${args.description}${args.badge ? html`<ads-badge slot="badge">${args.badge}</ads-badge>` : ""}</ads-tile
		>`,
};

export default meta;

export const Playground: StoryObj<TileArguments> = {};
