// DOM layer: icons, dialogue, banners, toasts, small reusable mini-game widgets.
import * as A from './audio.js';
export const $ = i => document.getElementById(i);
export const el = (t, a = {}, ...k) => { const e = document.createElement(t); for (const n in a) n === 'on' ? Object.entries(a.on).forEach(([x, f]) => e.addEventListener(x, f)) : n === 'html' ? e.innerHTML = a.html : n in e && n !== 'style' ? e[n] = a[n] : e.setAttribute(n, a[n]); e.append(...k.filter(x => x != null)); return e; };
const S = p => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
export const ICO = {
  apar: S('<rect x="8" y="8" width="8" height="13" rx="3"/><path d="M12 8V5M9 5h6M15 5c3 0 4 1.500 4.500 4M9 5L6.500 3.500M8 13h8"/>'), galon: S('<path d="M10 3h4v3l3 3v10a2 2 0 01-2 2H9a2 2 0 01-2-2V9l3-3zM7 12h10M7 15.500h10"/>'), air: S('<path d="M12 3s6 6.500 6 11a6 6 0 01-12 0c0-4.500 6-11 6-11z"/><path d="M9.500 14.500a2.500 2.500 0 002.500 2.500"/>'), emas: S('<path d="M6 9h12l2.500 9h-17zM8.500 9l1-4h5l1 4M8 13.500h8"/>'),
  card: S('<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 10h18M7 14.5h4"/>'), bag: S('<path d="M5 8h14l-1 12H6zM9 8V6a3 3 0 016 0v2"/>'), coin: S('<rect x="3" y="6.5" width="18" height="12.5" rx="2.5"/><path d="M3 10h13.5a2 2 0 012 2v1.5a2 2 0 01-2 2H21M6 6.5L15 3.5l1.5 3"/><circle cx="16.2" cy="12.8" r=".9"/>'), food: S('<path d="M12 3v18"/><circle cx="12" cy="7" r="2.6"/><circle cx="12" cy="12.4" r="2.6"/>'), book: S('<path d="M5 4h11a3 3 0 013 3v13H8a3 3 0 01-3-3zM5 17a3 3 0 013-3h11"/>'),
  walk: S('<circle cx="13" cy="4.5" r="2"/><path d="M12 8l-3 5 4 2.5V21M9 13l-3 8M12 8l3.5 3.5L19 12"/>'), chat: S('<path d="M4 5h16v11H10l-4.5 4V16H4z"/><path d="M8 9.5h8M8 12.5h5"/>'), hand: S('<path d="M8 12V5.5a1.5 1.5 0 013 0V11m0-1V4a1.5 1.5 0 013 0v6.500m0-.5V5.500a1.500 1.500 0 013 0V14c0 4-2.500 7-6 7-3 0-4.500-1.500-6-4l-2-3.500a1.500 1.500 0 012.600-1.500L8 14"/>'), seat: S('<path d="M7 4v9h9M7 13l-1 7M16 13l1 7M7 8.500h7"/>'), cup: S('<path d="M5 9h11v7a4 4 0 01-4 4H9a4 4 0 01-4-4zM16 11h2a2 2 0 010 5h-2M8 3v3M12 3v3"/>'), heat: S('<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M16 6v12M6 13.500c1.500-2 2.500 2 4 0s2.500 0 3 0"/>'), kr: S('<circle cx="12" cy="12" r="8.500"/><path d="M12 12c0-2 3-2 3 .5s-4 3.500-5.500 1S9 8 12.500 8 18 11 16 14.500"/>'), trash: S('<path d="M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13M10.500 11v5M13.500 11v5"/>'), tv: S('<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 21h8M12 17v4"/>'), pen: S('<path d="M4 20l1-4L16 5l3 3L8 19z"/>'), cam: S('<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.500"/>'), wave: S('<circle cx="12" cy="5" r="2.200"/><path d="M12 8v7M12 10L6 5M12 10l6-5M12 15l-4 6M12 15l4 6"/>'), zz: S('<path d="M4 6h7L4 14h7M14 11h6l-6 7h6"/>'), eye: S('<path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle cx="12" cy="12" r="2.800"/>'), mail: S('<path d="M3 6h18v12H3zM3 7l9 7 9-7"/>'), star: S('<path d="M12 3l2.700 5.700 6.300.8-4.600 4.300 1.200 6.200L12 17l-5.600 3 1.200-6.200L3 9.500l6.300-.8z"/>'), door: S('<path d="M6 21V4h12v17M4 21h16M14.500 12v1"/>')
};
export const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
export function toast(t, b) { const e = el('div', { className: 'ts' }); if (b) e.append(el('b', { textContent: b + ' ' })); e.append(t); $('toasts').append(e); setTimeout(() => e.remove(), 3200); while ($('toasts').children.length > 4) $('toasts').firstChild.remove(); }
export function banner(h, p, done, ms = 2600) { const b = $('ban'); b.className = done ? 'done' : ''; b.replaceChildren(el('div', {}, el('h2', { textContent: h }), p ? el('p', { textContent: p }) : null)); b.hidden = false; clearTimeout(b._t); b._t = setTimeout(() => b.hidden = true, ms); }
export const wait = ms => new Promise(r => setTimeout(r, ms));
export async function fade(txt, mid, hold = 500) { const f = $('fade'); f.replaceChildren(...String(txt || '').split('\n').map((t, i, a) => el(a.length > 1 ? i ? 'strong' : 'span' : 'strong', { textContent: t }))); f.style.opacity = 1; await wait(480); await mid?.(); await wait(hold); f.style.opacity = 0; }
let adv = null, typing = false;
export const dlgOpen = () => !$('dlg').hidden;
export function advance() { adv && adv(); }
// one line of dialogue; resolves with the chosen index (or -1). It always owns the screen: any open panel is closed first.
// voice() starts the spoken line and returns { dur, end }; with o.auto the talk moves on by itself once it is said
let lock = 0; export const kilat = { on: false }; // test runs skip the waiting
export function say(who, text, o = {}) {
  return new Promise(res => {
    miniClose(); $('ban').hidden = true; const d = $('dlg'); d.hidden = false; $('dtx').textContent = ''; $('dn').textContent = who.name; $('dj').textContent = who.job || ''; $('dbx').classList.toggle('me', !!who.me); $('chs').replaceChildren(); $('dbx').classList.remove('more'); let i = 0, t, t2, over = false; typing = true; lock = performance.now() + 120; o.start?.(); const only = !!o.ch && /^\.*$/.test(text); $('dbx').hidden = only;
    const vo = !only && o.voice ? o.voice() : null, slow = vo ? Math.max(8, vo.dur * 1000 * .86 / Math.max(1, text.length)) : 0; let t0 = performance.now();
    const step = () => { if (vo) i = Math.min(text.length, Math.max(i + 1, Math.floor((performance.now() - t0) / slow))); else i = Math.min(text.length, i + 1); $('dtx').textContent = text.slice(0, i); if (i < text.length) t = setTimeout(step, vo ? 24 : /[.?!]/.test(text[i - 1]) ? 150 : text[i - 1] === ',' ? 85 : 18); else end(); };
    const end = () => { clearTimeout(t); if (!typing) return; $('dtx').textContent = text; typing = false; $('dbx').classList.toggle('more', !o.ch); if (o.ch) $('chs').replaceChildren(...o.ch.map((c, k) => el('button', { textContent: c, on: { click: e => { e.stopPropagation(); if (performance.now() > lock) fin(k); } } }))); if (!vo) quiet(); };
    const quiet = () => { if (over) return; over = true; o.end?.(); if (vo && o.auto && !o.ch) t2 = setTimeout(() => fin(-1), 260); };
    vo?.end.then(() => { quiet(); if (typing) end(); });
    const fin = async k => { if (adv === null) return; adv = null; clearTimeout(t); clearTimeout(t2); if (!over) { over = true; o.end?.(); } vo?.stop(); $('dbx').classList.remove('more'); A.play('tap', { v: .35 }); $('chs').replaceChildren(); $('dbx').hidden = false;
      if (k >= 0 && o.spoken) { const p = kilat.on ? (o.spoken(k)?.stop(), null) : o.spoken(k); if (p) { $('dn').textContent = o.me.name; $('dj').textContent = ''; $('dbx').classList.add('me'); $('dtx').textContent = o.ch[k]; await new Promise(r => { adv = r; lock = performance.now() + 200; p.end.then(r); }); adv = null; p.stop(); } o.done?.(); }
      res(k); };
    adv = () => { if (performance.now() < lock) return; if (typing) end(); else if (!o.ch) fin(-1); }; if (only) end(); else t = setTimeout(step, 30);
  });
}
export const dlgClose = () => { $('dlg').hidden = true; adv = null; };
// tap anywhere on the screen to hurry the line or go on
// a tap goes on, a drag looks around
export const geser = { f: null }; { const d = $('dlg'); let id = null, x = 0, y = 0, jauh = 0; d.addEventListener('pointerdown', e => { if (e.target.closest('#chs')) return; e.preventDefault(); if (id !== null) return; id = e.pointerId; x = e.clientX; y = e.clientY; jauh = 0; try { d.setPointerCapture(id); } catch { } });
  d.addEventListener('pointermove', e => { if (e.pointerId !== id) return; const dx = e.clientX - x, dy = e.clientY - y; jauh += Math.abs(dx) + Math.abs(dy); x = e.clientX; y = e.clientY; if (jauh > 9) geser.f?.(dx, dy); });
  const up = e => { if (e.pointerId !== id) return; id = null; if (jauh <= 9 && e.type === 'pointerup') advance(); }; d.addEventListener('pointerup', up); d.addEventListener('pointercancel', up); }
