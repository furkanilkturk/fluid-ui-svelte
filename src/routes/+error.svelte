<script lang="ts">
	import { page } from '$app/state';
	import { Page } from '$lib/components';
	import { Container, Text, Link, Badge } from '$lib/base';

	const status = $derived(page.status || 404);
	const message = $derived(
		page.error?.message || (status === 404 ? 'Page not found' : 'An unexpected error occurred')
	);
</script>

<Page
	title={`Fluid UI - ${status} ${status === 404 ? 'Not Found' : 'Error'}`}
	description="The requested page could not be found."
>
	<Container class="flex min-h-[70vh] flex-col items-center justify-center px-4 py-16 text-center">
		<Container class="flex max-w-md flex-col items-center gap-6">
			<Badge variant={status === 404 ? 'warning' : 'error'} class="px-3 py-1 font-mono text-sm">
				{status}
			</Badge>

			<Container class="flex flex-col gap-2">
				<Text type="h1" class="text-3xl font-bold tracking-tight text-content md:text-4xl">
					{status === 404 ? 'Lost in fluid space' : 'Something went wrong'}
				</Text>
				<Text type="p" class="text-content-muted">
					{message}
				</Text>
			</Container>

			<Container class="flex flex-wrap items-center justify-center gap-3 pt-2">
				<Link href="/" class="fluid-button fluid-button-primary">Return Home</Link>
				<Link href="/documentation/getting-started" class="fluid-button fluid-button-outline">
					Documentation
				</Link>
			</Container>
		</Container>
	</Container>
</Page>
