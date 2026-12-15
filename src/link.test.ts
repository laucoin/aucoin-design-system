import { afterEach, describe, expect, it, vi } from "vitest";

import { announceNavigation, protectedRel } from "./link.js";

describe("protectedRel", () => {
	it.each([
		{ target: "", rel: "nofollow", expected: "nofollow" },
		{ target: "_self", rel: "", expected: "" },
		{ target: "_blank", rel: "", expected: "noopener noreferrer" },
		{ target: "_BLANK", rel: "nofollow", expected: "nofollow noopener noreferrer" },
		{ target: "devis", rel: "noopener", expected: "noopener noreferrer" },
	])("target=$target rel=$rel donne « $expected »", ({ target, rel, expected }) => {
		// when
		const protection = protectedRel(rel, target);
		// then
		expect(protection).toBe(expected);
	});
});

describe("announceNavigation", () => {
	afterEach(() => {
		document.body.replaceChildren();
	});

	function addLink(target = "") {
		const host = document.body.appendChild(document.createElement("div"));
		const link = host.appendChild(document.createElement("a"));
		link.setAttribute("href", "/devis/3");
		link.target = target;
		const navigate = vi.fn((event: Event) => {
			event.preventDefault();
		});
		host.addEventListener("ads-navigate", navigate);
		link.addEventListener("click", (event) => {
			announceNavigation(host, event);
			const wasRouted = event.defaultPrevented;
			event.preventDefault();
			link.dataset.routed = String(wasRouted);
		});
		return { link, navigate };
	}

	it("laisse l'application router un clic simple, avec l'adresse telle qu'écrite", () => {
		// given
		const { link, navigate } = addLink();
		// when
		link.click();
		// then
		expect((navigate.mock.lastCall?.[0] as CustomEvent).detail).toEqual({ href: "/devis/3" });
		expect(link.dataset.routed).toBe("true");
	});

	it.each([
		{ gesture: "Cmd", options: { metaKey: true } },
		{ gesture: "Ctrl", options: { ctrlKey: true } },
		{ gesture: "Maj", options: { shiftKey: true } },
		{ gesture: "Alt", options: { altKey: true } },
	])("laisse au navigateur un clic avec $gesture", ({ options }) => {
		// given
		const { link, navigate } = addLink();
		// when
		link.dispatchEvent(new MouseEvent("click", { cancelable: true, ...options }));
		// then
		expect(navigate).not.toHaveBeenCalled();
		expect(link.dataset.routed).toBe("false");
	});

	it("laisse au navigateur un lien vers un autre onglet", () => {
		// given
		const { link, navigate } = addLink("_blank");
		// when
		link.click();
		// then
		expect(navigate).not.toHaveBeenCalled();
	});
});
