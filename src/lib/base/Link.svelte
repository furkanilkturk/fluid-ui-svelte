<script lang="ts">
	import type { HTMLAnchorAttributes } from 'svelte/elements';
	import { mergeClasses } from '$lib/utilities/common';
	import type { Snippet } from 'svelte';

	let {
		class: className = '',
		overrideDefaultStyling = false,
		children,
		...rest
	}: {
		class?: string;
		overrideDefaultStyling?: boolean;
		children: Snippet;
	} & HTMLAnchorAttributes = $props();
</script>

<a
	{...rest}
	class={mergeClasses(
		className.includes('fluid-button') || overrideDefaultStyling ? '' : 'fluid-link',
		className
	)}
>
	{@render children()}
</a>
