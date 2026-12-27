// One lift, three storeys: door leaves, the little screens, and the ride itself. The car looks the same everywhere, so the storey can change while the doors are shut.
import * as T from 'three';
import { mat, tween } from './props.js';
const PI = Math.PI, V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z);
// o: middle of the doorway on the car side, yaw: which way the door looks
export const LF = { 5: { o: V(-5.16, 0, 7.4), yaw: PI / 2 }, 2: { o: V(-5.16, 0, 7.4), yaw: PI / 2 }, 1: { o: V(-13.2, 0, -6.40), yaw: PI } };
export const at = (n, x, y, z) => { const q = LF[n], c = Math.cos(q.yaw), s = Math.sin(q.yaw); return V(q.o.x + x * c + z * s, y, q.o.z - x * s + z * c); };
const inv = (n, p) => { const q = LF[n], c = Math.cos(q.yaw), s = Math.sin(q.yaw), dx = p.x - q.o.x, dz = p.z - q.o.z; return V(dx * c - dz * s, p.y, dx * s + dz * c); };
export function buildLift(n, root) {
  const q = LF[n], g = q.g = new T.Group(); g.position.copy(q.o); g.rotation.y = q.yaw; root.add(g); const P = at(n, 0, 1.2, .9), st = mat(n === 1 ? '#97999a' : '#b9bdbf', .36, .30, P), dk = mat('#2a2d30', .4, .4, P);
  q.leaf = [-1, 1].map(s => { const l = new T.Group(), b = new T.Mesh(new T.BoxGeometry(.556, 2.2, .028), st); l.add(b); for (const u of [-.16, .16]) { const e = new T.Mesh(new T.BoxGeometry(.006, 2.12, .030), dk); e.position.x = u; l.add(e); } const r = new T.Mesh(new T.BoxGeometry(.008, 2.2, .031), dk); r.position.x = -s * .274; l.add(r); l.position.set(s * .276, 1.1, -.006); l.userData.s = s; g.add(l); return l; });
  const c = document.createElement('canvas'); c.width = 192; c.height = 88; q.c = c.getContext('2d'); q.t = new T.CanvasTexture(c); q.t.colorSpace = T.SRGBColorSpace; const m = new T.MeshBasicMaterial({ map: q.t }), a = new T.Mesh(new T.PlaneGeometry(.30, .1375), m), b = new T.Mesh(new T.PlaneGeometry(.26, .119), m); a.position.set(0, 2.44, n === 1 ? .2135 : .1745); b.position.set(0, 2.295, -.104); b.rotation.y = PI; g.add(a, b); show(n, n, 0); return g;
}
export function show(n, f, dir) { const q = LF[n], c = q.c; if (!c) return; c.fillStyle = '#080605'; c.fillRect(0, 0, 192, 88); c.fillStyle = '#ff5a30'; c.font = '800 74px "Plus Jakarta Sans",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(f, dir ? 124 : 96, 48); if (dir) { c.beginPath(); const u = dir > 0 ? 1 : -1; c.moveTo(52, 44 - u * 24); c.lineTo(76, 44 + u * 18); c.lineTo(28, 44 + u * 18); c.fill(); } q.t.needsUpdate = true; }
const set = (n, k) => { for (const l of LF[n].leaf) l.position.x = l.userData.s * (.276 + k * .535); LF[n].k = k; };
export const doors = (n, open, t = 1.05) => new Promise(r => { const a = LF[n].k || 0, b = open ? 1 : 0; tween(t, e => set(n, a + (b - a) * e), r); });
export const doorsNow = set;
// g: game handles. who rides along: actors that stand in the car already keep their place
export async function rideLift(g, from, to, o = {}) {
  const { A, U, cv } = g, me = g.me, wait = U.wait, cs = g.cs, dir = to > from ? 1 : -1, crew = [me, ...(o.crew || [])]; await doors(from, false); A.play('thud', { v: .25 }); A.loop('motor', 'boil', .16); let ready = to === 5 || g.hasLevel(to), at_ = from, slow = 0; const need = g.loadLevel(to).then(() => ready = true);
  const pn = U.el('div', { id: 'ltn' }), angka = n => pn.replaceChildren(U.el('i', { textContent: dir > 0 ? '▲' : '▼' }), U.el('b', { textContent: n })); angka(from); document.body.append(pn); requestAnimationFrame(() => pn.classList.add('on'));
  const hum = U.loop((dt, t) => { g.shot.sway = Math.sin(t * 31) * .0011; }); while (at_ !== to) { await wait(at_ === from ? 700 : 560); if (at_ + dir === to && !ready) { if (!slow++) U.toast('Sebentar, liftnya masih jalan'); await wait(200); continue; } at_ += dir; angka(at_); show(from, at_, dir); if (LF[to].c) show(to, at_, dir); }
  await need; const L = crew.map(a => [a, inv(from, a.pos), a.yaw - LF[from].yaw]), cp = inv(from, cs.pos), cl = inv(from, cs.look), sp = inv(from, g.shot.pos), sl = inv(from, g.shot.look); set(to, 0); g.diLift = 1; g.setLevel(to); const tr = p => { const q = at(to, p.x, p.y, p.z); return q; };
  for (const [a, p, y] of L) { a.pos.copy(tr(p)).setY(0); a.yaw = y + LF[to].yaw; a.visible = true; } cs.pos.copy(tr(cp)); cs.look.copy(tr(cl)); g.shot.pos.copy(tr(sp)); g.shot.look.copy(tr(sl)); show(to, to, 0); hum(); g.shot.sway = 0; g.frame(); A.stop('motor'); A.play('ding'); pn.firstChild.style.opacity = 0; await wait(420); pn.classList.remove('on'); setTimeout(() => pn.remove(), 500); A.play('lift'); await doors(to, true); g.diLift = 0;
}
