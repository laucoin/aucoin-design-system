import { expect, it } from "vitest";

import { nearestSteps } from "./nearest-steps.js";

it.each([
	{ value: 1.3, range: { min: undefined, max: undefined, step: 0.5 }, expected: [1, 1.5] },
	{ value: 0.25, range: { min: undefined, max: undefined, step: 0.1 }, expected: [0.2, 0.3] },
	{ value: -1.3, range: { min: undefined, max: undefined, step: 0.5 }, expected: [-1.5, -1] },
	{ value: 4, range: { min: 1, max: undefined, step: 2 }, expected: [3, 5] },
	{
		value: 1234567890123.5,
		range: { min: undefined, max: undefined, step: 1 },
		expected: [1234567890123, 1234567890124],
	},
	{ value: 9.5, range: { min: 0, max: 10, step: 3 }, expected: [9] },
])("donne les valeurs acceptées autour de $value, par pas de $range.step", ({ value, range, expected }) => {
	// when
	const nearest = nearestSteps(value, range);
	// then
	expect(nearest).toEqual(expected);
});
