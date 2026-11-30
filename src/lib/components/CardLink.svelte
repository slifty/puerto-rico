<script lang="ts">
	const { url, name }: { url: string; name: string } = $props();
</script>

<a
	href={url}
	target="_blank"
	rel="external noopener noreferrer"
	aria-label="Learn more about {name} (opens in a new window)"
></a>

<style>
	a {
		position: absolute;
		inset: 0;
		border-radius: var(--card-radius);
	}

	@media print {
		a {
			display: none;
		}
	}
</style>
