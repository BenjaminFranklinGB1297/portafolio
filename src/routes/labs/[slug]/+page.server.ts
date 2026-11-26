import { readdir } from 'node:fs/promises';
import { join, resolve as resolvePath } from 'node:path';
import { asset } from '$app/paths';
import type { AssetPath } from '$app/types';
import type { LabPhoto } from '#lib/types';
import type { PageServerLoad } from './$types';

const photoRoot = resolvePath(process.cwd(), 'static/images/labs');
const validSlug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export const load: PageServerLoad = async ({ params }): Promise<{ photos: LabPhoto[] }> => {
  if (!validSlug.test(params.slug)) return { photos: [] };

  let files: string[];
  try {
    files = await readdir(join(photoRoot, params.slug));
  } catch {
    return { photos: [] };
  }

  const photos = files
    .filter((file) => /\.(webp|png|jpe?g)$/i.test(file))
    .sort((a, b) => a.localeCompare(b, 'es', { numeric: true }))
    .map((file) => {
      const caption = file
        .replace(/\.[^.]+$/, '')
        .replace(/^\d+[-_]\s*/, '')
        .replace(/[-_]+/g, ' ')
        .trim();
      const label = caption.charAt(0).toUpperCase() + caption.slice(1);

      return {
        src: asset(
          `images/labs/${params.slug}/${encodeURIComponent(file)}` as AssetPath
        ),
        alt: label,
        caption: label
      };
    });

  return { photos };
};
