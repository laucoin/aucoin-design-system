import "@awesome.me/webawesome/dist/components/icon/icon.js";
import { expect, it } from "vitest";

// Ce fichier n'importe qu'un composant : `index.ts` ou Storybook règlent aussi le chemin, et cacheraient un oubli
import "./components/nav-item/nav-item.js";

it("sert l'icône d'une rubrique depuis l'application quand le composant est importé seul", async () => {
	// given
	document.body.innerHTML = `<ads-nav-item href="#">Devis<wa-icon slot="icon" name="file-invoice"></wa-icon></ads-nav-item>`;
	const requested = () => performance.getEntriesByType("resource").map(({ name }) => name);
	// when
	await expect.poll(() => requested().some((url) => url.includes("file-invoice"))).toBe(true);
	// then
	expect(requested().filter((url) => url.includes("fontawesome.com"))).toEqual([]);
});
