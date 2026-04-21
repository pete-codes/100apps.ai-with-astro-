import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SITE } from '../config.js';

export async function GET(context) {
  const posts = (await getCollection('blog-posts'))
    .sort((a, b) => new Date(b.data.date) - new Date(a.data.date));

  return rss({
    title: SITE.name,
    description: SITE.description,
    site: context.site,
    items: posts.map(post => ({
      title: post.data.title,
      pubDate: new Date(post.data.date),
      description: post.data.excerpt,
      link: `/blog/${post.id}/`,
    })),
  });
}
