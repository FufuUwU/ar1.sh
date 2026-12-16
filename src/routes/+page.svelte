<!-- src/routes/+page.svelte-->

<script lang="ts">
	import { getSiteSettings, saveSetting } from '#lib/scripts/site-settings';
	import IcFavorite from '~icons/ic/outline-favorite';
	import Meta from '#lib/components/Meta.svelte';
	import '#lib/styles/index.css';
	import '#lib/styles/presence.css';
	import SelfieFlip from '#lib/components/SelfieFlip.svelte';
	import { STATUS_LABEL, subscribePresence, type Presence } from '#lib/scripts/discord.ts';

	import { discordId } from '#lib';
	const FLIP_INTERVAL = 3_000;

	let presence = $state<Presence | null>(null);
	let now = $state(Date.now());

	const { autoFlip, homepageImage } = getSiteSettings();
	const revealed = $derived($homepageImage === 'avatar');

	$effect(() => {
		if (!$autoFlip) return;

		const timer = window.setInterval(() => {
			const nextImage = $homepageImage === 'logo' ? 'avatar' : 'logo';
			$homepageImage = nextImage;
			saveSetting('homepageImage', nextImage);
		}, FLIP_INTERVAL);

		return () => window.clearInterval(timer);
	});

	$effect(() => {
		// Fronting and phone pills are left out if these fail


		// The socket only says something changed, so refetch rather than
		// relying on the shape of each update
		const unsubscribe = subscribePresence(
			[discordId],
			(p) => (presence = p),
		);
		const tick = setInterval(() => (now = Date.now()), 60_000);
		return () => {
			unsubscribe();
			clearInterval(tick);
		};
	});

	const status = $derived(presence ? (presence.streaming ? 'streaming' : presence.status) : null);
</script>

<Meta
	title="Ari"
	description="Ari, a mostly Anti-AI Software Developer and Gaming No-Life. Projects, languages, live Discord presence and more."
/>

<section class="hero">
	<div class="wrap">
		<p class="eyebrow">Meow</p>
		<h1>Ari</h1>
		<p class="subtitle">Mostly Anti-AI Software Developer ▪ Gaming No-Life</p>
		<div class="intro">
			<p class="lede">
				I&apos;ve been programming for five years, starting out writing websites in basic HTML
				and CSS at school, and have since worked with various <a href="/stack"
					>languages and frameworks</a
				>.
				<br />
				Primarily Python, but I&apos;ve expanded into
				<a href="/languages">more languages</a>
				<br />
				You can find more about me <a href="/about">here</a> or view my projects <a href="/projects">here.</a> 
			</p>
			<figure class="selfie-box" class:revealed>
				<div class="selfie-photo">
					<SelfieFlip
						{revealed}
						from={{
							src: '/media/favicon.webp',
							alt: '',
							width: 400,
							height: 400
						}}
						to={{ src: '/media/avatar.gif', alt: "Ari's avatar", width: 400, height: 400 }}
					/>

					{#if status}
						<a
							class="selfie-status"
							href="/discord"
							data-status={status}
							title="{STATUS_LABEL[status]} on Discord"
							aria-label="{STATUS_LABEL[status]} on Discord"
						></a>
					{/if}
				</div>

				<figcaption>
					<span class="selfie-caption" aria-hidden={revealed}>Columbina ♡</span>
					<span class="selfie-caption selfie-caption-avatar" aria-hidden={!revealed}
						>Current Avatar ♡</span
					>
				</figcaption>
			</figure>
		</div>
		<p class="now">
			<span class="now-item">
				<span class="now-icon now-heart" aria-hidden="true"><IcFavorite /></span>
				<span>Columbina,,,</span>
			</span>
		</p>
	</div>
</section>