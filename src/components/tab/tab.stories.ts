import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html } from "lit";

import "../tab-group/tab-group.js";
import type { AdsTab } from "./tab.js";

type TabArguments = AdsTab & { content: string };

const meta: Meta<TabArguments> = {
	title: "Composants/ads-tab",
	component: "ads-tab",
	args: { content: "Client", panel: "client", disabled: false },
	argTypes: {
		content: { control: "text", description: "Slot par défaut : nom", table: { category: "slots" } },
		panel: { control: "select", options: ["client", "photos"] },
		disabled: { control: "boolean" },
	},
	render: (args) =>
		html`<ads-tab-group label="Devis">
			<ads-tab panel="lignes">Lignes</ads-tab>
			<ads-tab panel=${args.panel} ?disabled=${args.disabled}>${args.content}</ads-tab>
			<ads-tab-panel name="lignes">Charpente en chêne, 42 m².</ads-tab-panel>
			<ads-tab-panel name="client">Mme Lilas, 12 rue des Acacias.</ads-tab-panel>
			<ads-tab-panel name="photos">Trois photos de la toiture.</ads-tab-panel>
		</ads-tab-group>`,
};

export default meta;

export const Playground: StoryObj<TabArguments> = {};
