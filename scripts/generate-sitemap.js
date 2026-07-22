import fs from 'fs';
import path from 'path';

const DOMAIN = 'https://www.mtevents.in';
const ROUTES = [
  '',
  '/about',
  '/services',
  '/gallery',
  '/testimonials',
  '/contact'
];

const sitemapContent = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9 http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">
  ${ROUTES.map(route => `
  <url>
    <loc>${DOMAIN}${route}</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>${route === '' ? 'daily' : 'weekly'}</changefreq>
    <priority>${route === '' ? '1.0' : '0.8'}</priority>
  </url>`).join('')}
</urlset>`;

const publicPath = path.resolve('public/sitemap.xml');
fs.writeFileSync(publicPath, sitemapContent.trim());
console.log('Sitemap generated successfully at public/sitemap.xml!');
