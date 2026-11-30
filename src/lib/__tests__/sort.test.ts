import { describe, expect, it } from "vitest";
import { sortActivities } from "../sort.ts";
import { makeActivity } from "./make-activity.ts";

describe("sortActivities", () => {
	it("sorts by cost level, then region, then name", () => {
		const metroB = makeActivity("B");
		const metroZ = makeActivity("Z");
		const northA = makeActivity("A", { region: "north" });
		const anywhereA = makeActivity("A", { region: "anywhere" });
		const paidMetroA = makeActivity("A", { estimatedCostDollars: 50 });
		expect(
			sortActivities([paidMetroA, anywhereA, northA, metroZ, metroB]),
		).toEqual([metroB, metroZ, northA, anywhereA, paidMetroA]);
	});

	it("ignores exact costs within a level", () => {
		const cheaper = makeActivity("Z", { estimatedCostDollars: 5 });
		const pricier = makeActivity("Y", { estimatedCostDollars: 50 });
		expect(sortActivities([cheaper, pricier])).toEqual([pricier, cheaper]);
	});

	it("ignores accents when alphabetizing", () => {
		const accented = makeActivity("Á");
		const unaccented = makeActivity("B");
		expect(sortActivities([unaccented, accented])).toEqual([
			accented,
			unaccented,
		]);
	});

	it("leaves the original list alone", () => {
		const activities = [makeActivity("B"), makeActivity("A")];
		const original = [...activities];
		sortActivities(activities);
		expect(activities).toEqual(original);
	});
});
