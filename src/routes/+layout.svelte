<!-- src/routes/+layout.svelte

-->

<script lang="ts">
	import '#lib/styles/global.css';
	import '#lib/styles/fonts.css';
	import '#lib/styles/theme.css';
	let { children } = $props();
	import Header from '#lib/components/Header.svelte';
	import Footer from '#lib/components/Footer.svelte';
	import { websiteUrl } from '#lib';
	import { onNavigate } from '$app/navigation';
	import { initSiteSettings } from '#lib/scripts/site-settings';

	initSiteSettings();

	// Cross-fade between pages where the browser supports view transitions;
	// the animation itself lives in global.css
	onNavigate((navigation) => {
		if (!document.startViewTransition) return;
		return new Promise((resolve) => {
			document.startViewTransition(async () => {
				resolve();
				await navigation.complete;
			});
		});
	});
</script>

<svelte:head>
	<link rel="icon" href="/media/favicon.webp"  type="image/svg+xml" />
	<link rel="apple-touch-icon" href="/media/favicon.webp"  />

	<meta property="og:site_name" content="Ari" />
	<meta property="og:type" content="website" />
	<meta property="og:locale" content="en_GB" />
	<meta property="og:image" content="{websiteUrl}/media/favicon.webp" />
	<meta property="og:image:width" content="512" />
	<meta property="og:image:height" content="512" />
	<meta property="og:image:alt" content="Ari&apos;s site icon" />
	<meta name="twitter:card" content="summary" />
	<meta name="twitter:site" content="@DoughminCEO" />
</svelte:head>

<Header />
<main>
	{@render children()}
</main>
<Footer />
