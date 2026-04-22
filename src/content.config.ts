import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    date: z.string(),
    author: z.string(),
    excerpt: z.string().optional().default(''),
    tags: z.array(z.string()).optional().default([]),
    coverImage: z.string().optional().default(''),
    url: z.string().optional().default(''),
    promoted: z.boolean().optional().default(false),
    ogType: z.enum(['website', 'article']).optional().default('website'),
  }),
});

const blogPosts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog-posts' }),
  schema: z.object({
    title: z.string(),
    date: z.string(),
    author: z.string(),
    excerpt: z.string().optional().default(''),
    tags: z.array(z.string()).optional().default([]),
    coverImage: z.string().optional().default(''),
  }),
});

const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional().default(''),
    navLabel: z.string().optional(),
    showInNav: z.boolean().optional().default(false),
  }),
});

export const collections = {
  posts,
  'blog-posts': blogPosts,
  pages,
};
