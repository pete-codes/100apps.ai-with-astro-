import { getCollection } from 'astro:content';

export async function GET() {
  const posts = (await getCollection('posts')).sort(
    (a, b) => new Date(b.data.date) - new Date(a.data.date)
  );
  const blogPosts = (await getCollection('blog-posts')).sort(
    (a, b) => new Date(b.data.date) - new Date(a.data.date)
  );

  const data = [
    ...posts.map((p, i) => ({
      type: 'post',
      title: p.data.title,
      excerpt: p.data.excerpt ?? '',
      tags: p.data.tags ?? [],
      url: `/posts/${p.id}`,
      siteUrl: p.data.url ?? null,
      coverImage: p.data.coverImage ?? null,
      slotIndex: i,
    })),
    ...blogPosts.map(p => ({
      type: 'blog',
      title: p.data.title,
      excerpt: p.data.excerpt ?? '',
      tags: p.data.tags ?? [],
      url: `/blog/${p.id}`,
      coverImage: p.data.coverImage ?? null,
    })),
  ];

  return new Response(JSON.stringify(data), {
    headers: { 'Content-Type': 'application/json' },
  });
}
