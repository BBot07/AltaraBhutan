import test from 'node:test';
import assert from 'node:assert/strict';
import { fetchAllMedia, parseMedia } from '../src/lib/instagram.ts';

const img = 'https://scontent.cdninstagram.com/a.jpg';
const post = (over = {}) => ({
  id: '1',
  media_type: 'IMAGE',
  media_url: img,
  permalink: 'https://www.instagram.com/p/abc/',
  timestamp: '2026-12-24T18:13:45+0000',
  caption: 'Hello',
  ...over,
});
const reply = (body, ok = true) => ({ ok, status: ok ? 200 : 400, json: async () => body });

test('reads a photo', () => {
  assert.deepEqual(parseMedia({ data: [post()] }), [
    { id: '1', type: 'IMAGE', permalink: 'https://www.instagram.com/p/abc/', caption: 'Hello', imageSource: img, postedAt: '2026-12-24T18:13:45+0000' },
  ]);
});

test('uses the cover picture for a video and allows a missing caption', () => {
  const cover = 'https://scontent.fbcdn.net/c.jpg';
  const [p] = parseMedia({ data: [post({ media_type: 'VIDEO', thumbnail_url: cover, caption: undefined })] });
  assert.equal(p.imageSource, cover);
  assert.equal(p.caption, '');
});

test('skips posts with unsafe links or nothing to show', () => {
  const bad = [
    post({ media_url: 'https://evil.example/a.jpg' }),
    post({ media_url: 'http://scontent.cdninstagram.com/a.jpg' }),
    post({ permalink: 'javascript:alert(1)' }),
    post({ media_url: undefined }),
    post({ id: '../x' }),
  ];
  assert.deepEqual(parseMedia({ data: bad }), []);
  assert.deepEqual(parseMedia(null), []);
});

test('follows pages and sends the token only in the header', async () => {
  const calls = [];
  const next = 'https://graph.facebook.com/v27.0/x/media?after=2&access_token=SECRET';
  const posts = await fetchAllMedia('SECRET', async (url, init) => {
    calls.push({ url: String(url), auth: init.headers.Authorization });
    return reply(calls.length === 1 ? { data: [post()], paging: { next } } : { data: [post({ id: '2' })] });
  });
  assert.deepEqual(posts.map((p) => p.id), ['1', '2']);
  assert.ok(calls.every((c) => !c.url.includes('SECRET') && c.auth === 'Bearer SECRET'));
});

test('a failed page fails the whole read', async () => {
  await assert.rejects(fetchAllMedia('t', async () => reply({ error: { message: 'bad token' } }, false)), /HTTP 400.*bad token/);
  await assert.rejects(fetchAllMedia('t', async () => reply({ nothing: true })), /no list/);
});
