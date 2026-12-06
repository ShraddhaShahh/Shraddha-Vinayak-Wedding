/* =========================================================
   Shraddha & Vinayak — invitation interactions
   1. Envelope opening   2. Music   3. Falling petals
   4. Scroll reveals     5. Scratch card + sparkles
   6. Countdown          7. Schedule  8. Map, directions, calendar
   9. Mandala drawing
   ========================================================= */
(() => {
'use strict';

/* ---------- Wedding details (edit here) ---------- */
const WEDDING = {
  title: "Shraddha & Vinayak's Wedding",
  // Ceremony day starts with the Baraat at 7:30 am India time
  start: new Date('2027-03-04T07:30:00+05:30'),
  venue: 'Hiravati Banquet Hall',
  address: 'K Mehta Rd, Santacruz (West), Mumbai, Maharashtra 400054, India',
  schedule: [
    ['7:30am',  'Baraat',  'Dhols, dance and a grand arrival'],
    ['8:15am',  'Varmala', 'Garlands, cheers and a playful exchange'],
    ['9:30am',  'Oonjal',  'Our Tamil touch: a swing, sweet songs and coloured rice for good luck'],
    ['11:30am', 'Pheras',  'Seven rounds, seven vows and a sacred promise'],
    ['1:00pm',  'Lunch',   'A festive feast with family and friends'],
  ],
};

const $ = (s, r = document) => r.querySelector(s);
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const body = document.body;
const coupleVid = document.querySelector('.couple-vid');
if (coupleVid) {
  if (reduceMotion) coupleVid.removeAttribute('autoplay');
  else { coupleVid.muted = true; const tryPlay = () => coupleVid.play().catch(() => {}); tryPlay(); document.addEventListener('click', tryPlay, { once: true }); }
}

/* =========================================================
   2. MUSIC — starts on the first tap, never restarts
   ========================================================= */
const music = $('#music');
const musicBtn = $('#musicBtn');
let musicOK = true;
let userPaused = false;
const VOLUME = 1;              // the MP3 itself is already softened
music.volume = VOLUME;
music.addEventListener('error', () => { musicOK = false; musicBtn.hidden = true; });

function startMusic() {
  if (!musicOK || userPaused) return;
  music.volume = 0;
  const p = music.play();
  if (p && p.catch) p.then(() => { setMusicUI(true); fadeIn(); }).catch(() => setMusicUI(false));
  musicBtn.hidden = false;
}
function fadeIn() {             // gentle 2.5-second fade up to 50%
  const t0 = performance.now();
  (function step(t) { const k = Math.min(1, (t - t0) / 2500); music.volume = VOLUME * k; if (k < 1) requestAnimationFrame(step); })(t0);
}
function setMusicUI(on) {
  musicBtn.setAttribute('aria-pressed', on);
  musicBtn.setAttribute('aria-label', on ? 'Pause music' : 'Play music');
}
musicBtn.addEventListener('click', () => {
  if (music.paused) { userPaused = false; music.play().then(() => setMusicUI(true)).catch(() => {}); }
  else { userPaused = true; music.pause(); setMusicUI(false); }
});
// pause when the guest switches apps, resume when they come back
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { if (!music.paused) { music.pause(); music.dataset.resume = '1'; } }
  else if (music.dataset.resume) { delete music.dataset.resume; if (!userPaused) music.play().catch(() => {}); }
});

/* =========================================================
   1. ENVELOPE OPENING
   ========================================================= */
const welcome = $('#welcome');
const env = $('#env');
let opened = false;

function openInvite() {
  if (opened) return;
  opened = true;
  startMusic();
  const wf = welcome;
  const T = reduceMotion ? 0.05 : 1;
  wf.classList.add('opening');
  env.classList.add('seal-broken');                                     // seal cracks apart
  setTimeout(() => env.classList.add('flap-open'), 420 * T);            // flap lifts
  setTimeout(() => env.classList.add('flap-behind'), 900 * T);          // flap passes behind the card
  setTimeout(() => wf.classList.add('card-out'), 1350 * T);             // card slides out
  setTimeout(() => {                                                    // into the invitation
    body.classList.remove('is-sealed');
    body.classList.add('is-open');
    wf.classList.add('gone');
    window.scrollTo(0, 0);
    revealVisible();
  }, 2700 * T);
  setTimeout(() => { wf.remove(); }, 4000 * T);
}
$('#seal').addEventListener('click', e => { e.stopPropagation(); openInvite(); });
env.addEventListener('click', openInvite);
$('.w-tap').addEventListener('click', openInvite);
$('.w-tap').style.cursor = 'pointer';

