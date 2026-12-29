-- Instagram posts copied for the home page slider and /moments. Additive only.

CREATE TABLE instagram_posts (
  ig_id TEXT PRIMARY KEY,
  media_type TEXT NOT NULL,
  permalink TEXT NOT NULL,
  caption TEXT NOT NULL DEFAULT '',
  image_url TEXT NOT NULL,                       -- /media/uploads/... (our own copy)
  posted_at TEXT NOT NULL,
  is_visible INTEGER NOT NULL DEFAULT 1 CHECK (is_visible IN (0, 1))
);

-- One row: when the site last asked Instagram, and how it went.
CREATE TABLE instagram_sync (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  last_run TEXT NOT NULL DEFAULT '',
  last_ok TEXT NOT NULL DEFAULT '',
  last_error TEXT NOT NULL DEFAULT ''
);

INSERT INTO instagram_sync (id) VALUES (1);
