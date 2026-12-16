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
	isFlag: boolean;
}

function optionsOf(tag: string): Option[] {
	const element = customElements.get(tag) as { elementProperties?: Map<string, PropertyDeclaration> } | undefined;
	return [...(element?.elementProperties ?? [])]
		.filter(([, { reflect }]) => reflect)
		.map(([property, { type }]) => ({ tag, property, isFlag: type === Boolean }));
}

const tags = Object.keys(modules).map((path) => `ads-${path.split("/").at(-1)?.replace(".ts", "") ?? ""}`);

describe("option retirée", () => {
	afterEach(() => {
		document.body.replaceChildren();
		vi.restoreAllMocks();
	});

	it.each(tags.flatMap(optionsOf))("$tag oublie $property", async ({ tag, property, isFlag }) => {
		// given
		vi.spyOn(console, "warn").mockImplementation(() => undefined);
		const element = document.createElement(tag) as OptionElement;
		const givenValue = isFlag ? !Reflect.get(element, property) : "7";
		Object.assign(element, { [property]: givenValue });
		document.body.append(element);
		await element.updateComplete;
		// when
		Object.assign(element, { [property]: undefined });
		await element.updateComplete;
		// then
		expect(String(Reflect.get(element, property))).not.toBe(String(givenValue));
	});
});
