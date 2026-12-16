<!-- src/routes/88x31/+page.svelte
     DASL-1.2 — (c) Clove Twilight
-->

<script lang="ts">
	import Meta from '#lib/components/Meta.svelte';
	import '#lib/styles/buttons.css';
	import { mediaBase, apiBase } from '#lib';

	type Button = {
		img: string;
		alt: string;
		href?: string;
		internal?: boolean;
		eager?: boolean;
	};

	const BUTTON_BASE = `${mediaBase}/img/88x31/`;

	const BUTTONS: Button[] = [
		{ img: '/media/88x31/monster.png', alt: 'MONSTER' },
        { img: '/media/88x31/antifa.gif', alt: 'antifa' },
        { img: '/media/88x31/microslop.gif', alt: 'microslop' },
        { img: '/media/88x31/transnow2.png', alt: 'transnow2' },
        { img: '/media/88x31/repair.gif', alt: 'repair' },
        { img: '/media/88x31/meltice.jpg', alt: 'meltice' },
        { img: '/media/88x31/girlsnow.gif', alt: 'girlsnow' },
        { img: '/media/88x31/blink.png', alt: 'blink' },
        { img: '/media/88x31/estrogen.gif', alt: 'estrogen' },
        { img: '/media/88x31/linux.gif', alt: 'linux' },
        { img: '/media/88x31/ukraine.gif', alt: 'ukraine' },
        { img: '/media/88x31/firefox.gif', alt: 'firefox' },
        { img: '/media/88x31/skirt.gif', alt: 'skirt' },
        { img: '/media/88x31/nf.gif', alt: 'MONSTER' },
        { img: '/media/88x31/killmenow.gif', alt: 'MONSTER' }

]
</script>

<Meta
	title="88x31"
	description="Clove&apos;s silly little buttons: every 88x31 badge from around the site, all in one spot."
/>

<svelte:head>
	<link rel="preconnect" href={mediaBase} crossorigin="" />
</svelte:head>

<section class="hero">
	<div class="wrap">
		<h1>88x31</h1>
		<p class="subtitle">All my 88x31s I use</p>
	</div>
</section>

{#snippet buttonImg(b: Button)}
	<img
		src={BUTTON_BASE + b.img}
		alt={b.alt}
		width="88"
		height="31"
		loading={b.eager ? 'eager' : 'lazy'}
	/>
{/snippet}

<section class="wrap">
	<ul class="button-wall" aria-label="88x31 buttons">
		{#each BUTTONS as b (b.img)}
			<li>
				{#if b.href}
					<a
						href={b.href}
						title={b.alt}
						target={b.internal ? undefined : '_blank'}
						rel={b.internal ? undefined : 'noopener noreferrer'}>{@render buttonImg(b)}</a
					>
				{:else}
					{@render buttonImg(b)}
				{/if}
			</li>
		{/each}
	</ul>
</section>