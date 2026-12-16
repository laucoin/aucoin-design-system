import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html } from "lit";

import "./tree.js";
import type { AdsTree } from "./tree.js";

const meta: Meta<AdsTree> = {
	title: "Composants/ads-tree",
	component: "ads-tree",
	args: { label: "Documents du chantier", selection: "single", lang: "fr" },
	argTypes: {
		label: { control: "text" },
		selection: { control: "inline-radio", options: ["single", "multiple", "leaf"] },
		lang: { control: "inline-radio", options: ["fr", "en"] },
	},
	render: (args) =>
		html`<ads-tree label=${args.label} selection=${args.selection} lang=${args.lang}>
			<ads-tree-item expanded
				>Devis
				<ads-tree-item>Cuisine</ads-tree-item>
				<ads-tree-item>Salle de bain</ads-tree-item>
			</ads-tree-item>
			<ads-tree-item
				>Factures
				<ads-tree-item>Mars</ads-tree-item>
			</ads-tree-item>
			<ads-tree-item disabled>Archives</ads-tree-item>
		</ads-tree>`,
};

export default meta;

export const Playground: StoryObj<AdsTree> = {};
