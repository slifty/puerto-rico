<script lang="ts">
	import { costLevel } from "../cost.ts";
	import {
		describeCostLevel,
		describeIntensity,
		formatCostLevel,
		formatIntensity,
		formatLabel,
		formatTypeSymbol,
	} from "../format.ts";
	import { REGION_COLORS } from "../region-colors.ts";
	import CardLink from "./CardLink.svelte";
	import DurationCircle from "./DurationCircle.svelte";
	import TimeBar from "./TimeBar.svelte";
	import type { Activity } from "../schemas/activity.ts";

	const { activity }: { activity: Activity } = $props();

	const colors = $derived(REGION_COLORS[activity.region]);
	const level = $derived(costLevel(activity.estimatedCostDollars));
</script>

<article
	style:--region-background={colors.background}
	style:--region-tag={colors.tag}
>
	<div class="cost" role="img" aria-label="Cost: {describeCostLevel(level)}">
		{formatCostLevel(level)}
	</div>

	<header>
		<h2>{activity.name}</h2>
		<span
			class="type"
			role="img"
			aria-label={formatLabel(activity.type)}
			title={formatLabel(activity.type)}
		>
			{formatTypeSymbol(activity.type)}
		</span>
	</header>

	<div class="region">{formatLabel(activity.region)}</div>

	<p>{activity.description}</p>

	{#if activity.season !== undefined}
		<p class="season">Season: {activity.season}</p>
	{/if}

	<footer>
		<div class="effort">
			<div class="energy">
				<span>Energy</span>
				<span
					class="bolts"
					role="img"
					aria-label={describeIntensity(activity.intensity)}
				>
					{formatIntensity(activity.intensity)}
				</span>
			</div>
			<DurationCircle duration={activity.duration} />
		</div>
		<TimeBar times={activity.times} />
	</footer>

	{#if activity.url !== undefined}
		<CardLink url={activity.url} name={activity.name} />
	{/if}
</article>

<style>
	article {
		--border-width: 1px;
		--card-radius: 0.125in;
		position: relative;
		box-sizing: border-box;
		display: flex;
		flex-direction: column;
		width: 2.5in;
		min-height: 3.5in;
		padding: 0 0.15in 0.15in;
		border: var(--border-width) solid var(--region-tag);
		border-radius: var(--card-radius);
		background: var(--region-background);
		box-shadow:
			0 1px 1px rgb(0 0 0 / 35%),
			0 5px 12px rgb(0 0 0 / 30%);
		color: var(--ink);
		break-inside: avoid;
		print-color-adjust: exact;
	}

	.cost {
		align-self: center;
		min-width: 0.6in;
		margin-top: calc(-1 * var(--border-width));
		padding: 0.03in 0.14in 0.04in;
		border-radius: 0 0 0.1in 0.1in;
		background: var(--ink);
		color: var(--paper);
		font-weight: 500;
		letter-spacing: 0.06em;
		text-align: center;
	}

	header {
		display: flex;
		justify-content: space-between;
		gap: 0.1in;
		margin-top: 0.1in;
	}

	h2 {
		margin: 0;
		font-family: var(--display-font);
		font-size: 1.1rem;
		line-height: 1.2;
	}

	.type {
		font-size: 1.75rem;
		line-height: 1;
	}

	.region {
		align-self: flex-start;
		margin-top: 0.07in;
		padding: 0.02in 0.09in;
		border-radius: 1in;
		background: var(--region-tag);
		color: var(--paper);
		font-size: 0.7rem;
		font-weight: 700;
	}

	p {
		margin: 0.1in 0;
		font-size: 0.875rem;
		line-height: 1.3;
	}

	.season {
		margin-top: 0;
		font-size: 0.75rem;
		font-style: italic;
	}

	footer {
		display: grid;
		gap: 0.08in;
		margin-top: auto;
	}

	.effort,
	.energy {
		display: flex;
		align-items: center;
	}

	.effort {
		justify-content: space-between;
	}

	.energy {
		gap: 0.08in;
		font-size: 0.85rem;
		font-weight: 700;
	}

	.bolts {
		font-size: 1.25rem;
		line-height: 1;
	}

	@media print {
		article {
			box-shadow: none;
		}
	}
</style>
