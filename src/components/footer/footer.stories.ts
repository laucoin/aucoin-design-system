import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html, nothing } from "lit";

import "./footer.js";
import type { AdsFooter } from "./footer.js";

type FooterArguments = AdsFooter & { brand: string; links: string[]; legal: string };

const meta: Meta<FooterArguments> = {
	title: "Composants/ads-footer",
	component: "ads-footer",
	args: { appearance: "soft", brand: "Atelier", links: ["Contact", "Aide"], legal: "Mentions légales" },
	argTypes: {
		appearance: { control: "select", options: ["soft", "solid"] },
		brand: { control: "text", description: "Slot brand", table: { category: "slots" } },
		links: { control: "object", description: "Slot par défaut", table: { category: "slots" } },
		legal: { control: "text", description: "Slot legal", table: { category: "slots" } },
	},
	render: (args) =>
		html`<ads-footer appearance=${args.appearance}>
			${args.brand ? html`<strong slot="brand">${args.brand}</strong>` : nothing}
			${args.links.map((link) => html`<a href="#lien">${link}</a>`)}
			${args.legal ? html`<a slot="legal" href="#mentions">${args.legal}</a>` : nothing}
		</ads-footer>`,
};

export default meta;

export const Playground: StoryObj<FooterArguments> = {};
