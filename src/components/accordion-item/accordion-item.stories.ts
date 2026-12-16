import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html } from "lit";

import "../accordion/accordion.js";
import "./accordion-item.js";
import type { AdsAccordionItem } from "./accordion-item.js";

const meta: Meta<AdsAccordionItem> = {
	title: "Composants/ads-accordion-item",
	component: "ads-accordion-item",
	args: { title: "Quelle garantie ?", expanded: false, disabled: false },
	argTypes: {
		title: { control: "text" },
		expanded: { control: "boolean" },
		disabled: { control: "boolean" },
	},
	render: (args) =>
		html`<ads-accordion>
			<ads-accordion-item title=${args.title} ?expanded=${args.expanded} ?disabled=${args.disabled}>
				Les travaux ont une garantie de dix ans.
			</ads-accordion-item>
		</ads-accordion>`,
};

export default meta;

export const Playground: StoryObj<AdsAccordionItem> = {};
