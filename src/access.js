// Checks the signed token that Cloudflare Access adds after login.
// This also blocks the workers.dev address, which would otherwise skip the login.
const b64 = (s) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));
const json = (s) => JSON.parse(new TextDecoder().decode(b64(s)));
const no = (message) => ({ ok: false, message });

export async function checkAccess(request, env) {
  const team = (env.TEAM_DOMAIN || '').replace(/^https?:\/\//, '').replace(/\/+$/, '');
  if (!team || !env.POLICY_AUD) return no('Metrics are locked: set up Cloudflare Access first (README step 5).');
  const token = request.headers.get('cf-access-jwt-assertion');
  if (!token) return no('Metrics are locked: open this page on your own domain and log in.');
  try {
    const [h, p, s] = token.split('.');
    const head = json(h);
    const claims = json(p);
    const now = Date.now() / 1000;
    if (head.alg !== 'RS256') return no('Login not valid.');
    if (claims.iss !== `https://${team}` || ![].concat(claims.aud).includes(env.POLICY_AUD)) return no('Login not valid for this page.');
    if (!(claims.exp > now) || claims.nbf > now + 60) return no('Login expired. Refresh the page.');
    const res = await fetch(`https://${team}/cdn-cgi/access/certs`);
    const jwk = (await res.json()).keys.find((k) => k.kid === head.kid);
    if (!jwk) return no('Login not valid.');
    const key = await crypto.subtle.importKey('jwk', jwk, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
    const good = await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, b64(s), new TextEncoder().encode(`${h}.${p}`));
    return good ? { ok: true } : no('Login not valid.');
  } catch { return no('Login could not be checked. Refresh the page.'); }
}