/* =========================================================
   3. FALLING PETALS (canvas, light on phones)
   ========================================================= */
(function petals() {
  if (reduceMotion) return;
  const cv = $('#petals'), ctx = cv.getContext('2d');
  const srcs = ['petal0', 'petal1', 'petal2', 'petal3', 'petal4', 'petal5', 'petal6', 'petal7'];
  const imgs = srcs.map(n => { const i = new Image(); i.src = `assets/img/${n}.webp`; return i; });
  let W, H, dpr, list = [];
  const COUNT = () => (innerWidth < 600 ? 7 : 10);   // fewer petals
  const bless = document.querySelector('.s-bless');
  // petals only on the envelope screen and the bride & groom section
  const active = () => !body.classList.contains('is-open') || scrollY < bless.offsetTop + bless.offsetHeight - innerHeight * 0.35;
  function size() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function make(initial) {
    const s = 6 + Math.random() * 7;               // smaller petals
    return {
      x: Math.random() * W, y: initial ? Math.random() * H : -30 - Math.random() * 120,
      s, vy: 0.3 + Math.random() * 0.45 + s * 0.02, vx: -0.2 + Math.random() * 0.4,
      a: Math.random() * Math.PI * 2, va: (-0.5 + Math.random()) * 0.03,
      sw: Math.random() * Math.PI * 2, swA: 0.4 + Math.random() * 0.9,
      flip: Math.random() * Math.PI * 2, img: imgs[(Math.random() * imgs.length) | 0],
      o: 0.65 + Math.random() * 0.35,
    };
  }
  size();
  addEventListener('resize', size);
  for (let i = 0; i < COUNT(); i++) list.push(make(true));
  let last = performance.now();
  function frame(t) {
    const dt = Math.min(3, (t - last) / 16.7); last = t;
    const on = active();
    cv.style.opacity = on ? '1' : '0';          // fades out below the couple
    if (!on) { requestAnimationFrame(frame); return; }
    ctx.clearRect(0, 0, W, H);
    while (list.length < COUNT()) list.push(make(false));
    for (const p of list) {
      p.sw += 0.02 * dt; p.flip += 0.035 * dt; p.a += p.va * dt;
      p.y += p.vy * dt; p.x += (p.vx + Math.sin(p.sw) * p.swA) * dt;
      if (p.y > H + 40) Object.assign(p, make(false));
      if (!p.img.complete || !p.img.naturalWidth) continue;
      const k = p.s / Math.max(p.img.naturalWidth, p.img.naturalHeight);
      ctx.save();
      ctx.globalAlpha = p.o;
      ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.scale(1, Math.max(0.25, Math.abs(Math.cos(p.flip))));
      ctx.drawImage(p.img, -p.img.naturalWidth * k / 2, -p.img.naturalHeight * k / 2, p.img.naturalWidth * k, p.img.naturalHeight * k);
      ctx.restore();
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();

/* =========================================================
   4. SCROLL REVEALS
   ========================================================= */
const io = new IntersectionObserver(entries => {
  for (const e of entries) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
document.querySelectorAll('.rv').forEach(el => io.observe(el));
function revealVisible() {
  document.querySelectorAll('.rv').forEach(el => {
    const r = el.getBoundingClientRect();
    if (r.top < innerHeight * 0.92) el.classList.add('in');
  });
}

/* =========================================================
   5. SCRATCH CARD
   ========================================================= */
(function scratch() {
  const box = $('#scratch'), cv = $('#scratchCanvas'), ctx = cv.getContext('2d');
  const sp = $('#sparkle'), sctx = sp.getContext('2d');
  let W, H, dpr, done = false, drawing = false, lastPt = null, strokes = 0;

  function paint() {
    const r = box.getBoundingClientRect();
    dpr = Math.min(devicePixelRatio || 1, 2);
    W = r.width; H = r.height;
    for (const c of [cv, sp]) { c.width = W * dpr; c.height = H * dpr; }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); sctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (done) return;
    ctx.globalCompositeOperation = 'source-over';
    const g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, '#E2547A'); g.addColorStop(0.5, '#DA466D'); g.addColorStop(1, '#C93A62');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    // soft shimmer band + tiny sparkles
    const sh = ctx.createLinearGradient(0, 0, W, 0);
    sh.addColorStop(0.25, 'rgba(255,255,255,0)'); sh.addColorStop(0.5, 'rgba(255,255,255,.16)'); sh.addColorStop(0.75, 'rgba(255,255,255,0)');
    ctx.fillStyle = sh; ctx.fillRect(0, 0, W, H);
    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    ctx.fillStyle = 'rgba(255,235,240,.55)';
    for (let i = 0; i < 70; i++) { ctx.beginPath(); ctx.arc(rnd() * W, rnd() * H, rnd() * 1.4 + .3, 0, 7); ctx.fill(); }
    ctx.strokeStyle = 'rgba(255,240,230,.6)'; ctx.lineWidth = 1;
    ctx.strokeRect(8, 8, W - 16, H - 16);
    ctx.fillStyle = '#FFF6F1'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const u = W / 349;
    ctx.font = `italic ${Math.round(22 * u)}px "EB Garamond", Georgia, serif`;
    ctx.fillText('Scratch here', W / 2, H / 2 - 9 * u);
    ctx.font = `${Math.round(13 * u)}px "EB Garamond", Georgia, serif`;
    ctx.fillText('✦  with your finger  ✦', W / 2, H / 2 + 17 * u);
  }
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(paint);
  let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { if (!done) paint(); else paint(); }, 150); });

  function pos(e) { const r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
  function line(a, b) {
    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.lineWidth = 30 * (W / 349);
    ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
  }
  cv.addEventListener('pointerdown', e => {
    if (done) return; drawing = true; cv.setPointerCapture(e.pointerId);
    lastPt = pos(e); line(lastPt, { x: lastPt.x + .1, y: lastPt.y }); startMusic();
  });
  cv.addEventListener('pointermove', e => {
    if (!drawing || done) return; const p = pos(e); line(lastPt, p); lastPt = p;
    if (++strokes % 6 === 0) check();
  });
  const end = () => { if (drawing) { drawing = false; check(); } };
  cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);

  // reveal once ~12% is scratched
  function check() {
    if (done) return;
    const d = ctx.getImageData(0, 0, cv.width, cv.height).data;
    let clear = 0, n = 0;
    for (let i = 3; i < d.length; i += 4 * 24) { n++; if (d[i] < 40) clear++; }
    if (clear / n > 0.12) reveal();
  }
  function reveal() {
    done = true;
    cv.classList.add('done');
    box.classList.add('revealed');
    $('#scratchLabel').textContent = 'See you there!';
    burst();
    if (navigator.vibrate) try { navigator.vibrate(30); } catch (_) {}
  }

  // golden sparkle burst
  function burst() {
    if (reduceMotion) return;
    const parts = [];
    const cols = ['#E8C27A', '#F6DFA6', '#CD9C64', '#FFF4D6', '#F2B8C6'];
    for (let i = 0; i < 90; i++) {
      const a = Math.random() * Math.PI * 2, v = 1.5 + Math.random() * 5;
      parts.push({ x: W / 2 + (Math.random() - .5) * W * .5, y: H / 2 + (Math.random() - .5) * H * .3,
        vx: Math.cos(a) * v, vy: Math.sin(a) * v - 1.5, r: 1 + Math.random() * 2.6,
        c: cols[(Math.random() * cols.length) | 0], life: 1, star: Math.random() < .35 });
    }
    function star(x, y, r) {
      sctx.beginPath();
      for (let i = 0; i < 8; i++) { const rr = i % 2 ? r * .35 : r * 1.8, a = i * Math.PI / 4; sctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); }
      sctx.closePath(); sctx.fill();
    }
    (function anim() {
      sctx.clearRect(0, 0, W, H);
      let alive = 0;
      for (const p of parts) {
        if (p.life <= 0) continue; alive++;
        p.x += p.vx; p.y += p.vy; p.vy += 0.08; p.vx *= 0.985; p.life -= 0.012;
        sctx.globalAlpha = Math.max(0, p.life); sctx.fillStyle = p.c;
        if (p.star) star(p.x, p.y, p.r); else { sctx.beginPath(); sctx.arc(p.x, p.y, p.r, 0, 7); sctx.fill(); }
      }
      if (alive) requestAnimationFrame(anim); else sctx.clearRect(0, 0, W, H);
    })();
  }
})();

