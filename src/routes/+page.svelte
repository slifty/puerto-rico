<script lang="ts">
	import ActivityCard from "#lib/components/ActivityCard.svelte";
	import { ACTIVITIES } from "#lib/data/activities.ts";
</script>

<svelte:head>
	<title>Puerto Rico</title>
</svelte:head>

<header>
	<h1>Puerto Rico</h1>
	<p>A board game except actually it's planning our vacation</p>
</header>

<main>
	{#each ACTIVITIES as activity (activity.id)}
		<ActivityCard {activity} />
	{/each}
</main>

<style>
	header {
		margin-bottom: 0.4in;
		text-align: center;
	}

	h1 {
		margin: 0;
		font-family: var(--display-font);
		font-size: 2.75rem;
		line-height: 1.1;
	}

	header p {
		margin: 0.1in 0 0;
	}

	main {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 0.25in;
	}
</style>
