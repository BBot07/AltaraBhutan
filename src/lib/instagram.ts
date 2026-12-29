// Reads Altara's own Instagram posts from Meta (Instagram API with Unified Login). No Cloudflare imports here, so it
// can be tested with plain Node. The token goes only in the Authorization header: never in a URL, log or page.

const ACCOUNT_ID = '17841444347647937'; // @altarabhutan (not a secret)
const API = `https://graph.facebook.com/v27.0/${ACCOUNT_ID}/media?fields=id,media_type,media_url,thumbnail_url,permalink,timestamp,caption&limit=50`;
const MAX_PAGES = 10; // 500 posts

export interface IgPost {
  id: string;
  type: string;
  permalink: string;
  caption: string;
  /** Meta's picture link. It expires, so the picture is copied to R2. */
  imageSource: string;
  postedAt: string;
}

type Fetcher = (url: string, init: { headers: Record<string, string> }) => Promise<{ ok: boolean; status: number; json(): Promise<unknown> }>;

const isHost = (value: string, hosts: string[]) => {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && hosts.some((h) => url.hostname === h || url.hostname.endsWith(`.${h}`));
  } catch {
    return false;
  }
};

export function parseMedia(json: unknown): IgPost[] {
  const data = (json as { data?: unknown } | null)?.data;
  if (!Array.isArray(data)) return [];
  return data.flatMap((raw: Record<string, unknown>) => {
    const text = (key: string) => (typeof raw?.[key] === 'string' ? (raw[key] as string) : '');
    const post: IgPost = {
      id: text('id'),
      type: text('media_type'),
      permalink: text('permalink'),
      caption: text('caption'),
      imageSource: text(text('media_type') === 'VIDEO' ? 'thumbnail_url' : 'media_url'),
      postedAt: text('timestamp'),
    };
    const usable = /^\d+$/.test(post.id) && isHost(post.permalink, ['instagram.com']) && isHost(post.imageSource, ['cdninstagram.com', 'fbcdn.net']);
    return usable ? [post] : [];
  });
}

/** Every post, newest first. Throws if any page fails, so a partial list is never mistaken for the whole account. */
export async function fetchAllMedia(token: string, fetcher: Fetcher = fetch): Promise<IgPost[]> {
  const posts: IgPost[] = [];
  let next = API;
  for (let page = 0; next && page < MAX_PAGES; page++) {
    const res = await fetcher(next, { headers: { Authorization: `Bearer ${token}` } });
    const body = (await res.json()) as { data?: unknown; paging?: { next?: string }; error?: { message?: string } };
    if (!res.ok) throw new Error(`Instagram answered HTTP ${res.status}: ${body.error?.message ?? 'no reason given'}`);
    if (!Array.isArray(body.data)) throw new Error('Instagram answered with no list of posts.');
    posts.push(...parseMedia(body));
    // Meta's "next" link repeats the token in the address: take it out.
    next = '';
    if (body.paging?.next && isHost(body.paging.next, ['graph.facebook.com'])) {
      const url = new URL(body.paging.next);
      url.searchParams.delete('access_token');
      next = url.toString();
    }
  }
  return posts;
}
