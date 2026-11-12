import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    summary: z.string(),
    tags: z.array(z.string()).default([]),
    /** 草稿只在 npm run dev 时显示 */
    draft: z.boolean().default(false),
  }),
});

const games = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/games' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    /** 游戏入口，指向 public/play/ 下的文件，例如 /play/snake/index.html；不能放在 public/games/，会和详情页地址冲突 */
    entry: z.string().startsWith('/play/'),
    /** 封面图地址，放在 public/ 下 */
    cover: z.string().optional(),
    /** 内嵌区域宽高比，CSS aspect-ratio 写法 */
    aspectRatio: z.string().default('16 / 9'),
    controls: z.array(z.enum(['keyboard', 'mouse', 'touch'])).min(1),
    featured: z.boolean().default(false),
  }),
});

export const collections = { posts, games };
