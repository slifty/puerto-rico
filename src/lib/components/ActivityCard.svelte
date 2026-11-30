<script lang="ts">
	import { MAX_COST_LEVEL, costLevel } from "../cost.ts";
	import {
		formatCost,
		formatIntensity,
		formatLabel,
		formatTimes,
		formatTypeSymbol,
	} from "../format.ts";
	import { MAX_INTENSITY } from "../schemas/intensity.ts";
	import type { Activity } from "../schemas/activity.ts";

	const { activity }: { activity: Activity } = $props();

	const cost = $derived(formatCost(activity.estimatedCostDollars));
	const costLabel = $derived(
		activity.estimatedCostDollars === 0
			? cost
			: `${String(costLevel(activity.estimatedCostDollars))} out of ${String(MAX_COST_LEVEL)}`,
	);
</script>

<article>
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

	<p>{activity.description}</p>

	<dl>
		<div>
			<dt>Region</dt>
			<dd>{formatLabel(activity.region)}</dd>
		</div>
		<div>
			<dt>Cost</dt>
			<dd>
				<span role="img" aria-label={costLabel}>
					{cost}
				</span>
			</dd>
		</div>
		<div>
			<dt>Intensity</dt>
			<dd>
				<span
					role="img"
					aria-label="{activity.intensity} out of {MAX_INTENSITY}"
				>
					{formatIntensity(activity.intensity)}
				</span>
			</dd>
		</div>
		<div>
			<dt>Duration</dt>
			<dd>{formatLabel(activity.duration)}</dd>
		</div>
		<div>
			<dt>Time</dt>
			<dd>{formatTimes(activity.times)}</dd>
		</div>
	</dl>
</article>

<style>
	article {
		box-sizing: border-box;
		display: flex;
		flex-direction: column;
		width: 2.5in;
		min-height: 3.5in;
		padding: 0.15in;
		border: 1px solid;
		border-radius: 0.125in;
	}

	header {
		display: flex;
		justify-content: space-between;
		gap: 0.1in;
	}

	h2 {
		margin: 0;
		font-size: 1.1rem;
		line-height: 1.2;
	}

	.type {
		font-size: 1.75rem;
		line-height: 1;
	}

	p {
		margin: 0.15in 0;
		font-size: 0.9rem;
	}

	dl {
		margin: auto 0 0;
		font-size: 0.85rem;
	}

	dl div {
		display: flex;
		justify-content: space-between;
		gap: 0.1in;
		padding: 0.03in 0;
		border-top: 1px solid;
	}

	dd {
		margin: 0;
		font-weight: bold;
		text-align: right;
	}
</style>
