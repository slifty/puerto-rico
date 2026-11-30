<script lang="ts">
	import { isFilteredOut, isFocused } from "../filters.ts";
	import { formatLabel, formatTypeSymbol } from "../format.ts";
	import { sliceCenter, slicePath } from "../ring.ts";
	import { activityTypeSchema } from "../schemas/activity-type.ts";
	import SvgToggle from "./SvgToggle.svelte";
	import type { ActivityType } from "../schemas/activity-type.ts";

	const {
		selected,
		onselect,
	}: {
		selected: ActivityType | undefined;
		onselect: (_type: ActivityType) => void;
	} = $props();

	const OUTER_RADIUS = 98;
	const INNER_RADIUS = 52;
	const ICON_RADIUS = 75;

	const types = activityTypeSchema.options;

	const slices = types.map((type, index) => ({
		type,
		path: slicePath(index, types.length, INNER_RADIUS, OUTER_RADIUS),
		center: sliceCenter(index, types.length, ICON_RADIUS),
	}));
</script>

<svg viewBox="-100 -100 200 200" role="group" aria-label="Activity type">
	{#each slices as { type, path, center } (type)}
		<SvgToggle
			label={formatLabel(type)}
			{path}
			fill="var(--paper)"
			pressed={isFocused(selected, type)}
			dimmed={isFilteredOut(selected, type)}
			onpress={() => {
				onselect(type);
			}}
		>
			<text class="icon" x={center.x} y={center.y}>
				{formatTypeSymbol(type)}
			</text>
		</SvgToggle>
	{/each}
	<text class="name" x="0" y="0" aria-hidden="true">
		{selected === undefined ? "All" : formatLabel(selected)}
	</text>
</svg>

<style>
	svg {
		--toggle-stroke: var(--ink);
		--toggle-stroke-width: 2;
		--toggle-focus-width: 5;
		display: block;
		width: 100%;
		overflow: visible;
	}

	text {
		text-anchor: middle;
		dominant-baseline: central;
		pointer-events: none;
	}

	.icon {
		font-size: 28px;
	}

	.name {
		fill: var(--paper);
		font-size: 15px;
		font-weight: 600;
	}
</style>
