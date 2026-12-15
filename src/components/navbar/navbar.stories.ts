import "@awesome.me/webawesome/dist/components/button/button.js";
import "@awesome.me/webawesome/dist/components/icon/icon.js";
import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html } from "lit";

import "./navbar.js";
import type { AdsNavbar } from "./navbar.js";

const meta: Meta<AdsNavbar> = {
	title: "Composants/ads-navbar",
	component: "ads-navbar",
	args: { label: "", subnavLabel: "", moreLabel: "", appearance: "solid", lang: "" },
	argTypes: {
		label: { control: "text" },
		subnavLabel: { control: "text" },
		moreLabel: { control: "text" },
		appearance: { control: "select", options: ["solid", "soft"] },
		lang: { control: "select", options: ["", "fr", "en"] },
	},
	render: (args) =>
		html`<ads-navbar
			label=${args.label}
			subnav-label=${args.subnavLabel}
			more-label=${args.moreLabel}
			appearance=${args.appearance}
			lang=${args.lang}
		>
			<strong slot="brand">Atelier</strong>
			<span slot="context">Rue des Lilas</span>
			<ads-nav-item href="#devis" current>Devis</ads-nav-item>
			<ads-nav-item href="#clients">Clients</ads-nav-item>
			<ads-nav-item href="#chantiers">Chantiers</ads-nav-item>
			<ads-nav-item slot="end" href="#aide">Aide</ads-nav-item>
			<wa-button slot="actions" appearance="filled" variant="neutral">
				<wa-icon name="circle-user" label="Mon compte"></wa-icon>
			</wa-button>
			<ads-nav-item slot="subnav" href="#en-cours" current>En cours</ads-nav-item>
			<ads-nav-item slot="subnav" href="#signes">Signés</ads-nav-item>
		</ads-navbar>`,
};

export default meta;

export const Playground: StoryObj<AdsNavbar> = {};
