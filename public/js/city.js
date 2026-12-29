/* The everyday homepage scene: a waterfront city that follows the visitor's own clock.
   Preview any time of day with ?season=everyday&hour=18.5 */
window.scarCity = function (o) {
  'use strict';
  var cv = o.canvas, calm = o.calm, W = 0, H = 0, u = 1, line = 0, tall = false, far, front, sky, stamp = '', town = null;
  var ask = (location.search.match(/[?&]hour=([\d.]+)/) || [])[1];
  var hour = function () { if (ask) return +ask % 24; var d = new Date(); return d.getHours() + d.getMinutes() / 60; };
  var clamp = function (x) { return x < 0 ? 0 : x > 1 ? 1 : x; }, soft = function (a, b, x) { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };
  var rgb = function (c) { return typeof c === 'string' ? [1, 3, 5].map(function (i) { return parseInt(c.substr(i, 2), 16); }) : c; };
  var mix = function (a, b, t) { a = rgb(a); b = rgb(b); return [0, 1, 2].map(function (i) { return Math.round(a[i] + (b[i] - a[i]) * t); }); };
  var css = function (c, a) { c = rgb(c); return 'rgba(' + c.join(',') + ',' + (a === undefined ? 1 : a) + ')'; };
  var seeded = function (s) { return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; };

  /* Sky colours through the day: top, middle, low, horizon */
  var SKY = [[0, '#070320', '#170f48', '#3d1a5c', '#6d2758'], [4.8, '#0c0630', '#241556', '#5a2064', '#a33a5c'], [6, '#2b2173', '#8a3079', '#ef5f5a', '#ffb35c'], [7.2, '#2456a8', '#6f7fc4', '#ffa07a', '#ffd98a'],
    [9, '#0a5cb4', '#1f86d2', '#5fb6e6', '#ffe6b8'], [13, '#0752ab', '#1377cd', '#3ba7e2', '#b9e8f2'], [16, '#0b55aa', '#2a83cc', '#86bfdc', '#ffd9a0'], [17.6, '#3a3591', '#b04a86', '#ff7a4a', '#ffc75a'], [18.6, '#2a1768', '#96265f', '#ee4b2c', '#ffa62b'], [19.6, '#110838', '#40145a', '#9c2a48', '#e2622f'], [21, '#070320', '#170f48', '#3d1a5c', '#6d2758'], [24, '#070320', '#170f48', '#3d1a5c', '#6d2758']];
  function light(h) {
    var i = 0; while (h > SKY[i + 1][0]) i++;
    var a = SKY[i], b = SKY[i + 1], t = (h - a[0]) / (b[0] - a[0]), c = [1, 2, 3, 4].map(function (k) { return mix(a[k], b[k], t); });
    return { sky: c, night: h < 12 ? 1 - soft(5.2, 7, h) : soft(17.9, 19.6, h), gold: Math.max(1 - Math.abs(h - 6.4) / 1.4, 1 - Math.abs(h - 18.2) / 1.6, 0), day: soft(6, 8.5, h) * (1 - soft(16.5, 18.6, h)) };
  }

  /* The town is laid out once per screen size, in units of u */
  var BRIGHT = ['#f3e2c8', '#e4573d', '#f2a33a', '#2c6ea6', '#f6c9a8', '#b5303a', '#3f97b0', '#fbeedd', '#d97b4f'], DEEP = ['#2c5f94', '#7d2b4a', '#35508a', '#99403f', '#2f7a92', '#5a3a78'];
  function plan() {
    var r = seeded(4127), w = W / u, t = { far: [], b: [], palms: [], lamps: [], w: w }, x = -40;
    while (x < w + 40) { var fw = 26 + r() * 44, wave = .5 + .5 * Math.sin(x / 105 + 1); t.far.push({ x: x, w: fw, h: 50 + wave * 95 + r() * 55, cap: r() }); x += fw - 1; }
    var right = tall ? w * .985 : w - 26; t.mast = tall ? w * .86 : w - 170;
    t.b1 = tall ? w * .04 : Math.max(w * .36, w - 1010); t.b2 = tall ? w * .42 : Math.max(w * .56, w - 700);
    var signAt = tall ? w * .42 : Math.min(Math.max(t.b2 + 60, w - 470), t.mast - 252), signed = false;
    x = -30;
    while (x < right + 60) {
      if (x > t.b1 - 14 && x < t.b2 - 10) { x = t.b2 + 4; continue; }
      if (x > t.mast - 34 && x < t.mast + 30) { x = t.mast + 32; continue; }
      var bw = 44 + r() * 46, big = !signed && x + 10 > signAt && x >= t.b2; if (big) { bw = 128; signed = true; }
      if (x < t.b1 && x + bw > t.b1 - 12) bw = t.b1 - 12 - x; if (x < t.mast && x + bw > t.mast - 32) bw = t.mast - 32 - x; if (bw < 26) { x += bw + 1; continue; }
      var left = x < t.b1, h = left ? 64 + r() * 88 : 120 + r() * 165; if (big) h = tall ? 128 : 172;
      var b = { x: x, w: bw, h: h, c: (left && !tall ? DEEP : BRIGHT)[Math.floor(r() * (left && !tall ? DEEP.length : BRIGHT.length))], s: big ? 0 : Math.floor(r() * 7), g: Math.floor(r() * 4), big: big, win: [] };
      if (big) { b.c = '#7d2b4a'; t.sign = b; }
      var gx = [10, 13, 9, 1e4][b.g], gy = [15, 13, 19, 12][b.g], ww = [5.5, 8, 4, 0][b.g], wh = [8, 5, 12, 4][b.g];
      for (var yy = 13; yy < h - 22; yy += gy) { if (b.g === 3) { b.win.push([6, yy, bw - 12, wh, r(), r()]); continue; } var n = Math.floor((bw - 12 + gx - ww) / gx), pad = (bw - (n * gx - gx + ww)) / 2; for (var k = 0; k < n; k++) b.win.push([pad + k * gx, yy, ww, wh, r(), r()]); }
      t.b.push(b); x += bw + (r() < .3 ? 7 : 1.5);
    }
    for (x = 20; x < w; x += 62) if (x < t.b1 - 10 || x > t.b2 + 14) t.lamps.push(x);
    (tall ? [t.b2 + 22, w - 14] : [t.b1 - 34, t.b2 + 26, t.b2 + 58, w - 88, w - 38, 26]).forEach(function (p, i) { t.palms.push({ x: p, h: 58 + (i * 37 % 34), lean: i % 2 ? -8 : 9 }); });
    return t;
  }
  function sheet() { var c = document.createElement('canvas'); c.width = cv.width + 80; c.height = cv.height; var g = c.getContext('2d'), r = cv.width / W; g.setTransform(r, 0, 0, r, 40, 0); return { c: c, g: g }; }
  function palm(g, p, col) {
    var x = p.x * u, y = line, h = p.h * u, tx = x + p.lean * u, ty = y - h;
    g.strokeStyle = g.fillStyle = col; g.lineCap = 'round'; g.lineWidth = 4 * u; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + p.lean * .1 * u, y - h * .6, tx, ty); g.stroke();
    for (var k = 0; k < 8; k++) { var a = -Math.PI + k * Math.PI / 7, L = 30 * u, ex = tx + Math.cos(a) * L, ey = ty + Math.sin(a) * L * .45 + 11 * u, mx = tx + Math.cos(a) * L * .55, my = ty + Math.sin(a) * L * .8 - 7 * u; g.beginPath(); g.moveTo(tx, ty); g.quadraticCurveTo(mx, my - 3 * u, ex, ey); g.quadraticCurveTo(mx, my + 6 * u, tx, ty + 2 * u); g.fill(); }
  }
  function render(h) {
    var L = light(h), g, base = line;
    sky = sheet(); g = sky.g; var q = g.createLinearGradient(0, 0, 0, base); [0, .4, .74, 1].forEach(function (s, i) { q.addColorStop(s, css(L.sky[i])); }); g.fillStyle = q; g.fillRect(-60, 0, W + 120, base + 2);
    /* Sun by day, moon by night, crossing the open side of the sky */
    var sun = h > 5.6 && h < 19, t = sun ? (h - 5.6) / 13.2 : ((h + 24 - 18.4) % 24) / 12, sx = W * (tall ? .12 + .76 * t : .5 + .43 * t), sy = base - 20 * u - Math.sin(Math.PI * clamp(t)) * (base * .8 - 40 * u), R = (sun ? 32 + 14 * L.gold : 21) * u;
    L.sx = sx; L.sun = sun;
    var c = sun ? mix('#fff6d6', '#ffdf6b', L.gold) : [255, 246, 224], a = g.createRadialGradient(sx, sy, R * .5, sx, sy, R * (sun ? 7 : 5)); a.addColorStop(0, css(c, sun ? .55 : .3)); a.addColorStop(.35, css(c, sun ? .16 : .07)); a.addColorStop(1, css(c, 0)); g.fillStyle = a; g.fillRect(-60, 0, W + 120, base);
    g.fillStyle = css(c); g.beginPath(); g.arc(sx, sy, R, 0, 7); g.fill();
    if (!sun) { g.fillStyle = 'rgba(190,175,190,.35)'; [[-.3, -.2, .22], [.3, .25, .16], [.1, -.45, .1]].forEach(function (m) { g.beginPath(); g.arc(sx + m[0] * R, sy + m[1] * R, m[2] * R, 0, 7); g.fill(); }); }

    /* Distance */
    far = sheet(); g = far.g; var haze = mix(mix(L.sky[2], L.sky[3], .35), mix('#1f5f98', '#2a0f45', L.night), .42 + .2 * L.night); q = g.createLinearGradient(0, base - 220 * u, 0, base); q.addColorStop(0, css(haze)); q.addColorStop(1, css(mix(haze, L.sky[3], .45))); g.fillStyle = q; g.beginPath();
    town.far.forEach(function (b) { g.rect(b.x * u, base - b.h * u, b.w * u, b.h * u); if (b.cap > .7) g.rect((b.x + b.w * .45) * u, base - (b.h + 24) * u, 2 * u, 26 * u); if (b.cap < .25) g.rect((b.x + 6) * u, base - (b.h + 9) * u, (b.w - 12) * u, 10 * u); }); g.fill();
    if (L.night > .2) { var rr = seeded(77); g.fillStyle = css('#ffd27a', .5 * L.night); town.far.forEach(function (b) { for (var k = 0; k < 7; k++) g.fillRect((b.x + 5 + rr() * (b.w - 12)) * u, base - (12 + rr() * (b.h - 20)) * u, 2.4 * u, 3.2 * u); }); }

    /* The waterfront */
    front = sheet(); g = front.g; var warm = L.sky[3], dusk = function (c) { return mix(mix(c, warm, .1 + .22 * L.gold), mix('#120826', L.sky[1], .2), .9 * L.night + .22 * L.gold * (1 - L.night)); }, GLOW = ['#ffc94a', '#ffe19a', '#ff9d5c', '#ffd27a', '#8fdcf5'];
    town.b.forEach(function (b) {
      var x = b.x * u, w = b.w * u, y = base - b.h * u, c = dusk(b.c), shade = L.sx > x + w / 2 ? -1 : 1;
      g.fillStyle = css(c); g.fillRect(x, y, w, b.h * u);
      if (b.s === 1) { g.beginPath(); g.moveTo(x, y + 1); g.lineTo(x + w, y - 26 * u); g.lineTo(x + w, y + 1); g.fill(); }
      if (b.s === 2) { g.beginPath(); g.ellipse(x + w / 2, y + 1, w / 2, 18 * u, 0, Math.PI, 0); g.fill(); }
      if (b.s === 3) { g.fillRect(x + w * .18, y - 16 * u, w * .64, 17 * u); g.fillRect(x + w * .36, y - 28 * u, w * .28, 13 * u); g.fillRect(x + w * .49, y - 58 * u, 2 * u, 32 * u); }
      if (b.s === 4) { g.fillRect(x - 2 * u, y - 5 * u, w + 4 * u, 6 * u); g.fillRect(x + w * .6, y - 18 * u, 14 * u, 14 * u); }
      if (b.s === 5) { g.beginPath(); g.moveTo(x, y + 1); g.lineTo(x + w / 2, y - 34 * u); g.lineTo(x + w, y + 1); g.fill(); }
      g.fillStyle = css('#0b0620', .2); g.fillRect(shade < 0 ? x : x + w * .7, y, w * .3, b.h * u); g.fillStyle = css('#ffffff', .1 * (1 - L.night)); g.fillRect(shade < 0 ? x + w * .92 : x, y, w * .08, b.h * u);
      b.win.forEach(function (n) { var on = L.night + .25 * L.gold > .25 + n[4] * 1.3; g.fillStyle = on ? css(GLOW[Math.floor(n[5] * 5)], .95) : css(L.night > .5 ? '#05030f' : '#16254f', .5 + .12 * n[5]); g.fillRect(x + n[0] * u, y + n[1] * u, n[2] * u, n[3] * u); });
      if (L.gold > .1 && !b.big) { g.fillStyle = css(warm, .16 * L.gold); g.fillRect(x, y, w, b.h * u); }
    });
    var steel = css(mix(mix('#e9e2da', '#8a3a4a', L.gold * .7), '#1a0d33', L.night * .92)), x1 = town.b1 * u, x2 = town.b2 * u, deck = base - 34 * u, mid = (x1 + x2) / 2, span = (x2 - x1);
    /* Cable bridge */
    g.strokeStyle = steel; g.fillStyle = steel; g.lineWidth = Math.max(1, 1.1 * u); (tall ? [.5] : [.27, .73]).forEach(function (p) {
      var px = x1 + span * p, reach = span * (tall ? .46 : .235), top = deck - (tall ? 88 : 132) * u; g.beginPath(); for (var k = 1; k <= 9; k++) [-1, 1].forEach(function (s) { g.moveTo(px, top + (k * -3.4 + 34) * u); g.lineTo(px + s * reach * k / 9, deck); }); g.stroke();
      g.beginPath(); g.moveTo(px - 8 * u, base + 4); g.lineTo(px - 2.6 * u, top - 6 * u); g.lineTo(px + 2.6 * u, top - 6 * u); g.lineTo(px + 8 * u, base + 4); g.fill();
    });
    g.fillRect(x1 - 24 * u, deck, span + 48 * u, 6 * u); for (var pp = x1; pp < x2; pp += span / (tall ? 5 : 9)) g.fillRect(pp, deck, 3 * u, 36 * u);
    /* Radio mast */
    var mx = town.mast * u, mt = base - (tall ? 250 : 312) * u; g.strokeStyle = css(mix('#d8322a', '#2a1030', L.night * .8)); g.lineWidth = 2.2 * u; g.beginPath(); g.moveTo(mx - 21 * u, base); g.lineTo(mx, mt); g.lineTo(mx + 21 * u, base);
    for (var z = 0; z < 11; z++) { var y0 = base - (base - mt) * z / 11.6, y1 = base - (base - mt) * (z + 1) / 11.6, w0 = 21 * u * (1 - z / 11.6), w1 = 21 * u * (1 - (z + 1) / 11.6); g.moveTo(mx - w0, y0); g.lineTo(mx + w1, y1); g.moveTo(mx + w0, y0); g.lineTo(mx - w1, y1); } g.stroke(); L.mx = mx; L.mt = mt;
    /* Quay, lamps, palms */
    g.fillStyle = css(mix(mix('#cbb8a4', '#7a3440', L.gold * .6), '#0d0620', L.night * .95)); g.fillRect(-60, base - 7 * u, x1 + 60 - 6 * u, 9 * u); g.fillRect(x2 + 2 * u, base - 7 * u, W - x2 + 60, 9 * u);
    town.lamps.forEach(function (l) { g.fillStyle = steel; g.fillRect(l * u, base - 27 * u, 1.6 * u, 21 * u); if (L.night > .15) { var lg = g.createRadialGradient(l * u, base - 28 * u, 0, l * u, base - 28 * u, 17 * u); lg.addColorStop(0, css('#ffdf9a', .75 * L.night)); lg.addColorStop(1, css('#ffb84a', 0)); g.fillStyle = lg; g.fillRect((l - 18) * u, base - 46 * u, 36 * u, 39 * u); g.fillStyle = '#fff3cf'; g.beginPath(); g.arc(l * u + u, base - 28 * u, 2.2 * u, 0, 7); g.fill(); } });
    var leaf = css(mix(mix('#14663f', '#3a1a2a', L.gold * .75), '#080416', L.night * .95)); town.palms.forEach(function (p) { palm(g, p, leaf); });
    /* Billboard frame */
    var b = town.sign; if (b) { var bw = 88 * u, bh = 90 * u, bx = (b.x + b.w / 2 - 44) * u, by = base - b.h * u - bh - 12 * u; g.fillStyle = css(mix('#33213a', '#0a0514', L.night)); [.2, .5, .8].forEach(function (p) { g.fillRect(bx + bw * p, by + bh, 2.4 * u, 13 * u); }); g.fillRect(bx - 3 * u, by - 3 * u, bw + 6 * u, bh + 6 * u); g.fillStyle = '#0a0208'; g.fillRect(bx, by, bw, bh); L.sign = [bx, by, bw, bh]; }
    L.deck = deck; L.x1 = x1 - 24 * u; L.x2 = x2 + 24 * u; return L;
  }

  /* The billboard shows the real logo, read from the one in the header */
  var logo = { bars: [], marks: [] }, art = document.querySelector('.logo-art');
  if (art) {
    art.querySelectorAll('rect').forEach(function (e, n) { var a = function (k) { return +e.getAttribute(k); }; logo.bars.push({ x: a('x'), y: a('y'), w: a('width'), h: a('height'), c: e.getAttribute('fill'), v: 1.6 + (n * 7 % 11) / 6 }); });
    art.querySelectorAll('path').forEach(function (e) { logo.marks.push({ p: new Path2D(e.getAttribute('d')), c: e.getAttribute('fill') }); });
  }
  var L, cars = [], clouds = [], stars = [], birds = [], boat = .2, tick = 0, mouse = 0, drift = 0, rs = seeded(991);
  for (var i = 0; i < 90; i++) stars.push([rs(), rs(), .6 + rs() * 1.2, rs() * 6]);
  for (i = 0; i < 7; i++) clouds.push({ x: rs(), y: .06 + rs() * .5, s: .6 + rs() * .9, v: .0016 + rs() * .003, p: [rs(), rs(), rs()] });
  for (i = 0; i < 7; i++) birds.push([i * 17 - (i % 2) * 6, (i % 2 ? 1 : -1) * i * 5, rs() * 6]);
  for (i = 0; i < 9; i++) cars.push({ x: i / 9 + rs() * .04, v: i % 2 ? .03 : -.026, bus: i % 3 === 0, c: ['#f2f2f2', '#d8322a', '#2c6ea6', '#1b1b22', '#c9ced6'][i % 5] });
  function vehicle(g, c, L) {
    var x = L.x1 + (L.x2 - L.x1) * c.x, back = c.v < 0, y = L.deck - (back ? 1.5 : 0) * u, w = (c.bus ? 21 : 13) * u, h = (c.bus ? 10 : 5) * u, d = function (k) { return css(mix(k, '#150a2a', L.night * .55)); };
    if (c.bus) { g.fillStyle = d('#ffc21a'); g.fillRect(x, y - h - 2 * u, w, h); g.fillStyle = '#15101c'; g.fillRect(x, y - 6 * u, w, 1.2 * u); g.fillStyle = L.night > .5 ? '#fff0b8' : '#2a3a5c'; for (var k = 0; k < 4; k++) g.fillRect(x + (1.8 + k * 4.8) * u, y - h - .2 * u, 3.4 * u, 3.4 * u); }
    else { g.fillStyle = d(c.c); g.fillRect(x, y - h - 1.4 * u, w, h * .75); g.fillRect(x + w * .22, y - h - 4.4 * u, w * .5, 4 * u); }
    g.fillStyle = '#0b0710'; [.2, .78].forEach(function (p) { g.beginPath(); g.arc(x + w * p, y - 1.6 * u, 1.9 * u, 0, 7); g.fill(); });
    if (L.night > .3) { var fx = back ? x : x + w, s = back ? -1 : 1, lg = g.createLinearGradient(fx, 0, fx + s * 26 * u, 0); lg.addColorStop(0, css('#fff2c0', .6 * L.night)); lg.addColorStop(1, css('#fff2c0', 0)); g.fillStyle = lg; g.beginPath(); g.moveTo(fx, y - 5 * u); g.lineTo(fx + s * 26 * u, y - 9 * u); g.lineTo(fx + s * 26 * u, y); g.fill(); g.fillStyle = '#ff3a2c'; g.fillRect(back ? x + w - u : x, y - 5.5 * u, 1.5 * u, 2 * u); }
  }
  function cloud(g, c, L) {
    var x = (c.x * 1.3 - .15) * W, y = c.y * line, s = 34 * u * c.s, col = mix(mix('#ffffff', mix(L.sky[3], '#ff9a8a', .4), .75 * L.gold), L.sky[2], .78 * L.night); g.fillStyle = css(col, 1 - .55 * L.night); g.beginPath();
    g.ellipse(x, y, s * 2, s * .42, 0, 0, 7); g.moveTo(x + s, y); g.arc(x - s * .1, y - s * .25, s * (.62 + c.p[0] * .2), 0, 7); g.moveTo(x + s * 1.6, y); g.arc(x + s * .85, y - s * .12, s * (.4 + c.p[1] * .15), 0, 7); g.moveTo(x - s * .5, y); g.arc(x - s, y - s * .08, s * (.36 + c.p[2] * .15), 0, 7); g.fill();
  }
  var pool = document.createElement('canvas'), pg = pool.getContext('2d'), owed = 0, seenSize = '';
  function draw(g, w, h, dt, t) {
    /* Thirty frames a second is plenty for a calm scene, and kinder to phone batteries */
    owed += dt; if (!calm && owed < .03 && seenSize === cv.width + 'x' + cv.height && stamp) return; dt = owed; owed = 0; seenSize = cv.width + 'x' + cv.height;
    var hr = hour(), key = [w, h, w <= 760 && h > w ? o.words() : 0, cv.width, Math.floor(hr * 30)].join();
    if (key !== stamp) {
      var fresh = true; W = w; H = h; tall = w <= 760 && h > w; line = tall ? Math.round(Math.min(h * .47, o.words() - 34)) : h - o.water(); if (tall) o.hero.style.setProperty('--line', line + 'px'); u = tall ? Math.min(w / 400, line / 330) : Math.min(line / 560, w / 900) * 1.12; if (fresh || !town) town = plan(); L = render(hr); stamp = key;
    }
    var on = o.playing(), s = t / 1000, r = cv.width / w, off = function (layer, k) { g.drawImage(layer.c, 40 + drift * k * r, 0, cv.width, cv.height, 0, 0, w, h); };
    drift += (mouse - drift) * Math.min(1, dt * 3);
    off(sky, 3);
    if (L.night > .1) stars.forEach(function (p) { g.globalAlpha = L.night * (.45 + .4 * Math.sin(s * 1.6 + p[3])); g.fillStyle = '#fff'; g.beginPath(); g.arc(p[0] * w, p[1] * line * .72, p[2], 0, 7); g.fill(); }); g.globalAlpha = 1;
    clouds.forEach(function (c) { c.x = (c.x + c.v * dt) % 1; cloud(g, c, L); });
    if (L.night < .7) { var bx = ((s * .016 + .6) % 1.3 - .15) * w, by = line * .3 + Math.sin(s * .4) * 10; g.strokeStyle = css('#1c1838', .75 * (1 - L.night)); g.lineWidth = 1.6 * u; g.lineCap = 'round'; g.beginPath(); birds.forEach(function (b) { var f = Math.sin(s * 7 + b[2]) * 3.4 * u, x = bx - Math.abs(b[0]) * u, y = by + b[1] * u; g.moveTo(x - 6 * u, y - f); g.quadraticCurveTo(x - 2 * u, y - 2 * u, x, y); g.quadraticCurveTo(x + 2 * u, y - 2 * u, x + 6 * u, y - f); }); g.stroke(); }
    else { var pl = ((s * .02) % 1.2 - .1) * w; g.fillStyle = Math.sin(s * 5) > 0 ? '#ff5a4a' : '#fff'; g.beginPath(); g.arc(pl, line * .16 + pl * .03, 1.7 * u, 0, 7); g.fill(); }
    off(far, 7);
    /* Signal from the mast */
    var n = on ? 4 : 2; for (var k = 0; k < n; k++) { var p = (s * (on ? .55 : .22) + k / n) % 1; g.globalAlpha = (1 - p) * (on ? .95 : .5); g.strokeStyle = L.night > .4 ? '#ffb3e0' : '#fff'; g.lineWidth = 3 * u; [0, Math.PI].forEach(function (a) { g.beginPath(); g.arc(L.mx - drift * 14, L.mt, (9 + p * 52) * u, a - .72, a + .72); g.stroke(); }); } g.globalAlpha = 1;
    off(front, 14);
    g.fillStyle = on || Math.sin(s * 2.4) > -.2 ? '#ff3b2a' : '#7a1a14'; g.beginPath(); g.arc(L.mx - drift * 14, L.mt, 4 * u, 0, 7); g.fill();
    g.save(); g.translate(-drift * 14, 0);
    cars.forEach(function (c) { c.x += c.v * dt; if (c.x > 1.03) c.x = -.03; if (c.x < -.03) c.x = 1.03; }); g.save(); g.beginPath(); g.rect(L.x1, 0, L.x2 - L.x1, line); g.clip(); cars.forEach(function (c) { if (c.v < 0) vehicle(g, c, L); }); cars.forEach(function (c) { if (c.v > 0) vehicle(g, c, L); }); g.restore();
    /* Billboard */
    if (L.sign && logo.bars.length) {
      var q = L.sign, z = 82 * u / 1317; g.save(); g.translate(q[0] + (q[2] - 1225 * z) / 2, q[1] + (q[3] - 1317 * z) / 2); g.scale(z, z);
      logo.bars.forEach(function (b, n) { var k = calm ? 1 : on ? .52 + .52 * Math.abs(Math.sin(s * b.v * 1.5 + n)) : .84 + .16 * Math.sin(s * b.v * .6 + n), bh = b.h * k; g.fillStyle = b.c; g.fillRect(b.x, b.y + (b.h - bh) / 2, b.w, bh); });
      logo.marks.forEach(function (m) { g.fillStyle = m.c; g.fill(m.p, 'evenodd'); }); g.restore();
    }
    g.restore();
    /* Water: the scene upside down, broken by ripples */
    var D = h - line, deep = mix(mix(L.sky[0], '#041a3c', .55), '#07031a', .75 * L.night), top = mix(mix(L.sky[3], L.sky[1], .55), deep, .45), q2 = g.createLinearGradient(0, line, 0, tall ? line + D * .55 : h); q2.addColorStop(0, css(top)); q2.addColorStop(1, css(deep)); g.fillStyle = q2; g.fillRect(0, line, w, D);
    var show = tall ? Math.min(D, 190 * u) : D, squash = tall ? 1.15 : Math.min(3.2, line * .8 / D), strip = tall ? 4 : 3;
    show = Math.min(show, line / squash); var ph = Math.ceil(show), pw = Math.ceil(w / 1.5); if (pool.width !== pw || pool.height !== ph) { pool.width = pw; pool.height = ph; }
    pg.setTransform(1, 0, 0, -1, 0, ph); pg.drawImage(cv, 0, (line - show * squash) * r, cv.width, show * squash * r, 0, 0, pw, ph);
    for (var y = 0; y < show; y += strip) { var wob = Math.sin(y * .32 + s * 2) * (1 + y / show * 5) + Math.sin(y * .11 - s * 1.3) * 3, sh = Math.min(strip, ph - y); if (sh <= 0) break; g.globalAlpha = .5 * (1 - y / show); g.drawImage(pool, 0, y, pw, sh, wob - 8, line + y, w + 16, sh + .5); }
    g.globalAlpha = 1; g.fillStyle = css(L.sun ? mix('#fff3cc', '#ffcf5a', L.gold) : '#fff3dd'); for (k = 0; k < 16; k++) { var gy = line + 4 + (k * 37 % 97) / 97 * show * .9, len = (10 + k * 7 % 32) * u * (.6 + .4 * Math.sin(s * 2 + k)); g.globalAlpha = .34 * Math.abs(Math.sin(s * 1.4 + k * 2.1)); g.fillRect(L.sx - drift * 3 + Math.sin(k * 5.3) * 34 * u - len / 2, gy, len, 1.6); } g.globalAlpha = 1;
    /* Ferry */
    boat = (boat + dt * .006) % 1.25; var fx = (boat - .12) * w, fy = line + (tall ? 26 * u : D * .34) + Math.sin(s * 1.3) * 1.2, night = L.night; g.fillStyle = css(mix('#ffffff', '#2a1a48', night * .75)); g.fillRect(fx + 10 * u, fy - 21 * u, 38 * u, 12 * u); g.fillRect(fx + 20 * u, fy - 29 * u, 17 * u, 9 * u); g.fillStyle = css(mix('#d8322a', '#5a1226', night * .6)); g.beginPath(); g.moveTo(fx - 2 * u, fy - 10 * u); g.lineTo(fx + 66 * u, fy - 10 * u); g.lineTo(fx + 56 * u, fy); g.lineTo(fx + 5 * u, fy); g.fill(); g.fillStyle = night > .4 ? '#ffd97a' : '#1d4f86'; for (k = 0; k < 5; k++) g.fillRect(fx + (13 + k * 7) * u, fy - 18 * u, 4.4 * u, 4.4 * u);
    g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(fx - 16 * u, fy, 78 * u, 1.6 * u);
  }
  if (matchMedia('(hover:hover)').matches) o.hero.addEventListener('pointermove', function (e) { mouse = (e.clientX / innerWidth - .5) * 2; });
  return draw;
};