// ---- mini-game shell
export function mini(title, sub, ...body) { $('dlg').hidden = $('ban').hidden = true; $('mbx').replaceChildren(el('h3', { textContent: title }), el('p', { textContent: sub, id: 'msub' }), ...body); $('mini').hidden = false; document.body.classList.add('mo'); }
// finger area over the scene itself: reports the angle around a moving centre
let zf = null, zc = [0, 0];
export function zone(f) { const z = $('zone'); zf = f; z.hidden = false; const an = e => Math.atan2(e.clientY - zc[1], e.clientX - zc[0]); z.onpointerdown = e => { e.preventDefault(); try { z.setPointerCapture(e.pointerId); } catch { } zf?.(null); zf?.(an(e)); }; z.onpointermove = e => { if (e.pointerType === 'mouse' && !e.buttons) return; for (const q of e.getCoalescedEvents?.().length ? e.getCoalescedEvents() : [e]) zf?.(an(q)); }; z.onpointerup = z.onpointercancel = () => zf?.(null); return { at: (x, y, p, t) => { zc = [x, y]; const r = $('zr'); r.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; r.style.opacity = p > .9 ? 0 : 1; r.firstElementChild.style.transform = `rotate(${(t * 110 % 360).toFixed(1)}deg)`; } }; }
export const miniSub = t => { const e = $('msub'); if (e) e.textContent = t; };
export const miniClose = () => { $('mini').hidden = true; $('zone').hidden = true; zf = null; document.body.classList.remove('mo'); $('mbx').replaceChildren(); keyHold = keyTap = null; };
let keyHold = null, keyTap = null; export const keys = { down: k => { if (keyTap) { keyTap(); return true; } if (keyHold) { keyHold(true); return true; } }, up: () => { if (keyHold) { keyHold(false); return true; } }, busy: () => !!(keyHold || keyTap) };
export function holdBtn(txt, f) { const b = el('button', { className: 'btn p big', textContent: txt }), g = v => { b.style.filter = v ? 'brightness(.88)' : ''; f(v); }; b.addEventListener('pointerdown', e => { e.preventDefault(); g(true); try { b.setPointerCapture(e.pointerId); } catch { } }); for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(n, () => g(false)); keyHold = g; return b; }
export function tapBtn(txt, f, c = 'p') { const b = el('button', { className: 'btn big ' + c, textContent: txt }); b.addEventListener('pointerdown', e => { e.preventDefault(); f(); }); keyTap = f; return b; }
export function gauge(a, b) { const g = el('div', { className: 'gauge' }), i = el('i'), u = el('u'), m = el('b'); i.style.left = a * 100 + '%'; i.style.width = (b - a) * 100 + '%'; g.append(u, i, m); g.set = v => { m.style.left = v * 100 + '%'; u.style.width = v * 100 + '%'; }; g.set(0); return g; }
export const loop = f => { let on = 1, l = performance.now(); const t = n => { if (!on) return; const d = Math.min(.05, (n - l) / 1000); l = n; if (f(d, n / 1000) === false) return; requestAnimationFrame(t); }; requestAnimationFrame(t); return () => on = 0; };
// shrinking-ring timing, returns number of good hits
export function rings(title, sub, n, label, onHit, speed = 1) {
  return new Promise(res => {
    const c = el('canvas', { className: 'ring', width: 380, height: 380 }), x = c.getContext('2d', { willReadFrequently: false }); let k = 0, good = 0, r = 1.5, fl = 0, fc = '', gap = .3, done = 0;
    const hit = () => { if (gap > 0 || done) return; const e = Math.abs(r - .5); const q = e < .075 ? 2 : e < .17 ? 1 : 0; if (r > 1.35 && !q) return; good += q > 0 ? 1 : 0; fl = .35; fc = q === 2 ? '#f5b733' : q ? '#19b39b' : '#d5432c'; onHit?.(q, k); next(); };
    const next = () => { k++; r = 1.5; gap = .28; if (k >= n) { done = 1; setTimeout(() => { stop(); miniClose(); res(good); }, 450); } };
    const stop = loop(dt => { if (gap > 0) gap -= dt; else if (!done) { r -= dt * (.78 + k * .05) * speed; if (r < .26) { fl = .35; fc = '#d5432c'; onHit?.(0, k); next(); } } fl -= dt; x.clearRect(0, 0, 380, 380); x.lineWidth = 24; x.strokeStyle = fl > 0 ? fc : '#1d5a4b'; x.beginPath(); x.arc(190, 190, 88, 0, 7); x.stroke(); if (!done && gap <= 0) { x.lineWidth = 9; x.strokeStyle = '#f6f1e4'; x.beginPath(); x.arc(190, 190, Math.max(1, r * 176), 0, 7); if (r * 176 < 184) x.stroke(); } x.fillStyle = '#f6f1e4'; x.font = '800 52px "Plus Jakarta Sans",sans-serif'; x.textAlign = 'center'; x.fillText(Math.min(n, k + 1) + '/' + n, 190, 208); });
    c.addEventListener('pointerdown', e => { e.preventDefault(); hit(); }); mini(title, sub, c, tapBtn(label, hit));
  });
}
