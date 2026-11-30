<script lang="ts">
	import { on } from "svelte/events";
	import { filterLabel } from "../filter-display.ts";
	import FilterControl from "./FilterControl.svelte";
	import type { FilterKey, Filters } from "../filters.ts";
	import type { Attachment } from "svelte/attachments";

	const {
		filterKey,
		filters,
		onchange,
		onclose,
	}: {
		filterKey: FilterKey;
		filters: Filters;
		onchange: (_filters: Filters) => void;
		onclose: () => void;
	} = $props();

	let dialog = $state<HTMLDialogElement>();

	const close = (): void => {
		dialog?.close();
	};

	const openAsModal: Attachment<HTMLDialogElement> = (element) => {
		element.showModal();
	};

	const closeOnBackdropClick: Attachment<HTMLDialogElement> = (element) =>
		on(element, "click", ({ target }) => {
			if (target === element) {
				element.close();
			}
		});
</script>

<dialog
	bind:this={dialog}
	aria-label={filterLabel(filterKey)}
	{onclose}
	{@attach openAsModal}
	{@attach closeOnBackdropClick}
>
	<div class="content">
		<div class="heading">
			<h2>{filterLabel(filterKey)}</h2>
			<button type="button" aria-label="Close" onclick={close}>✕</button>
		</div>
		<div class:ring={filterKey === "type"}>
			<FilterControl
				{filterKey}
				{filters}
				onchange={(changed) => {
					onchange(changed);
					close();
				}}
			/>
		</div>
	</div>
</dialog>

<style>
	dialog {
		box-sizing: border-box;
		width: 26rem;
		max-width: calc(100vw - 1.5rem);
		padding: 0;
		border: 0;
		border-radius: 0.2in;
		background: var(--table);
		box-shadow: 0 5px 20px rgb(0 0 0 / 50%);
		color: var(--paper);
	}

	dialog::backdrop {
		background: rgb(0 0 0 / 55%);
	}

	.content {
		padding: 0.5rem 1rem 1rem;
	}

	.heading {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-bottom: 0.5rem;
	}

	h2 {
		margin: 0;
		font-family: var(--display-font);
		font-size: 1.25rem;
	}

	button {
		width: 2.75rem;
		height: 2.75rem;
		background: none;
		color: inherit;
	}

	.ring {
		width: min(100%, 18rem, 100dvh - 8rem);
		margin: 0 auto;
	}
</style>
