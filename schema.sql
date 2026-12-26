CREATE TABLE IF NOT EXISTS visits (
  id INTEGER PRIMARY KEY,
  ts INTEGER NOT NULL,          -- milliseconds, UTC
  day TEXT NOT NULL,            -- YYYY-MM-DD, UTC
  visitor TEXT NOT NULL,        -- scrambled ID that changes every day; no IP is stored
  path TEXT NOT NULL,
  referrer TEXT NOT NULL,
  country TEXT NOT NULL,
  region TEXT NOT NULL,
  city TEXT NOT NULL,
  device TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS visits_day ON visits(day);
CREATE TABLE IF NOT EXISTS salts (day TEXT PRIMARY KEY, salt TEXT NOT NULL);
