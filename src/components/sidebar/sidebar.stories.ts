import "@awesome.me/webawesome/dist/components/icon/icon.js";
import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html } from "lit";
import { styleMap } from "lit/directives/style-map.js";

import "./sidebar.js";
import type { AdsSidebar } from "./sidebar.js";

type SidebarArguments = AdsSidebar & { width: string };

const meta: Meta<SidebarArguments> = {
	title: "Composants/ads-sidebar",
	component: "ads-sidebar",
	args: {
		label: "Rubriques",
		placement: "start",
		appearance: "soft",
		collapsed: false,
		breakpoint: 768,
		open: false,
		lang: "",
		width: "",
	},
	argTypes: {
		label: { control: "text" },
		placement: { control: "select", options: ["start", "end"] },
		appearance: { control: "select", options: ["soft", "solid"] },
		collapsed: { control: "boolean" },
		breakpoint: { control: "number" },
		open: {
			control: "boolean",
			description: "Panneau ouvert. Pour l'essayer sur un grand écran, donner à `breakpoint` une valeur plus grande.",
		},
		lang: { control: "select", options: ["", "fr", "en"] },
		width: {
			control: "text",
			name: "--ads-sidebar-width",
			description: "Largeur du menu et du panneau.",
			table: { category: "css custom properties" },
		},
	},
	render: (args) =>
		html`<ads-sidebar
			label=${args.label}
			placement=${args.placement}
			appearance=${args.appearance}
			?collapsed=${args.collapsed}
			breakpoint=${args.breakpoint}
			?open=${args.open}
			lang=${args.lang}
			style=${styleMap({ "--ads-sidebar-width": args.width || null })}
		>
			<wa-icon slot="header" name="hammer" label="Atelier"></wa-icon>
			<ads-nav-item href="#devis" current><wa-icon slot="icon" name="file-invoice"></wa-icon>Devis</ads-nav-item>
			<ads-nav-item href="#clients"><wa-icon slot="icon" name="users"></wa-icon>Clients</ads-nav-item>
			<ads-nav-group title="Chantiers" collapsible expanded>
				<ads-nav-item href="#lilas"><wa-icon slot="icon" name="house"></wa-icon>Rue des Lilas</ads-nav-item>
				<ads-nav-item href="#gare"><wa-icon slot="icon" name="building"></wa-icon>Place de la Gare</ads-nav-item>
			</ads-nav-group>
			<wa-icon slot="footer" name="circle-user" label="Mon compte"></wa-icon>
		</ads-sidebar>`,
};

export default meta;

export const Playground: StoryObj<SidebarArguments> = {};
