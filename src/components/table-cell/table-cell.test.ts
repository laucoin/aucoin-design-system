import { html, render } from "lit";
import { afterEach, describe, expect, it } from "vitest";

import { textContrast } from "../../testing/contrast.js";
import "../../testing/theme.js";
import "../table-row/table-row.js";
import "../table/table.js";
import "./table-cell.js";
import type { AdsTableCell } from "./table-cell.js";

async function renderCell(options: Partial<AdsTableCell>, content = html`Mars`): Promise<AdsTableCell> {
	render(
		html`<ads-table label="Budget"
			><ads-table-row><ads-table-cell>${content}</ads-table-cell></ads-table-row></ads-table
		>`,
		document.body,
	);
	const cell = document.querySelector("ads-table-cell");
	if (!cell) throw new Error("ads-table-cell absent de la page de test");
	Object.assign(cell, options);
	await cell.updateComplete;
	return cell;
}

describe("ads-table-cell", () => {
	afterEach(() => {
		render(html``, document.body);
	});

	it.each([
		{ options: {}, role: "cell" },
		{ options: { header: true }, role: "columnheader" },
		{ options: { rowHeader: true }, role: "rowheader" },
		{ options: { header: true, rowHeader: true }, role: "columnheader" },
	])("a le rôle $role avec $options", async ({ options, role }) => {
		// when
		const cell = await renderCell(options);
		// then
		expect(cell.role).toBe(role);
	});

	it("change de rôle avec ses options", async () => {
		// given
		const cell = await renderCell({ header: true });
		// when
		cell.header = false;
		await cell.updateComplete;
		// then
		expect(cell.role).toBe("cell");
	});

	it("garde un lien lisible sur le fond plein d'un en-tête", async () => {
		// when
		const cell = await renderCell(
			{ header: true },
			html`<a href="#mars" style="color: var(--wa-color-text-link)">Mars</a>`,
		);
		// then
		const link = cell.querySelector("a");
		expect(link && textContrast(link)).toBeGreaterThanOrEqual(4.5);
	});
});
