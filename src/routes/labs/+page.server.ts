import { getListingCovers } from '#lib/utils/listingImages';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = () => getListingCovers('labs');
