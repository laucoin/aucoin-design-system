import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html, nothing } from "lit";

import "../breadcrumb/breadcrumb.js";
import "./breadcrumb-item.js";
import type { AdsBreadcrumbItem } from "./breadcrumb-item.js";

type BreadcrumbItemArguments = Pick<AdsBreadcrumbItem, "current"> &
	Record<"href" | "target" | "rel" | "content" | "start" | "end", string>;

const meta: Meta<BreadcrumbItemArguments> = {
	title: "Composants/ads-breadcrumb-item",
	component: "ads-breadcrumb-item",
	args: { content: "Chantiers", href: "#chantiers", target: "", rel: "", current: false, start: "", end: "" },
	argTypes: {
		content: { control: "text", description: "Slot par défaut : nom", table: { category: "slots" } },
		href: { control: "text" },
		target: { control: "select", options: ["", "_blank"] },
		rel: { control: "text" },
		current: { control: "boolean" },
		start: { control: "text", description: "Slot start", table: { category: "slots" } },
		end: { control: "text", description: "Slot end", table: { category: "slots" } },
	},
	render: (args) =>
		html`<ads-breadcrumb>
			<ads-breadcrumb-item
				href=${args.href || nothing}
				target=${args.target || nothing}
				rel=${args.rel || nothing}
				?current=${args.current}
				>${args.start ? html`<span slot="start">${args.start}</span>` : nothing}${args.content}${
					args.end ? html`<span slot="end">${args.end}</span>` : nothing
				}</ads-breadcrumb-item
			>
			<ads-breadcrumb-item>Devis de charpente</ads-breadcrumb-item>
		</ads-breadcrumb>`,
};

export default meta;

export const Playground: StoryObj<BreadcrumbItemArguments> = {};
