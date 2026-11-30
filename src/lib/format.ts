import { FREE_LEVEL, MAX_COST_LEVEL } from "./cost.ts";
import { MAX_INTENSITY } from "./schemas/intensity.ts";
import { timeSchema } from "./schemas/time.ts";
import type { ActivityType } from "./schemas/activity-type.ts";
import type { Intensity } from "./schemas/intensity.ts";
import type { Time } from "./schemas/time.ts";

const FREE_LABEL = "Free";
export const ANYWHERE_SYMBOL = "🌐";
export const COST_SYMBOL = "$";
export const INTENSITY_SYMBOL = "⚡︎";

const TYPE_SYMBOLS: Readonly<Record<ActivityType, string>> = {
	nature: "🌲",
	water: "🌊",
	food: "🍔",
	home: "🏠",
	culture: "🏰",
	entertainment: "🎉",
	shopping: "🎁",
};

export const formatCostLevel = (level: number): string =>
	level === FREE_LEVEL ? FREE_LABEL : COST_SYMBOL.repeat(level);

export const describeCostLevel = (level: number): string =>
	level === FREE_LEVEL
		? FREE_LABEL
		: `${String(level)} out of ${String(MAX_COST_LEVEL)}`;

export const describeIntensity = (intensity: Intensity): string =>
	`${String(intensity)} out of ${String(MAX_INTENSITY)}`;

export const formatIntensity = (intensity: Intensity): string =>
	INTENSITY_SYMBOL.repeat(intensity);

export const formatTypeSymbol = (type: ActivityType): string =>
	TYPE_SYMBOLS[type];

const capitalize = (word: string): string =>
	word.charAt(0).toUpperCase() + word.slice(1);

const formatWord = (word: string): string =>
	word === "and" ? word : capitalize(word);

export const formatLabel = (id: string): string =>
	id.split("-").map(formatWord).join(" ");

const DAYTIME: readonly Time[] = ["morning", "afternoon"];

export const formatTimes = (times: readonly Time[]): string => {
	if (timeSchema.options.every((time) => times.includes(time))) {
		return "Any Time";
	}
	if (DAYTIME.every((time) => times.includes(time))) {
		return "Daytime";
	}
	return timeSchema.options
		.filter((time) => times.includes(time))
		.map(formatLabel)
		.join(" or ");
};
