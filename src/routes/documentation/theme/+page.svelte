<script lang="ts">
	import { Page, CodeBlock, Switch, Accordion } from '$lib/components';
	import { Text, Container, Button, InputField, Table, Link } from '$lib/base';
	import { themeStore, presets } from '../../../documentation/theme/themeState.svelte';
	import {
		colorRoles,
		radiusOptions,
		roleLabels,
		themeToCss,
		buildRamps,
		type RadiusId
	} from '../../../documentation/theme/theme';
	import { rampStops, oklchToHex } from '../../../documentation/theme/color';

	const theme = $derived(themeStore.current);
	const ramps = $derived(buildRamps(theme));
	const generatedCss = $derived(themeToCss(theme));

	let copied = $state(false);
	let previewChecked = $state(true);

	const copyCss = async () => {
		await navigator.clipboard.writeText(generatedCss);
		copied = true;
		setTimeout(() => (copied = false), 2000);
	};
</script>

<Page
	class="documentation-page"
	title="Fluid UI - Theme editor"
	description="Build a Fluid UI theme in the browser. Pick base colours and a radius, watch the whole site restyle, then take the generated CSS."
>
	<Container class="documentation-stack">
		<Container class="documentation-block">
			<Text class="documentation-label">Guides</Text>
			<Text type="h1" class="documentation-page-title">Theme editor</Text>
			<Text class="documentation-lede">
				Every colour and radius in Fluid UI is a CSS custom property, so a theme is just a set of
				values — no build step, no runtime. Change one below and the entire documentation site
				restyles with it, because the site is running the same stylesheet you are about to download.
			</Text>
		</Container>

		<Container class="theme-editor-grid">
			<Container class="documentation-block">
				<Text type="h2" class="documentation-subtitle">Presets</Text>
				<Container class="theme-preset-row">
					{#each presets as preset (preset.name)}
						<Button
							onclick={async () => themeStore.usePreset(preset)}
							class={'theme-preset' + (theme.name === preset.name ? ' active' : '')}
							aria-label={`Use the ${preset.name} preset`}
						>
							<Container class="theme-preset-swatches">
								{#each ['primary', 'secondary', 'tertiary'] as const as role (role)}
									<span class="theme-preset-swatch" style={`background:${preset.colors[role]}`}
									></span>
								{/each}
							</Container>
							<Text type="span" class="theme-preset-name">{preset.name}</Text>
						</Button>
					{/each}
				</Container>
			</Container>

			<Container class="documentation-block">
				<Text type="h2" class="documentation-subtitle">Base colours</Text>
				<Text class="documentation-body">
					Each base colour generates an eleven-stop ramp in OKLCH, so every role stays perceptually
					parallel no matter which hue you choose.
				</Text>
				<Container class="theme-role-list">
					{#each colorRoles as role (role)}
						<Container class="theme-role">
							<label class="theme-role-label" for={`color-${role}`}>
								<Text type="span">{roleLabels[role]}</Text>
							</label>
							<Container class="theme-role-controls">
								<input
									id={`color-${role}`}
									class="theme-color-input"
									type="color"
									value={theme.colors[role]}
									oninput={(event) =>
										themeStore.setColor(role, (event.currentTarget as HTMLInputElement).value)}
								/>
								<Text type="code" class="documentation-inline-code">{theme.colors[role]}</Text>
							</Container>
							<Container class="theme-ramp">
								{#each rampStops as stop (stop)}
									<span
										class="theme-ramp-stop"
										title={`${role}-${stop}`}
										style={`background:${oklchToHex(ramps[role][stop])}`}
									></span>
								{/each}
							</Container>
						</Container>
					{/each}
				</Container>
			</Container>

			<Container class="documentation-block">
				<Text type="h2" class="documentation-subtitle">Border radius</Text>
				<Container class="theme-radius-row">
					{#each radiusOptions as option (option.id)}
						<Button
							onclick={async () => themeStore.setRadius(option.id as RadiusId)}
							class={'theme-radius' + (theme.radius === option.id ? ' active' : '')}
						>
							<span class="theme-radius-sample" style={`border-radius:${option.base}rem`}></span>
							<Text type="span">{option.label}</Text>
						</Button>
					{/each}
				</Container>
			</Container>
		</Container>

		<Container class="documentation-block">
			<Text type="h2" class="documentation-subtitle">Live preview</Text>
			<Text class="documentation-body">
				These are the real components, reading the real tokens. Toggle dark mode in the navigation
				bar to check both sides of your theme.
			</Text>
			<Container class="documentation-preview theme-preview">
				<Container class="theme-preview-row">
					<Button onclick={async () => {}} class="fluid-button-primary">Primary</Button>
					<Button onclick={async () => {}} class="fluid-button-secondary">Secondary</Button>
					<Button onclick={async () => {}} class="fluid-button-outline">Outline</Button>
					<Button onclick={async () => {}} class="fluid-button-transparent">Transparent</Button>
				</Container>

				<Container class="theme-preview-row">
					<InputField placeholder="Input field" />
					<InputField placeholder="Invalid input" class="fluid-input-field-error" />
					<Switch bind:checked={previewChecked} onclick={async () => {}} />
				</Container>

				<Accordion>
					{#snippet header()}
						<Text>Accordion header</Text>
					{/snippet}
					{#snippet body()}
						<Text>Surfaces, borders and text all follow the neutral ramp.</Text>
					{/snippet}
				</Accordion>

				<Table
					caption="Token usage"
					tableHeadItems={['Role', 'Stop', 'Usage']}
					tableRowItems={[
						['primary', '500', 'Buttons, focus rings'],
						['neutral', '50 / 900', 'Page surface'],
						['error', '500', 'Validation state']
					]}
					tableFooterItems={['3 roles', '', '']}
				>
					{#snippet headTemplate(item: string)}
						{item}
					{/snippet}
					{#snippet bodyTemplate(item: string)}
						{item}
					{/snippet}
					{#snippet footerTemplate(item: string)}
						<span class="font-bold">{item}</span>
					{/snippet}
				</Table>

				<Container class="theme-preview-row">
					{#each ['success', 'warning', 'info', 'error'] as const as status (status)}
						<span class={`theme-status theme-status-${status}`}>{roleLabels[status]}</span>
					{/each}
				</Container>
			</Container>
		</Container>

		<Container class="documentation-block">
			<Text type="h2" class="documentation-subtitle">Your stylesheet</Text>
			<Text class="documentation-body">
				This is the theme you are looking at, not a template of it. Save it next to your app styles
				and import it instead of
				<Text type="code" class="documentation-inline-code">fluidui.css</Text> — the semantic layer that
				maps these ramps onto surfaces and text lives inside that file, so overriding the ramps is enough.
			</Text>
			<Container class="theme-export-actions">
				<Button onclick={copyCss} class="fluid-button-primary">
					{copied ? 'Copied' : 'Copy CSS'}
				</Button>
				<Button onclick={async () => themeStore.reset()} class="fluid-button-outline">Reset</Button>
			</Container>
			<CodeBlock code={generatedCss} language="css" />
		</Container>

		<Container class="documentation-next">
			<Text class="documentation-label">Next</Text>
			<Link href="/documentation/getting-started" class="documentation-next-link"
				>Install Fluid UI →</Link
			>
			<Text class="documentation-body">Add the package and the stylesheet to your project.</Text>
		</Container>
	</Container>
</Page>
