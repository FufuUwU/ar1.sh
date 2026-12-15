// src/routes/search.json/+server.ts
// DASL-1.2 — (c) Ari

import {
	blueskyUrl,
	contactEmail,
	discordInvite,
	gitUrl,
	linkedinUrl,
	twitchUrl,
	twitterUrl,
	youtubeUrl
} from '#lib';
import type { SearchItem } from '#lib/scripts/search.ts';

// Built once at build time into a static search.json, read by the Ctrl+K palette
export const prerender = true;

// Every page's source, so new pages are searchable without touching this file
const sources = import.meta.glob<string>('../**/+page.svelte', {
	eager: true,
	query: '?raw',
	import: 'default'
});

const ENTITIES: Record<string, string> = {
	'&apos;': "'",
	'&#39;': "'",
	'&quot;': '"',
	'&amp;': '&',
	'&lt;': '<',
	'&gt;': '>',
	'&nbsp;': ' '
};

function decode(text: string): string {
	return text.replace(/&[#a-z0-9]+;/gi, (entity) => ENTITIES[entity] ?? entity).trim();
}

// "../blog/arch-btw/+page.svelte" → "/blog/arch-btw"
function routePath(file: string): string {
	return file.replace(/^\.\.|\/\+page\.svelte$/g, '') || '/';
}

// title="…" or title='…' inside the page's <Meta … /> tag
function metaAttribute(source: string, name: string): string | undefined {
	const tag = /<Meta\b[\s\S]*?\/>/.exec(source)?.[0] ?? '';
	const match = new RegExp(`\\b${name}=(?:"([^"]*)"|'([^']*)')`).exec(tag);
	const value = match?.[1] ?? match?.[2];

	return value ? decode(value) : undefined;
}

// Plain-text headings only; ones built from {expressions} are skipped
function headings(source: string, levels: string): string[] {
	const pattern = new RegExp(`<h([${levels}])\\b[^>]*>([^<{]+)</h\\1>`, 'g');

	return [...source.matchAll(pattern)].map((match) => decode(match[2])).filter(Boolean);
}

function pageItems(): SearchItem[] {
	const items: SearchItem[] = [
		{
			kind: 'page',
			title: 'Blog',
			url: '/blog',
			description: 'Posts by Ari about life, identity, code and more.'
		}
	];

	for (const [file, source] of Object.entries(sources)) {
		const path = routePath(file);

		// [params] routes have no single page, posts are added below
		if (path.includes('[')) continue;


		const title = metaAttribute(source, 'title') ?? headings(source, '1')[0] ?? path;

		items.push({
			kind: 'page',
			title,
			url: path,
			description: metaAttribute(source, 'description'),
			keywords: headings(source, '123').filter((heading) => heading !== title)
		});
	}

	// Home first, then A to Z
	return items.sort((a, b) => {
		if (a.url === '/') return -1;
		if (b.url === '/') return 1;

		return a.title.localeCompare(b.title);
	});
}

const LINKS: SearchItem[] = [
	{
		kind: 'link',
		title: 'Git',
		url: gitUrl,
		keywords: ['github', 'git', 'forge']
	},
	{
		kind: 'link',
		title: 'Discord server',
		url: discordInvite,
		keywords: ['invite', 'join']
	},
	{
		kind: 'link',
		title: 'Email',
		url: `mailto:${contactEmail}`,
		description: contactEmail,
		keywords: ['contact', 'mail']
	},
	{
		kind: 'link',
		title: 'Bluesky',
		url: blueskyUrl
	},
	{
		kind: 'link',
		title: 'X / Twitter',
		url: twitterUrl
	},
	{
		kind: 'link',
		title: 'LinkedIn',
		url: linkedinUrl
	},
	{
		kind: 'link',
		title: 'Twitch',
		url: twitchUrl,
		keywords: ['stream']
	},
	{
		kind: 'link',
		title: 'YouTube',
		url: youtubeUrl,
		keywords: ['video']
	}
];

export function GET() {
	const items = [...pageItems(), ...LINKS];

	return new Response(JSON.stringify(items), {
		headers: {
			'Content-Type': 'application/json'
		}
	});
}
