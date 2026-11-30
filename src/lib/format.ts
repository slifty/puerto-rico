import { costLevel } from "./cost.ts";
import { timeSchema } from "./schemas/time.ts";
import type { ActivityType } from "./schemas/activity-type.ts";
import type { Intensity } from "./schemas/intensity.ts";
import type { Time } from "./schemas/time.ts";

const FREE_LABEL = "Free";
const COST_SYMBOL = "$";
const INTENSITY_SYMBOL = "⚡︎";

const TYPE_SYMBOLS: Readonly<Record<ActivityType, string>> = {
	nature: "🌲",
	water: "🌊",
	food: "🍔",
	home: "🏠",
	culture: "🏰",
	entertainment: "🎉",
	shopping: "🎁",
};

export const formatCost = (dollars: number): string =>
	dollars === 0 ? FREE_LABEL : COST_SYMBOL.repeat(costLevel(dollars));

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
