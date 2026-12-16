import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html } from "lit";

import "../button/button.js";
import "../icon-button/icon-button.js";
import "./card.js";
import type { AdsCard } from "./card.js";

/** Image dessinée sur place : la story ne charge rien d'ailleurs. */
const drawing = `data:image/svg+xml,${encodeURIComponent(
	'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 400" width="800" height="400"><rect width="800" height="400" fill="lightblue"/><path d="M100 400V200L400 60l300 140v200z" fill="brown"/></svg>',
)}`;

interface CardArguments {
	appearance: AdsCard["appearance"];
	orientation: AdsCard["orientation"];
	media: boolean;
	header: string;
	headerActions: boolean;
	text: string;
	footer: string;
	footerActions: string;
}

const meta: Meta<CardArguments> = {
	title: "Composants/ads-card",
	component: "ads-card",
	args: {
		appearance: "outlined",
		orientation: "vertical",
		media: true,
		header: "Chantier du port",
		headerActions: true,
		text: "Trois pièces à peindre, deux fenêtres à changer. Début des travaux en mars.",
		footer: "Modifié hier",
		footerActions: "Ouvrir le devis",
	},
	argTypes: {
		appearance: { control: "inline-radio", options: ["outlined", "soft", "text"] },
		orientation: { control: "inline-radio", options: ["vertical", "horizontal"] },
		media: { control: "boolean", description: "Slot `media` : une image", table: { category: "slots" } },
		header: { control: "text", description: "Slot `header`", table: { category: "slots" } },
		headerActions: { control: "boolean", description: "Slot `header-actions`", table: { category: "slots" } },
		text: { control: "text", description: "Slot par défaut : contenu", table: { category: "slots" } },
		footer: { control: "text", description: "Slot `footer`", table: { category: "slots" } },
		footerActions: { control: "text", description: "Slot `footer-actions`", table: { category: "slots" } },
	},
	render: (args) =>
		html`<ads-card appearance=${args.appearance} orientation=${args.orientation} style="max-width: 40rem">
			${args.media ? html`<img slot="media" src=${drawing} alt="Maison aux murs rouges" />` : ""}
			${args.header ? html`<h3 slot="header">${args.header}</h3>` : ""}
			${
				args.headerActions
					? html`<ads-icon-button slot="header-actions" icon="pen" label="Modifier le chantier"></ads-icon-button>`
					: ""
			}
			${args.text} ${args.footer ? html`<span slot="footer">${args.footer}</span>` : ""}
			${
				args.footerActions
					? html`<ads-button slot="footer-actions" variant="brand">${args.footerActions}</ads-button>`
					: ""
			}
		</ads-card>`,
};

export default meta;

export const Playground: StoryObj<CardArguments> = {};
