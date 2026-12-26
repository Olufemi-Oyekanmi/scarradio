import { page } from './dashboard.js';
import { checkAccess } from './access.js';

const DAY = 86400000;
const BOTS = /bot|crawl|spider|slurp|preview|headless|lighthouse|monitor|curl|wget|python|facebookexternalhit/i;
const dayOf = (ms) => new Date(ms).toISOString().slice(0, 10);
const cut = (v, n) => String(v ?? '').slice(0, n);

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/hit') return hit(request, env, url);
    if (url.pathname === '/metrics' || url.pathname.startsWith('/metrics/')) return metrics(request, env, url);
    return env.ASSETS.fetch(request);
  },
  async scheduled(event, env) {
    const keep = Number(env.RETENTION_DAYS) || 395;
    const now = Date.now();
    await env.DB.batch([
      env.DB.prepare('DELETE FROM visits WHERE day < ?').bind(dayOf(now - keep * DAY)),
      env.DB.prepare('DELETE FROM salts WHERE day < ?').bind(dayOf(now)),
    ]);
  },
};

async function hit(request, env, url) {
  const done = new Response(null, { status: 204, headers: { 'cache-control': 'no-store' } });
  if (request.method !== 'POST') return new Response('Method not allowed', { status: 405 });
  if (request.headers.get('origin') !== url.origin) return new Response('Forbidden', { status: 403 });
  const ua = request.headers.get('user-agent') || '';
  if (!ua || BOTS.test(ua)) return done;

  let data;
  try {
    const text = await request.text();
    if (text.length > 4096) return new Response('Too large', { status: 413 });
    data = JSON.parse(text);
  } catch { return new Response('Bad request', { status: 400 }); }
  if (typeof data?.p !== 'string' || !data.p.startsWith('/')) return new Response('Bad request', { status: 400 });

  // Keep only the referring site's name, never its full address.
  let referrer = '';
  try {
    const host = new URL(data.r).hostname.replace(/^www\./, '');
    if (host !== url.hostname.replace(/^www\./, '')) referrer = host;
  } catch {}

  const now = Date.now();
  const day = dayOf(now);
  const visitor = await visitorId(env, day, request.headers.get('cf-connecting-ip') || '', ua);
  const cf = request.cf || {};
  const device = /ipad|tablet|android(?!.*mobile)/i.test(ua) ? 'Tablet' : /mobi|iphone|android/i.test(ua) ? 'Mobile' : 'Desktop';
  await env.DB.prepare(
    'INSERT INTO visits (ts, day, visitor, path, referrer, country, region, city, device) VALUES (?,?,?,?,?,?,?,?,?)'
  ).bind(now, day, visitor, cut(data.p, 300), cut(referrer, 200), cut(cf.country, 2), cut(cf.region, 100), cut(cf.city, 100), device).run();
  return done;
}

// The random salt is deleted after the day ends, so IDs can't be traced back or joined across days.
async function visitorId(env, day, ip, ua) {
  await env.DB.prepare('INSERT OR IGNORE INTO salts (day, salt) VALUES (?, ?)').bind(day, crypto.randomUUID()).run();
  const { salt } = await env.DB.prepare('SELECT salt FROM salts WHERE day = ?').bind(day).first();
  const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`${salt}|${ip}|${ua}`));
  return [...new Uint8Array(hash)].slice(0, 10).map((b) => b.toString(16).padStart(2, '0')).join('');
}

async function metrics(request, env, url) {
  const headers = { 'cache-control': 'no-store', 'x-robots-tag': 'noindex', 'x-frame-options': 'DENY' };
  const access = await checkAccess(request, env);
  if (!access.ok) return new Response(access.message, { status: 403, headers });

  if (url.pathname === '/metrics/data') {
    const asked = Number(url.searchParams.get('days'));
    const days = [7, 30, 90, 365].includes(asked) ? asked : 30;
    return Response.json(await report(env, days), { headers });
  }
  if (url.pathname !== '/metrics' && url.pathname !== '/metrics/') return new Response('Not found', { status: 404, headers });
  return new Response(page, { headers: { ...headers, 'content-type': 'text/html; charset=utf-8' } });
}

async function report(env, days) {
  const now = Date.now();
  const from = dayOf(now - (days - 1) * DAY);
  const top = (cols, where = '') => env.DB.prepare(
    `SELECT ${cols}, COUNT(*) AS views FROM visits WHERE day >= ? ${where} GROUP BY ${cols} ORDER BY views DESC LIMIT 10`
  ).bind(from);
  const res = await env.DB.batch([
    env.DB.prepare('SELECT day, COUNT(*) AS views, COUNT(DISTINCT visitor) AS visitors FROM visits WHERE day >= ? GROUP BY day').bind(from),
    top('path'), top('country'), top('city, region, country', "AND city <> ''"), top('referrer'), top('device'),
    env.DB.prepare('SELECT ts, path, country, region, city, referrer, device FROM visits WHERE day >= ? ORDER BY id DESC LIMIT 50').bind(from),
  ]);
  const [daily, pages, countries, cities, referrers, devices, recent] = res.map((r) => r.results);
  const byDay = new Map(daily.map((d) => [d.day, d]));
  const series = Array.from({ length: days }, (_, i) => {
    const day = dayOf(now - (days - 1 - i) * DAY);
    return byDay.get(day) || { day, views: 0, visitors: 0 };
  });
  return { days, series, pages, countries, cities, referrers, devices, recent };
}
