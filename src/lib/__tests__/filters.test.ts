import { describe, expect, it } from "vitest";
import {
	NO_FILTERS,
	filterActivities,
	hasFilters,
	isFilteredOut,
	isFocused,
	toggleFilter,
} from "../filters.ts";
import { makeActivity } from "./make-activity.ts";

const b = makeActivity("B", {
	region: "north",
	type: "water",
	estimatedCostDollars: 500,
	intensity: 4,
});
const c = makeActivity("C", { region: "north" });
const a = makeActivity("A");
const activities = [b, c, a];

describe("filterActivities", () => {
	it("keeps everything in order without filters", () => {
		expect(filterActivities(activities, NO_FILTERS)).toEqual([b, c, a]);
	});

	it.each([
		["region", { region: "north" }, [b, c]],
		["type", { type: "water" }, [b]],
		["cost", { costLevel: 5 }, [b]],
		["free cost", { costLevel: 0 }, [c, a]],
		["intensity", { intensity: 4 }, [b]],
	] as const)("filters by %s", (_, filter, expected) => {
		expect(filterActivities(activities, { ...NO_FILTERS, ...filter })).toEqual(
			expected,
		);
	});

	it("only shows activities that match every filter", () => {
		expect(
			filterActivities(activities, {
				...NO_FILTERS,
				region: "north",
				costLevel: 0,
			}),
		).toEqual([c]);
	});
});

describe("hasFilters", () => {
	it("is false without filters", () => {
		expect(hasFilters(NO_FILTERS)).toBe(false);
	});

	it("counts filtering by free", () => {
		expect(hasFilters({ ...NO_FILTERS, costLevel: 0 })).toBe(true);
	});
});

describe("toggleFilter", () => {
	it("focuses on a new value and keeps the other filters", () => {
		const filters = { ...NO_FILTERS, region: "south", costLevel: 0 } as const;
		expect(toggleFilter(filters, "region", "north")).toEqual({
			...filters,
			region: "north",
		});
	});

	it("shows everything when the focused value is chosen again", () => {
		const filters = { ...NO_FILTERS, costLevel: 0 };
		expect(toggleFilter(filters, "costLevel", 0)).toEqual(NO_FILTERS);
	});
});

describe("isFocused", () => {
	it("is only true for the focused value", () => {
		expect(isFocused(0, 0)).toBe(true);
		expect(isFocused(0, 1)).toBe(false);
		expect(isFocused(undefined, 0)).toBe(false);
	});
});

describe("isFilteredOut", () => {
	it("is true for other values once one is focused", () => {
		expect(isFilteredOut(0, 1)).toBe(true);
		expect(isFilteredOut(0, 0)).toBe(false);
		expect(isFilteredOut(undefined, 0)).toBe(false);
	});
});
