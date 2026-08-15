<script lang="ts">
	import { Text } from '$lib/base';
	import { Combobox, CodeBlock } from '$lib/components';
	import { codeBlockContents } from './codeBlockContents';

	let singleSelection = $state('');
	let multiSelection = $state<string[]>(['svelte', 'tailwind']);

	const frameworkOptions = [
		{ value: 'svelte', label: 'Svelte' },
		{ value: 'react', label: 'React' },
		{ value: 'vue', label: 'Vue' },
		{ value: 'angular', label: 'Angular' },
		{ value: 'solid', label: 'SolidJS' },
		{ value: 'tailwind', label: 'Tailwind CSS' },
		{ value: 'typescript', label: 'TypeScript' }
	];
</script>

<div class="flex flex-col gap-8">
	<div>
		<Text type="h3" class="mb-2 font-semibold">Single Selection Combobox</Text>
		<div class="flex max-w-xs flex-col gap-2">
			<Combobox
				bind:value={singleSelection}
				options={frameworkOptions}
				placeholder="Choose a framework..."
			/>
			<Text type="p" class="text-xs text-content-muted">
				Selected: <span class="font-medium text-content">{singleSelection || 'None'}</span>
			</Text>
		</div>
		<div class="mt-4">
			<CodeBlock code={codeBlockContents.comboboxBasic} language="svelte" />
		</div>
	</div>

	<div>
		<Text type="h3" class="mb-2 font-semibold">Multi Selection Combobox</Text>
		<div class="flex max-w-xs flex-col gap-2">
			<Combobox
				bind:value={multiSelection}
				options={frameworkOptions}
				multiple
				placeholder="Select technologies..."
			/>
			<Text type="p" class="text-xs text-content-muted">
				Selected ({multiSelection.length}):
				<span class="font-medium text-content">{multiSelection.join(', ') || 'None'}</span>
			</Text>
		</div>
		<div class="mt-4">
			<CodeBlock code={codeBlockContents.comboboxMultiple} language="svelte" />
		</div>
	</div>
</div>
