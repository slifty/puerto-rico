import { costLevel } from "./cost.ts";
import { regionSchema } from "./schemas/region.ts";
import type { Activity } from "./schemas/activity.ts";

const compareCostLevels = (a: Activity, b: Activity): number =>
	costLevel(a.estimatedCostDollars) - costLevel(b.estimatedCostDollars);

const compareRegions = (a: Activity, b: Activity): number =>
	regionSchema.options.indexOf(a.region) -
	regionSchema.options.indexOf(b.region);

const compareNames = (a: Activity, b: Activity): number =>
	a.name.localeCompare(b.name, "en");

export const sortActivities = <T extends Activity>(
	activities: readonly T[],
): T[] =>
	activities
		.toSorted(compareNames)
		.toSorted(compareRegions)
		.toSorted(compareCostLevels);
