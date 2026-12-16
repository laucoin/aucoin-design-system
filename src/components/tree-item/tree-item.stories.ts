import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html } from "lit";

import "../tree/tree.js";
import "./tree-item.js";
import type { AdsTreeItem } from "./tree-item.js";

const meta: Meta<AdsTreeItem> = {
	title: "Composants/ads-tree-item",
	component: "ads-tree-item",
	args: { expanded: false, selected: false, disabled: false, lazy: true, lang: "fr" },
	argTypes: {
		expanded: { control: "boolean" },
		selected: { control: "boolean" },
		disabled: { control: "boolean" },
		lazy: { control: "boolean" },
		lang: { control: "inline-radio", options: ["fr", "en"] },
	},
	render: (args) =>
		html`<ads-tree label="Documents du chantier">
			<ads-tree-item
				?expanded=${args.expanded}
				?selected=${args.selected}
				?disabled=${args.disabled}
				?lazy=${args.lazy}
				lang=${args.lang}
				>Devis</ads-tree-item
			>
		</ads-tree>`,
};

export default meta;

export const Playground: StoryObj<AdsTreeItem> = {};
