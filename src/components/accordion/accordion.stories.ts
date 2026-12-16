import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html } from "lit";

import "../accordion-item/accordion-item.js";
import "./accordion.js";
import type { AdsAccordion } from "./accordion.js";

const meta: Meta<AdsAccordion> = {
	title: "Composants/ads-accordion",
	component: "ads-accordion",
	args: { mode: "multiple", headingLevel: 3, appearance: "outlined", iconPlacement: "end" },
	argTypes: {
		mode: { control: "inline-radio", options: ["multiple", "single", "single-collapsible"] },
		headingLevel: { control: { type: "number", min: 1, max: 6 } },
		appearance: { control: "inline-radio", options: ["outlined", "soft", "text"] },
		iconPlacement: { control: "inline-radio", options: ["end", "start"] },
	},
	render: (args) =>
		html`<ads-accordion
			mode=${args.mode}
			heading-level=${args.headingLevel}
			appearance=${args.appearance}
			icon-placement=${args.iconPlacement}
		>
			<ads-accordion-item title="Combien coûte un devis ?" expanded
				>Le devis est gratuit, sous 48 heures.</ads-accordion-item
			>
			<ads-accordion-item title="Quelle garantie ?">Les travaux ont une garantie de dix ans.</ads-accordion-item>
			<ads-accordion-item title="Quand commencez-vous ?">Deux semaines après la signature.</ads-accordion-item>
		</ads-accordion>`,
};

export default meta;

export const Playground: StoryObj<AdsAccordion> = {};
