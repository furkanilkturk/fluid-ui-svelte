<script lang="ts">
	import { Text } from '$lib/base';
	import { Skeleton, CodeBlock } from '$lib/components';
	import { codeBlockContents } from './codeBlockContents';
</script>

<div class="flex flex-col gap-8">
	<div>
		<Text type="h3" class="mb-2 font-semibold">Skeleton Shapes</Text>
		<div class="flex max-w-sm flex-col gap-4">
			<Skeleton shape="text" />
			<Skeleton shape="text" width="60%" />
			<Skeleton shape="rectangle" height="5rem" />
			<div class="flex items-center gap-3">
				<Skeleton shape="circle" width="3rem" height="3rem" />
				<Skeleton shape="circle" width="2rem" height="2rem" />
			</div>
		</div>
		<div class="mt-4">
			<CodeBlock code={codeBlockContents.skeletonBasic} language="svelte" />
		</div>
	</div>

	<div>
		<Text type="h3" class="mb-2 font-semibold">Card Placeholder Example</Text>
		<div
			class="flex max-w-sm items-center gap-4 rounded-lg border border-border bg-surface-raised p-4"
		>
			<Skeleton shape="circle" width="3rem" height="3rem" />
			<div class="flex flex-1 flex-col gap-2">
				<Skeleton shape="text" width="70%" />
				<Skeleton shape="text" width="40%" />
			</div>
		</div>
		<div class="mt-4">
			<CodeBlock code={codeBlockContents.skeletonCard} language="svelte" />
		</div>
	</div>
</div>
