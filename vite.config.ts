/* vite.config.ts
 * DASL-1.2 — (c) Ari
 */

import adapter from '@sveltejs/adapter-bun';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import Icons from 'unplugin-icons/vite';

export default defineConfig({
	plugins: [
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},
			adapter: adapter({
				serverOptions: { hostname: '127.0.2.1' }
			})
		}),
		// Turns each `~icons/<set>/<name>` import into an inline-SVG Svelte component at build time
		Icons({
			compiler: 'svelte',
			scale: 1
		})
	]
});
