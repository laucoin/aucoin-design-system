import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html } from "lit";

import "../table-row/table-row.js";
import "../table/table.js";
import "./table-cell.js";
import type { AdsTableCell } from "./table-cell.js";

const meta: Meta<AdsTableCell> = {
	title: "Composants/ads-table-cell",
	component: "ads-table-cell",
	args: { header: false, rowHeader: false, align: "start" },
	argTypes: {
		header: { control: "boolean" },
		rowHeader: { control: "boolean" },
		align: { control: "inline-radio", options: ["start", "center", "end"] },
	},
	render: (args) =>
		html`<ads-table label="Pièces à peindre">
			<ads-table-row>
				<ads-table-cell header>Pièce</ads-table-cell>
				<ads-table-cell header>Remarque</ads-table-cell>
			</ads-table-row>
			<ads-table-row>
				<ads-table-cell ?header=${args.header} ?row-header=${args.rowHeader} align=${args.align}
					>Cuisine</ads-table-cell
				>
				<ads-table-cell>Deux couches, plafond compris</ads-table-cell>
			</ads-table-row>
		</ads-table>`,
};

export default meta;

export const Playground: StoryObj<AdsTableCell> = {};
