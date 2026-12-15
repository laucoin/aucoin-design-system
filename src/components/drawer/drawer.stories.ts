import "@awesome.me/webawesome/dist/components/button/button.js";
import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html, nothing } from "lit";
import { ifDefined } from "lit/directives/if-defined.js";

import "./drawer.js";
import type { AdsDrawer } from "./drawer.js";

type DrawerArguments = AdsDrawer & {
	content: string;
	titleSlot: string;
	headerActions: string;
	footer: string;
	"--ads-drawer-size": string;
};

function closestDrawer(event: Event): AdsDrawer | null | undefined {
	return (event.target as Element).closest("div")?.querySelector("ads-drawer");
}

function openDrawer(event: Event): void {
	const drawer = closestDrawer(event);
	if (drawer) drawer.open = true;
}

function closeDrawer(event: Event): void {
	const drawer = closestDrawer(event);
	if (drawer) drawer.open = false;
}

const meta: Meta<DrawerArguments> = {
	title: "Composants/ads-drawer",
	component: "ads-drawer",
	args: {
		content: "Chauffe-eau 200 L, pose comprise. Envoyé le 12 mars, accepté le 15.",
		titleSlot: "",
		headerActions: "",
		footer: "Modifier le devis",
		open: false,
		title: "Devis de Mme Durand",
		placement: "end",
		lightDismiss: false,
		"--ads-drawer-size": "",
	},
	argTypes: {
		content: { control: "text", description: "Slot par défaut : contenu", table: { category: "slots" } },
		titleSlot: {
			control: "text",
			description: "Slot `title` : remplace l'attribut `title`",
			table: { category: "slots" },
		},
		headerActions: {
			control: "text",
			description: "Slot `header-actions` : un bouton avant la croix",
			table: { category: "slots" },
		},
		"header-actions": { table: { disable: true } },
		footer: { control: "text", description: "Slot `footer` : bouton d'action", table: { category: "slots" } },
		open: { control: "boolean" },
		title: { control: "text", description: "Titre du panneau.", table: { category: "attributes" } },
		placement: { control: "select", options: ["end", "start", "top", "bottom"] },
		lightDismiss: { name: "light-dismiss", control: "boolean" },
		"light-dismiss": { table: { disable: true } },
		closeLabel: { name: "close-label", control: "text" },
		"close-label": { table: { disable: true } },
		lang: { control: "inline-radio", options: ["fr", "en"] },
		"--ads-drawer-size": { control: "text" },
	} as Meta<DrawerArguments>["argTypes"] & object,
	render: (args) =>
		html`<div>
			<wa-button @click=${openDrawer}>Voir le devis</wa-button>
			<ads-drawer
				?open=${args.open}
				title=${args.title}
				placement=${args.placement}
				?light-dismiss=${args.lightDismiss}
				close-label=${ifDefined(args.closeLabel)}
				lang=${ifDefined(args.lang)}
				style=${args["--ads-drawer-size"] ? `--ads-drawer-size: ${args["--ads-drawer-size"]}` : nothing}
				>${args.titleSlot ? html`<span slot="title">${args.titleSlot}</span>` : nothing}
				${
					args.headerActions
						? html`<wa-button slot="header-actions" appearance="plain">${args.headerActions}</wa-button>`
						: nothing
				}
				${args.content}
				${
					args.footer
						? html`<wa-button slot="footer" variant="brand" @click=${closeDrawer}>${args.footer}</wa-button>`
						: nothing
				}
			</ads-drawer>
		</div>`,
};

export default meta;

export const Playground: StoryObj<DrawerArguments> = {};
