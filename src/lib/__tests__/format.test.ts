import { describe, expect, it } from "vitest";
import {
	describeCostLevel,
	describeIntensity,
	formatCostLevel,
	formatIntensity,
	formatLabel,
	formatTimes,
	formatTypeSymbol,
} from "../format.ts";

describe("formatCostLevel", () => {
	it("says when something is free", () => {
		expect(formatCostLevel(0)).toBe("Free");
	});

	it("shows one dollar sign per level", () => {
		expect(formatCostLevel(1)).toBe("$");
		expect(formatCostLevel(5)).toBe("$$$$$");
	});
});

describe("describeCostLevel", () => {
	it("describes a level in words", () => {
		expect(describeCostLevel(0)).toBe("Free");
		expect(describeCostLevel(2)).toBe("2 out of 5");
	});
});

describe("describeIntensity", () => {
	it("describes a level in words", () => {
		expect(describeIntensity(3)).toBe("3 out of 4");
	});
});

describe("formatIntensity", () => {
	it("shows one text-style bolt per level", () => {
		expect(formatIntensity(1)).toBe("⚡︎");
		expect(formatIntensity(3)).toBe("⚡︎⚡︎⚡︎");
	});
});

describe("formatTypeSymbol", () => {
	it("shows the symbol for the type", () => {
		expect(formatTypeSymbol("water")).toBe("🌊");
	});
});

describe("formatLabel", () => {
	it("capitalizes each word of an id", () => {
		expect(formatLabel("quarter-day")).toBe("Quarter Day");
	});

	it("leaves joining words in lowercase", () => {
		expect(formatLabel("vieques-and-culebra")).toBe("Vieques and Culebra");
	});
});

describe("formatTimes", () => {
	it("names a single time", () => {
		expect(formatTimes(["evening"])).toBe("Evening");
	});

	it("calls morning and afternoon daytime in either order", () => {
		expect(formatTimes(["morning", "afternoon"])).toBe("Daytime");
		expect(formatTimes(["afternoon", "morning"])).toBe("Daytime");
	});

	it("lists other pairs in the order they happen", () => {
		expect(formatTimes(["evening", "afternoon"])).toBe("Afternoon or Evening");
	});

	it("calls every time any time", () => {
		expect(formatTimes(["evening", "morning", "afternoon"])).toBe("Any Time");
	});
});
