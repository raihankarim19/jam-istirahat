// The back door, across from the lift. For three weeks a sheet of paper keeps the whole building from using it.
// Once Abun's story is over the paper is gone, and the door is a short cut to the canteen on any day.
import * as T from 'three';
import { mat, relight, tween } from './props.js';
import { alamat, ada } from './load.js';
const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), PI = Math.PI, F = '"Plus Jakarta Sans",sans-serif';
export const DI = [-13.5, -11.0], LUAR = [-11, -18.12]; // inside, and where it comes out at the back
// two hands: the neat one on the banners, the jar and the letters, and the quick one of a new employee
let hf = null; export const huruf = () => hf ||= Promise.all([['Tulis Rapi', 'tulis1'], ['Tulis Cepat', 'tulis2']].map(async ([n, k]) => { if (!ada(k) || !self.FontFace) return; try { const f = new FontFace(n, `url(${alamat(k)})`); await f.load(); document.fonts.add(f); } catch { } }));
export const RAPI = '"Tulis Rapi",cursive', CEPAT = '"Tulis Cepat",cursive';
export const kanvas = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; };
export async function pintu(g, root) {
  await huruf(); const { A, U, S, W } = g, at = V(DI[0], 1.3, DI[1] + .7), G = new T.Group(), D = new T.Group(), b = (w, h, d, m, x, y, z, p = G) => { const q = new T.Mesh(new T.BoxGeometry(w, h, d), m); q.position.set(x, y, z); q.layers.enable(1); q.layers.enable(2); p.add(q); return q; };
  const cat = mat('#3d6f63', .42, .05, at), kus = mat('#c9c6bd', .38, .5, at), logam = mat('#b9bec2', .25, .9, at), gelap = mat('#1b2422', .6, 0, at);
  for (const s of [-1, 1]) b(.07, 2.2, .09, kus, s * .515, 1.10, .045); b(1.10, .07, .09, kus, 0, 2.235, .045);
  // what shows when it swings open: the real view from the back of the building, canteen and all
  const luar = new T.Mesh(new T.PlaneGeometry(.96, 2.18), new T.MeshBasicMaterial({ color: 0xffffff })); { const u = luar.geometry.attributes.uv; for (let i = 0; i < u.count; i++) u.setY(i, 1 - u.getY(i)); } let ada1 = null; const lihat = () => ada1 ||= g.gambarNya('belakang', { nomip: 1, aniso: 2, wait: 1 }).then(x => { luar.material.map = x; luar.material.needsUpdate = true; }).catch(() => { ada1 = null; });
  luar.material.color.setRGB(1.25, 1.25, 1.25); luar.position.set(0, 1.10, .004); luar.visible = false; G.add(luar);
  D.position.set(-.48, 0, .045); G.add(D); b(.955, 2.17, .045, cat, .4775, 1.095, 0, D); b(.62, .86, .012, mat('#35645a', .5, 0, at), .4775, .62, .026, D); b(.62, .74, .012, mat('#35645a', .5, 0, at), .4775, 1.62, .026, D); b(.60, .045, .05, logam, .50, 1.04, .055, D); for (const x of [.24, .76]) b(.05, .09, .05, gelap, x, 1.04, .035, D);
  const pl = new T.Mesh(new T.PlaneGeometry(.58, .13), new T.MeshBasicMaterial({ map: kanvas(464, 104, (x, w, h) => { x.fillStyle = '#12553f'; x.fillRect(0, 0, w, h); x.fillStyle = '#fff'; x.font = '800 46px ' + F; x.textAlign = 'center'; x.fillText('Pintu belakang', w / 2, 68); }) })); pl.material.color.setScalar(.95); pl.position.set(0, 2.40, .03); G.add(pl);
  const kertas = new T.Mesh(new T.PlaneGeometry(.30, .41, 6, 8), mat('#ffffff', .85, 0, at, { map: kanvas(600, 820, (x, w, h) => {
    x.fillStyle = '#f3ecd6'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(190,160,90,.16)'; x.fillRect(0, 0, w, 24); x.fillRect(0, h - 24, w, 24); x.fillStyle = '#b8301f'; x.fillRect(44, 60, w - 88, 232); x.fillStyle = '#fff'; x.textAlign = 'center'; x.font = '800 78px ' + F; x.fillText('DITUTUP', w / 2, 156); x.fillText('SEMENTARA', w / 2, 246, w - 110);
    x.fillStyle = '#222'; x.font = '700 42px ' + F; x.fillText('Engsel lagi diperbaiki.', w / 2, 384); x.fillText('Sampai nanti sore.', w / 2, 444); x.strokeStyle = 'rgba(40,40,40,.35)'; x.lineWidth = 3; x.beginPath(); x.moveTo(90, 520); x.lineTo(w - 90, 520); x.stroke();
    x.save(); x.translate(w / 2, 640); x.rotate(-.035); x.fillStyle = '#1f3f8f'; x.font = '700 66px ' + CEPAT; x.fillText('Info: Abun', 0, 0); x.font = '700 50px ' + CEPAT; x.fillText('Divisi Human, lt. 5', 0, 62); x.restore(); x.fillStyle = 'rgba(225,214,170,.75)'; for (const [a, c, r] of [[60, 22, -.5], [w - 60, 22, .5], [60, h - 22, .5], [w - 60, h - 22, -.5]]) { x.save(); x.translate(a, c); x.rotate(r); x.fillRect(-58, -18, 116, 36); x.restore(); } }), side: T.DoubleSide }));
  { const p = kertas.geometry.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, .004 * Math.sin(p.getX(i) * 21 + 1) * Math.sin(p.getY(i) * 9)); kertas.geometry.computeVertexNormals(); } kertas.position.set(.4775, 1.50, .036); kertas.layers.enable(2); D.add(kertas);
  G.position.set(DI[0], 0, DI[1]); root.add(G); relight(); let a = 0;
  const api = { G, D, kertas, lihat, buka: async (v, d = .9) => { if (v) await Promise.race([lihat(), U.wait(2500)]); return new Promise(r => { const a0 = a; if (v) luar.visible = true; A.play(v ? 'mwdoor' : 'thud', { v: .7, rate: .7 }); tween(d, e => { a = a0 + ((v ? 1.35 : 0) - a0) * e; D.rotation.y = a; }, () => { if (!v) luar.visible = false; r(); }); }); }, tutup() { a = 0; D.rotation.y = 0; luar.visible = false; },
    get terbuka() { return !kertas.visible; },
    segar() { const c = g.chapter?.(); kertas.visible = c?.id === 'demo' ? !S.inv.copot : !S.clear?.demo; },
    items(add, p) {
      const cur = g.cur(); if (cur?.p && Math.hypot(cur.p[0] - DI[0], cur.p[2] - DI[1]) < .8) return; // the story has something of its own to do here
      if (Math.hypot(p.x - DI[0], p.z - DI[1]) < 3) lihat(); if (kertas.visible) { add('pbd', [DI[0], 1.3, DI[1] + .1], 'Lihat', 'eye', g.acts.wrap(async () => { await g.acts.spot(DI[0], DI[1] + .95, PI); g.setShot(V(DI[0] + .75, 1.6, DI[1] + 1.7), V(DI[0], 1.42, DI[1]), 44); await g.say('me', 'Yah, ditutup sementara. Lewat depan aja deh.'); }), 'Lihat pintu belakang', 1.3); return; }
      add('pbd', [DI[0], 1.3, DI[1] + .1], 'Keluar', 'door', lewat(0), 'Keluar lewat pintu belakang', 1.3, .1); if (Math.hypot(p.x - LUAR[0], p.z - LUAR[1]) < 3) add('pbl', [LUAR[0], 1.3, LUAR[1]], 'Masuk', 'door', lewat(1), 'Masuk lewat pintu belakang', 1.6, .1);
    } };
  const lewat = masuk => g.acts.wrap(async () => { const m = g.me; if (!masuk) { await g.acts.spot(DI[0], DI[1] + .8, PI); g.acts.reach('R', V(DI[0] + .05, 1.06, DI[1] + .1)); await U.wait(220); await api.buka(1, .6); } await U.fade('', async () => { api.tutup(); m.handT.R = null; if (masuk) { m.pos.set(DI[0], 0, DI[1] + 1.0); m.yaw = g.cv.yaw = 0; } else { m.pos.set(LUAR[0], 0, LUAR[1] - 1.1); m.yaw = g.cv.yaw = PI; } g.endShot(); g.cv.d = 1.4; A.play('thud', { v: .5 }); }, 260); if (!masuk) g.ach('pintu'); });
  return api;
}
