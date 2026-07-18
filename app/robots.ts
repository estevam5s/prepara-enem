import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/'],
    },
    sitemap: 'https://preparaai.com.br/sitemap.xml',
    host: 'https://preparaai.com.br',
  };
}
