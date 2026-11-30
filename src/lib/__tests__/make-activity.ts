import type { Activity } from "../schemas/activity.ts";

export const makeActivity = (
	name: string,
	overrides: Partial<Activity> = {},
): Activity => ({
	name: `TEST ${name}`,
	description: "TEST description",
	region: "metro",
	estimatedCostDollars: 0,
	intensity: 1,
	type: "nature",
	duration: "half-day",
	times: ["morning"],
	...overrides,
});
