import { expect, it } from "vitest";

import { isInOrder } from "./period.js";

it.each([
	{ start: "2026-10-12", end: "2026-10-15", expected: true },
	{ start: "2026-10-12", end: "2026-10-12", expected: true },
	{ start: "2026-10-12", end: "2026-10-11", expected: false },
	{ start: "2026-10-12T17:00", end: "2026-10-12T09:00", expected: false },
	{ start: "2026-10-12T09:00", end: "2026-10-12T09:00", expected: true },
	{ start: "2026-10-12T17:00", end: "2026-10-12", expected: true },
	{ start: "2026-10-12", end: "2026-10-12T09:00", expected: true },
	{ start: "2026-10-12T17:00", end: "2026-10-11", expected: false },
])("la période de $start à $end est dans l'ordre : $expected", ({ start, end, expected }) => {
	expect(isInOrder(start, end)).toBe(expected);
});
