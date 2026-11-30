import { describe, expect, it } from "vitest";
import { MAX_COST_LEVEL, costLevel } from "../cost.ts";

describe("costLevel", () => {
	it.each([
		[0, 0],
		[1, 1],
		[50, 1],
		[51, 2],
		[100, 2],
		[101, 3],
		[200, 3],
		[201, 4],
		[300, 4],
		[301, MAX_COST_LEVEL],
		[5000, MAX_COST_LEVEL],
	])("puts $%i at level %i", (dollars, level) => {
		expect(costLevel(dollars)).toBe(level);
	});
});
