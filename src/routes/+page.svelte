<script lang="ts">
	import ActivityCard from "#lib/components/ActivityCard.svelte";
	import { ACTIVITIES } from "#lib/data/activities.ts";
</script>

<svelte:head>
	<title>Puerto Rico</title>
</svelte:head>

<h1>Puerto Rico</h1>
<p>A board game except actually it's planning our vacation</p>

<main>
	{#each ACTIVITIES as activity (activity.id)}
		<ActivityCard {activity} />
	{/each}
</main>

<style>
	main {
		display: flex;
		flex-wrap: wrap;
		gap: 0.25in;
	}
</style>
