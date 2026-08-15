<script lang="ts">
	import { Kbd, Text } from '$lib/base';
	import { CodeBlock } from '$lib/components';
	import { codeBlockContents } from './codeBlockContents';
</script>

<div class="flex flex-col gap-6">
	<div>
		<Text type="h3" class="mb-2 font-semibold">Keyboard Shortcut Badges</Text>
		<div class="flex flex-wrap items-center gap-3">
			<div class="flex items-center gap-1.5 text-sm text-content">
				<Text type="span">Save:</Text>
				<Kbd>Ctrl</Kbd>
				<Text type="span">+</Text>
				<Kbd>S</Kbd>
			</div>
			<div class="flex items-center gap-1.5 text-sm text-content">
				<Text type="span">Command Palette:</Text>
				<Kbd>⌘</Kbd>
				<Kbd>K</Kbd>
			</div>
			<div class="flex items-center gap-1.5 text-sm text-content">
				<Text type="span">Cancel:</Text>
				<Kbd>Esc</Kbd>
			</div>
		</div>
		<div class="mt-4">
			<CodeBlock code={codeBlockContents.kbdBasic} language="svelte" />
		</div>
	</div>
</div>
