<script lang="ts">
	import type { Snippet } from "svelte";

	const {
		label,
		path,
		fill,
		pressed,
		dimmed,
		onpress,
		children,
	}: {
		label: string;
		path: string;
		fill: string;
		pressed: boolean;
		dimmed: boolean;
		onpress: () => void;
		children?: Snippet;
	} = $props();

	const ACTIVATION_KEYS: readonly string[] = ["Enter", " "];

	const pressWithKeyboard = (event: KeyboardEvent): void => {
		if (ACTIVATION_KEYS.includes(event.key)) {
			event.preventDefault();
			onpress();
		}
	};
</script>

<g
	class:dimmed
	role="button"
	tabindex="0"
	aria-label={label}
	aria-pressed={pressed}
	onclick={onpress}
	onkeydown={pressWithKeyboard}
>
	<title>{label}</title>
	<path d={path} style:fill />
	{@render children?.()}
</g>

<style>
	g {
		cursor: pointer;
		transition: opacity 0.15s;
	}

	path {
		stroke: var(--toggle-stroke);
		stroke-width: var(--toggle-stroke-width);
	}

	.dimmed {
		opacity: var(--dimmed-opacity);
	}

	g:hover,
	g:focus-visible {
		opacity: 1;
	}

	g:focus-visible {
		outline: none;
	}

	g:focus-visible path {
		stroke: var(--focus);
		stroke-width: var(--toggle-focus-width);
		paint-order: var(--toggle-focus-paint-order, normal);
	}
</style>
