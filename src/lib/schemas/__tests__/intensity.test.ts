import { describe, expect, it } from "vitest";
import { INTENSITIES } from "../intensity.ts";

describe("INTENSITIES", () => {
	it("lists every intensity from lowest to highest", () => {
		expect(INTENSITIES).toEqual([1, 2, 3, 4]);
	});
});
