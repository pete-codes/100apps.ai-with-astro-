import { SITE } from '../config.js';

export async function GET() {
  const base = SITE.url.replace(/\/$/, '');
  return new Response(
    `User-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap-index.xml\n`,
    { headers: { 'Content-Type': 'text/plain' } }
  );
}
