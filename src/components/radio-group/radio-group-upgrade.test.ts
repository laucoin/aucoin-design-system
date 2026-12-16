import { expect, it, vi } from "vitest";

it("se définit sans erreur quand le groupe et ses options sont déjà dans la page", async () => {
	// given
	const failure = vi.fn((event: ErrorEvent) => {
		event.preventDefault();
	});
	window.addEventListener("error", failure);
	document.body.innerHTML = `<ads-radio-group label="Type" value="neuf">
		<ads-radio value="neuf">Neuf</ads-radio>
		<ads-radio value="renovation">Rénovation</ads-radio>
	</ads-radio-group>`;
	// when
	await import("./radio-group.js");
	// then
	await expect.poll(() => document.querySelector<HTMLElement>("ads-radio")?.tabIndex).toBe(0);
	expect(failure).not.toHaveBeenCalled();
});
