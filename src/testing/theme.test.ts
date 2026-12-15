import { afterEach, expect, it } from "vitest";

import { backgroundBehind, setMode } from "./contrast.js";
import "./theme.js";

afterEach(() => {
	setMode(undefined);
});

it("donne aux tests un mode sombre différent du clair", () => {
	// given
	setMode("light");
	const light = backgroundBehind(null);
	// when
	setMode("dark");
	// then
	expect(backgroundBehind(null)).not.toEqual(light);
});
