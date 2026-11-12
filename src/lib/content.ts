import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;
export type Game = CollectionEntry<'games'>;

/** 按日期倒序；正式构建时排除草稿 */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('posts', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** 精选在前，其余按日期倒序 */
export async function getGames(): Promise<Game[]> {
  const games = await getCollection('games');
  return games.sort(
    (a, b) =>
      Number(b.data.featured) - Number(a.data.featured) ||
      b.data.date.valueOf() - a.data.date.valueOf(),
  );
}

export function formatDate(date: Date): string {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, '0');
  const d = String(date.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

const CJK_PER_MINUTE = 400;
const WORDS_PER_MINUTE = 200;

/** 粗略估算阅读分钟数：中文按字、英文按词，代码块不计入 */
export function readingMinutes(markdown = ''): number {
  const text = markdown.replace(/```[\s\S]*?```/g, '').replace(/<[^>]+>/g, '');
  const cjk = text.match(/[\u3400-\u9fff\uf900-\ufaff]/g)?.length ?? 0;
  const words = text.replace(/[\u3400-\u9fff\uf900-\ufaff]/g, ' ').match(/[A-Za-z0-9]+/g)?.length ?? 0;
  return Math.max(1, Math.round(cjk / CJK_PER_MINUTE + words / WORDS_PER_MINUTE));
}

export const CONTROL_LABELS: Record<Game['data']['controls'][number], string> = {
  keyboard: '键盘',
  mouse: '鼠标',
  touch: '触屏',
};
