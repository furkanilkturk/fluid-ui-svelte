<script lang="ts">
	import { Button, Text } from '$lib/base';
	import { mergeClasses } from '$lib/utilities/common';

	let {
		variant = '',
		componentId = '',
		onclick,
		checked = $bindable(false),
		disabled = false
	}: {
		onclick: (event: Event, checked: boolean) => Promise<unknown>;
		checked?: boolean;
		disabled?: boolean;
		componentId?: string;
		variant?: string;
	} = $props();
</script>

<Button
	role="switch"
	aria-checked={checked}
	id={componentId}
	class={mergeClasses(
		variant,
		`fluid-switch-button relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none disabled:cursor-not-allowed disabled:opacity-50 ${checked ? 'checked' : ''}`
	)}
	onclick={async (event) => {
		if (!disabled) {
			checked = !checked;
			await onclick(event, checked);
		}
	}}
	{disabled}
	overrideDefaultStyling
>
	<Text
		type="span"
		class={mergeClasses(
			variant,
			`fluid-switch-circle pointer-events-none inline-block h-4 w-4 transform rounded-full ring-0 transition duration-200 ease-in-out ${checked ? 'translate-x-4' : 'translate-x-0'}`
		)}
		overrideDefaultStyling
	/>
</Button>
