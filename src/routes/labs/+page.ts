import { getProjects } from '#lib/utils/projects';
import type { PageLoad } from './$types';

export const load: PageLoad = ({ data }) => ({ ...data, projects: getProjects() });
