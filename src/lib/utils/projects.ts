import type { Project, ProjectMeta } from '#lib/types';

export function getProjects(): Project[] {
  const files = import.meta.glob('/src/lib/content/projects/*.md', { eager: true });

  return Object.entries(files)
    .map(([path, mod]) => {
      const slug = path.split('/').pop()!.replace('.md', '');
      const metadata = (mod as { metadata: ProjectMeta }).metadata;
      return { slug, ...metadata } as Project;
    })
    .filter((project) => !project.draft)
    .sort((a, b) => +new Date(b.date) - +new Date(a.date));
}
