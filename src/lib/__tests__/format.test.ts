import { describe, expect, it } from "vitest";
import {
	formatCost,
	formatIntensity,
	formatLabel,
	formatTypeSymbol,
} from "../format.ts";

describe("formatCost", () => {
	it("says when something is free", () => {
		expect(formatCost(0)).toBe("Free");
	});

	it("shows one dollar sign per level", () => {
		expect(formatCost(50)).toBe("$");
		expect(formatCost(301)).toBe("$$$$$");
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
