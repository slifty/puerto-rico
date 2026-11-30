<script lang="ts">
	import { formatLabel } from "../format.ts";
	import type { Duration } from "../schemas/duration.ts";

	const { duration }: { duration: Duration } = $props();

	const QUARTER = 0.25;
	const HALF = 0.5;
	const FULL = 1;

	const FILLED_FRACTIONS: Readonly<Record<Duration, number>> = {
		"quarter-day": QUARTER,
		"half-day": HALF,
		"full-day": FULL,
	};

	const label = $derived(formatLabel(duration));
</script>

<svg viewBox="0 0 40 40" role="img" aria-label="Duration: {label}">
	<title>{label}</title>
	<circle class="face" cx="20" cy="20" r="18" />
	<circle
		class="filled"
		cx="20"
		cy="20"
		r="9"
		pathLength="1"
		stroke-dasharray="{FILLED_FRACTIONS[duration]} 1"
		transform="rotate(-90 20 20)"
	/>
	<circle class="outline" cx="20" cy="20" r="18" />
</svg>

<style>
	svg {
		display: block;
		width: 0.36in;
		height: 0.36in;
	}

	.face {
		fill: var(--paper);
	}

	.filled {
		fill: none;
		stroke: var(--ink);
		stroke-width: 18;
	}

	.outline {
		fill: none;
		stroke: var(--ink);
		stroke-width: 2.5;
	}
</style>
