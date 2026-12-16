import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html } from "lit";

import "../table-cell/table-cell.js";
import "../table/table.js";
import "./table-row.js";
import type { AdsTableRow } from "./table-row.js";

const meta: Meta<AdsTableRow> = {
	title: "Composants/ads-table-row",
	component: "ads-table-row",
	render: () =>
		html`<ads-table label="Pièces à peindre">
			<ads-table-row>
				<ads-table-cell header>Pièce</ads-table-cell>
				<ads-table-cell header align="end">Surface</ads-table-cell>
			</ads-table-row>
			<ads-table-row>
				<ads-table-cell row-header>Cuisine</ads-table-cell>
				<ads-table-cell align="end">12 m²</ads-table-cell>
			</ads-table-row>
		</ads-table>`,
};

export default meta;

export const Playground: StoryObj<AdsTableRow> = {};
