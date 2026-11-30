<script lang="ts">
	import { NO_FILTERS, hasFilters } from "../filters.ts";
	import FilterButtons from "./FilterButtons.svelte";
	import FilterControl from "./FilterControl.svelte";
	import type { FilterKey, Filters } from "../filters.ts";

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

	const changeFilters = (changed: Filters): void => {
		filters = changed;
	};
</script>

{#snippet control(filterKey: FilterKey)}
	<FilterControl {filterKey} {filters} onchange={changeFilters} />
{/snippet}

<header>
	<div class="title">
		<h1>Puerto Rico</h1>
		<p>A board game except actually it's planning our vacation</p>
	</div>
	<FilterButtons {filters} onchange={changeFilters} />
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
	<div class="filter bars">
		{@render control("costLevel")}
		{@render control("intensity")}
	</div>
	<div class="filter ring">
		{@render control("type")}
	</div>
	<div class="filter map">
		{@render control("region")}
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

	@media (width < 70rem) or (height >= 44rem) {
		header {
			position: sticky;
			z-index: 1;
			top: 0;
			background: var(--table);
			box-shadow: 0 4px 12px rgb(0 0 0 / 30%);
		}
	}

	@media (width >= 35rem) and (height < 30rem) {
		header {
			grid-template-columns: 1fr auto;
		}

		.status {
			grid-column: 1 / -1;
		}
	}

	@media (width >= 70rem) {
		header {
			--filter-buttons-display: none;
			grid-template-areas:
				"title bars ring map"
				"status bars ring map";
			grid-template-columns:
				1fr minmax(20rem, 1.2fr)
				auto minmax(20rem, 1.2fr);
			gap: 0 0.3in;
		}

		.title {
			grid-area: title;
			place-self: end start;
			text-align: left;
		}

		.status {
			display: flex;
			grid-area: status;
			place-self: start;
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
	}

	@media print {
		header {
			display: none;
		}
	}
</style>
