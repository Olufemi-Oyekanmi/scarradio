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
    var g = canvas.getContext('2d'), w, h, last = 0, seen = true, id = 0;
    function size() { var r = Math.min(devicePixelRatio || 1, 1.5); w = canvas.clientWidth; h = canvas.clientHeight; canvas.width = w * r; canvas.height = h * r; g.setTransform(r, 0, 0, r, 0, 0); }
    function run(t) { id = 0; var dt = Math.min(.05, (t - last) / 1000 || .016); last = t; step(g, w, h, dt, t); go(); }
    function go() { if (!id && seen && !document.hidden) id = requestAnimationFrame(run); }
    size(); addEventListener('resize', size); document.addEventListener('visibilitychange', go);
    if (area && 'IntersectionObserver' in window) new IntersectionObserver(function (e) { seen = e[0].isIntersecting; go(); }).observe(area);
    go();
  }

  if (season === 'christmas') {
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

  if (season === 'newyear') {
    $('#headline').innerHTML = '<span>Happy</span> <span>New</span> <span>Year</span>'; letters();
    var y = new Date(); $('#greeting').textContent = 'Welcome to ' + (y.getMonth() === 11 ? y.getFullYear() + 1 : y.getFullYear()) + ' from The Scar Radio'; $('#greeting').hidden = false;
    var FIRE = ['#ff4a36', '#ffcb00', '#1dcaf7', '#c5e740', '#f96bb9', '#ffffff', '#fc8811'], rockets = [], sparks = [], wait = 0, shown = 0;
    var pick = function () { return FIRE[Math.floor(Math.random() * FIRE.length)]; };
    var fire = function (w, h, x) { rockets.push({ x: x || w * (.08 + Math.random() * .84), y: h, to: h * (.1 + Math.random() * .38), v: h * (.85 + Math.random() * .3), c: pick() }); };
    var burst = function (r, h) {
      var n = innerWidth < 760 ? 60 : 110, power = h * (.2 + Math.random() * .16), ring = Math.random() < .3, two = pick();
      for (var k = 0; k < n; k++) {
        var a = Math.PI * 2 * k / n + Math.random() * .08, s = power * (ring ? .95 + Math.random() * .1 : Math.sqrt(Math.random()) * 1.1);
        sparks.push({ x: r.x, y: r.y, a: Math.cos(a) * s, b: Math.sin(a) * s, l: 1, d: .45 + Math.random() * .35, c: k % 3 ? r.c : two });
      }
    };
    var cv = $('#fireworks'), hero = $('.hero');
    if (calm) {
      var g0 = cv.getContext('2d'); cv.width = cv.clientWidth; cv.height = cv.clientHeight;
      [[.2, .25], [.45, .16], [.36, .5]].forEach(function (p) { for (var k = 0; k < 48; k++) { var a = Math.PI * k / 24; g0.strokeStyle = FIRE[k % FIRE.length]; g0.lineWidth = 2; g0.beginPath(); g0.moveTo(cv.width * p[0] + Math.cos(a) * 34, cv.height * p[1] + Math.sin(a) * 34); g0.lineTo(cv.width * p[0] + Math.cos(a) * 78, cv.height * p[1] + Math.sin(a) * 78); g0.stroke(); } });
    } else {
      loop(cv, function (g, w, h, dt) {
        g.clearRect(0, 0, w, h); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round';
        wait -= dt; shown += dt;
        if (wait <= 0 && sparks.length < 1500) { fire(w, h); if (Math.random() < .35) fire(w, h); wait = shown < 9 ? .3 + Math.random() * .35 : 1 + Math.random() * 1.3; }
        rockets = rockets.filter(function (r) {
          r.y -= r.v * dt; g.strokeStyle = r.c; g.lineWidth = 2.5; g.beginPath(); g.moveTo(r.x, r.y + h * .06); g.lineTo(r.x, r.y); g.stroke();
          if (r.y > r.to) return true; burst(r, h); return false;
        });
        var drag = Math.pow(.22, dt);
        sparks = sparks.filter(function (s) {
          s.a *= drag; s.b = s.b * drag + h * .1 * dt; s.x += s.a * dt; s.y += s.b * dt; s.l -= s.d * dt;
          if (s.l <= 0) return false;
          g.globalAlpha = s.l; g.strokeStyle = s.c; g.lineWidth = 1 + s.l * 1.8; g.beginPath(); g.moveTo(s.x - s.a * .09, s.y - s.b * .09); g.lineTo(s.x, s.y); g.stroke(); return true;
        });
        g.globalAlpha = 1;
      }, hero);
      $('#launch').hidden = false;
      $('#launch').addEventListener('click', function () { for (var k = 0; k < 4; k++) setTimeout(function () { fire(hero.clientWidth, hero.clientHeight); }, k * 130); });
    }
  }
})();
