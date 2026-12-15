import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html } from "lit";

import "../tab-group/tab-group.js";
import type { AdsTabPanel } from "./tab-panel.js";

type TabPanelArguments = AdsTabPanel & { content: string };

const meta: Meta<TabPanelArguments> = {
	title: "Composants/ads-tab-panel",
	component: "ads-tab-panel",
	args: { content: "Charpente en chêne, 42 m².", name: "lignes" },
	argTypes: {
		content: { control: "text", description: "Slot par défaut : contenu", table: { category: "slots" } },
		name: { control: "select", options: ["lignes", "client"] },
	},
	render: (args) =>
		html`<ads-tab-group label="Devis">
			<ads-tab panel="lignes">Lignes</ads-tab>
			<ads-tab panel="client">Client</ads-tab>
			<ads-tab-panel name=${args.name}>${args.content}</ads-tab-panel>
		</ads-tab-group>`,
};

export default meta;

export const Playground: StoryObj<TabPanelArguments> = {};
