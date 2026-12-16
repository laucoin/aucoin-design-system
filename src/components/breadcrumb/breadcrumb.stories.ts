import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html, nothing } from "lit";

import "../breadcrumb-item/breadcrumb-item.js";
import "./breadcrumb.js";
import type { AdsBreadcrumb } from "./breadcrumb.js";

type BreadcrumbArguments = AdsBreadcrumb & { separator: string };

const meta: Meta<BreadcrumbArguments> = {
	title: "Composants/ads-breadcrumb",
	component: "ads-breadcrumb",
	args: { label: "", lang: "", separator: "" },
	argTypes: {
		label: { control: "text" },
		lang: { control: "select", options: ["", "fr", "en"] },
		separator: { control: "text", description: "Slot separator", table: { category: "slots" } },
	},
	render: (args) =>
		html`<ads-breadcrumb label=${args.label} lang=${args.lang}>
			${args.separator ? html`<span slot="separator">${args.separator}</span>` : nothing}
			<ads-breadcrumb-item href="#chantiers">Chantiers</ads-breadcrumb-item>
			<ads-breadcrumb-item href="#rue-des-lilas">Rue des Lilas</ads-breadcrumb-item>
			<ads-breadcrumb-item current>Devis de charpente</ads-breadcrumb-item>
		</ads-breadcrumb>`,
};

export default meta;

export const Playground: StoryObj<BreadcrumbArguments> = {};
