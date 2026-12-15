<!-- src/lib/components/SelfieFlip.svelte

-->

<script lang="ts">
	type Photo = {
		src: string;
		alt: string;
		width: number;
		height: number;
	};

	let { from, to, revealed }: { from: Photo; to: Photo; revealed: boolean } = $props();
</script>

<div class="selfie-stack" class:revealed>
	<img
		class="selfie"
		src={from.src}
		alt={from.alt}
		width={from.width}
		height={from.height}
		aria-hidden={revealed}
	/>
	<img
		class="selfie selfie-back"
		src={to.src}
		alt={to.alt}
		width={to.width}
		height={to.height}
		aria-hidden={!revealed}
	/>
</div>
