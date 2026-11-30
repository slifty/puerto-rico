<script lang="ts">
	import {
		FILTER_KEYS,
		describeFilterValue,
		filterIcon,
	} from "../filter-display.ts";
	import FilterDialog from "./FilterDialog.svelte";
	import FilterIcon from "./FilterIcon.svelte";
	import type { FilterKey, Filters } from "../filters.ts";

	const {
		filters,
		onchange,
	}: {
		filters: Filters;
		onchange: (_filters: Filters) => void;
	} = $props();

	let openFilter = $state<FilterKey>();
</script>

<div class="buttons" role="group" aria-label="Filters">
	{#each FILTER_KEYS as key (key)}
		<button
			type="button"
			class:selected={filters[key] !== undefined}
			aria-haspopup="dialog"
			aria-label={describeFilterValue(key, filters[key])}
			onclick={() => {
				openFilter = key;
			}}
		>
			<FilterIcon icon={filterIcon(key, filters[key])} />
		</button>
	{/each}
</div>
{#if openFilter !== undefined}
	<FilterDialog
		filterKey={openFilter}
		{filters}
		{onchange}
		onclose={() => {
			openFilter = undefined;
		}}
	/>
{/if}

<style>
	.buttons {
		display: var(--filter-buttons-display, flex);
		gap: 0.15in;
	}

	button {
		box-sizing: border-box;
		width: 3.5rem;
		height: 3.5rem;
		padding: 0.6rem;
		border: 3px solid var(--ink);
		border-radius: 50%;
		background: var(--paper);
		box-shadow: 0 3px 8px rgb(0 0 0 / 45%);
	}

	.selected {
		border-color: var(--selected);
	}
</style>
