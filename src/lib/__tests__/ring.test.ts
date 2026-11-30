import { describe, expect, it } from "vitest";
import { pointOnCircle, sliceCenter, slicePath } from "../ring.ts";

describe("pointOnCircle", () => {
	it("starts at the top and goes clockwise", () => {
		expect(pointOnCircle(10, 0).y).toBeCloseTo(-10);
		expect(pointOnCircle(10, 0.25).x).toBeCloseTo(10);
	});
});

describe("sliceCenter", () => {
	it("is halfway through the slice", () => {
		const center = sliceCenter(0, 2, 10);
		expect(center.x).toBeCloseTo(10);
		expect(center.y).toBeCloseTo(0);
	});
});

describe("slicePath", () => {
	it("draws a closed slice between two circles", () => {
		expect(slicePath(0, 4, 5, 10)).toBe(
			"M 0.00 -10.00 A 10 10 0 0 1 10.00 0.00 L 5.00 0.00 A 5 5 0 0 0 0.00 -5.00 Z",
		);
	});
});
