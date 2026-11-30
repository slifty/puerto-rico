<script lang="ts">
	import { isFilteredOut, isFocused } from "../filters.ts";

	interface Segment {
		readonly value: number;
		readonly label: string;
		readonly description: string;
	}

	const {
		label,
		segments,
		selected,
		onselect,
	}: {
		label: string;
		segments: readonly Segment[];
		selected: number | undefined;
		onselect: (_value: number) => void;
	} = $props();
</script>

<div class="bar" role="group" aria-label={label}>
	{#each segments as segment (segment.value)}
		<button
			type="button"
			class:dimmed={isFilteredOut(selected, segment.value)}
			aria-label={segment.description}
			aria-pressed={isFocused(selected, segment.value)}
			onclick={() => {
				onselect(segment.value);
			}}
		>
			{segment.label}
		</button>
	{/each}
</div>

<style>
	.bar {
		display: flex;
		border-radius: 0.1in;
		background: var(--ink);
	}

	button {
		flex: 1 1 auto;
		min-height: 2.75rem;
		padding: 0 0.35rem;
		background: var(--paper);
		color: var(--ink);
		font-size: 0.85rem;
		font-weight: 600;
		white-space: nowrap;
		transition:
			background 0.15s,
			color 0.15s;
	}

	button + button {
		border-left: 1.5px solid var(--ink);
	}

	button:first-child {
		border-radius: 0.1in 0 0 0.1in;
	}

	button:last-child {
		border-radius: 0 0.1in 0.1in 0;
	}

	.dimmed {
		background: var(--ink);
		color: var(--paper);
	}

	.dimmed + .dimmed {
		border-left-color: var(--paper);
	}

	button:focus-visible {
		z-index: 1;
	}
</style>
