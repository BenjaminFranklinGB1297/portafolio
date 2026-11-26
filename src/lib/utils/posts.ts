import type { Post, PostMeta } from '#lib/types';

export function getPosts(): Post[] {
  const files = import.meta.glob('/src/lib/content/posts/*.md', { eager: true });

  return Object.entries(files)
    .map(([path, mod]) => {
      const slug = path.split('/').pop()!.replace('.md', '');
      const metadata = (mod as { metadata: PostMeta }).metadata;
      return { slug, ...metadata } as Post;
    })
    .filter((p) => !p.draft)
    .sort((a, b) => +new Date(b.date) - +new Date(a.date));
}