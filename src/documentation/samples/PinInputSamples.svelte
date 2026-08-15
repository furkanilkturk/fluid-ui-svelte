<script lang="ts">
	import { Text } from '$lib/base';
	import { PinInput, CodeBlock } from '$lib/components';
	import { codeBlockContents } from './codeBlockContents';

	let pinCode = $state('');
	let completedCode = $state('');
</script>

<div class="flex flex-col gap-6">
	<div>
		<Text type="h3" class="mb-2 font-semibold">6-Digit Verification Code</Text>
		<div class="flex flex-col gap-3">
			<PinInput
				bind:value={pinCode}
				length={6}
				onComplete={(code) => {
					completedCode = code;
				}}
			/>
			<Text type="p" class="text-xs text-content-muted">
				Current Value: <span class="font-mono font-medium text-content">{pinCode || 'Empty'}</span>
				{#if completedCode}
					&bull; <span class="font-semibold text-success-600">Completed: {completedCode}</span>
				{/if}
			</Text>
		</div>
		<div class="mt-4">
			<CodeBlock code={codeBlockContents.pinInputBasic} language="svelte" />
		</div>
	</div>
</div>
