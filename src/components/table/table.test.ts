import { html, render, type TemplateResult } from "lit";
import { afterEach, describe, expect, it, vi } from "vitest";
import { page, userEvent } from "vitest/browser";

import "@laucoin/aucoin-design-tokens/fonts/fonts.css";
import { announcedNames } from "../../testing/announced-roles.js";
import { modes, setMode, textContrast } from "../../testing/contrast.js";
import "../../testing/theme.js";
import "../table-cell/table-cell.js";
import type { AdsTableCell } from "../table-cell/table-cell.js";
import "../table-row/table-row.js";
import "./table.js";
import type { AdsTable } from "./table.js";

const months = ["Janvier", "Février", "Mars", "Avril", "Mai", "Juin", "Juillet", "Août"];

function budget(columns: string[]): TemplateResult {
	return html`<ads-table-row>
			<ads-table-cell header>Poste</ads-table-cell>
			${columns.map((month) => html`<ads-table-cell header align="end">${month}</ads-table-cell>`)}
		</ads-table-row>
		<ads-table-row>
			<ads-table-cell row-header>Peinture</ads-table-cell>
			${columns.map(() => html`<ads-table-cell align="end">1 200</ads-table-cell>`)}
		</ads-table-row>`;
}

async function renderTable(rows: TemplateResult, options: Partial<AdsTable> = {}): Promise<AdsTable> {
	render(html`<ads-table label="Budget par mois">${rows}</ads-table>`, document.body);
	const table = document.querySelector("ads-table");
	if (!table) throw new Error("ads-table absent de la page de test");
	Object.assign(table, options);
	await table.updateComplete;
	await Promise.all([...table.querySelectorAll("ads-table-cell")].map((cell) => cell.updateComplete));
	return table;
}

function frameOf(table: AdsTable): HTMLElement {
	const frame = table.shadowRoot?.querySelector<HTMLElement>(".frame");
	if (!frame) throw new Error("Cadre absent");
	return frame;
}

describe("ads-table", () => {
	afterEach(async () => {
		render(html``, document.body);
		setMode(undefined);
		vi.restoreAllMocks();
		await page.viewport(414, 896);
	});

	it("annonce son nom, ses lignes et ses en-têtes", async () => {
		// when
		await renderTable(budget(["Mars"]));
		// then
		expect(await announcedNames("table")).toEqual(["Budget par mois"]);
		expect(await announcedNames("row")).toHaveLength(2);
		expect(await announcedNames("columnheader")).toEqual(["Poste", "Mars"]);
		expect(await announcedNames("rowheader")).toEqual(["Peinture"]);
		expect(await announcedNames("cell")).toEqual(["1 200"]);
	});

	it("prévient le développeur quand le nom manque", async () => {
		// given
		const warn = vi.spyOn(console, "warn").mockImplementation(() => undefined);
		// when
		render(html`<ads-table></ads-table>`, document.body);
		await document.querySelector("ads-table")?.updateComplete;
		// then
		expect(warn).toHaveBeenCalledOnce();
	});

	it("aligne les nombres à droite, avec des chiffres de même largeur", async () => {
		// given
		await document.fonts.load('1em "Atkinson Hyperlegible"');
		// when
		const table = await renderTable(
			html`<ads-table-row
					><ads-table-cell align="end"><span>1111</span></ads-table-cell></ads-table-row
				><ads-table-row
					><ads-table-cell align="end"><span>0000</span></ads-table-cell></ads-table-row
				>`,
		);
		// then
		const [ones, zeros] = [...table.querySelectorAll("span")].map((number) => number.getBoundingClientRect());
		expect(ones?.width).toBeCloseTo(zeros?.width ?? 0, 1);
		expect(ones?.right).toBeCloseTo(zeros?.right ?? 0, 1);
		expect(ones?.left).toBeGreaterThan(table.getBoundingClientRect().width / 2);
	});

	it("défile dans son cadre à 320 px, et au clavier", async () => {
		// given
		await page.viewport(320, 640);
		const table = await renderTable(budget(months));
		const frame = frameOf(table);
		await expect.poll(() => frame.tabIndex).toBe(0);
		expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(320);
		// when
		await userEvent.tab();
		await userEvent.keyboard("{ArrowRight}");
		// then
		expect(table.shadowRoot?.activeElement).toBe(frame);
		await expect.poll(() => frame.scrollLeft).toBeGreaterThan(0);
	});

	it("ne prend pas le focus quand il tient dans la page", async () => {
		// given
		const table = await renderTable(budget(["Mars"]));
		// when
		await userEvent.tab();
		// then
		expect(frameOf(table).tabIndex).toBe(-1);
		expect(document.activeElement).toBe(document.body);
	});

	it("prend le focus dès qu'une cellule s'élargit, et le perd quand elle se réduit", async () => {
		// given
		const table = await renderTable(budget(["Mars"]));
		const cell = table.querySelector("ads-table-cell");
		if (!cell) throw new Error("Cellule absente");
		// when
		cell.textContent = "Poste ".repeat(40);
		// then
		await expect.poll(() => frameOf(table).tabIndex).toBe(0);
		// when
		cell.textContent = "Poste";
		// then
		await expect.poll(() => frameOf(table).tabIndex).toBe(-1);
	});

	it("laisse le focus au bouton d'une cellule", async () => {
		// given
		await renderTable(
			html`<ads-table-row
				><ads-table-cell><button>Modifier</button></ads-table-cell></ads-table-row
			>`,
		);
		// when
		await userEvent.tab();
		// then
		await expect.element(page.getByRole("button", { name: "Modifier" })).toHaveFocus();
	});

	it("donne à une ligne ajoutée les mêmes rôles et la même apparence", async () => {
		// given
		const table = await renderTable(budget(["Mars"]));
		const lastRow = table.querySelector("ads-table-row:last-child");
		// when
		const added = lastRow?.cloneNode(true) as Element;
		table.append(added);
		const [header, cell] = added.querySelectorAll<AdsTableCell>("ads-table-cell");
		await header?.updateComplete;
		// then
		expect([added.role, header?.role, cell?.role]).toEqual(["row", "rowheader", "cell"]);
		expect(cell && getComputedStyle(cell).textAlign).toBe("end");
		const lineUnder = (row: Element | null) => {
			const first = row?.querySelector("ads-table-cell");
			return first && getComputedStyle(first).borderBottomStyle;
		};
		expect([lineUnder(lastRow), lineUnder(added)]).toEqual(["solid", "none"]);
	});

	it.each(modes.flatMap((mode) => (["outlined", "soft", "text"] as const).map((appearance) => ({ mode, appearance }))))(
		"reste lisible en $mode : $appearance",
		async ({ mode, appearance }) => {
			// given
			setMode(mode);
			// when
			const table = await renderTable(budget(["Mars"]), { appearance });
			// then
			for (const cell of table.querySelectorAll("ads-table-cell")) {
				expect(textContrast(cell), cell.textContent).toBeGreaterThanOrEqual(4.5);
			}
		},
	);
});
