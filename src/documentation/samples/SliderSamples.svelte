<script lang="ts">
	import { Text } from '$lib/base';
	import { Slider, CodeBlock } from '$lib/components';
	import { codeBlockContents } from './codeBlockContents';

	let volume = $state(65);
	let stepValue = $state(2.5);
</script>

<div class="flex flex-col gap-8">
	<div>
		<Text type="h3" class="mb-2 font-semibold">Standard Slider</Text>
		<div class="flex max-w-sm flex-col gap-2">
			<Slider bind:value={volume} min={0} max={100} showValue />
		</div>
		<div class="mt-4">
			<CodeBlock code={codeBlockContents.sliderBasic} language="svelte" />
		</div>
	</div>

	<div>
		<Text type="h3" class="mb-2 font-semibold">Stepped Slider</Text>
		<div class="flex max-w-sm flex-col gap-2">
			<Slider bind:value={stepValue} min={0} max={10} step={0.5} showValue />
		</div>
		<div class="mt-4">
			<CodeBlock code={codeBlockContents.sliderStep} language="svelte" />
		</div>
	</div>
</div>
