import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html } from "lit";

import "../table-cell/table-cell.js";
import "../table-row/table-row.js";
import "./table.js";
import type { AdsTable } from "./table.js";

const expenses = [
	{ name: "Peinture", amounts: ["1 200", "450", "980"] },
	{ name: "Plomberie", amounts: ["300", "2 150", "75"] },
	{ name: "Électricité", amounts: ["640", "640", "1 310"] },
];

const meta: Meta<AdsTable> = {
	title: "Composants/ads-table",
	component: "ads-table",
	args: { label: "Budget par mois, en euros", appearance: "outlined" },
	argTypes: {
		label: { control: "text" },
		appearance: { control: "inline-radio", options: ["outlined", "soft", "text"] },
	},
	render: (args) =>
		html`<ads-table label=${args.label} appearance=${args.appearance}>
			<ads-table-row>
				<ads-table-cell header>Poste</ads-table-cell>
				${["Janvier", "Février", "Mars"].map(
					(month) => html`<ads-table-cell header align="end">${month}</ads-table-cell>`,
				)}
			</ads-table-row>
			${expenses.map(
				({ name, amounts }) =>
					html`<ads-table-row>
						<ads-table-cell row-header>${name}</ads-table-cell>
						${amounts.map((amount) => html`<ads-table-cell align="end">${amount}</ads-table-cell>`)}
					</ads-table-row>`,
			)}
		</ads-table>`,
};

export default meta;

export const Playground: StoryObj<AdsTable> = {};
