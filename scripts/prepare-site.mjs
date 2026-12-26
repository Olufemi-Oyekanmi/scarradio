// Gets public/ ready for Cloudflare. Safe to run as often as you like.
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(process.argv[2] || 'public');
const TAG = '<script defer src="/m.js"></script>';
const stop = [], warn = [];
const at = (f) => path.join(root, f);
const rel = (f) => path.relative(root, f).split(path.sep).join('/');

if (!fs.existsSync(at('index.html'))) {
  console.error('index.html is not in public/. Copy the CONTENTS of public_html into public/, not the folder itself.');
  process.exit(1);
}
if (fs.existsSync(at('404.shtml')) && !fs.existsSync(at('404.html'))) { fs.copyFileSync(at('404.shtml'), at('404.html')); console.log('Made 404.html from 404.shtml'); }
if (fs.existsSync(at('robot.txt')) && !fs.existsSync(at('robots.txt'))) {
  // Under its old name search engines ignored this file, so don't switch on a rule that hides the site.
  if (/^\s*disallow:\s*\/\s*$/im.test(fs.readFileSync(at('robot.txt'), 'utf8'))) {
    warn.push('robot.txt would hide the WHOLE site from Google if renamed, so it was left alone');
  } else { fs.copyFileSync(at('robot.txt'), at('robots.txt')); console.log('Made robots.txt from robot.txt'); }
}

const files = [];
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (['cgi-bin', '__MACOSX', '.git', '.DS_Store'].includes(e.name)) continue;
    const f = path.join(dir, e.name);
    if (e.isDirectory()) walk(f); else if (e.isFile()) files.push(f);
  }
})(root);
const have = new Set(files.map(rel));

let tagged = 0;
for (const f of files) {
  const name = rel(f);
  if (/\.(php|zip)$/i.test(f)) { warn.push(`${name}: not uploaded (PHP and zip files are skipped)`); continue; }
  if (fs.statSync(f).size > 25 * 1024 * 1024) stop.push(`${name}: over Cloudflare's 25 MiB limit per file`);
  const isPage = /\.html?$/i.test(f);
  if (!isPage && !/\.css$/i.test(f)) continue;
  let s = fs.readFileSync(f, 'latin1'); // keeps every byte as it was
  if (isPage) {
    if (/<!--#\w+/.test(s)) warn.push(`${name}: has server-side includes, which won't run on Cloudflare`);
    if (/<html|<body/i.test(s) && !s.includes(TAG)) {
      const i = s.toLowerCase().lastIndexOf('</body>');
      fs.writeFileSync(f, i < 0 ? s + '\n' + TAG + '\n' : s.slice(0, i) + TAG + '\n' + s.slice(i), 'latin1');
      tagged++;
    }
  }
  s = s.replace(/<!--[\s\S]*?-->/g, '').replace(/data:[\w/+.-]+;base64,[A-Za-z0-9+/=]+/g, '');
  const refs = new Set();
  const res = [/url\(\s*["']?([^"')]+)/gi];
  if (isPage) res.push(/\s(?:src|href|poster|data-setbg|data-bgimage)\s*=\s*["']([^"']+)["']/gi);
  for (const re of res) for (const m of s.matchAll(re)) refs.add(m[1].trim());
  for (const r of refs) {
    if (/^http:\/\//i.test(r) && !/w3\.org/.test(r)) { if (isPage && /\.(mp3|aac|m3u8?|js|css|png|jpe?g|gif)|:\d{4,5}/i.test(r)) warn.push(`${name}: insecure link that browsers may block: ${r}`); continue; }
    if (/^(?:[a-z][\w+.-]*:|\/\/|#)/i.test(r) || /[{}$<>+]/.test(r)) continue;
    let p = r.split(/[?#]/)[0];
    try { p = decodeURIComponent(p); } catch {}
    if (!p) continue;
    p = path.posix.normalize(p.startsWith('/') ? p.slice(1) : path.posix.join(path.posix.dirname(name), p));
    if (p === '.' || p.startsWith('..') || have.has(p) || have.has(p + '.html') || have.has(path.posix.join(p, 'index.html'))) continue;
    const other = [...have].find((h) => h.toLowerCase() === p.toLowerCase());
    warn.push(other ? `${name}: links to ${p} but the file is called ${other}` : `${name}: missing file ${p}`);
  }
}
if (files.length > 20000) stop.push(`${files.length} files: the free plan allows 20,000`);
console.log(`Checked ${files.length} files. Added visitor tracking to ${tagged} page(s).`);
if (warn.length) console.log(`\n${warn.length} thing(s) to check:\n- ` + warn.join('\n- '));
if (stop.length) { console.error('\nMust be fixed before deploying:\n- ' + stop.join('\n- ')); process.exit(1); }
