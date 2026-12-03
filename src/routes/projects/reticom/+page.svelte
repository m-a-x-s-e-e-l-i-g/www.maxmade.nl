<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
	import ProjectHeader from '$lib/components/projects/ProjectHeader.svelte';

	const repository = 'https://github.com/m-a-x-s-e-e-l-i-g/Reticom';
	const website = 'https://reticom.app/';
	const imageBase = '/images/projects/reticom';
	const image = `${imageBase}/command-team-workspace.webp`;
	const imageAlt =
		'Reticom Command with team positions, an operator list, and push-to-talk controls';
	const fieldScreens = [
		{
			name: 'field-satellite-map',
			title: 'Satellite map',
			alt: 'Satellite imagery with shared map pins and the Field push-to-talk button',
			caption: 'See teammates and shared markers over an online satellite basemap.'
		},
		{
			name: 'field-radial-menu',
			title: 'Map actions',
			alt: 'The Field radial menu open on the map with waypoint, note, and drawing controls',
			caption: 'Long-press the map to add a waypoint, note, or drawing.'
		},
		{
			name: 'field-operators',
			title: 'Team directory',
			alt: 'The Operators tab showing a verified team member and their device identity',
			caption: 'Find verified teammates for private chat, push-to-talk, and navigation.'
		}
	];
</script>

<Seo
	title="Reticom - Shared Maps and Team Communication over Reticulum | MAXmade"
	description="Explore Reticom’s harbour map demo and see how a team keeps in touch over its own Reticulum network with Field for Android and Command for Windows."
	{image}
	{imageAlt}
	largeImage
/>

<div class="mt-20 min-h-screen bg-gray-900 text-white">
	<ProjectHeader
		title="Reticom"
		subtitle="Team maps and push-to-talk over a Reticulum network your team hosts."
		tags={[
			{ label: 'Android', color: 'green' },
			{ label: 'Windows', color: 'blue' },
			{ label: 'Reticulum' }
		]}
		visitUrl={website}
		codeUrl={repository}
	/>

	<main class="mx-auto max-w-4xl space-y-12 px-4 py-12">
		<section aria-labelledby="command-title">
			<figure>
				<a href={image} aria-label="View the full-size Reticom Command screenshot">
					<img
						src={image}
						alt={imageAlt}
						width="1440"
						height="900"
						class="w-full rounded-lg border border-gray-800"
					/>
				</a>
				<figcaption class="mt-3 text-sm text-gray-400">
					Reticom Command for Windows, with team members on the left and communications on the
					right.
				</figcaption>
			</figure>
			<h2 id="command-title" class="mt-6 mb-4 text-2xl font-bold">Command for Windows</h2>
			<p class="max-w-prose leading-relaxed text-gray-300">
				Command keeps messages, verified team members, tasks, and map layers within reach while you
				work on the map. Panels can be moved or hidden, and each team can have its own layout.
				Command can host or join multiple teams and transcribe incoming voice locally with Whisper.
			</p>
			<a
				href={`${repository}/releases/latest`}
				class="mt-5 inline-flex rounded-lg bg-white px-6 py-3 font-semibold text-black transition-colors hover:bg-gray-200"
			>
				Download for Android or Windows
			</a>
		</section>

		<section aria-labelledby="field-title">
			<h2 id="field-title" class="mb-4 text-2xl font-bold">Field for Android</h2>
			<p class="mb-6 max-w-prose leading-relaxed text-gray-300">
				Field keeps the map and push-to-talk within thumb’s reach. Share your position, send a
				message to the team or a verified teammate, and pass along the exact walking or driving
				route you selected.
			</p>
			<div class="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6">
				{#each fieldScreens as screen (screen.name)}
					{@const screenshot = `${imageBase}/${screen.name}.webp`}
					<figure
						class="last:col-span-2 last:grid last:grid-cols-2 last:items-center last:gap-4 sm:last:col-span-1 sm:last:block"
					>
						<a href={screenshot} aria-label={`View the full-size ${screen.title} screenshot`}>
							<img
								src={screenshot}
								alt={screen.alt}
								width="430"
								height="932"
								class="w-full rounded-lg border border-gray-800"
								loading="lazy"
							/>
						</a>
						<figcaption class="mt-3">
							<h3 class="font-semibold">{screen.title}</h3>
							<p class="mt-1 text-sm leading-relaxed text-gray-400">{screen.caption}</p>
						</figcaption>
					</figure>
				{/each}
			</div>
			<p class="mt-4 text-sm text-gray-400">Screenshots © Max Seelig, Reticom.</p>
		</section>

		<section aria-labelledby="offline-title" class="max-w-prose">
			<h2 id="offline-title" class="mb-4 text-2xl font-bold">Keep working through a disconnect</h2>
			<p class="leading-relaxed text-gray-300">
				Downloaded maps and the device’s GPS work offline. Install a routing pack to calculate
				walking or driving routes offline as well. Text, map edits, and recorded voice clips queue
				locally until a Reticulum path to the team host is available. If the link cannot carry live
				voice, push-to-talk can fall back to a recorded clip.
			</p>
			<p class="mt-4 leading-relaxed text-gray-300">
				Team hosts approve devices by their persistent Reticulum identity. Signed events carry
				sender details, and delivery states show when a message is still waiting or when the host
				has acknowledged it.
			</p>
			<p class="mt-4 leading-relaxed text-gray-300">
				<a href={`${website}#network`} class="underline underline-offset-4"
					>Try the network simulation</a
				>
				to watch a Field phone join the team, lose cell coverage, and deliver its queued updates when
				the connection returns.
			</p>
		</section>

		<section aria-labelledby="layers-title" class="max-w-prose">
			<h2 id="layers-title" class="mb-4 text-2xl font-bold">Add terrain and public data</h2>
			<p class="leading-relaxed text-gray-300">
				Switch between hiking and satellite maps, add terrain contours, or turn on public layers for
				road closures, disaster alerts, and satellite heat detections. Each layer shows its source
				and reports when its data is stale or coverage is incomplete.
			</p>
			<div class="mt-4 flex flex-wrap gap-x-6 gap-y-3">
				<a href={`${website}#demo`} class="underline underline-offset-4">
					Try the harbour map demo
				</a>
				<a href={`${repository}#map-layers`} class="underline underline-offset-4">
					Explore maps and layers
				</a>
				<a href={`${repository}#run-it-locally`} class="underline underline-offset-4">
					Local setup guide
				</a>
			</div>
		</section>
	</main>
</div>
