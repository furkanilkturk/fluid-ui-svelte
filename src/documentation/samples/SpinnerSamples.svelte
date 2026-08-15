<script lang="ts">
	import { Button, Text } from '$lib/base';
	import { Spinner, CodeBlock } from '$lib/components';
	import { codeBlockContents } from './codeBlockContents';
</script>

<div class="flex flex-col gap-8">
	<div>
		<Text type="h3" class="mb-2 font-semibold">Spinner Sizes</Text>
		<div class="flex items-center gap-6">
			<Spinner size="sm" />
			<Spinner size="md" />
			<Spinner size="lg" />
			<Spinner size="xl" />
		</div>
		<div class="mt-4">
			<CodeBlock code={codeBlockContents.spinnerSizes} language="svelte" />
		</div>
	</div>

	<div>
		<Text type="h3" class="mb-2 font-semibold">Inside Buttons</Text>
		<div class="flex items-center gap-3">
			<Button onclick={async () => {}} class="flex items-center gap-2">
				<Spinner size="sm" class="text-white" />
				<Text type="span">Submitting...</Text>
			</Button>
		</div>
		<div class="mt-4">
			<CodeBlock code={codeBlockContents.spinnerBasic} language="svelte" />
		</div>
	</div>
</div>
