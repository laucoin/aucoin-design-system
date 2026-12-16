import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html, nothing } from "lit";

import "../badge/badge.js";
import "../icon/icon.js";
import "../icon-button/icon-button.js";
import "../list/list.js";
import type { AdsListItem } from "./list-item.js";

type ListItemArguments = AdsListItem & {
	content: string;
	description: string;
	start: string;
	end: string;
	withActions: boolean;
};

const meta: Meta<ListItemArguments> = {
	title: "Composants/ads-list-item",
	component: "ads-list-item",
	args: {
		href: "#lilas",
		target: null,
		rel: null,
		disabled: false,
		size: "medium",
		content: "Rue des Lilas",
		description: "Rénovation de la toiture, 3 ouvriers",
		start: "house",
		end: "En cours",
		withActions: true,
	},
	argTypes: {
		href: { control: "select", options: ["#lilas", null] },
		target: { control: "select", options: [null, "_blank"] },
		rel: { control: "text" },
		disabled: { control: "boolean" },
		size: { control: "inline-radio", options: ["small", "medium"] },
		content: { control: "text", description: "Slot par défaut : titre", table: { category: "slots" } },
		description: { control: "text", description: "Slot `description`", table: { category: "slots" } },
		start: { control: "text", description: "Slot `start` : nom d'une icône", table: { category: "slots" } },
		end: { control: "text", description: "Slot `end` : état", table: { category: "slots" } },
		withActions: { control: "boolean", description: "Slot `actions`", table: { category: "slots" } },
	},
	render: (args) =>
		html`<ads-list label="Chantiers">
			<ads-list-item
				href=${args.href ?? nothing}
				target=${args.target ?? nothing}
				rel=${args.rel ?? nothing}
				?disabled=${args.disabled}
				size=${args.size}
				>${args.start ? html`<ads-icon slot="start" name=${args.start}></ads-icon>` : ""}${args.content}${
					args.description ? html`<span slot="description">${args.description}</span>` : ""
				}${args.end ? html`<ads-badge slot="end" variant="success">${args.end}</ads-badge>` : ""}${
					args.withActions ? actions : ""
				}</ads-list-item
			>
		</ads-list>`,
};

const actions = html`<ads-icon-button slot="actions" icon="pen" label="Modifier Rue des Lilas"></ads-icon-button>
	<ads-icon-button slot="actions" icon="trash" label="Supprimer Rue des Lilas"></ads-icon-button>`;

export default meta;

export const Playground: StoryObj<ListItemArguments> = {};
