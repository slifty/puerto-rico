import { describe, expect, it } from "vitest";
import {
	FILTER_KEYS,
	describeFilterValue,
	filterIcon,
	filterLabel,
} from "../filter-display.ts";
import { NO_FILTERS } from "../filters.ts";

describe("FILTER_KEYS", () => {
	it("includes every filter", () => {
		expect(FILTER_KEYS.toSorted()).toEqual(Object.keys(NO_FILTERS).toSorted());
	});
});

describe("filterLabel", () => {
	it("names the filter", () => {
		expect(filterLabel("intensity")).toBe("Energy");
	});
});

describe("filterIcon", () => {
	it.each([
		["costLevel", "💰"],
		["intensity", "🔋"],
		["type", "🏷️"],
		["region", "🌎"],
	] as const)("shows the general symbol for an unused %s", (key, symbol) => {
		expect(filterIcon(key, undefined)).toEqual({ kind: "symbol", symbol });
	});

	it.each([
		["costLevel", 5, { kind: "level", symbol: "$", level: 5 }],
		["costLevel", 0, { kind: "level", symbol: "$", level: 0 }],
		["intensity", 3, { kind: "level", symbol: "⚡︎", level: 3 }],
		["type", "water", { kind: "symbol", symbol: "🌊" }],
		["region", "north", { kind: "region", region: "north" }],
		["region", "anywhere", { kind: "symbol", symbol: "🌐" }],
	] as const)("shows an icon for %s %s", (key, value, icon) => {
		expect(filterIcon(key, value)).toEqual(icon);
	});
});

describe("describeFilterValue", () => {
	it("says when a filter is unused", () => {
		expect(describeFilterValue("type", undefined)).toBe("Activity type: All");
	});

	it.each([
		["costLevel", 0, "Cost: Free"],
		["intensity", 3, "Energy: 3 out of 4"],
		["type", "water", "Activity type: Water"],
		["region", "anywhere", "Region: Anywhere"],
	] as const)("describes a focused %s", (key, value, description) => {
		expect(describeFilterValue(key, value)).toBe(description);
	});
});
