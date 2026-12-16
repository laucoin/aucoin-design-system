import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html } from "lit";

import "../badge/badge.js";
import "./list.js";
import type { AdsList } from "./list.js";

const meta: Meta<AdsList> = {
	title: "Composants/ads-list",
	component: "ads-list",
	args: { label: "Chantiers", appearance: "outlined" },
	argTypes: {
		label: { control: "text" },
		appearance: { control: "inline-radio", options: ["outlined", "soft", "text"] },
	},
	render: (args) =>
		html`<ads-list label=${args.label} appearance=${args.appearance}>
			<ads-list-item href="#lilas"
				>Rue des Lilas<span slot="description">Rénovation de la toiture</span
				><ads-badge slot="end" variant="success">En cours</ads-badge></ads-list-item
			>
			<ads-list-item href="#roses"
				>Allée des Roses<span slot="description">Isolation</span
				><ads-badge slot="end" variant="warning">En attente</ads-badge></ads-list-item
			>
			<ads-list-item href="#tilleuls" disabled>Place des Tilleuls<span slot="description">Archivé</span></ads-list-item>
		</ads-list>`,
};

export default meta;

export const Playground: StoryObj<AdsList> = {};
