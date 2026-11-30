<script lang="ts">
	import type { Filters } from "#lib/filters.ts";
	import ActivityCard from "#lib/components/ActivityCard.svelte";
	import DeckHeader from "#lib/components/DeckHeader.svelte";
	import { ACTIVITIES } from "#lib/data/activities.ts";
	import { NO_FILTERS, filterActivities } from "#lib/filters.ts";
	import { sortActivities } from "#lib/sort.ts";

	const deck = sortActivities(ACTIVITIES);

	let filters = $state.raw<Filters>(NO_FILTERS);

	const shown = $derived(filterActivities(deck, filters));
</script>

<svelte:head>
	<title>Puerto Rico</title>
</svelte:head>

<DeckHeader bind:filters shownCount={shown.length} totalCount={deck.length} />

<main>
	{#each shown as activity (activity.id)}
		<ActivityCard {activity} />
	{:else}
		<p>No cards match. Try changing a filter.</p>
	{/each}
</main>

<style>
	main {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 0.25in;
		padding: 0.3in 0.25in 0.4in;
	}

	@media print {
		main {
			padding-top: 0;
		}
	}
</style>
