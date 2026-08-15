<script lang="ts">
	import { Select, Text } from '$lib/base';
	import { CodeBlock } from '$lib/components';
	import { codeBlockContents } from './codeBlockContents';

	let selectedCountry = $state('us');

	const countryOptions = [
		{ value: 'us', label: 'United States' },
		{ value: 'ca', label: 'Canada' },
		{ value: 'uk', label: 'United Kingdom' },
		{ value: 'de', label: 'Germany' },
		{ value: 'jp', label: 'Japan' }
	];
</script>

<div class="flex flex-col gap-6">
	<div>
		<Text type="h3" class="mb-2 font-semibold">Default Select</Text>
		<div class="flex max-w-xs flex-col gap-3">
			<Select bind:value={selectedCountry} options={countryOptions} />
			<Text type="p" class="text-xs text-content-muted">
				Selected Value: <span class="font-medium text-content">{selectedCountry}</span>
			</Text>
		</div>
		<div class="mt-4">
			<CodeBlock code={codeBlockContents.selectBasic} language="svelte" />
		</div>
	</div>
</div>
