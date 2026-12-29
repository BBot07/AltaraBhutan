import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { sniffImage } from '../../lib/image-type';

export const prerender = false;

const MAX_BYTES = 5 * 1024 * 1024; // 5 MB

const json = (body: Record<string, string>, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });

// Only reachable when logged in: the middleware protects every /admin route.
export const POST: APIRoute = async ({ request }) => {
  let file: FormDataEntryValue | null;
  try {
    file = (await request.formData()).get('file');
  } catch {
    return json({ error: 'Could not read the upload.' }, 400);
  }
  if (!(file instanceof File) || file.size === 0) return json({ error: 'Choose an image to upload.' }, 400);
  if (file.size > MAX_BYTES) return json({ error: 'That image is larger than 5 MB.' }, 413);

  const buffer = await file.arrayBuffer();
  const kind = sniffImage(new Uint8Array(buffer.slice(0, 16)));
  if (!kind) return json({ error: 'Use a JPG, PNG, WebP or AVIF image.' }, 415);

  const name = `${crypto.randomUUID()}.${kind.ext}`;
  try {
    await env.MEDIA.put(`uploads/${name}`, buffer, { httpMetadata: { contentType: kind.type } });
  } catch (error) {
    console.error('[upload] failed:', error);
    return json({ error: 'Upload failed. Please try again.' }, 500);
  }
  return json({ url: `/media/uploads/${name}` });
};
