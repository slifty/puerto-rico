<script lang="ts">
	import { formatLabel, formatTimes } from "../format.ts";
	import { timeSchema } from "../schemas/time.ts";
	import type { Time } from "../schemas/time.ts";

	const { times }: { times: readonly Time[] } = $props();

	const label = $derived(formatTimes(times));
</script>

<div class="bar" role="img" aria-label="Time: {label}" title={label}>
	{#each timeSchema.options as time (time)}
		<span class:filled={times.includes(time)}>{formatLabel(time)}</span>
	{/each}
</div>

<style>
	.bar {
		display: grid;
		grid-auto-columns: 1fr;
		grid-auto-flow: column;
		overflow: hidden;
		border: 1.5px solid var(--ink);
		border-radius: 0.06in;
		background: var(--paper);
	}

	span {
		padding: 0.03in 0;
		color: var(--ink);
		font-size: 0.65rem;
		font-weight: 600;
		text-align: center;
	}

	span + span {
		border-left: 1.5px solid var(--ink);
	}

	.filled {
		background: var(--ink);
		color: var(--paper);
	}

	.filled + .filled {
		border-left-color: var(--paper);
	}
</style>
