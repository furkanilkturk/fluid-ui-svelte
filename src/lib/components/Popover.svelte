<script lang="ts">
	import { Container, Button } from '$lib/base';
	import { mergeClasses } from '$lib/utilities/common';
	import { fade, type TransitionConfig } from 'svelte/transition';
	import type { Snippet } from 'svelte';

	let {
		variant = '',
		componentId = crypto.randomUUID(),
		trigger,
		content,
		isOpen = $bindable(false),
		position = 'bottom',
		transitionFn = fade,
		transitionParams = { duration: 150 }
	}: {
		variant?: string;
		componentId?: string;
		trigger: Snippet<[{ isOpen: boolean }]>;
		content: Snippet;
		isOpen?: boolean;
		position?: 'top' | 'bottom' | 'left' | 'right';
		transitionFn?: (node: Element, params?: any) => TransitionConfig;
		transitionParams?: any;
	} = $props();

	function toggle() {
		isOpen = !isOpen;
	}

	function close() {
		isOpen = false;
	}

	function handleKeydown(event: KeyboardEvent) {
		if (event.key === 'Escape') {
			close();
		}
	}
</script>

<Container
	id={componentId}
	class={mergeClasses(variant, 'fluid-popover-container inline-block')}
	onkeydown={handleKeydown}
>
	<Button
		onclick={async () => toggle()}
		class={mergeClasses(variant, 'fluid-popover-trigger inline-block')}
		aria-expanded={isOpen}
		aria-haspopup="true"
	>
		{@render trigger({ isOpen })}
	</Button>

	{#if isOpen}
		<Container
			id="{componentId}-content"
			onclick={async (e) => e.stopPropagation()}
			onkeydown={(e) => e.stopPropagation()}
			role="presentation"
			class={mergeClasses(variant, `fluid-popover-content fluid-popover-${position}`)}
			{transitionFn}
			{transitionParams}
		>
			{@render content()}
		</Container>
		<Container
			id="{componentId}-backdrop"
			class="fluid-popover-backdrop fixed inset-0 z-40"
			onclick={async () => close()}
			onkeydown={(e) => e.key === 'Enter' && close()}
			role="presentation"
		/>
	{/if}
</Container>
