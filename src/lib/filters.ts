import { costLevel } from "./cost.ts";
import type { ActivityType } from "./schemas/activity-type.ts";
import type { Activity } from "./schemas/activity.ts";
import type { Intensity } from "./schemas/intensity.ts";
import type { Region } from "./schemas/region.ts";

export interface Filters {
	readonly region: Region | undefined;
	readonly type: ActivityType | undefined;
	readonly costLevel: number | undefined;
	readonly intensity: Intensity | undefined;
}

export type FilterKey = keyof Filters;

export const NO_FILTERS: Filters = {
	region: undefined,
	type: undefined,
	costLevel: undefined,
	intensity: undefined,
};

export const hasFilters = (filters: Filters): boolean =>
	Object.values(filters).some((value) => value !== undefined);

export const isFocused = <T>(focus: T | undefined, value: T): boolean =>
	focus === value;

export const isFilteredOut = <T>(focus: T | undefined, value: T): boolean =>
	focus !== undefined && focus !== value;

export const toggleFilter = <K extends FilterKey>(
	filters: Filters,
	key: K,
	value: NonNullable<Filters[K]>,
): Filters => ({
	...filters,
	[key]: isFocused(filters[key], value) ? undefined : value,
});

const matchesFilters = (activity: Activity, filters: Filters): boolean =>
	!isFilteredOut(filters.region, activity.region) &&
	!isFilteredOut(filters.type, activity.type) &&
	!isFilteredOut(filters.costLevel, costLevel(activity.estimatedCostDollars)) &&
	!isFilteredOut(filters.intensity, activity.intensity);

export const filterActivities = <T extends Activity>(
	activities: readonly T[],
	filters: Filters,
): T[] => activities.filter((activity) => matchesFilters(activity, filters));
