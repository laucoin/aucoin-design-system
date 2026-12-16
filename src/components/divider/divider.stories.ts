import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html, nothing } from "lit";

import "./divider.js";
import type { AdsDivider } from "./divider.js";

interface DividerArguments {
	orientation: AdsDivider["orientation"];
	text: string;
}

const meta: Meta<DividerArguments> = {
	title: "Composants/ads-divider",
	component: "ads-divider",
	args: { orientation: "horizontal", text: "" },
	argTypes: {
		orientation: { control: "inline-radio", options: ["horizontal", "vertical"] },
		text: { control: "text", name: "Texte", table: { category: "slots" } },
	},
	render: ({ orientation, text }) =>
		html`<div style=${orientation === "vertical" ? "display: flex" : nothing}>
			<p>Devis en cours</p>
			<ads-divider orientation=${orientation}>${text || nothing}</ads-divider>
			<p>Devis signés</p>
		</div>`,
};

export default meta;

export const Playground: StoryObj<DividerArguments> = {};