/* =========================================================
   6. COUNTDOWN — always computed from the fixed date, so refresh-safe
   ========================================================= */
(function countdown() {
  const el = { d: $('#cdD'), h: $('#cdH'), m: $('#cdM'), s: $('#cdS') };
  const msg = $('#cdMsg');
  const dayEnd = new Date('2027-03-05T00:00:00+05:30');
  let timer;
  function set(node, v) { const t = String(v).padStart(2, '0'); if (node.textContent !== t) { node.textContent = t; node.classList.remove('tick'); void node.offsetWidth; node.classList.add('tick'); } }
  function tick() {
    const now = Date.now(), diff = WEDDING.start - now;
    if (diff <= 0) {
      ['d', 'h', 'm', 's'].forEach(k => (el[k].textContent = '00'));
      msg.hidden = false;
      msg.textContent = now < dayEnd ? 'Today is the day! ✦' : 'Thank you for celebrating with us ♥';
      clearInterval(timer); return;
    }
    set(el.d, Math.floor(diff / 864e5));
    set(el.h, Math.floor(diff / 36e5) % 24);
    set(el.m, Math.floor(diff / 6e4) % 60);
    set(el.s, Math.floor(diff / 1e3) % 60);
  }
  tick(); timer = setInterval(tick, 1000);
})();

