import {
	ANYWHERE_SYMBOL,
	COST_SYMBOL,
	INTENSITY_SYMBOL,
	describeCostLevel,
	describeIntensity,
	formatLabel,
	formatTypeSymbol,
} from "./format.ts";
import { isMapped } from "./region-map.ts";
import type { FilterKey, Filters } from "./filters.ts";
import type { MappedRegion } from "./region-map.ts";

export type FilterIcon =
	| { readonly kind: "symbol"; readonly symbol: string }
	| { readonly kind: "level"; readonly symbol: string; readonly level: number }
	| { readonly kind: "region"; readonly region: MappedRegion };

interface FilterDisplay<K extends FilterKey> {
	readonly label: string;
	readonly unfilteredSymbol: string;
	readonly focusedIcon: (value: NonNullable<Filters[K]>) => FilterIcon;
	readonly describe: (value: NonNullable<Filters[K]>) => string;
}

const FILTER_DISPLAYS: { readonly [K in FilterKey]: FilterDisplay<K> } = {
	costLevel: {
		label: "Cost",
		unfilteredSymbol: "💰",
		focusedIcon: (level) => ({ kind: "level", symbol: COST_SYMBOL, level }),
		describe: describeCostLevel,
	},
	intensity: {
		label: "Energy",
		unfilteredSymbol: "🔋",
		focusedIcon: (level) => ({
			kind: "level",
			symbol: INTENSITY_SYMBOL,
			level,
		}),
		describe: describeIntensity,
	},
	type: {
		label: "Activity type",
		unfilteredSymbol: "🏷️",
		focusedIcon: (type) => ({ kind: "symbol", symbol: formatTypeSymbol(type) }),
		describe: formatLabel,
	},
	region: {
		label: "Region",
		unfilteredSymbol: "🌎",
		focusedIcon: (region) =>
			isMapped(region)
				? { kind: "region", region }
				: { kind: "symbol", symbol: ANYWHERE_SYMBOL },
		describe: formatLabel,
	},
};

export const FILTER_KEYS: readonly FilterKey[] = [
	"costLevel",
	"intensity",
	"type",
	"region",
];

export const filterLabel = (key: FilterKey): string =>
	FILTER_DISPLAYS[key].label;

export const filterIcon = <K extends FilterKey>(
	key: K,
	value: Filters[K],
): FilterIcon => {
	const display: FilterDisplay<K> = FILTER_DISPLAYS[key];
	return value === undefined
		? { kind: "symbol", symbol: display.unfilteredSymbol }
		: display.focusedIcon(value);
};

export const describeFilterValue = <K extends FilterKey>(
	key: K,
	value: Filters[K],
): string => {
	const display: FilterDisplay<K> = FILTER_DISPLAYS[key];
	const description = value === undefined ? "All" : display.describe(value);
	return `${display.label}: ${description}`;
};
