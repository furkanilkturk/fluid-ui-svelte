<script lang="ts">
	import { page } from '$app/state';
	import { Page } from '$lib/components';
	import { Container, Text, Link, Badge } from '$lib/base';

	const status = $derived(page.status || 404);
	const message = $derived(
		page.error?.message ||
			(status === 404 ? 'Component or guide not found' : 'Failed to load documentation page')
	);
</script>

<Page
	title={`Fluid UI - Documentation ${status}`}
	description="The requested documentation page could not be found."
>
	<Container class="documentation-page">
		<Container class="documentation-stack">
			<Container class="documentation-block">
				<Badge variant={status === 404 ? 'warning' : 'error'} class="w-fit font-mono text-xs">
					{status} Error
				</Badge>
				<Text type="h1" class="documentation-page-title mt-2">
					{status === 404 ? 'Document Not Found' : 'Documentation Error'}
				</Text>
				<Text class="documentation-lede">
					{message}. The component or guide you are looking for might have been moved or does not
					exist in the registry.
				</Text>
			</Container>

			<Container class="documentation-block">
				<Text type="h2" class="documentation-subtitle">Popular Components</Text>
				<Text class="documentation-body">Explore these core building blocks to get started:</Text>
				<Container class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
					<Link
						href="/documentation/base/button"
						class="flex flex-col gap-1 rounded-md border border-border bg-surface-raised p-4 transition-colors hover:bg-surface-hover"
					>
						<Text type="h3" class="font-semibold text-content">Button</Text>
						<Text type="p" class="text-xs text-content-muted">
							Interactive action trigger with async loading states.
						</Text>
					</Link>
					<Link
						href="/documentation/components/combobox"
						class="flex flex-col gap-1 rounded-md border border-border bg-surface-raised p-4 transition-colors hover:bg-surface-hover"
					>
						<Text type="h3" class="font-semibold text-content">Combobox</Text>
						<Text type="p" class="text-xs text-content-muted">
							Searchable dropdown with single and multi-select.
						</Text>
					</Link>
					<Link
						href="/documentation/components/modal"
						class="flex flex-col gap-1 rounded-md border border-border bg-surface-raised p-4 transition-colors hover:bg-surface-hover"
					>
						<Text type="h3" class="font-semibold text-content">Modal</Text>
						<Text type="p" class="text-xs text-content-muted">
							Accessible dialog overlay with scroll lock.
						</Text>
					</Link>
					<Link
						href="/documentation/base/select"
						class="flex flex-col gap-1 rounded-md border border-border bg-surface-raised p-4 transition-colors hover:bg-surface-hover"
					>
						<Text type="h3" class="font-semibold text-content">Select</Text>
						<Text type="p" class="text-xs text-content-muted">
							Native select wrapper supporting option arrays.
						</Text>
					</Link>
					<Link
						href="/documentation/components/tabs"
						class="flex flex-col gap-1 rounded-md border border-border bg-surface-raised p-4 transition-colors hover:bg-surface-hover"
					>
						<Text type="h3" class="font-semibold text-content">Tabs</Text>
						<Text type="p" class="text-xs text-content-muted">
							Accessible tab switcher with keyboard navigation.
						</Text>
					</Link>
					<Link
						href="/documentation/theme"
						class="flex flex-col gap-1 rounded-md border border-border bg-surface-raised p-4 transition-colors hover:bg-surface-hover"
					>
						<Text type="h3" class="font-semibold text-content">Theme Editor</Text>
						<Text type="p" class="text-xs text-content-muted">
							Customize OKLCH color ramps and export CSS.
						</Text>
					</Link>
				</Container>
			</Container>

			<Container class="flex items-center gap-3 pt-4">
				<Link href="/documentation/getting-started" class="fluid-button fluid-button-primary">
					Getting Started Guide
				</Link>
				<Link href="/" class="fluid-button fluid-button-outline">Return Home</Link>
			</Container>
		</Container>
	</Container>
</Page>
