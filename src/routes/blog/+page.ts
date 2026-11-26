import { getPosts } from '#lib/utils/posts';
import type { PageLoad } from './$types';

export const load: PageLoad = ({ data }) => ({ ...data, posts: getPosts() });
