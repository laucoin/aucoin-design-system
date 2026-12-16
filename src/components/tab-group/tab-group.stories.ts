import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html } from "lit";

import "./tab-group.js";
import type { AdsTabGroup } from "./tab-group.js";

const meta: Meta<AdsTabGroup> = {
	title: "Composants/ads-tab-group",
	component: "ads-tab-group",
	args: { active: "lignes", placement: "top", activation: "auto", label: "Devis", lang: "" },
	argTypes: {
		active: { control: "select", options: ["lignes", "client", "photos"] },
		placement: { control: "select", options: ["top", "bottom", "start", "end"] },
		activation: { control: "select", options: ["auto", "manual"] },
		label: { control: "text" },
		lang: { control: "select", options: ["", "fr", "en"] },
	},
	render: (args) =>
		html`<ads-tab-group
			active=${args.active}
			placement=${args.placement}
			activation=${args.activation}
			label=${args.label}
			lang=${args.lang}
		>
			<ads-tab panel="lignes">Lignes</ads-tab>
			<ads-tab panel="client">Client</ads-tab>
			<ads-tab panel="factures" disabled>Factures</ads-tab>
			<ads-tab panel="photos">Photos</ads-tab>
			<ads-tab-panel name="lignes">Charpente en chêne, 42 m².</ads-tab-panel>
			<ads-tab-panel name="client">Mme Lilas, 12 rue des Acacias.</ads-tab-panel>
			<ads-tab-panel name="factures">Aucune facture.</ads-tab-panel>
			<ads-tab-panel name="photos">Trois photos de la toiture.</ads-tab-panel>
		</ads-tab-group>`,
};

export default meta;

export const Playground: StoryObj<AdsTabGroup> = {};
