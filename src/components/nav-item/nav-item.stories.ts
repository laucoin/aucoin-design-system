import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html, nothing } from "lit";

import "@awesome.me/webawesome/dist/components/badge/badge.js";
import "@awesome.me/webawesome/dist/components/icon/icon.js";

import "./nav-item.js";
import type { AdsNavItem } from "./nav-item.js";

type NavItemArguments = AdsNavItem & { content: string; icon: string; badge: string };

const meta: Meta<NavItemArguments> = {
	title: "Composants/ads-nav-item",
	component: "ads-nav-item",
	args: {
		content: "Devis",
		href: "#devis",
		target: null,
		rel: null,
		current: false,
		disabled: false,
		collapsed: false,
		icon: "file-invoice",
		badge: "3",
	},
	argTypes: {
		content: { control: "text", description: "Slot par défaut : nom", table: { category: "slots" } },
		href: { control: "text" },
		target: { control: "select", options: [null, "_blank"] },
		rel: { control: "text" },
		current: { control: "boolean" },
		disabled: { control: "boolean" },
		collapsed: { control: "boolean" },
		icon: {
			control: "select",
			options: ["", "file-invoice", "house", "users"],
			description: "Slot icon",
			table: { category: "slots" },
		},
		badge: { control: "text", description: "Slot badge", table: { category: "slots" } },
	},
	render: (args) =>
		html`<ads-nav-item
			href=${args.href ?? nothing}
			target=${args.target ?? nothing}
			rel=${args.rel ?? nothing}
			?current=${args.current}
			?disabled=${args.disabled}
			?collapsed=${args.collapsed}
			>${args.icon ? html`<wa-icon slot="icon" name=${args.icon}></wa-icon>` : nothing}${args.content}${
				args.badge ? html`<wa-badge slot="badge">${args.badge}</wa-badge>` : nothing
			}</ads-nav-item
		>`,
};

export default meta;

export const Playground: StoryObj<NavItemArguments> = {};
