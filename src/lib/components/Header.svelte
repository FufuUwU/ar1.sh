<!-- src/lib/components/Header.svelte

-->

<script lang="ts">
	import IcCall from '~icons/ic/outline-call';
	import IcKey from '~icons/ic/outline-key';
	import Hamburger from '#lib/components/Hamburger.svelte';
	import NowPlaying from '#lib/components/NowPlaying.svelte';
	import SearchPalette from '#lib/components/SearchPalette.svelte';
	import SiGitHub from '~icons/simple-icons/github';
	import '#lib/styles/header.css';
	import { authUrl, gitUrl, websiteDomain } from '#lib';
</script>

<!-- Fixed-height page backdrop, so every page gets the same amount of background -->
<div class="backdrop" aria-hidden="true"></div>

<header>
	<a class="brand" href="/">
		<img src="/media/favicon.webp"  alt="Site Favicon" width="32" height="32" />
		<span class="brand-name">{websiteDomain}</span>
	</a>
	<nav>

		<a href={gitUrl} target="_blank" title="GitHub"
			><SiGitHub class="nav-icon" /><span class="nav-label">GitHub</span></a
		>
		<a href="/contact" title="Contact"
			><IcCall class="nav-icon" /><span class="nav-label">Contact</span></a
		>
		<SearchPalette />
		<Hamburger />
	</nav>
	<NowPlaying />
</header>
