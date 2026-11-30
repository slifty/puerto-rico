<script lang="ts">
	import { REGION_COLORS } from "../region-colors.ts";
	import { REGION_PATHS, regionViewBox } from "../region-map.ts";
	import type { FilterIcon } from "../filter-display.ts";

	const { icon }: { icon: FilterIcon } = $props();
</script>

{#if icon.kind === "region"}
	<svg viewBox={regionViewBox(icon.region)} aria-hidden="true">
		<path
			d={REGION_PATHS[icon.region]}
			style:fill={REGION_COLORS[icon.region].tag}
		/>
	</svg>
{:else}
	<svg viewBox="-50 -50 100 100" aria-hidden="true">
		<text class="symbol" class:behind={icon.kind === "level"}>
			{icon.symbol}
		</text>
		{#if icon.kind === "level"}
			<text class="level">{icon.level}</text>
		{/if}
	</svg>
{/if}

<style>
	svg {
		display: block;
		width: 100%;
		height: 100%;
	}

	text {
		fill: var(--ink);
		text-anchor: middle;
		dominant-baseline: central;
	}

	.symbol {
		font-size: 80px;
	}

	.behind {
		font-size: 110px;
		transform: translateX(-12px);
	}

	.level {
		font-family: var(--display-font);
		font-size: 56px;
		font-weight: 700;
		stroke: var(--paper);
		stroke-width: 14;
		paint-order: stroke;
		transform: translate(28px, 24px);
	}
</style>
