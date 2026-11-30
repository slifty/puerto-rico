<script lang="ts">
	import { COST_LEVELS } from "../cost.ts";
	import { describeFilterValue, filterLabel } from "../filter-display.ts";
	import { toggleFilter } from "../filters.ts";
	import { formatCostLevel, formatIntensity } from "../format.ts";
	import { INTENSITIES } from "../schemas/intensity.ts";
	import RegionMap from "./RegionMap.svelte";
	import SegmentBar from "./SegmentBar.svelte";
	import TypeRing from "./TypeRing.svelte";
	import type { FilterKey, Filters } from "../filters.ts";

	const {
		filterKey,
		filters,
		onchange,
	}: {
		filterKey: FilterKey;
		filters: Filters;
		onchange: (_filters: Filters) => void;
	} = $props();

	const costSegments = COST_LEVELS.map((level) => ({
		value: level,
		label: formatCostLevel(level),
		description: describeFilterValue("costLevel", level),
	}));

	const energySegments = INTENSITIES.map((intensity) => ({
		value: intensity,
		label: formatIntensity(intensity),
		description: describeFilterValue("intensity", intensity),
	}));

	const toggle = <K extends FilterKey>(
		key: K,
		value: NonNullable<Filters[K]>,
	): void => {
		onchange(toggleFilter(filters, key, value));
	};
</script>

{#if filterKey === "costLevel"}
	<SegmentBar
		label={filterLabel("costLevel")}
		segments={costSegments}
		selected={filters.costLevel}
		onselect={(level) => {
			toggle("costLevel", level);
		}}
	/>
{:else if filterKey === "intensity"}
	<SegmentBar
		label={filterLabel("intensity")}
		segments={energySegments}
		selected={filters.intensity}
		onselect={(intensity) => {
			toggle("intensity", intensity);
		}}
	/>
{:else if filterKey === "type"}
	<TypeRing
		selected={filters.type}
		onselect={(type) => {
			toggle("type", type);
		}}
	/>
{:else}
	<RegionMap
		selected={filters.region}
		onselect={(region) => {
			toggle("region", region);
		}}
	/>
{/if}
