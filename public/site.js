class FrowthPage {
constructor() {}
componentDidMount() {
this.fit();
if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => this.fit());
this.onResize = () => this.fit();
window.addEventListener('resize', this.onResize);
this.setupTable();
this.setupHoverPlay();
this.setupNav();
this.setupForm();
this.setupCarousel();
this.setupReviews();
this.setupHomeLink();
this.setupBurger();
this.setupFaq();
}
setupFaq() {
const items = Array.from(document.querySelectorAll('details.fq'));
items.forEach((d) => d.addEventListener('toggle', () => { if (d.open) items.forEach((o) => { if (o !== d && o.open) o.open = false; }); }));
}
setupBurger() {
const nav = document.querySelector('.topnav'); const btn = nav && nav.querySelector('.tn-burger');
if (!btn) return;
const set = (open) => { nav.classList.toggle('open', open); btn.setAttribute('aria-expanded', String(open)); btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); };
btn.addEventListener('click', () => set(!nav.classList.contains('open')));
nav.querySelectorAll('.tn-links a').forEach((a) => a.addEventListener('click', () => set(false)));
this.onBurgerKey = (e) => { if (e.key === 'Escape' && nav.classList.contains('open')) { set(false); btn.focus(); } };
document.addEventListener('keydown', this.onBurgerKey);
}
setupHomeLink() {
const nav = document.querySelector('.topnav'); const hero = document.getElementById('top');
if (!nav || !hero) return;
this.onHomeScroll = () => { nav.classList.toggle('scrolled', window.scrollY > hero.offsetHeight * 0.6); };
window.addEventListener('scroll', this.onHomeScroll, { passive: true }); this.onHomeScroll();
}
setupReviews(tries = 0) {
const st = document.querySelector('.rv-stage');
if (!st) { if (tries < 20) this.rvT = setTimeout(() => this.setupReviews(tries + 1), 150); return; }
if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
const figs = [...st.querySelectorAll('.rv')];
let i = 0;
const pop = st.querySelector('.pop');
const show = () => { figs.forEach((f) => f.classList.remove('in')); if (pop) pop.classList.remove('go'); const f = figs[i]; void f.offsetWidth; f.classList.add('in'); if (pop) pop.classList.add('go'); };
figs.forEach((f) => f.addEventListener('animationend', (e) => { if (e.target !== f) return; f.classList.remove('in'); i = (i + 1) % figs.length; show(); }));
this.rvio = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { this.rvio.disconnect(); show(); } }, { threshold: 0.3 });
this.rvio.observe(st);
}
setupCarousel(tries = 0) {
const g = document.querySelector('.mgrid'), prev = document.querySelector('.mprev'), next = document.querySelector('.mnext');
if (!g || !prev || !next) { if (tries < 20) this.carT = setTimeout(() => this.setupCarousel(tries + 1), 150); return; }
if (g.dataset.car) return; g.dataset.car = '1';
const step = () => { const a = g.querySelector('article'); const gap = parseFloat(getComputedStyle(g).columnGap) || 0; return a ? a.offsetWidth + gap : g.clientWidth; };
const update = () => { prev.disabled = g.scrollLeft <= 4; next.disabled = g.scrollLeft + g.clientWidth >= g.scrollWidth - 4; };
prev.addEventListener('click', () => g.scrollBy({ left: -step(), behavior: 'smooth' }));
next.addEventListener('click', () => g.scrollBy({ left: step(), behavior: 'smooth' }));
g.addEventListener('scroll', () => { if (!this.carRaf) this.carRaf = requestAnimationFrame(() => { this.carRaf = 0; update(); }); }, { passive: true });
window.addEventListener('resize', update);
update();
}
setupForm(tries = 0) {
const forms = Array.from(document.querySelectorAll('form.fs-form'));
if (!forms.length) { if (tries < 20) this.formT = setTimeout(() => this.setupForm(tries + 1), 150); return; }
forms.forEach((f) => {
if (f.dataset.wired) return; f.dataset.wired = '1';
const status = f.querySelector('.fstatus');
const btn = f.querySelector('button[type="submit"]');
const label = btn ? btn.textContent : '';
const say = (html, err) => { if (status) { status.innerHTML = html; status.style.color = err ? '#F24236' : ''; } };
f.addEventListener('submit', (e) => {
e.preventDefault();
if (f._honey && f._honey.value) return;
const data = {};
new FormData(f).forEach((v, k) => { if (k !== '_honey') data[k] = v; });
data._replyto = data.email || '';
if (btn) { btn.disabled = true; btn.textContent = 'Sending...'; }
say('');
fetch('https://formsubmit.co/ajax/thefrowth@gmail.com', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) })
.then((r) => r.json().then((j) => ({ ok: r.ok, j })))
.then(({ ok, j }) => {
if (!ok || (j && String(j.success) === 'false')) throw new Error((j && j.message) || 'failed');
f.reset();
if (btn) { btn.textContent = f.dataset.sent || 'Sent'; setTimeout(() => { btn.disabled = false; btn.textContent = label; }, 6000); }
say(f.dataset.ok || 'Thanks.');
})
.catch(() => {
if (btn) { btn.disabled = false; btn.textContent = label; }
say('That didn’t go through. Please try again, or call us at <a href="tel:+17788612785">778-861-2785</a>.', true);
});
});
});
}
docTop(el) { return el.getBoundingClientRect().top + window.scrollY; }
stops() {
const H = window.innerHeight;
const g = (id) => document.getElementById(id);
if (this.tableOn && this.tbl) {
const start = this.docTop(this.tbl);
const p2Y = start + this.travel;
const ck = g('cocktail');
const mY = ck ? Math.round(this.docTop(ck) + ck.offsetHeight * 0.3) : this.docTop(g('menu'));
let he = mY;
if (this.hzOn) { const hs = Math.round(this.docTop(g('hz')) + g('hzStick').offsetHeight - H); he = hs + this.hzTravel; }
return [0, p2Y, mY, he];
}
return [0, g('plate'), g('menu'), g('how')].map((e, i) => (i === 0 || !e ? 0 : Math.max(0, this.docTop(e) - 64)));
}
jumpTo(go) {
let y;
if (isNaN(+go)) { const c = document.getElementById(go); y = c ? this.docTop(c) - 64 : 0; }
else y = this.stops()[+go] || 0;
this.jumping = true;
const html = document.documentElement, prev = html.style.scrollBehavior;
html.style.scrollBehavior = 'auto';
window.scrollTo(0, Math.round(y));
html.style.scrollBehavior = prev;
this.lastY = window.scrollY;
this.turn(); this.slideH(); this.updateDots();
clearTimeout(this.jumpT);
this.settled = true;
this.jumpT = setTimeout(() => { this.jumping = false; this.lastY = window.scrollY; }, 300);
}
updateDots() {
const d = this.dotEls; if (!d || !d.length) return;
const st = this.stops(), y = window.scrollY + 8;
let a = 0; st.forEach((v, i) => { if (y >= v) a = i; });
d.forEach((b, i) => { b.classList.toggle('on', i === a); if (i === a) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
const wrap = d[0].parentElement; if (wrap) wrap.classList.toggle('past', y > st[3] + window.innerHeight * 0.6);
}
setupNav(tries = 0) {
const els = Array.from(document.querySelectorAll('[data-go]'));
if (!els.length) { if (tries < 20) this.navT = setTimeout(() => this.setupNav(tries + 1), 150); return; }
els.forEach((el) => { if (el.dataset.navb) return; el.dataset.navb = '1'; el.addEventListener('click', (e) => { e.preventDefault(); this.jumpTo(el.dataset.go); const h = el.getAttribute('href'); if (h && h.charAt(0) === '#' && window.history && history.replaceState) { try { history.replaceState(null, '', h === '#top' ? location.pathname + location.search : h); } catch (err) {} } }); });
this.dotEls = Array.from(document.querySelectorAll('.dots button'));
this.onDotScroll = () => { if (!this.dotRaf) this.dotRaf = requestAnimationFrame(() => { this.dotRaf = 0; this.updateDots(); }); };
window.addEventListener('scroll', this.onDotScroll, { passive: true });
this.updateDots();
}
setupVideos(tries = 0) {
const vs = Array.from(document.querySelectorAll('video.mv'));
if (!vs.length) { if (tries < 20) this.vidT = setTimeout(() => this.setupVideos(tries + 1), 150); return; }
const calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
vs.forEach((v) => { v.muted = true; v.playsInline = true; });
if (calm) return;
const go = (v) => { const p = v.play(); if (p && p.catch) p.catch(() => {}); };
if (!('IntersectionObserver' in window)) { vs.forEach(go); return; }
this.vio = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) go(e.target); else e.target.pause(); }), { threshold: 0.35 });
vs.forEach((v) => this.vio.observe(v));
}
setupHoverPlay(tries = 0) {
const ws = Array.from(document.querySelectorAll('.mvw'));
if (!ws.length) { if (tries < 20) this.hpT = setTimeout(() => this.setupHoverPlay(tries + 1), 150); return; }
const calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (calm) return;
ws.forEach((w) => {
if (w.dataset.hp) return; w.dataset.hp = '1';
const img = w.querySelector('img.mv');
const play = () => { if (w.classList.contains('playing')) return; w.classList.add('playing'); img.src = img.dataset.anim; };
const stop = () => { w.classList.remove('playing'); img.src = img.dataset.still; };
w.addEventListener('mouseenter', play);
w.addEventListener('mouseleave', stop);
w.addEventListener('click', () => (w.classList.contains('playing') ? stop() : play()));
const pre = new Image(); pre.decoding = 'async';
w.addEventListener('pointerenter', () => { if (!pre.src) pre.src = img.dataset.anim; }, { once: true });
});
}
setupTable(tries = 0) {
const tbl = document.getElementById('tbl');
if (!tbl) { if (tries < 20) this.tblT = setTimeout(() => this.setupTable(tries + 1), 150); return; }
this.tbl = tbl;
this.world = document.getElementById('tblWorld');
this.p1 = document.getElementById('tblP1');
this.p2 = document.getElementById('tblP2');
this.p2in = document.getElementById('tblP2in');
this.cloth = tbl.querySelector('.tbl-cloth');
this.lastY = window.scrollY;
this.onTblScroll = () => { const y = window.scrollY; const prev = this.lastY; const tnow = performance.now(); this.evtGap = tnow - (this.lastEvt || 0); this.lastEvt = tnow; if (y !== this.lastY) this.dir = y > this.lastY ? 1 : -1; this.lastY = y; if (!this.gliding && !this.jumping) this.snap(prev); if (!this.tblRaf) this.tblRaf = requestAnimationFrame(() => { this.tblRaf = 0; this.turn(); this.slideH(); }); };
this.onTblResize = () => { const W = document.documentElement.clientWidth || window.innerWidth, H = window.innerHeight; if (W === this.lw && Math.abs(H - this.lh) < 160 && (this.tableOn || W <= 760)) return; this.layoutTable(); };
window.addEventListener('scroll', this.onTblScroll, { passive: true });
window.addEventListener('resize', this.onTblResize);
this.layoutTable();
if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => this.layoutTable());
setTimeout(() => this.layoutTable(), 600);
}
fitPlate(W, H) {
const sec = document.getElementById('plate'); if (!sec) return;
sec.style.transform = ''; sec.style.marginBottom = '';
if (W <= 760) return;
const h = sec.offsetHeight, avail = H - 64;
const k = Math.min(1, avail / h);
if (k < 1) { sec.style.transform = 'scale(' + k.toFixed(4) + ')'; sec.style.marginBottom = (-(1 - k) * h).toFixed(1) + 'px'; }
}
fitSection(id, W, H) {
const sec = document.getElementById(id); if (!sec) return;
sec.style.transform = ''; sec.style.marginBottom = '';
if (W <= 760) return;
const h = sec.offsetHeight, avail = H - 64;
const k = Math.min(1, avail / h);
if (k < 1) { sec.style.transformOrigin = '50% 0'; sec.style.transform = 'scale(' + k.toFixed(4) + ')'; sec.style.marginBottom = (-(1 - k) * h).toFixed(1) + 'px'; }
}
layoutTable() {
const tbl = this.tbl; if (!tbl) return;
const H = window.innerHeight, W = document.documentElement.clientWidth || window.innerWidth;
this.lw = W; this.lh = H;
tbl.style.setProperty('--th', H + 'px');
const calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const TABLE_MODE = false;
const on = TABLE_MODE && !calm && H > 0 && H <= 1400 && W >= 300;
if (!on) {
tbl.classList.remove('on'); tbl.style.height = '';
this.resetHz();
[this.world, this.p2, this.p2in].forEach((e) => e && (e.style.transform = ''));
if (this.p2in) this.p2in.style.width = '';
if (this.p2) this.p2.style.paddingLeft = '';
this.tableOn = false;
this.fitPlate(W, H);
this.armBreeze(); return;
}
tbl.classList.add('on');
this.tableOn = true;
const plate = document.getElementById('plateImg');
const wrap = document.getElementById('heroPlate');
this.world.style.transform = 'none';
this.p2in.style.transform = 'none';
const p1r = this.p1.getBoundingClientRect();
const wr = wrap.getBoundingClientRect();
const D = plate.offsetWidth || 600;
const mobile = W <= 760;
const pr = plate.getBoundingClientRect();
const px = mobile ? (pr.left - p1r.left + pr.width / 2) : (wr.left - p1r.left + plate.offsetLeft + D / 2);
const py = mobile ? (pr.top - p1r.top + pr.height / 2) : (wr.top - p1r.top + plate.offsetTop);
const peek = Math.min(D / 3, 0.18 * W);
const xp = peek - D / 2, yp = H / 2;
const tx = xp - py, ty = yp + px;
this.C = { x: (tx + ty) / 2, y: (ty - tx) / 2 };
this.p2.style.transform = 'rotate(90deg) translate(' + (-tx) + 'px,' + (-ty) + 'px)';
const R = Math.ceil(Math.max(...[[0, 0], [W, 0], [0, H], [W, H]].map(([x, y]) => Math.hypot(x - this.C.x, y - this.C.y))) + 40);
Object.assign(this.cloth.style, { width: 2 * R + 'px', height: 2 * R + 'px', left: (this.C.x - R) + 'px', top: (this.C.y - R) + 'px' });
const pad = Math.round(peek + Math.max(16, 0.03 * W));
this.p2.style.paddingLeft = pad + 'px';
this.p2.style.paddingTop = '64px';
this.p2.style.boxSizing = 'border-box';
let k = 1;
for (let i = 0; i < 5; i++) {
this.p2in.style.width = ((W - pad) / k).toFixed(1) + 'px';
const nat = this.p2in.offsetHeight;
const nk = Math.min(1, (H - 72) / nat);
if (Math.abs(nk - k) < 0.005) { k = nk; break; }
k = nk;
}
this.p2in.style.transform = k < 1 ? 'scale(' + k.toFixed(4) + ')' : '';
this.travel = Math.round(H * 1.3);
this.layoutHz(W, H);

this.hold = 0;
tbl.style.height = (H + this.travel + this.hold) + 'px';
this.turn();
}
zones() {
const r = this.tbl.getBoundingClientRect();
const y = window.scrollY, start = Math.round(r.top + y), p2Y = start + this.travel;
const z = [[start, p2Y]];
const ck = document.getElementById('cocktail');
if (ck) { const mY = Math.round(ck.getBoundingClientRect().top + y + ck.offsetHeight * 0.3); if (mY > p2Y + 4) z.push([p2Y, mY]); }
if (this.hzOn) {
const hz = document.getElementById('hz'), st = document.getElementById('hzStick');
const hs = Math.round(hz.getBoundingClientRect().top + y + st.offsetHeight - window.innerHeight);
z.push([hs, hs + this.hzTravel]);
}
return z;
}
clampTo(y) {
const html = document.documentElement, prev = html.style.scrollBehavior;
html.style.scrollBehavior = 'auto';
window.scrollTo(0, y);
html.style.scrollBehavior = prev;
this.lastY = window.scrollY;
this.settled = true;
this.turn(); this.slideH();
}
snap(prev) {
if (!this.tableOn || this.gliding) return;
const y = window.scrollY, now = performance.now();
if (prev == null) prev = y;
const zs = this.zones();
const zone = zs.find(([a, b]) => y > a + 1 && y < b - 1);
if (!zone) { if (this.settled && !zs.some(([a, b]) => Math.abs(y - a) <= 2 || Math.abs(y - b) <= 2)) this.settled = false; return; }
const [a, b] = zone;
const edge = prev <= a + 2 ? a : prev >= b - 2 ? b : (Math.abs(y - a) < Math.abs(y - b) ? a : b);
const fromFree = prev < a - 2 || prev > b + 2;
const fresh = (this.evtGap || 0) > 180 || this.settled;
if (now < (this.holdUntil || 0) || fromFree || !fresh) {
this.holdUntil = now + 350;
this.clampTo(edge);
return;
}
this.glide(this.dir < 0 ? a : b);
}
glide(target) {
const from = window.scrollY, dist = target - from;
if (!dist) return;
this.gliding = true;
const block = (e) => e.preventDefault();
window.addEventListener('wheel', block, { passive: false });
window.addEventListener('touchmove', block, { passive: false });
const html = document.documentElement, prev = html.style.scrollBehavior;
html.style.scrollBehavior = 'auto';
const dur = 700, t0 = performance.now();
const step = (now) => {
const t = Math.min(1, (now - t0) / dur);
const e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
window.scrollTo(0, from + dist * e);
this.turn();
this.slideH();
if (t < 1) { requestAnimationFrame(step); return; }
html.style.scrollBehavior = prev;
setTimeout(() => {
window.removeEventListener('wheel', block);
window.removeEventListener('touchmove', block);
this.gliding = false;
this.settled = true;
this.lastY = window.scrollY;
this.holdUntil = performance.now() + 200;
}, 150);
};
requestAnimationFrame(step);
}
resetHz() {
const hz = document.getElementById('hz'); if (!hz) return;
hz.classList.remove('on'); hz.style.height = '';
['hzStick', 'hzTrack', 'hzB', 'dessert'].forEach((id) => { const e = document.getElementById(id); if (e) e.removeAttribute('style'); });
const hin = document.querySelector('.how-in'); if (hin) hin.style.transform = '';
const hw = document.getElementById('how'); if (hw) { hw.style.padding = '0 32px 96px'; hw.style.alignSelf = ''; }
this.hzOn = false;
}
layoutHz(W, H) {
const hz = document.getElementById('hz'), st = document.getElementById('hzStick'), tr = document.getElementById('hzTrack'), b = document.getElementById('hzB'), ds = document.getElementById('dessert'), menu = document.getElementById('menu'), how = document.getElementById('how'), hin = document.querySelector('.how-in');
if (!hz || !st || !tr || !b || !ds || !menu || !how || !hin) return;
hz.classList.add('on');
tr.style.transform = 'none';
const mH = menu.offsetHeight;
const mobile = W <= 760;
const D = Math.round(mobile ? Math.min(W * 0.75, H * 0.42) : Math.min(H * 0.98, W * 0.5, 820));
const G = Math.round(D / 2 + 60);
this.hzG = G; this.hzW = W;
st.style.top = (H - mH) + 'px';
st.style.height = mH + 'px';
Object.assign(b.style, { left: (W + G) + 'px', top: (mH - H) + 'px', width: W + 'px', height: H + 'px', paddingTop: '64px' });
Object.assign(ds.style, { width: D + 'px' });
if (mobile) { ds.style.top = (H - D * 0.18) + 'px'; } else { ds.style.top = ''; }
const padL = mobile ? 24 : Math.round(D / 2 + Math.max(40, W * 0.04));
how.style.paddingLeft = padL + 'px';
how.style.paddingBottom = '0px';
how.style.paddingRight = (mobile ? 24 : Math.max(32, Math.round(W * 0.05))) + 'px';
if (mobile) { how.style.alignSelf = 'flex-start'; how.style.paddingTop = '56px'; } else { how.style.alignSelf = ''; how.style.paddingTop = ''; }
hin.style.transform = 'none';
const avail = mobile ? H - D * 0.7 - 120 : H - 120;
const k = Math.min(1, avail / hin.offsetHeight);
hin.style.transform = k < 1 ? 'scale(' + k.toFixed(4) + ')' : '';
this.hzTravel = Math.round(H * 1.2);
hz.style.height = (mH + this.hzTravel) + 'px';
this.hzOn = true;
this.slideH();
}
slideH() {
if (!this.hzOn) return;
const hz = document.getElementById('hz'), tr = document.getElementById('hzTrack'), st = document.getElementById('hzStick');
const r = hz.getBoundingClientRect();
const start = -(st.offsetHeight - window.innerHeight);
let p = Math.min(1, Math.max(0, (start - r.top) / this.hzTravel));
const e = p;
tr.style.transform = 'translateX(' + (-(this.hzW + this.hzG) * e).toFixed(1) + 'px)';
}
turn() {
if (!this.tableOn) return;
const top = this.tbl.getBoundingClientRect().top;
let s = Math.min(1, Math.max(0, -top / this.travel));
const e = s;
const C = this.C;
this.world.style.transform = 'translate(' + C.x + 'px,' + C.y + 'px) rotate(' + (-90 * e).toFixed(3) + 'deg) translate(' + (-C.x) + 'px,' + (-C.y) + 'px)';
if (e > 0.9 && !this.breezed) { this.breezed = true; const sec = document.getElementById('plate'); if (sec) sec.classList.add('breeze'); }
}
armBreeze(tries = 0) {
if (this.io || this.breezed) return;
const sec = document.getElementById('plate');
if (!sec) { if (tries < 20) this.breezeT = setTimeout(() => this.armBreeze(tries + 1), 150); return; }
if (!('IntersectionObserver' in window)) { sec.classList.add('breeze'); return; }
this.io = new IntersectionObserver((es) => {
if (es.some((e) => e.isIntersecting)) { sec.classList.add('breeze'); this.io.disconnect(); }
}, { threshold: 0.2 });
this.io.observe(sec);
}
componentWillUnmount() {
if (this.onBurgerKey) document.removeEventListener('keydown', this.onBurgerKey);
if (this.onHomeScroll) window.removeEventListener('scroll', this.onHomeScroll);
if (this.rvio) this.rvio.disconnect();
clearTimeout(this.rvT);
window.removeEventListener('resize', this.onResize);
if (this.io) this.io.disconnect();
window.removeEventListener('scroll', this.onTblScroll);
window.removeEventListener('resize', this.onTblResize);
clearTimeout(this.tblT);
clearTimeout(this.snapT);
clearTimeout(this.formT);
clearTimeout(this.navT);
clearTimeout(this.jumpT);
window.removeEventListener('scroll', this.onDotScroll);
clearTimeout(this.hpT);
clearTimeout(this.vidT);
if (this.vio) this.vio.disconnect();
clearTimeout(this.breezeT);
}
fit() {
const el = this.h1El;
if (!el) return;
const target = el.clientWidth;
if (!target) return;
const ctx = (this.canvas || (this.canvas = document.createElement('canvas'))).getContext('2d');
const spans = Array.from(el.querySelectorAll('[data-fit]'));
spans.forEach((sp, idx) => {
const tx = sp.querySelector('.bar-text') || sp;
const isBar = tx !== sp;
const padX = isBar ? target * 0.04 : 0;
const padY = isBar ? target * 0.03 : 0;
const avail = target - 2 * padX;
const cs = getComputedStyle(tx);
ctx.font = cs.fontWeight + ' 100px ' + cs.fontFamily;
const m = ctx.measureText(tx.textContent);
const ink = m.actualBoundingBoxLeft + m.actualBoundingBoxRight;
if (!ink) return;
const k = avail / ink;
tx.style.fontSize = (100 * k).toFixed(2) + 'px';
tx.style.marginLeft = (m.actualBoundingBoxLeft * k).toFixed(2) + 'px';
if (isBar) sp.style.padding = padY.toFixed(2) + 'px ' + padX.toFixed(2) + 'px';
if (m.fontBoundingBoxAscent != null) {
const asc = m.actualBoundingBoxAscent * k;
const desc = m.actualBoundingBoxDescent * k;
const fA = m.fontBoundingBoxAscent * k;
const fD = m.fontBoundingBoxDescent * k;
const h = asc + desc;
const baseline = (h - (fA + fD)) / 2 + fA;
tx.style.lineHeight = h.toFixed(2) + 'px';
tx.style.height = h.toFixed(2) + 'px';
tx.style.position = 'relative';
tx.style.top = (asc - baseline).toFixed(2) + 'px';
}
sp.style.marginBottom = (idx < spans.length - 1 ? target * (spans[idx + 1].querySelector('.bar-text') ? 0.022 : 0.014) : 0).toFixed(2) + 'px';
});
}
}

(function () {
  function start() {
    var page = new FrowthPage();
    page.h1El = document.getElementById('heroTitle');
    page.componentDidMount();
    window.frowthPage = page;
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
