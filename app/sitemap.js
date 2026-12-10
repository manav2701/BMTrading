export const dynamic = 'force-static';

import { SITE } from './layout';

export default function sitemap() {
  return [{ url: `${SITE}/`, lastModified: new Date(), changeFrequency: 'weekly', priority: 1 }];
}
