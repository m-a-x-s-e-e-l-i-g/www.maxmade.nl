<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
	import ProjectHeader from '$lib/components/projects/ProjectHeader.svelte';
	import ProjectOverview from '$lib/components/projects/ProjectOverview.svelte';

	const repository = 'https://github.com/m-a-x-s-e-e-l-i-g/very-ssh';
	const releaseUrl = `${repository}/releases/latest`;
	const imageBase = '/images/projects/veryssh';
	const description =
		'VerySSH is a compact SSH launcher for Windows, macOS, and Linux. It reads your OpenSSH config, lets you filter saved aliases as you type, and opens the selected host in a terminal.';
	const screenshots = [
		{
			mode: 'Dark mode',
			file: 'dark.png',
			alt: 'VerySSH showing six example SSH hosts in dark mode'
		},
		{
			mode: 'Light mode',
			file: 'light.png',
			alt: 'VerySSH in light mode with the host list filtered to three staging aliases'
		}
	];
	const stack = [
		{ label: 'Tauri 2', color: 'blue' as const },
		{ label: 'Rust', color: 'orange' as const },
		{ label: 'React 19', color: 'blue' as const },
		{ label: 'TypeScript', color: 'blue' as const },
		{ label: 'Tailwind CSS' },
		{ label: 'Vite' }
	];
</script>

<Seo
	title="VerySSH - Desktop SSH Launcher | MAXmade"
	{description}
	image={`${imageBase}/dark.png`}
	imageAlt={screenshots[0].alt}
/>

<div class="mt-20 min-h-screen bg-gray-900 text-white">
	<ProjectHeader
		title="VerySSH"
		subtitle="Open your saved SSH hosts from one small window."
		tags={stack.slice(0, 3)}
		codeUrl={repository}
		backHref="/#projects"
	/>

	<main class="mx-auto max-w-4xl px-4 py-12">
		<div class="mb-8 flex flex-wrap items-center gap-x-4 gap-y-3">
			<a
				href={releaseUrl}
				class="inline-flex rounded-lg bg-white px-6 py-3 font-semibold text-black transition-colors hover:bg-gray-200"
			>
				Download VerySSH
			</a>
			<p class="text-sm text-gray-400">Windows, macOS, and Linux</p>
		</div>

		<ProjectOverview
			{description}
			highlights={[
				'Type to filter hosts, then use the arrow keys and Enter to connect',
				'Opens sessions in Windows Terminal, Terminal on macOS, or a supported Linux terminal',
				'Follows the system theme and reduced-motion setting',
				'Standalone Windows executable weighs about 2 MB'
			]}
			{stack}
			status={['Active & Open Source', 'MIT Licensed']}
		/>

		<section aria-labelledby="preview-title">
			<h2 id="preview-title" class="mb-6 text-2xl font-bold">Preview</h2>
			<div class="grid max-w-2xl gap-6 sm:grid-cols-2">
				{#each screenshots as screenshot (screenshot.file)}
					<figure>
						<img
							src={`${imageBase}/${screenshot.file}`}
							alt={screenshot.alt}
							width="660"
							height="800"
							loading="lazy"
							class="w-full rounded-lg border border-gray-800"
						/>
						<figcaption class="mt-3 text-sm text-gray-400">{screenshot.mode}</figcaption>
					</figure>
				{/each}
			</div>
		</section>
	</main>
</div>
