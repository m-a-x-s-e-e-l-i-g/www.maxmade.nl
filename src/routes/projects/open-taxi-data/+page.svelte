<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
	import ProjectHeader from '$lib/components/projects/ProjectHeader.svelte';

	const website = 'https://opentaxidata.org/';
	const repository = 'https://github.com/m-a-x-s-e-e-l-i-g/open-taxi-data';
	const image = '/images/projects/open-taxi-data/live-map.webp';
	const imageAlt = 'Open Taxi Data map with yellow dots for available taxis in Singapore';
	const example = 'v1/taxis?bbox=103.78,1.26,103.93,1.40';
</script>

<Seo
	title="Open Taxi Data - Live Taxi Map and GeoJSON API | MAXmade"
	description="Explore live taxi availability, query a public GeoJSON API, and contribute regional feeds to the Open Taxi Data registry."
	{image}
	{imageAlt}
	largeImage
/>

<div class="mt-20 min-h-screen bg-gray-900 text-white">
	<ProjectHeader
		title="Open Taxi Data"
		subtitle="A live map and open API for taxis available for hire."
		tags={[
			{ label: 'Open data' },
			{ label: 'GeoJSON', color: 'blue' },
			{ label: 'MapLibre GL JS' }
		]}
		visitUrl={website}
		codeUrl={repository}
	/>

	<main class="mx-auto max-w-4xl space-y-12 px-4 py-12">
		<figure>
			<a href={`${website}#live-map`} aria-label="Explore the live taxi map">
				<img
					src={image}
					alt={imageAlt}
					width="1440"
					height="609"
					class="w-full rounded-lg border border-gray-800"
				/>
			</a>
			<figcaption class="mt-3 text-sm text-gray-400">
				Taxi availability from Singapore’s Land Transport Authority. Basemap by
				<a href="https://openfreemap.org/" class="underline underline-offset-4">OpenFreeMap</a>
				and
				<a href="https://www.openstreetmap.org/copyright" class="underline underline-offset-4">
					OpenStreetMap contributors</a
				>.
			</figcaption>
		</figure>

		<section aria-labelledby="map-title" class="max-w-prose">
			<h2 id="map-title" class="mb-4 text-2xl font-bold">One map, many local feeds</h2>
			<p class="leading-relaxed text-gray-300">
				Taxi availability is published region by region, in different formats and under different
				licences. Open Taxi Data brings those feeds into one map and a common API. Select a taxi to
				see its source and any available details, such as when it was last observed or how many
				passengers it can carry.
			</p>
			<p class="mt-4 leading-relaxed text-gray-300">
				The registry includes feeds from Singapore’s Land Transport Authority, participating Hong
				Kong fleets, and Open Data Hub in Merano, Italy. The coverage dashboard shows which sources
				are fresh, serving an older snapshot, or currently unavailable. Coverage is limited to the
				regions and fleets that publish suitable data.
			</p>
			<a href={`${website}#coverage`} class="mt-4 inline-block underline underline-offset-4">
				Check live feed coverage
			</a>
		</section>

		<section aria-labelledby="api-title">
			<h2 id="api-title" class="mb-4 text-2xl font-bold">Build with the GeoJSON API</h2>
			<p class="max-w-prose leading-relaxed text-gray-300">
				Query <code>/v1/taxis</code> to get a GeoJSON FeatureCollection. Pass a bounding box in west,
				south, east, north order to fetch just the visible area. The response includes source attribution,
				licence links, and timestamps so an app can remove positions when they expire. Published points
				omit raw fleet identifiers and trip history.
			</p>
			<pre
				class="mt-5 overflow-x-auto rounded-lg border border-gray-800 bg-black p-4 text-sm text-gray-200"><code
					>GET /{example}</code
				></pre>
			<div class="mt-4 flex flex-wrap gap-x-6 gap-y-3">
				<a href={`${website}${example}`} class="underline underline-offset-4">Try the API query</a>
				<a href={`${website}docs/`} class="underline underline-offset-4">Read the API docs</a>
			</div>
		</section>

		<section aria-labelledby="contribute-title" class="max-w-prose">
			<h2 id="contribute-title" class="mb-4 text-2xl font-bold">Add coverage for a new region</h2>
			<p class="leading-relaxed text-gray-300">
				The feed registry lives in GitHub. A contribution needs a public HTTPS feed for available
				taxis, geographic bounds, publisher documentation, attribution, and permission to
				redistribute the data. Fleets can use the submission guide to see which fields to include.
			</p>
			<div class="mt-4 flex flex-wrap gap-x-6 gap-y-3">
				<a href={`${repository}#contribute-a-feed`} class="underline underline-offset-4">
					Contribute a feed
				</a>
				<a href={`${website}docs/#dutch-feeds`} lang="nl" class="underline underline-offset-4">
					Nederlandse taxibron aanmelden
				</a>
			</div>
		</section>
	</main>
</div>
