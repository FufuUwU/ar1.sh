/* src/lib/scripts/site-settings.ts
 * DASL-1.2 — (c) Ari
 */

import { createContext, onMount } from 'svelte';
import { writable, type Writable } from 'svelte/store';

type Appearance = 'default' | 'greyscale' | 'colourblind';
type HomepageImage = 'logo' | 'avatar';

type SiteSettings = {
	appearance: Writable<Appearance>;
	autoFlip: Writable<boolean>;
	homepageImage: Writable<HomepageImage>;
	openDyslexic: Writable<boolean>;
};

const STORAGE_KEYS = {
	appearance: 'site-appearance',
	autoFlip: 'home-image-auto-flip',
	homepageImage: 'home-image-visible',
	openDyslexic: 'site-opendyslexic'
};

const [getSiteSettings, setSiteSettings] = createContext<SiteSettings>();

export { getSiteSettings };

export function initSiteSettings() {
	const appearance = writable<Appearance>('default');
	const autoFlip = writable(true);
	const homepageImage = writable<HomepageImage>('logo');
	const openDyslexic = writable(false);

	setSiteSettings({
		appearance,
		autoFlip,
		homepageImage,
		openDyslexic
	});

	onMount(() => {
		try {
			const savedAppearance = localStorage.getItem(STORAGE_KEYS.appearance);
			if (savedAppearance === 'greyscale' || savedAppearance === 'colourblind') {
				appearance.set(savedAppearance);
			}

			const savedImage = localStorage.getItem(STORAGE_KEYS.homepageImage);
			if (savedImage === 'logo' || savedImage === 'avatar') {
				homepageImage.set(savedImage);
			}

			autoFlip.set(localStorage.getItem(STORAGE_KEYS.autoFlip) !== 'off');
			openDyslexic.set(localStorage.getItem(STORAGE_KEYS.openDyslexic) === 'on');
		} catch {
			// Keep the defaults when browser storage is unavailable.
		}

		const stopAppearance = appearance.subscribe((value) => {
			document.documentElement.dataset.appearance = value;
		});
		const stopFont = openDyslexic.subscribe((enabled) => {
			document.documentElement.classList.toggle('use-opendyslexic', enabled);
		});

		return () => {
			stopAppearance();
			stopFont();
		};
	});
}

export function saveSetting(setting: 'appearance', value: Appearance): void;
export function saveSetting(setting: 'homepageImage', value: HomepageImage): void;
export function saveSetting(setting: 'autoFlip' | 'openDyslexic', value: boolean): void;
export function saveSetting(
	setting: keyof SiteSettings,
	value: Appearance | HomepageImage | boolean
) {
	const storedValue = typeof value === 'boolean' ? (value ? 'on' : 'off') : value;

	try {
		localStorage.setItem(STORAGE_KEYS[setting], storedValue);
	} catch {
		// The settings still apply to this visit.
	}
}
