<!-- src/lib/components/Footer.svelte

-->

<script lang="ts">
	import '#lib/styles/footer.css';
	import { websiteDomain } from '#lib';
	import IcFavorite from '~icons/ic/outline-favorite';
	import VisitorCounter from '#lib/components/VisitorCounter.svelte';
	import { getSiteSettings, saveSetting } from '#lib/scripts/site-settings';

	const { appearance, autoFlip, openDyslexic } = getSiteSettings();
	const appearances = [
		{ value: 'default', label: 'Default' },
		{ value: 'greyscale', label: 'Greyscale' },
		{ value: 'colourblind', label: 'Colourblind (red–green)' }
	] as const;

	let settingsDialog: HTMLDialogElement;
</script>

<footer>
	<p class="footer-line">
		<span class="footer-brand">
			<img src="/media/favicon.webp"  alt="" width="20" height="20" />
			{websiteDomain}
		</span>

		<span>
			made fully by hand with zero AI-generated code
			<IcFavorite class="beat" />
		</span>

		<span>Ari &copy; 2026</span>
	</p>

	<VisitorCounter />

	<div class="footer-controls">
		<a class="no-ai" href="https://notbyai.fyi/#not-by-ai-mission" target="_blank">
			<img src="/no-ai.svg" alt="Developed by a human, not by AI" width="131" height="42" />
		</a>
		<button type="button" aria-haspopup="dialog" onclick={() => settingsDialog.showModal()}>
			Settings
		</button>
	</div>
</footer>

<dialog class="site-settings" aria-labelledby="site-settings-title" bind:this={settingsDialog}>
	<h2 id="site-settings-title">Settings</h2>

	<fieldset>
		<legend>Colour scheme</legend>
		{#each appearances as option (option.value)}
			<label>
				<input
					type="radio"
					name="site-appearance"
					value={option.value}
					checked={$appearance === option.value}
					onchange={() => {
						$appearance = option.value;
						saveSetting('appearance', option.value);
					}}
				/>
				{option.label}
			</label>
		{/each}
	</fieldset>

	<label>
		<input
			type="checkbox"
			checked={$openDyslexic}
			onchange={(event) => {
				$openDyslexic = event.currentTarget.checked;
				saveSetting('openDyslexic', $openDyslexic);
			}}
		/>
		Use OpenDyslexic font
	</label>

	<label>
		<input
			type="checkbox"
			checked={$autoFlip}
			onchange={(event) => {
				$autoFlip = event.currentTarget.checked;
				saveSetting('autoFlip', $autoFlip);
			}}
		/>
		Auto-flip the homepage image
	</label>

	<form method="dialog">
		<button type="submit">Close</button>
	</form>
</dialog>
