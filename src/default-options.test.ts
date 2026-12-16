/// <reference types="vite/client" />
import type { PropertyDeclaration } from "lit";
import { afterEach, describe, expect, it, vi } from "vitest";

const modules = import.meta.glob(["./components/*/*.ts", "!./components/*/*.{test,stories,styles}.ts"], {
	eager: true,
});

interface OptionElement extends HTMLElement {
	updateComplete: Promise<boolean>;
}

interface Option {
	tag: string;
	property: string;
}

function textOptionsOf(tag: string): Option[] {
	const element = customElements.get(tag) as { elementProperties?: Map<string, PropertyDeclaration> } | undefined;
	return [...(element?.elementProperties ?? [])]
		.filter(([, { reflect, type }]) => reflect && type !== Boolean)
		.map(([property]) => ({ tag, property }));
}

const tags = Object.keys(modules).map((path) => `ads-${path.split("/").at(-1)?.replace(".ts", "") ?? ""}`);
const givenValue = "7";

describe("option retirée", () => {
	afterEach(() => {
		document.body.replaceChildren();
		vi.restoreAllMocks();
	});

	it.each(tags.flatMap(textOptionsOf))("$tag oublie $property", async ({ tag, property }) => {
		// given
		vi.spyOn(console, "warn").mockImplementation(() => undefined);
		const element = document.createElement(tag) as OptionElement;
		Object.assign(element, { [property]: givenValue });
		document.body.append(element);
		await element.updateComplete;
		// when
		Object.assign(element, { [property]: undefined });
		await element.updateComplete;
		// then
		expect(String(Reflect.get(element, property))).not.toBe(givenValue);
	});
});
