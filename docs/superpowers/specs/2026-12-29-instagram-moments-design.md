# Instagram "Moments" page: short design

Status: waiting for approval.

## Intent
Show Altara's own Instagram posts on the website, appearing by themselves, so visitors see the business is
active and get real glimpses of Bhutan before they enquire.

## Goals
- A `/moments` page: a photo grid of the Instagram posts, newest first, in the site's existing style.
- New posts appear without anyone doing anything (within about an hour).
- Older posts are included.
- Each card opens the post on Instagram in a new tab.
- The admin can hide or show any post.
- A footer link. The header does not change.

## Not doing
Facebook, TikTok, Stories, comments, likes, messaging, webhooks, third-party widgets or scripts.

## Constraints
- No JavaScript needed on the page. Existing pages are not restyled.
- Instagram picture links expire, so the site keeps its own copy of each picture (R2).
- The token is a secret: never in Git, the database backups, page HTML or logs.
- If Instagram is unreachable or the token stops working, the page keeps showing the posts it already has,
  and the admin shows that the connection needs attention.

## Approaches
1. **Direct connection to Instagram (chosen).** Matches the site, no extra service fee; we look after the token.
2. **Widget service.** Quicker, but its own styling, third-party script and limits or a fee.

## How it connects (tested 2026-12-29)
- Host `graph.facebook.com` (Instagram API with Unified Login), account id `17841444347647937`.
- `/<id>/media?fields=id,media_type,media_url,thumbnail_url,permalink,timestamp,caption` returned HTTP 200.
  The account had 3 posts.
- A carousel shows its first picture; a video shows its cover picture.

## Open
- **Token lifetime is not confirmed.** The dashboard says "never"; the API would not report it. If the token
  expires, we add a renewal step and store the token where the site can replace it. If it never expires, it is a
  Worker secret (`INSTAGRAM_TOKEN`).
- Delete on Instagram: the card is removed on the next successful check.

## Left to the builder
Table layout, how the hourly check is triggered, grid details.
