import type { MetadataRoute } from 'next';

// One page: the section paths are the same document, so only the root is listed
const sitemap = (): MetadataRoute.Sitemap => [
  { url: 'https://nathansh.com', changeFrequency: 'monthly', priority: 1 },
];

export default sitemap;
