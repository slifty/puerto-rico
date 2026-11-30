<script lang="ts">
	import { isFilteredOut, isFocused } from "../filters.ts";
	import { formatLabel } from "../format.ts";
	import { REGION_COLORS } from "../region-colors.ts";
	import {
		EXTRA_CLICK_AREAS,
		MAPPED_REGIONS,
		REGION_MAP_VIEW_BOX,
		REGION_PATHS,
	} from "../region-map.ts";
	import SvgToggle from "./SvgToggle.svelte";
	import type { Region } from "../schemas/region.ts";

	const {
		selected,
		onselect,
	}: {
		selected: Region | undefined;
		onselect: (_region: Region) => void;
	} = $props();
</script>

<svg viewBox={REGION_MAP_VIEW_BOX} role="group" aria-label="Region">
	{#each MAPPED_REGIONS as region (region)}
		<SvgToggle
			label={formatLabel(region)}
			path={REGION_PATHS[region]}
			fill={REGION_COLORS[region].background}
			pressed={isFocused(selected, region)}
			dimmed={isFilteredOut(selected, region)}
			onpress={() => {
				onselect(region);
			}}
		>
			{#if EXTRA_CLICK_AREAS[region] !== undefined}
				<path class="click-area" d={EXTRA_CLICK_AREAS[region]} />
			{/if}
		</SvgToggle>
	{/each}
</svg>
<div class="caption">
	<span>
		{selected === undefined ? "All regions" : formatLabel(selected)}
	</span>
	<button
		type="button"
		class:dimmed={isFilteredOut(selected, "anywhere")}
		aria-pressed={isFocused(selected, "anywhere")}
		style:background={REGION_COLORS.anywhere.background}
		onclick={() => {
			onselect("anywhere");
		}}
	>
		{formatLabel("anywhere")}
	</button>
</div>

<style>
	svg {
		--toggle-stroke: var(--table);
		--toggle-stroke-width: 0.5;
		--toggle-focus-width: 3;
		--toggle-focus-paint-order: stroke;
		display: block;
		width: 100%;
		overflow: visible;
		stroke-linejoin: round;
	}

	.click-area {
		fill: transparent;
	}

	.caption {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.1in;
		font-weight: 600;
	}

	button {
		min-height: 2rem;
		padding: 0 0.8rem;
		border-radius: 1in;
		color: var(--ink);
		font-size: 0.8rem;
		transition: opacity 0.15s;
	}

	.dimmed {
		opacity: var(--dimmed-opacity);
	}

	button:hover,
	button:focus-visible {
		opacity: 1;
	}
</style>
