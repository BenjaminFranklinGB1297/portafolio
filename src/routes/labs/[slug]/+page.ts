import { error } from '@sveltejs/kit';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ params, data }) => {
	try {
		const project = await import(`../../../lib/content/projects/${params.slug}.md`);
		return { ...data, content: project.default, meta: project.metadata };
	} catch {
		error(404, 'Proyecto no encontrado');
	}
};
