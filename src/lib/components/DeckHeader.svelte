<script lang="ts">
	import { COST_LEVELS } from "../cost.ts";
	import { NO_FILTERS, hasFilters, toggleFilter } from "../filters.ts";
	import {
		describeCostLevel,
		describeIntensity,
		formatCostLevel,
		formatIntensity,
	} from "../format.ts";
	import { INTENSITIES } from "../schemas/intensity.ts";
	import RegionMap from "./RegionMap.svelte";
	import SegmentBar from "./SegmentBar.svelte";
	import TypeRing from "./TypeRing.svelte";
	import type { Filters } from "../filters.ts";

	let {
		filters = $bindable(),
		shownCount,
		totalCount,
	}: {
		filters: Filters;
		shownCount: number;
		totalCount: number;
	} = $props();

	const filtered = $derived(hasFilters(filters));

	const costSegments = COST_LEVELS.map((level) => ({
		value: level,
		label: formatCostLevel(level),
		description: `Cost: ${describeCostLevel(level)}`,
	}));

	const energySegments = INTENSITIES.map((intensity) => ({
		value: intensity,
		label: formatIntensity(intensity),
		description: `Energy: ${describeIntensity(intensity)}`,
	}));

	const toggle = <K extends keyof Filters>(
		key: K,
		value: NonNullable<Filters[K]>,
	): void => {
		filters = toggleFilter(filters, key, value);
	};
</script>

<header>
	<div class="title">
		<h1>Puerto Rico</h1>
		<p>A board game except actually it's planning our vacation</p>
		<div class="status" class:filtered>
			<span aria-live="polite">
				Showing {shownCount} of {totalCount} cards
			</span>
			{#if filtered}
				<button
					type="button"
					onclick={() => {
						filters = NO_FILTERS;
					}}
				>
					Show all
				</button>
			{/if}
		</div>
	</div>
	<div class="filter bars">
		<SegmentBar
			label="Cost"
			segments={costSegments}
			selected={filters.costLevel}
			onselect={(level) => {
				toggle("costLevel", level);
			}}
		/>
		<SegmentBar
			label="Energy"
			segments={energySegments}
			selected={filters.intensity}
			onselect={(intensity) => {
				toggle("intensity", intensity);
			}}
		/>
	</div>
	<div class="filter ring">
		<TypeRing
			selected={filters.type}
			onselect={(type) => {
				toggle("type", type);
			}}
		/>
	</div>
	<div class="filter map">
		<RegionMap
			selected={filters.region}
			onselect={(region) => {
				toggle("region", region);
			}}
		/>
	</div>
</header>

<style>
	header {
		display: grid;
		justify-items: center;
		align-items: center;
		gap: 0.2in;
		padding: 0.15in 0.25in;
	}

	.title {
		text-align: center;
	}

	h1 {
		margin: 0;
		font-family: var(--display-font);
		font-size: 2.5rem;
		line-height: 1.1;
	}

	p {
		margin: 0.05in 0;
	}

	.status,
	.filter {
		display: none;
	}

	.status {
		align-items: center;
		justify-content: center;
		gap: 0.1in;
		min-height: 2rem;
		font-size: 0.9rem;
	}

	.status.filtered {
		display: flex;
	}

	.status button {
		min-height: 2rem;
		padding: 0 0.5rem;
		background: none;
		color: inherit;
		font-weight: 600;
		text-decoration: underline;
	}

	@media (width >= 45rem) and (not ((pointer: coarse) and (height < 30rem))) {
		header {
			grid-template-areas: "title map" "bars ring";
			grid-template-columns: 1fr 1fr;
		}

		.title {
			grid-area: title;
			justify-self: start;
			text-align: left;
		}

		.status {
			display: flex;
			justify-content: flex-start;
		}

		.bars {
			display: grid;
			grid-area: bars;
			gap: 0.12in;
			width: 100%;
		}

		.ring {
			display: block;
			grid-area: ring;
			width: 10rem;
		}

		.map {
			display: block;
			grid-area: map;
			width: 100%;
			max-width: 24rem;
		}

		@media (width >= 70rem) {
			header {
				grid-template-areas: "title bars ring map";
				grid-template-columns:
					1fr minmax(20rem, 1.2fr)
					auto minmax(20rem, 1.2fr);
				gap: 0.3in;
			}
		}

		@media (width >= 70rem) and (height >= 44rem) {
			header {
				position: sticky;
				z-index: 1;
				top: 0;
				background: var(--table);
				box-shadow: 0 4px 12px rgb(0 0 0 / 30%);
			}
		}
	}

	@media print {
		header {
			display: none;
		}
	}
</style>
