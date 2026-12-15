import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html, nothing } from "lit";

import "../nav-item/nav-item.js";
import "./nav-group.js";
import type { AdsNavGroup } from "./nav-group.js";

type NavGroupArguments = AdsNavGroup & { titleSlot: string };

const meta: Meta<NavGroupArguments> = {
	title: "Composants/ads-nav-group",
	component: "ads-nav-group",
	args: { title: "Chantiers", collapsible: true, expanded: true, titleSlot: "" },
	argTypes: {
		title: { control: "text" },
		collapsible: { control: "boolean" },
		expanded: { control: "boolean" },
		titleSlot: { control: "text", name: "title", description: "Slot title", table: { category: "slots" } },
	},
	render: (args) =>
		html`<ads-nav-group title=${args.title} ?collapsible=${args.collapsible} ?expanded=${args.expanded}>
			${args.titleSlot ? html`<em slot="title">${args.titleSlot}</em>` : nothing}
			<ads-nav-item href="#lilas" current>Rue des Lilas</ads-nav-item>
			<ads-nav-item href="#gare">Place de la Gare</ads-nav-item>
		</ads-nav-group>`,
};

export default meta;

export const Playground: StoryObj<NavGroupArguments> = {};
