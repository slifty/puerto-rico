import { describe, expect, it } from "vitest";
import { activitySchema } from "../activity.ts";

const validActivity = {
	name: "TEST activity",
	description: "TEST description",
	region: "metro",
	estimatedCostDollars: 120,
	intensity: 4,
	type: "nature",
	duration: "half-day",
	times: ["morning", "afternoon"],
};

describe("activitySchema", () => {
	it("accepts a complete activity", () => {
		expect(activitySchema.parse(validActivity)).toEqual(validActivity);
	});

	it("accepts an activity with a URL", () => {
		const activity = { ...validActivity, url: "https://example.com" };
		expect(activitySchema.parse(activity)).toEqual(activity);
	});

	it("accepts an activity with a season", () => {
		const activity = { ...validActivity, season: "TEST season" };
		expect(activitySchema.parse(activity)).toEqual(activity);
	});

	it("accepts a free activity", () => {
		expect(
			activitySchema.safeParse({ ...validActivity, estimatedCostDollars: 0 })
				.success,
		).toBe(true);
	});

	it.each(Object.keys(validActivity))("requires %s", (field) => {
		expect(
			activitySchema.safeParse({ ...validActivity, [field]: undefined })
				.success,
		).toBe(false);
	});

	it.each([
		["an empty name", { name: "" }],
		["an empty description", { description: "" }],
		["an unknown region", { region: "TEST-region" }],
		["an invalid URL", { url: "TEST-url" }],
		["a URL with its own content", { url: "data:text/html,TEST" }],
		["a URL that isn't a web page", { url: "mailto:test@example.com" }],
		["a negative cost", { estimatedCostDollars: -1 }],
		["a cost with cents", { estimatedCostDollars: 9.99 }],
		["a cost level", { cost: 1 }],
		["an intensity below 1", { intensity: 0 }],
		["an intensity above 4", { intensity: 5 }],
		["a fractional intensity", { intensity: 2.5 }],
		["an unknown type", { type: "TEST-type" }],
		["an unknown duration", { duration: "TEST-duration" }],
		["an unknown time", { times: ["TEST-time"] }],
		["no times", { times: [] }],
		["an empty season", { season: "" }],
		["a repeated time", { times: ["morning", "morning"] }],
		["a field the schema doesn't know", { done: true }],
	])("rejects %s", (_, override) => {
		expect(
			activitySchema.safeParse({ ...validActivity, ...override }).success,
		).toBe(false);
	});
});
