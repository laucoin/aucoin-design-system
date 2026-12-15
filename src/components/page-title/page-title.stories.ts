import "@awesome.me/webawesome/dist/components/button/button.js";
import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html, nothing } from "lit";

import "./page-title.js";
import type { AdsPageTitle } from "./page-title.js";

type PageTitleArguments = AdsPageTitle & { titleSlot: string; hasActions: boolean };

const meta: Meta<PageTitleArguments> = {
	title: "Composants/ads-page-title",
	component: "ads-page-title",
	args: {
		title: "Rue des Lilas",
		level: 1,
		eyebrow: "Chantier",
		lede: "Rénovation de la cuisine, du 3 au 21 mars.",
		withBack: true,
		backLabel: "",
		lang: "",
		titleSlot: "",
		hasActions: true,
	},
	argTypes: {
		title: { control: "text" },
		level: { control: { type: "number", min: 1, max: 6 } },
		eyebrow: { control: "text" },
		lede: { control: "text" },
		withBack: { control: "boolean" },
		backLabel: { control: "text" },
		lang: { control: "select", options: ["", "fr", "en"] },
		titleSlot: { control: "text", name: "title", description: "Slot title", table: { category: "slots" } },
		hasActions: { control: "boolean", name: "actions", description: "Slot actions", table: { category: "slots" } },
	},
	render: (args) =>
		html`<ads-page-title
			title=${args.title}
			level=${args.level}
			eyebrow=${args.eyebrow}
			lede=${args.lede}
			?with-back=${args.withBack}
			back-label=${args.backLabel}
			lang=${args.lang}
		>
			${args.titleSlot ? html`<em slot="title">${args.titleSlot}</em>` : nothing}
			${
				args.hasActions
					? html`<wa-button slot="actions" variant="neutral">Archiver</wa-button>
							<wa-button slot="actions" variant="brand">Modifier</wa-button>`
					: nothing
			}
		</ads-page-title>`,
};

export default meta;

export const Playground: StoryObj<PageTitleArguments> = {};
