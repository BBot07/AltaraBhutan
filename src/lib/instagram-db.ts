// Instagram posts in D1, pictures in R2. Visitors only ever read D1; Instagram is asked at most once an hour,
// in the background of a page visit. Prepared statements only.
import { env } from 'cloudflare:workers';
import { db, run } from './db';
import { sniffImage } from './image-type';
import { fetchAllMedia, type IgPost } from './instagram';

const MAX_NEW_PER_RUN = 20; // a Worker may only make so many requests at once; the rest follow on the next run
const MAX_BYTES = 10 * 1024 * 1024;

export interface Moment {
  ig_id: string;
  media_type: string;
  permalink: string;
  caption: string;
  image_url: string;
  posted_at: string;
  is_visible: number;
}

export interface SyncState {
  last_run: string;
  last_ok: string;
  last_error: string;
}

export const getVisibleMoments = (limit = 500) =>
  run('getVisibleMoments', async () => {
    const { results } = await db().prepare(`SELECT * FROM instagram_posts WHERE is_visible = 1 ORDER BY posted_at DESC LIMIT ?`).bind(limit).all<Moment>();
    return results;
  });

export const listAdminMoments = () =>
  run('listAdminMoments', async () => {
    const { results } = await db().prepare(`SELECT * FROM instagram_posts ORDER BY posted_at DESC`).all<Moment>();
    return results;
  });

export const setMomentVisible = (id: string, visible: boolean) =>
  run('setMomentVisible', async () => {
    await db().prepare(`UPDATE instagram_posts SET is_visible = ? WHERE ig_id = ?`).bind(visible ? 1 : 0, id).run();
  });

export const getSyncState = () =>
  run('getSyncState', () => db().prepare(`SELECT last_run, last_ok, last_error FROM instagram_sync WHERE id = 1`).first<SyncState>());

async function copyPicture(post: IgPost): Promise<string | null> {
  const res = await fetch(post.imageSource);
  if (!res.ok) return null;
  const buffer = await res.arrayBuffer();
  const kind = buffer.byteLength <= MAX_BYTES ? sniffImage(new Uint8Array(buffer.slice(0, 16))) : null;
  if (!kind) return null;
  const name = `${crypto.randomUUID()}.${kind.ext}`;
  await env.MEDIA.put(`uploads/${name}`, buffer, { httpMetadata: { contentType: kind.type } });
  return `/media/uploads/${name}`;
}

/** Claims the next run. With `olderThan`, only one of several visitors arriving together wins it. */
async function claim(olderThan: string | null) {
  const now = new Date().toISOString();
  const statement = olderThan === null
    ? db().prepare(`UPDATE instagram_sync SET last_run = ? WHERE id = 1`).bind(now)
    : db().prepare(`UPDATE instagram_sync SET last_run = ? WHERE id = 1 AND last_run < ?`).bind(now, olderThan);
  return (await statement.run()).meta.changes > 0;
}

async function copyFromInstagram() {
  const token = env.INSTAGRAM_TOKEN;
  if (!token) throw new Error('No Instagram token is set (INSTAGRAM_TOKEN).');
  const posts = await fetchAllMedia(token);
  const stored = new Map((await listAdminMoments()).map((m) => [m.ig_id, m]));
  let added = 0;

  for (const post of posts) {
    const old = stored.get(post.id);
    if (old) {
      if (old.caption !== post.caption) await db().prepare(`UPDATE instagram_posts SET caption = ? WHERE ig_id = ?`).bind(post.caption, post.id).run();
      continue;
    }
    if (added >= MAX_NEW_PER_RUN) continue;
    const image = await copyPicture(post);
    if (!image) continue;
    await db()
      .prepare(`INSERT OR IGNORE INTO instagram_posts (ig_id, media_type, permalink, caption, image_url, posted_at) VALUES (?, ?, ?, ?, ?, ?)`)
      .bind(post.id, post.type, post.permalink, post.caption, image, post.postedAt)
      .run();
    added++;
  }

  // Posts deleted on Instagram leave the site too. An empty answer is treated as a fault, not as "delete everything".
  if (posts.length > 0) {
    const live = new Set(posts.map((p) => p.id));
    for (const old of stored.values()) {
      if (live.has(old.ig_id)) continue;
      await db().prepare(`DELETE FROM instagram_posts WHERE ig_id = ?`).bind(old.ig_id).run();
      await env.MEDIA.delete(old.image_url.replace('/media/', ''));
    }
  }
  return added;
}

/** Runs a copy and records how it went. Stored posts are left alone when Instagram cannot be reached. */
export async function syncInstagram(olderThan: string | null = null): Promise<{ added: number; error: string }> {
  try {
    if (!(await claim(olderThan))) return { added: 0, error: '' };
    const added = await copyFromInstagram();
    await db().prepare(`UPDATE instagram_sync SET last_ok = ?, last_error = '' WHERE id = 1`).bind(new Date().toISOString()).run();
    return { added, error: '' };
  } catch (error) {
    console.error('[instagram] sync failed:', error);
    const message = (error instanceof Error ? error.message : 'Unknown error').slice(0, 300);
    await db().prepare(`UPDATE instagram_sync SET last_error = ? WHERE id = 1`).bind(message).run().catch(() => {});
    return { added: 0, error: message };
  }
}

/** Call from a public page: checks Instagram after the page is sent, if the last check is over an hour old. */
export function syncIfStale(context: { waitUntil(promise: Promise<unknown>): void } | undefined) {
  if (!env.INSTAGRAM_TOKEN) return;
  context?.waitUntil(syncInstagram(new Date(Date.now() - 60 * 60 * 1000).toISOString()));
}