/* =========================================================
   7. SCHEDULE
   ========================================================= */
$('#sched').innerHTML = WEDDING.schedule.map(([t, ev, d], i) => {
  const time = t.replace(/(am|pm)$/i, m => m.toUpperCase());
  return `<li class="rv" style="--d:${i * 0.08}s"><span class="s-time">${time}</span><div><p class="s-ev">${ev}</p><p class="s-desc">${d}</p></div></li>`;
}).join('');
document.querySelectorAll('#sched .rv').forEach(el => io.observe(el));

/* =========================================================
   8. MAP, DIRECTIONS, CALENDAR
   ========================================================= */
const place = `${WEDDING.venue}, ${WEDDING.address}`;
const q = encodeURIComponent(place);
$('#mapFrame').src = `https://maps.google.com/maps?q=${q}&z=16&output=embed`;
$('#directions').href = `https://www.google.com/maps/dir/?api=1&destination=${q}`;

const utc = d => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
const details = 'Join us as we celebrate our wedding!\n\n' +
  WEDDING.schedule.map(([t, e]) => `${t}  ${e}`).join('\n') + '\n\nWith love, Shraddha & Vinayak';
$('#gcal').href = 'https://calendar.google.com/calendar/render?action=TEMPLATE' +
  `&text=${encodeURIComponent(WEDDING.title)}` +
  `&dates=${utc(WEDDING.start)}/${utc(WEDDING.start)}` + // start time only, no end time
  `&details=${encodeURIComponent(details)}` +
  `&location=${q}&ctz=Asia/Kolkata`;

const sheet = $('#calSheet');
let lastFocus;
document.querySelectorAll('.js-cal').forEach(b => b.addEventListener('click', () => {
  lastFocus = b; sheet.hidden = false; $('#gcal').focus();
}));
sheet.addEventListener('click', e => { if (e.target.closest('[data-close]') || e.target.closest('a')) closeSheet(); });
addEventListener('keydown', e => { if (e.key === 'Escape' && !sheet.hidden) closeSheet(); });
function closeSheet() { setTimeout(() => { sheet.hidden = true; lastFocus && lastFocus.focus(); }, 60); }

/* =========================================================
   9. MANDALA behind the names (drawn once)
   ========================================================= */
(function mandala() {
  const s = $('.mandala'); let h = '';
  const ring = (n, r, len, w) => {
    for (let i = 0; i < n; i++) {
      const a = (i / n) * 360;
      h += `<path transform="rotate(${a})" d="M0,${-r} C${w},${-r - len * .45} ${w * .6},${-r - len * .85} 0,${-r - len} C${-w * .6},${-r - len * .85} ${-w},${-r - len * .45} 0,${-r} Z"/>`;
    }
  };
  [8, 14, 22, 30, 62, 90].forEach(r => (h += `<circle r="${r}"/>`));
  ring(8, 8, 14, 5); ring(16, 22, 9, 3.2); ring(16, 30, 28, 7); ring(32, 62, 14, 3.4); ring(24, 76, 18, 5);
  for (let i = 0; i < 32; i++) { const a = i / 32 * Math.PI * 2; h += `<circle cx="${(Math.cos(a) * 95).toFixed(1)}" cy="${(Math.sin(a) * 95).toFixed(1)}" r="1.6"/>`; }
  s.innerHTML = h;
})();

})();
