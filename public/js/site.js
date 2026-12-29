(function () {
  'use strict';
  var STREAM = 'https://443-1.autopo.st/189/radio.mp3';
  var API = 'https://libretime.thescarradio.com/api/';
  var root = document.documentElement, season = root.getAttribute('data-season');
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s) { return document.querySelector(s); };
  var all = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var LOGO = ['#a3190f', '#d9472b', '#d1a31c', '#6a6fc4', '#c42a1b'];

  /* Each show has a colour, taken from its poster. Add a line here for a new show. */
  var COLOURS = [
    [/morning wave/i, '#ffcb00'], [/untouched/i, '#1dcaf7'], [/midday|mid day/i, '#f96bb9'], [/new ?comers/i, '#12ecf7'],
    [/damage/i, '#c5e740'], [/full charge/i, '#ff9a3c'], [/top ?\d+/i, '#35d63a'], [/xtra/i, '#2ee62a'], [/special/i, '#25cfb6'],
    [/reset/i, '#f06bf0'], [/crawlers/i, '#8d94e8'], [/cruise/i, '#ffe27a'], [/weekend vibes/i, '#ffb3dc']
  ];
  function colour(name) {
    for (var i = 0; i < COLOURS.length; i++) if (COLOURS[i][0].test(name)) return COLOURS[i][1];
    return '#fc8811';
  }

  /* Station data. The radio server answers with JSONP. */
  var calls = 0;
  function ask(path) {
    return new Promise(function (ok, no) {
      var fn = 'scarData' + (++calls), s = document.createElement('script');
      var timer = setTimeout(function () { end(); no(new Error('timeout')); }, 12000);
      function end() { clearTimeout(timer); window[fn] = function () {}; s.remove(); }
      window[fn] = function (d) { end(); ok(d); };
      s.onerror = function () { end(); no(new Error('network')); };
      s.src = API + path + '?callback=' + fn + '&_=' + Date.now();
      document.head.appendChild(s);
    });
  }
  var decoder = document.createElement('textarea');
  function clean(t) { decoder.innerHTML = String(t || ''); return decoder.value.replace(/\s+/g, ' ').replace(/^[\s-]+|[\s-]+$/g, ''); }
  /* The station's clock is UTC. */
  function when(t) { return new Date(String(t).slice(0, 19).replace(' ', 'T') + 'Z'); }
  /* THE SCAR TOP 40 -> The Scar Top 40 */
  function title(t) {
    t = clean(t); if (t !== t.toUpperCase()) return t;
    return t.toLowerCase().replace(/(^|[\s\-(&])([a-z])/g, function (m, a, b) { return a + b.toUpperCase(); })
      .replace(/\b(Uk|Usa|Dj|Rnb)\b/g, function (m) { return m.toUpperCase(); }).replace(/ (The|Of|And|With) /g, function (m) { return m.toLowerCase(); });
  }

  /* Player */
  var audio = $('#audio'), wanted = false, track = '', show = '';
  function say(state) {
    document.body.classList.toggle('is-playing', state === 'playing');
    document.body.classList.toggle('is-waiting', state === 'waiting');
    all('[data-play]').forEach(function (b) { b.setAttribute('aria-label', state === 'stopped' ? 'Listen live' : 'Stop listening'); });
  }
  function start() {
    wanted = true; say('waiting');
    audio.src = STREAM + '?t=' + Date.now();
    var p = audio.play(); if (p) p.catch(function () { if (wanted) fail(); });
  }
  function stop() { wanted = false; audio.pause(); audio.removeAttribute('src'); audio.load(); say('stopped'); }
  function fail() { stop(); all('[data-track]').forEach(function (e) { e.textContent = 'The stream didn’t start. Press play to try again.'; }); track = ''; }
  audio.addEventListener('playing', function () { if (wanted) { say('playing'); media(); } });
  audio.addEventListener('waiting', function () { if (wanted) say('waiting'); });
  audio.addEventListener('error', function () { if (wanted) fail(); });
  audio.addEventListener('ended', function () { if (wanted) start(); });
  all('[data-play]').forEach(function (b) { b.addEventListener('click', function () { wanted ? stop() : start(); }); });
  $('#volume').addEventListener('input', function () { audio.volume = this.value / 100; });
  function media() {
    if (!('mediaSession' in navigator) || !window.MediaMetadata) return;
    navigator.mediaSession.metadata = new MediaMetadata({ title: track || 'Live', artist: show || 'The Scar Radio', album: 'The Scar Radio', artwork: [{ src: '/imagestemplate/scar-icon.png', sizes: '300x300', type: 'image/png' }] });
    try { navigator.mediaSession.setActionHandler('play', start); navigator.mediaSession.setActionHandler('pause', stop); navigator.mediaSession.setActionHandler('stop', stop); } catch (e) {}
  }
  all('[data-popout]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var w = window.open(a.href, 'scarplayer', 'width=360,height=540');
      if (w) { e.preventDefault(); if (wanted) stop(); }
    });
  });

  function put(sel, text) {
    all(sel).forEach(function (e) {
      if (e.textContent === text) return;
      e.textContent = text; e.classList.remove('changed'); void e.offsetWidth; e.classList.add('changed');
    });
  }
  function live() {
    ask('live-info').then(function (d) {
      var now = d.current && clean(d.current.name), next = d.next && clean(d.next.name);
      var on = d.currentShow && d.currentShow[0];
      if (now) { track = now; put('[data-track]', now); }
      if (on) { show = title(on.name); put('[data-show]', show); root.style.setProperty('--show', colour(on.name)); }
      $('[data-next]').hidden = !next; if (next) $('[data-next]').textContent = 'Next: ' + next;
      if (wanted) media();
    }).catch(function () {});
  }

  live(); setInterval(live, 30000);
  if ($('#schedule')) homepage();
  function homepage() {
  /* Schedule: opens on today, in the visitor's own time zone. */
  var NAMES = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
  var slots = null, picked = null, today = null;
  var key = function (d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); };
  var clock = function (d) { return d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }); };
  function week() {
    var d = new Date(), m = new Date(d.getFullYear(), d.getMonth(), d.getDate() - (d.getDay() + 6) % 7);
    return NAMES.map(function (_, i) { return new Date(m.getFullYear(), m.getMonth(), m.getDate() + i); });
  }
  function days() {
    var box = $('#days'); today = key(new Date()); box.textContent = '';
    week().forEach(function (d) {
      var b = document.createElement('button'), s = document.createElement('small'), k = key(d);
      b.type = 'button'; b.setAttribute('role', 'tab'); b.setAttribute('aria-controls', 'slots'); b.dataset.day = k;
      b.textContent = k === today ? 'Today' : d.toLocaleDateString([], { weekday: 'short' });
      s.textContent = d.toLocaleDateString([], { day: 'numeric', month: 'short' }); b.appendChild(s);
      b.addEventListener('click', function () { choose(k, true); });
      box.appendChild(b);
    });
    if (!picked || !box.querySelector('[data-day="' + picked + '"]')) picked = today;
    mark();
  }
  function mark() {
    all('#days button').forEach(function (b) { var on = b.dataset.day === picked; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; });
  }
  $('#days').addEventListener('keydown', function (e) {
    var step = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!step) return;
    var list = all('#days button'), i = list.indexOf(document.activeElement); if (i < 0) return;
    var b = list[(i + step + 7) % 7]; choose(b.dataset.day, true); b.focus(); e.preventDefault();
  });
  function choose(k, turn) { picked = k; mark(); draw(turn); }
  function draw(turn) {
    if (!slots) return;
    var box = $('#slots'), now = new Date(), list = slots.filter(function (s) { return key(s.from) === picked; });
    box.textContent = ''; box.classList.toggle('turn', !!turn);
    if (!list.length) { note('No shows are listed for this day yet.'); return; }
    list.forEach(function (s, n) {
      var li = document.createElement('li'), t = document.createElement('time'), h = document.createElement('h3'), st = document.createElement('span');
      var on = s.from <= now && now < s.to;
      li.className = 'slot' + (on ? ' live' : s.to <= now ? ' past' : '');
      li.style.setProperty('--c', colour(s.name)); li.style.setProperty('--on', '#000'); li.style.setProperty('--n', n);
      if (on) li.style.setProperty('--p', (now - s.from) / (s.to - s.from));
      t.dateTime = s.from.toISOString(); t.textContent = clock(s.from) + ' to ' + clock(s.to);
      h.textContent = title(s.name); st.className = 'state'; st.textContent = on ? 'On air now' : '';
      li.append(t, h, st); box.appendChild(li);
    });
  }
  function note(text, retry) {
    var li = document.createElement('li'); li.className = 'note'; li.textContent = text;
    if (retry) { var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = load; li.appendChild(b); }
    $('#slots').textContent = ''; $('#slots').appendChild(li);
  }
  function load() {
    if (!slots) note('Loading the schedule…');
    ask('week-info').then(function (d) {
      var seen = {}, list = [];
      NAMES.concat(NAMES.map(function (n) { return 'next' + n; })).forEach(function (n) {
        (Array.isArray(d[n]) ? d[n] : []).forEach(function (e) {
          var from = when(e.start_timestamp || e.starts), to = when(e.end_timestamp || e.ends), id = +from + clean(e.name);
          if (isNaN(from) || isNaN(to) || seen[id]) return;
          seen[id] = 1; list.push({ name: clean(e.name), from: from, to: to });
        });
      });
      list.sort(function (a, b) { return a.from - b.from; });
      slots = list; draw(); upcoming();
    }).catch(function () { if (!slots) note('The schedule isn’t loading right now.', true); });
  }
  function upcoming() {
    var now = new Date();
    all('.show').forEach(function (li) {
      var re = new RegExp(li.dataset.match, 'i'), p = li.querySelector('.show-next');
      var s = slots.filter(function (x) { return re.test(x.name) && x.to > now; })[0];
      p.hidden = !s; if (!s) return;
      var day = key(s.from) === today ? 'Today' : s.from.toLocaleDateString([], { weekday: 'long' });
      p.textContent = s.from <= now ? 'On air now' : 'Next: ' + day + ', ' + clock(s.from);
    });
  }
  try { $('#zone').textContent = 'Times are shown in your local time (' + Intl.DateTimeFormat().resolvedOptions().timeZone.split('/').pop().replace(/_/g, ' ') + ').'; } catch (e) {}
  days(); load();
  setInterval(function () {
    if (key(new Date()) !== today) { if (picked === today) picked = null; days(); load(); } else if (slots) { draw(); upcoming(); }
  }, 60000);
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) return; live();
    if (key(new Date()) !== today) { if (picked === today) picked = null; days(); load(); }
  });

  /* Shows rail */
  var rail = $('#rail'), arrows = all('[data-rail]');
  function ends() { arrows[0].disabled = rail.scrollLeft < 8; arrows[1].disabled = rail.scrollLeft > rail.scrollWidth - rail.clientWidth - 8; }
  arrows.forEach(function (b) { b.addEventListener('click', function () { rail.scrollBy({ left: b.dataset.rail * rail.clientWidth * .75, behavior: calm ? 'auto' : 'smooth' }); }); });
  rail.addEventListener('scroll', ends, { passive: true }); addEventListener('resize', ends); addEventListener('load', ends); ends();

  /* Events that have finished move to Past events, without their ticket link */
  all('#events [data-until]').forEach(function (e) {
    if (key(new Date()) <= e.dataset.until) return;
    var link = e.querySelector('a'); if (link) link.replaceWith.apply(link, link.childNodes);
    $('#past-events').prepend(e);
  });

  /* Videos load only when someone presses play */
  all('.video').forEach(function (b) {
    b.addEventListener('click', function () {
      var f = document.createElement('iframe'); f.title = b.getAttribute('aria-label').replace('Play video: ', '');
      f.src = 'https://www.youtube-nocookie.com/embed/' + b.dataset.video + '?autoplay=1'; f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen = true;
      if (wanted) stop(); b.replaceWith(f); f.focus();
    });
  });

  /* The player bar takes over once the main play button scrolls away */
  if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { $('#bar').classList.toggle('away', e[0].isIntersecting); }, { rootMargin: '-72px 0px 0px 0px' }).observe($('.play-big'));
  else $('#bar').classList.remove('away');

  /* Menu, privacy, year */
  var menu = $('.menu'), nav = $('#nav');
  function shut(v) { nav.classList.toggle('open', v); menu.setAttribute('aria-expanded', v); menu.textContent = v ? 'Close' : 'Menu'; }
  menu.addEventListener('click', function () { shut(!nav.classList.contains('open')); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) shut(false); });
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('open')) { shut(false); menu.focus(); } });
  var box = $('#privacy');
  $('#privacy-open').addEventListener('click', function () { box.showModal(); }); $('#privacy-close').addEventListener('click', function () { box.close(); });
  box.addEventListener('click', function (e) { if (e.target === box) box.close(); });
  $('#year').textContent = new Date().getFullYear();
  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (es) { es.forEach(function (e) {
      var a = nav.querySelector('a[href="#' + e.target.id + '"]'); if (a) e.isIntersecting ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current');
    }); }, { rootMargin: '-45% 0px -50% 0px' });
    all('main section[id], footer[id]').forEach(function (s) { spy.observe(s); });
  }

  /* end of homepage-only code */ }

  /* Headline: split into letters so they can move like a sound wave. Screen readers get the whole words. */
  function letters() {
    var h = $('h1'), n = 0; if (!h || h.getAttribute('aria-label')) return;
    h.setAttribute('aria-label', h.textContent.replace(/\s+/g, ' ').trim());
    h.querySelectorAll('span').forEach(function (word) {
      var t = word.textContent; word.textContent = ''; word.setAttribute('aria-hidden', 'true');
      t.split('').forEach(function (c) { var b = document.createElement('b'); b.textContent = c; b.style.setProperty('--n', n++); word.appendChild(b); });
    });
  }
  if (season !== 'newyear' || !$('#headline')) letters();

  /* Signal bars, shaped like the logo */
  var sig = $('#signal'), count = innerWidth < 760 ? 44 : 110;
  for (var i = 0; i < count; i++) {
    var b = document.createElement('i'), x = i / count, wave = .22 + .3 * Math.abs(Math.sin(x * 9.4)) * Math.abs(Math.cos(x * 3.1 + .4));
    b.style.setProperty('--h', (wave * (.55 + Math.random() * .75)).toFixed(3)); b.style.setProperty('--c', LOGO[Math.floor(Math.random() * LOGO.length)]);
    b.style.setProperty('--t', (380 + Math.random() * 520).toFixed(0) + 'ms'); b.style.setProperty('--d', (-Math.random() * 900).toFixed(0) + 'ms'); sig.appendChild(b);
  }

  if (!$('#schedule')) return;

  /* Seasons */
  function loop(canvas, step, area) {
    var mine = season;
    var g = canvas.getContext('2d'), w, h, last = 0, seen = true, id = 0;
    function size() { w = canvas.clientWidth; h = canvas.clientHeight; var r = Math.min(devicePixelRatio || 1, 1.5, Math.sqrt(3.6e6 / (w * h || 1))); canvas.width = w * r; canvas.height = h * r; g.setTransform(r, 0, 0, r, 0, 0); }
    function run(t) { id = 0; var dt = Math.min(.05, (t - last) / 1000 || .016); last = t; if (season === mine && w && h) step(g, w, h, dt, t); go(); }
    function go() { if (!id && seen && !document.hidden && season === mine) id = requestAnimationFrame(run); }
    size(); addEventListener('resize', size); document.addEventListener('visibilitychange', go);
    if (area && 'IntersectionObserver' in window) new IntersectionObserver(function (e) { seen = e[0].isIntersecting; go(); }).observe(area);
    go();
  }

  /* Everyday: the living city, drawn by city.js */
  function city() {
    var cv = $('#city'); if (!cv) return;
    var go = function () {
      if (season !== 'everyday') return;
      var step = window.scarCity({ canvas: cv, hero: $('.hero'), calm: calm, words: function () { return $('#headline').offsetTop; }, water: function () { return $('#signal').clientHeight; }, playing: function () { return document.body.classList.contains('is-playing'); } });
      if (!calm) { loop(cv, step, $('.hero')); if ('ResizeObserver' in window) new ResizeObserver(function () { dispatchEvent(new Event('resize')); }).observe(cv); return; }
      var still = function () { if (season !== 'everyday') return; var d = Math.min(2, devicePixelRatio || 1), g = cv.getContext('2d'); cv.width = cv.clientWidth * d; cv.height = cv.clientHeight * d; g.setTransform(d, 0, 0, d, 0, 0); step(g, cv.clientWidth, cv.clientHeight, 0, 4000); };
      still(); addEventListener('resize', still); setInterval(still, 300000);
    };
    if (window.scarCity) return go();
    var s = document.createElement('script'); s.src = '/js/city.js?v=2027-12'; s.onload = go; document.head.appendChild(s);
  }

  function christmas() {
    if (!calm) {
      var sky = document.createElement('canvas'); sky.id = 'snow'; sky.setAttribute('aria-hidden', 'true'); document.body.appendChild(sky);
      var flakes = []; for (i = 0; i < (innerWidth < 760 ? 26 : 60); i++) flakes.push({ x: Math.random(), y: Math.random(), r: 1 + Math.random() * 2.8, v: 22 + Math.random() * 42, s: Math.random() * 6 });
      loop(sky, function (g, w, h, dt, t) {
        g.clearRect(0, 0, w, h); g.fillStyle = 'rgba(255,255,255,.8)'; g.beginPath();
        flakes.forEach(function (f) {
          f.y += f.v * dt / h; if (f.y > 1.02) { f.y = -.02; f.x = Math.random(); }
          var x = f.x * w + Math.sin(t / 1400 + f.s) * 16, y = f.y * h; g.moveTo(x + f.r, y); g.arc(x, y, f.r, 0, 7);
        }); g.fill();
      });
    }
  }

  function newyear() {
    headline(['Happy', 'New', 'Year']);
    var y = new Date(), year = String(y.getMonth() === 11 ? y.getFullYear() + 1 : y.getFullYear());
    var FIRE = ['#ff4a36', '#ffcb00', '#1dcaf7', '#c5e740', '#f96bb9', '#ffffff', '#fc8811'], rockets = [], sparks = [], flashes = [], digits = null, wait = 0, shown = 0, nextYear = .5;
    var cv = $('#fireworks'), hero = $('.hero');
    var pick = function () { return FIRE[Math.floor(Math.random() * FIRE.length)]; };
    var sea = function () { return $('#signal').clientHeight; };
    var fire = function (w, h, x) { rockets.push({ x: x || w * (.06 + Math.random() * .88), y: h * .8, to: h * (.08 + Math.random() * .36), v: h * (.7 + Math.random() * .3), c: pick() }); };
    var burst = function (r, w, h) {
      var n = w < 760 ? 70 : 130, power = Math.min(h * .42, w * .5) * (.45 + Math.random() * .4), kind = Math.random(), two = pick();
      flashes.push({ x: r.x, y: r.y, r: power * 1.3, l: 1, c: r.c });
      for (var k = 0; k < n; k++) {
        var a = Math.PI * 2 * k / n + Math.random() * .08, s = power * (kind < .25 ? .95 + Math.random() * .1 : Math.sqrt(Math.random()) * 1.1);
        sparks.push({ x: r.x, y: r.y, a: Math.cos(a) * s, b: Math.sin(a) * s, l: 1, d: (kind > .75 ? .28 : .45) + Math.random() * .3, c: kind > .75 ? '#ffd27a' : k % 3 ? r.c : two });
      }
    };
    /* The year, written in sparks. Beside the headline on wide screens, above it on upright ones. */
    var write = function (w, h) {
      var tall = w <= 760 && h > w, side = !tall && w > h * .95, wide = side ? w * .43 : tall ? Math.min(w * .84, h * (h < 600 ? .42 : .62)) : w * .7, c = document.createElement('canvas'), g = c.getContext('2d'), pts = [];
      c.width = 400; c.height = 130; g.font = '900 120px Archivo, "Arial Black", sans-serif'; try { g.fontStretch = 'expanded'; } catch (e) {}
      g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(year, 200, 70, 396);
      var d = g.getImageData(0, 0, 400, 130).data, gap = w < 760 ? 8 : 6, k = wide / 400, ox = side ? w * .745 : w * .5, oy = side ? h * .27 : tall ? h * (h < 600 ? .09 : .14) : h * .17;
      for (var py = 2; py < 130; py += gap) for (var px = 2; px < 400; px += gap) if (d[(py * 400 + px) * 4 + 3] > 120)
        pts.push({ x: ox + (px - 200) * k, y: oy + (py - 65) * k, c: ['#ffcb00', '#ffe9a8', '#ff8a5c', '#f96bb9'][Math.min(3, Math.floor(px / 100))], p: Math.random() * 6 });
      return { pts: pts, x: ox, y: oy, t: 0, r: Math.max(1.6, gap * k * .27) };
    };
    var drawYear = function (g, o, h) {
      var out = Math.min(1, o.t / .8), e = 1 - Math.pow(1 - out, 3), end = Math.max(0, o.t - 6), fade = Math.max(0, 1 - end / 1.6);
      o.pts.forEach(function (p) {
        var x = o.x + (p.x - o.x) * e, yy = o.y + (p.y - o.y) * e + end * end * h * .09 * (.6 + p.p / 8), tw = .72 + .28 * Math.sin(o.t * 7 + p.p * 3);
        g.fillStyle = p.c; g.globalAlpha = .1 * fade; g.beginPath(); g.arc(x, yy, o.r * 3.2, 0, 7); g.fill();
        g.globalAlpha = tw * fade; g.beginPath(); g.arc(x, yy, o.r, 0, 7); g.fill();
      });
      g.globalAlpha = 1; return fade > 0;
    };
    var glow = function (g, f) {
      var q = g.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r); q.addColorStop(0, f.c); q.addColorStop(1, 'transparent');
      g.globalAlpha = f.l * .32; g.fillStyle = q; g.fillRect(f.x - f.r, f.y - f.r, f.r * 2, f.r * 2); g.globalAlpha = 1;
    };
    if (calm) {
      var still = function () {
        if (season !== 'newyear') return;
        var g0 = cv.getContext('2d'), w0 = cv.width = cv.clientWidth, h0 = cv.height = cv.clientHeight, o = write(w0, h0); o.t = 2; drawYear(g0, o, h0);
        [[.1, .16], [.42, .1], [.95, .45]].forEach(function (p, n) { for (var k = 0; k < 48; k++) { var a = Math.PI * k / 24, x = w0 * p[0], y0 = h0 * p[1]; g0.strokeStyle = FIRE[(k + n) % FIRE.length]; g0.lineWidth = 2; g0.beginPath(); g0.moveTo(x + Math.cos(a) * 30, y0 + Math.sin(a) * 30); g0.lineTo(x + Math.cos(a) * 66, y0 + Math.sin(a) * 66); g0.stroke(); } });
      };
      still(); addEventListener('resize', still);
    } else {
      loop(cv, function (g, w, h, dt) {
        g.clearRect(0, 0, w, h); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round';
        wait -= dt; shown += dt; nextYear -= dt;
        if (wait <= 0 && sparks.length < 1500) { fire(w, h); if (Math.random() < .35) fire(w, h); wait = shown < 9 ? .35 + Math.random() * .4 : .9 + Math.random() * 1.2; }
        if (nextYear <= 0) { digits = write(w, h); flashes.push({ x: digits.x, y: digits.y, r: w * .35, l: 1.4, c: '#ffcb00' }); nextYear = 13; }
        flashes = flashes.filter(function (f) { f.l -= dt * 1.5; if (f.l <= 0) return false; glow(g, f); return true; });
        rockets = rockets.filter(function (r) {
          r.y -= r.v * dt; g.strokeStyle = r.c; g.lineWidth = 2.5; g.beginPath(); g.moveTo(r.x, r.y + h * .05); g.lineTo(r.x, r.y); g.stroke();
          if (r.y > r.to) return true; burst(r, w, h); return false;
        });
        var drag = Math.pow(.22, dt);
        sparks = sparks.filter(function (s) {
          s.a *= drag; s.b = s.b * drag + h * .1 * dt; s.x += s.a * dt; s.y += s.b * dt; s.l -= s.d * dt;
          if (s.l <= 0) return false;
          g.globalAlpha = Math.min(1, s.l * 1.3); g.strokeStyle = s.c; g.lineWidth = 1.2 + s.l * 2.2; g.beginPath(); g.moveTo(s.x - s.a * .1, s.y - s.b * .1); g.lineTo(s.x, s.y); g.stroke(); return true;
        });
        g.globalAlpha = 1;
        if (digits) { digits.t += dt; if (!drawYear(g, digits, h)) digits = null; }
        /* The sky, upside down in the water */
        var deep = sea(), line = h - deep, r = cv.width / w; g.clearRect(0, line, w, deep);
        g.globalAlpha = .55; g.save(); g.translate(0, h); g.scale(1, -1); g.drawImage(cv, 0, 0, cv.width, line * r, 0, 0, w, deep); g.restore(); g.globalAlpha = 1;
      }, hero);
      $('#launch').hidden = false;
      $('#launch').onclick = function () { for (var k = 0; k < 4; k++) setTimeout(function () { fire(hero.clientWidth, hero.clientHeight); }, k * 130); };
    }
  }

  function headline(words) {
    var h = $('#headline'); h.removeAttribute('aria-label'); h.textContent = '';
    words.forEach(function (w) { var e = document.createElement('span'); e.textContent = w; h.append(e, ' '); });
    letters();
  }
  function dress() { if (season === 'christmas') christmas(); if (season === 'newyear') newyear(); if (season === 'everyday') city(); }
  dress();

  /* The season changes by itself at midnight, without stopping the radio */
  function turnover() {
    var next = window.scarSeason(); if (next === season) return;
    if (season === 'christmas' && $('#snow')) $('#snow').remove();
    if (season === 'newyear') { $('#launch').hidden = true; headline(['Hear.', 'Feel.', 'Scar.']); }
    season = next; root.setAttribute('data-season', season); dress();
  }
  (function midnight() {
    var d = new Date(), t = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1);
    setTimeout(function () { turnover(); midnight(); }, t - d + 50);
  })();
  document.addEventListener('visibilitychange', function () { if (!document.hidden) turnover(); });
})();
