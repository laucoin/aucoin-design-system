import "@awesome.me/webawesome/dist/components/button/button.js";
import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html, nothing } from "lit";
import { ifDefined } from "lit/directives/if-defined.js";

import "./dialog.js";
import type { AdsDialog } from "./dialog.js";

type DialogArguments = AdsDialog & {
	content: string;
	titleSlot: string;
	headerActions: string;
	footer: string;
	"--ads-dialog-width": string;
};

function closestDialog(event: Event): AdsDialog | null | undefined {
	return (event.target as Element).closest("div")?.querySelector("ads-dialog");
}

function openDialog(event: Event): void {
	const dialog = closestDialog(event);
	if (dialog) dialog.open = true;
}

function closeDialog(event: Event): void {
	const dialog = closestDialog(event);
	if (dialog) dialog.open = false;
}

const meta: Meta<DialogArguments> = {
	title: "Composants/ads-dialog",
	component: "ads-dialog",
	args: {
		content: "Le client ne pourra plus l'accepter. Cette action est définitive.",
		titleSlot: "",
		headerActions: "",
		footer: "Supprimer le devis",
		open: false,
		title: "Supprimer ce devis ?",
		lightDismiss: false,
		"--ads-dialog-width": "",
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
		footer: { control: "text", description: "Slot `footer` : bouton de réponse", table: { category: "slots" } },
		open: { control: "boolean" },
		title: { control: "text", description: "Titre de la fenêtre.", table: { category: "attributes" } },
		lightDismiss: { name: "light-dismiss", control: "boolean" },
		"light-dismiss": { table: { disable: true } },
		closeLabel: { name: "close-label", control: "text" },
		"close-label": { table: { disable: true } },
		lang: { control: "inline-radio", options: ["fr", "en"] },
		"--ads-dialog-width": { control: "text" },
	} as Meta<DialogArguments>["argTypes"] & object,
	render: (args) =>
		html`<div>
			<wa-button @click=${openDialog}>Supprimer</wa-button>
			<ads-dialog
				?open=${args.open}
				title=${args.title}
				?light-dismiss=${args.lightDismiss}
				close-label=${ifDefined(args.closeLabel)}
				lang=${ifDefined(args.lang)}
				style=${args["--ads-dialog-width"] ? `--ads-dialog-width: ${args["--ads-dialog-width"]}` : nothing}
				>${args.titleSlot ? html`<span slot="title">${args.titleSlot}</span>` : nothing}
				${
					args.headerActions
						? html`<wa-button slot="header-actions" appearance="plain">${args.headerActions}</wa-button>`
						: nothing
				}
				${args.content}
				${
					args.footer
						? html`<wa-button slot="footer" variant="danger" @click=${closeDialog}>${args.footer}</wa-button>`
						: nothing
				}
			</ads-dialog>
		</div>`,
};

export default meta;

export const Playground: StoryObj<DialogArguments> = {};
