<script lang="ts">
	import { Button, Text } from '$lib/base';
	import { ContextMenu, CodeBlock } from '$lib/components';
	import { codeBlockContents } from './codeBlockContents';

	let lastAction = $state('None');
</script>

<div class="flex flex-col gap-6">
	<div>
		<Text type="h3" class="mb-2 font-semibold">Context Menu Trigger</Text>
		<div class="flex flex-col gap-3">
			<ContextMenu>
				{#snippet trigger()}
					<div
						class="flex h-36 w-full max-w-md cursor-context-menu items-center justify-center rounded-lg border-2 border-dashed border-border bg-surface-sunken p-6 text-center text-sm text-content-muted transition-colors hover:border-primary-500"
					>
						<Text type="p">Right-click anywhere inside this target area</Text>
					</div>
				{/snippet}
				{#snippet menu({ close })}
					<div class="flex min-w-[140px] flex-col gap-0.5">
						<Button
							onclick={async () => {
								lastAction = 'Edit';
								close();
							}}
							class="w-full justify-start px-2.5 py-1.5 text-left text-xs"
						>
							Edit Item
						</Button>
						<Button
							onclick={async () => {
								lastAction = 'Duplicate';
								close();
							}}
							class="w-full justify-start px-2.5 py-1.5 text-left text-xs"
						>
							Duplicate
						</Button>
						<Button
							onclick={async () => {
								lastAction = 'Delete';
								close();
							}}
							class="w-full justify-start px-2.5 py-1.5 text-left text-xs text-error-600"
						>
							Delete
						</Button>
					</div>
				{/snippet}
			</ContextMenu>

			<Text type="p" class="text-xs text-content-muted">
				Last action clicked: <span class="font-medium text-content">{lastAction}</span>
			</Text>
		</div>
		<div class="mt-4">
			<CodeBlock code={codeBlockContents.contextMenuBasic} language="svelte" />
		</div>
	</div>
</div>
