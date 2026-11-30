<script lang="ts">
	import { isFilteredOut, isFocused } from "../filters.ts";
	import { ANYWHERE_SYMBOL, formatLabel } from "../format.ts";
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
		class:selected={isFocused(selected, "anywhere")}
		aria-label={formatLabel("anywhere")}
		aria-pressed={isFocused(selected, "anywhere")}
		title={formatLabel("anywhere")}
		style:--anywhere-background={REGION_COLORS.anywhere.background}
		onclick={() => {
			onselect("anywhere");
		}}
	>
		{ANYWHERE_SYMBOL}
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
		flex: none;
		width: 2.75rem;
		height: 2.75rem;
		padding: 0;
		border-radius: 50%;
		background: var(--anywhere-background);
		font-size: 1.5rem;
		line-height: 1;
		transition:
			opacity 0.15s,
			background 0.15s,
			box-shadow 0.15s;
	}

	.selected {
		background: var(--selected);
		box-shadow: 0 0 0 4px var(--paper);
	}

	.selected:focus-visible {
		outline-offset: 6px;
	}

	.dimmed {
		opacity: var(--dimmed-opacity);
	}

	button:hover,
	button:focus-visible {
		opacity: 1;
	}
</style>
