import { readdir } from 'node:fs/promises';
import { resolve as resolvePath } from 'node:path';
import { asset } from '$app/paths';
import type { AssetPath } from '$app/types';

export type ListingKind = 'blog' | 'labs';

export type ListingCovers = {
	covers: Record<string, string>;
	placeholder: string;
};

export async function getListingCovers(kind: ListingKind): Promise<ListingCovers> {
	const root = resolvePath(process.cwd(), 'static/images', kind);
	let files: string[];

	try {
		files = await readdir(root);
	} catch {
		files = [];
	}

	const covers: Record<string, string> = {};
	for (const file of files) {
		if (!/\.png$/i.test(file) || file.toLowerCase() === 'placeholder.png') continue;
		const slug = file.replace(/\.png$/i, '');
		covers[slug] = asset(`images/${kind}/${encodeURIComponent(file)}` as AssetPath);
	}

	return {
		covers,
		placeholder: asset('images/placeholder.png' as AssetPath)
	};
}
