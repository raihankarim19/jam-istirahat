// Mas Rudi's green scooter: get on, ride round the building, mind the speed bumps.
import * as T from 'three';
const PI = Math.PI, V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), clamp = (v, a, b) => Math.min(b, Math.max(a, v)), wrap = a => ((a + PI) % (2 * PI) + 2 * PI) % (2 * PI) - PI, ss = t => (t = clamp(t, 0, 1), t * t * (3 - 2 * t));
const RUMAH = [-11.7, 14.75, PI / 2], WB = 1.26, DUDUK = -.20; // where it is parked, distance between the axles, the rider's place
export function motor(g, L) {
  const { U, A, Pr } = g, { $, el, wait } = U, Ar = g.rombongan, me = () => g.me, bump = (L.ekor.titik || []).filter(t => t[0] === 'bump');
  const q = Ar.tambah('motor', ...RUMAH, '#1d8a47', { dyn: 1, hero: 1 }), W3 = q.w, bag = {}; for (const k of 'bsdr') bag[k] = Ar.satu('motor' + k, 'motor'); const helm = Ar.satu('helm0', 'motor'), visor = Ar.satu('visor0', 'visor'), box = Ar.satu('box0', 'motor');
  const M = new T.Matrix4(), N = new T.Matrix4(), K = new T.Matrix4(), S1 = new T.Matrix4(), TP = V(0, .62, .50), AX = V(0, .925, -.38).normalize(), RD = V(0, .272, .64), RR = V(0, .272, -.62), t1 = V(), t2 = V(), E = new T.Euler(0, 0, 0, 'YXZ');
  const tutup = [[0, 0, .34], [0, 0, .34]]; L.cir.push(...tutup); // parked: something you walk around
  const m = { on: false, q, v: 0, s: 0, r: 0, p: 0, y: 0, putar: 0, kotak: false, guncang: null, batas: [-64, 60, -81, 58.2], rem: 0, lampu: 0 };
  const parkir = () => { tutup.forEach((c, i) => { const d = i ? .5 : -.5; c[0] = q.x + Math.sin(q.yaw) * d; c[1] = q.z + Math.cos(q.yaw) * d; c[2] = m.on ? -9 : .32; }); }; parkir();
  const seat = () => [q.x + Math.sin(q.yaw) * DUDUK, q.z + Math.cos(q.yaw) * DUDUK], samping = (d = .66, s = 1) => [q.x + Math.cos(q.yaw) * d * s - Math.sin(q.yaw) * .1, q.z - Math.sin(q.yaw) * d * s - Math.cos(q.yaw) * .1];
  m.taruh = (x, z, yaw) => { q.x = x; q.z = z; q.yaw = yaw; m.v = m.s = m.r = m.p = m.y = 0; parkir(); if (m.on) duduk(1); };
  // hands on the grips, feet on the board (or one on the ground when standing still)
  const pose = () => {
    const a = me(), c = Math.cos(m.s * .9), s = Math.sin(m.s * .9), st = clamp(1 - Math.abs(m.v) / .9, 0, 1), J = a.J[a.bones.indexOf(a.bone('footL'))].y;
    for (const [k, g_] of [['L', 1], ['R', -1]]) { t1.set(g_ * .283, .969, .318).sub(TP).applyMatrix4(S1.makeRotationAxis(AX, m.s)).add(TP); const v = a.handT[k] || (a.handT[k] = V()); v.set(t1.x - g_ * .004, t1.y + .078, t1.z - DUDUK - .080); v.o = { d: V(-g_ * .06 + s * .4, -.26, .95), n: V(0, -.95, -.28) }; }
    a.kaki ||= { L: V(), R: V() }; a.kaki.R.set(-.115, .382 + J, .40); a.kaki.L.set(.115 + st * .17, (.382 * (1 - st)) + J, .40 - st * .20); a.gripT.L = a.gripT.R = .82; a.hk = 40; a.hw = 14; a.leanT = .55 + clamp(m.v / 9, 0, 1) * .5; a.keepHand = a.keepL = true;
    a.look = t2.set(q.x + Math.sin(q.yaw + m.s * 1.4) * 7, 1.25, q.z + Math.cos(q.yaw + m.s * 1.4) * 7).clone();
  };
  const duduk = cepat => { const a = me(), [x, z] = seat(); a.pos.set(x, m.y, z); a.yaw = q.yaw; a.gl = m.r; a.miring = a.mr = m.p; a.speed = 0; if (cepat) a.sit = 1; };
  const lepas = () => { const a = me(); a.sit = a.sitT = 0; a.sitK = null; a.kaki = null; a.handT.L = a.handT.R = null; a.gripT.L = a.gripT.R = .25; a.hk = a.hw = 0; a.leanT = 0; a.keepHand = a.keepL = false; a.look = null; a.gl = a.mr = a.miring = 0; a.pos.y = 0; a.helm = 0; a.seatObj = null; a.moveSit = false; };
  m.naik = async (cepat) => {
    if (m.on) return; const a = me(); if (a.held.R || a.held.L) { g.hold(null, 'R'); g.hold(null, 'L'); } m.v = m.s = 0; a.seatObj = null; a.table = 0; a.path = null; a.sitK = 'sitC'; a.seatH = .762;
    if (!cepat) { g.busy(true); const [x, z] = samping(.62, 1), p0 = a.pos.clone(), y0 = a.yaw, dy = wrap(q.yaw - y0); a.speed = .8; await new Promise(r => Pr.tween(.42, e => { a.pos.set(p0.x + (x - p0.x) * e, 0, p0.z + (z - p0.z) * e); a.yaw = y0 + dy * e; }, r)); a.speed = 0; A.play('pick', { v: .5 }); a.helm = 1; await wait(160); a.sitT = 1; pose(); const [u, w] = seat(); await new Promise(r => Pr.tween(.5, e => { a.pos.set(x + (u - x) * e, 0, z + (w - z) * e); }, r)); A.starter?.(); await wait(420); g.busy(false); }
    m.on = true; a.helm = 1; a.sitT = 1; if (cepat) a.sit = 1; pose(); duduk(cepat); parkir(); g.cv.man = 0; if (cepat) { g.cv.yaw = q.yaw; g.cv.pitch = .17; } $('spd') || document.getElementById('hud').append(el('div', { id: 'spd' })); $('spd').hidden = false; document.body.classList.add('naik'); g.ach('motor'); if (g.cur?.()?.e === 'naik') g.ev('naik');
  };
  m.turun = async cepat => {
    if (!m.on) return; const a = me(); m.v = 0; A.mesin?.(null); m.on = false; $('spd').hidden = true; document.body.classList.remove('naik'); m.r = m.s = m.p = m.y = 0; const c = [1, -1].map(s => { const [x, z] = samping(.68, s), p = V(x, 0, z), o = p.clone(); parkir(); g.collide(p, .24, a); return [p, p.distanceTo(o)]; }).sort((x, y) => x[1] - y[1])[0][0];
    if (cepat) { lepas(); a.pos.copy(c); return; } g.busy(true); const p0 = a.pos.clone(); a.kaki = null; a.handT.L = a.handT.R = null; a.sitT = 0; a.look = null; await new Promise(r => Pr.tween(.55, e => a.pos.set(p0.x + (c.x - p0.x) * e, 0, p0.z + (c.z - p0.z) * e), r)); lepas(); A.play('pick', { v: .4 }); g.busy(false);
  };
  const lain = { tegur: 0, kerb: 0 }, sentak = a => { g.shot.sentak = { a, t: 0, x: Math.sin(q.yaw), z: Math.cos(q.yaw) }; }; m.klakson = () => { A.klakson?.(); for (const k in g.npcs) { const a = g.npcs[k], d = a.visible && a.pos.distanceTo(me().pos); if (d && d < 6 && !a.lock && !a.talking) { a.stare = 1.6; } } };
  const laju = (x, z) => W_(x, z) === 'rumput' ? 3.4 : W_(x, z) === 'dek' ? 1.6 : W_(x, z) === 'paving' ? 7.2 : 9.6;
  const W_ = (x, z) => x > 10.9 && x < 42.6 && z > -58.4 && z < -37.6 ? 'dek' : (z > 47 && Math.abs(x) > 9.7) || (Math.abs(x) < 2.4 && z > 33.5) || Math.hypot(x, z - 25) < 5.4 || (x < -33.8 && z < -9.6) || (x < 3 && z < -31 && !(x < -1 && z < -35.2)) || (x > 9 && z < -62) ? 'rumput' : Math.abs(x) > 25 && Math.abs(x) < 31.5 && z < 47 || (z < -24.5 && z > -31 && Math.abs(x) < 31.5) || (x > 3 && x < 9 && z < -31) ? 'aspal' : 'paving';
  // one step of riding. The stick says where to go, seen from behind the scooter; pulling back brakes
  m.langkah = (dt, now) => {
    const i = g.inp, k = i.k, sibuk = g.isBusy(); let x = i.x, y = i.y; if (k.KeyW || k.ArrowUp) y += 1; if (k.KeyS || k.ArrowDown) y -= 1; if (k.KeyA || k.ArrowLeft) x -= 1; if (k.KeyD || k.ArrowRight) x += 1; let n = Math.min(1, Math.hypot(x, y)); if (sibuk || g.shot.on) n = 0;
    let gas = 0, bel = 0, rem = 0; if (n > .14) { const s = Math.sin(g.cv.yaw), c = Math.cos(g.cv.yaw), d = wrap(Math.atan2(s * y - c * x, c * y + s * x) - q.yaw); if (Math.abs(d) > 2.25) { if (m.v > .6) rem = n; else { gas = -n; bel = clamp(-wrap(d + PI) * 1.2, -.5, .5); } } else { gas = n * (1 - .42 * Math.abs(d) / 2.25); bel = clamp(d * 1.05, -.62, .62); if (m.v < 0) rem = 1; } }
    const vm = laju(q.x, q.z), v0 = m.v; if (rem) m.v -= Math.sign(m.v) * Math.min(Math.abs(m.v), 9 * rem * dt); else if (gas > 0) m.v += (m.v < vm ? 4.4 * gas * (1 - Math.max(0, m.v) / (vm * 1.06)) : -3.2) * dt; else if (gas < 0) m.v = Math.max(-1.5, m.v - 2.4 * dt); else m.v -= Math.sign(m.v) * Math.min(Math.abs(m.v), (.55 + Math.abs(m.v) * .55 + (sibuk || g.shot.on ? 7 : 0)) * dt); if (m.v > vm) m.v -= (m.v - vm) * Math.min(1, dt * 2.2);
    // somebody in front: brake by itself
    { const fx = Math.sin(q.yaw), fz = Math.cos(q.yaw); lain.tegur -= dt; for (const id in g.actors) { const a = g.actors[id]; if (a === me() || !a.visible) continue; const dx = a.pos.x - q.x, dz = a.pos.z - q.z, u = dx * fx + dz * fz, w = Math.abs(dx * fz - dz * fx); if (u > 0 && u < 1.2 + m.v * .55 && w < .75) { if (m.v > 1.2) m.v = Math.max(.9, m.v - 13 * dt); if (lain.tegur < 0 && m.v > 1.6) { lain.tegur = 6; m.klakson(); m.kata?.('orang'); } } } }
    const lim = Math.atan(Math.min(.66, 4.9 * WB / Math.max(m.v * m.v, .01))); m.s += (clamp(bel, -lim, lim) - m.s) * Math.min(1, dt * 6.5); const yr = m.v * Math.tan(m.s) / WB; q.yaw = wrap(q.yaw + yr * dt); const rt = -Math.atan(m.v * yr / 9.8) * .96 + (Math.abs(m.v) < 1.4 && Math.abs(m.v) > .05 ? Math.sin(now * 5.1) * .018 : 0) + (Math.abs(m.v) < .3 ? -.035 : 0); m.r += (rt - m.r) * Math.min(1, dt * 7);
    q.x += Math.sin(q.yaw) * m.v * dt; q.z += Math.cos(q.yaw) * m.v * dt; m.putar += m.v / .272 * dt;
    // walls, posts, parked cars
    { const p = V(q.x, 0, q.z), o = p.clone(); g.collide(p, .40, me()); const f = V(p.x + Math.sin(q.yaw) * .60, 0, p.z + Math.cos(q.yaw) * .60), h = f.clone(); g.collide(f, .30, me()); p.x += f.x - h.x; p.z += f.z - h.z; const b = m.batas; p.x = clamp(p.x, b[0], b[1]); p.z = clamp(p.z, b[2], b[3]); const d = Math.hypot(p.x - o.x, p.z - o.z); q.x = p.x; q.z = p.z; if (d > .002) { const maju = Math.abs((p.x - o.x) * Math.sin(q.yaw) + (p.z - o.z) * Math.cos(q.yaw)), hit = Math.abs(m.v) * clamp(maju / (Math.abs(m.v) * dt + 1e-4), 0, 1); q.yaw = wrap(q.yaw + clamp(((p.x - o.x) * Math.cos(q.yaw) - (p.z - o.z) * Math.sin(q.yaw)) * 1.6, -.05, .05)); if (hit > 2.2) { if (now - (lain.tabrak || -9) > .6) { A.play('thud', { v: Math.min(1, hit / 7) }); sentak(Math.min(.085, hit * .013)); m.guncang?.(hit * .16, 'tabrak'); m.kata?.('tabrak'); } lain.tabrak = now; m.v *= -.12; } else m.v *= 1 - Math.min(1, clamp(maju / (Math.abs(m.v) * dt + 1e-4), 0, 1) * dt * 26); } }
    // speed bumps
    { let h = 0, sl = 0; for (const [, bx, bz, ax, w] of bump) { const u = ax ? q.x - bx : q.z - bz, l = ax ? q.z - bz : q.x - bx; if (Math.abs(l) > w / 2 + .2 || Math.abs(u) > 1.3) continue; const f = a => Math.abs(a) < .55 ? .058 * Math.cos(a / .55 * PI / 2) ** 2 : 0, dir = ax ? Math.sin(q.yaw) : Math.cos(q.yaw), a = f(u + .63 * dir), b = f(u - .63 * dir); h = (a + b) / 2; sl = (b - a) / WB; if (!m.nb && Math.abs(u) < .75) { m.nb = 1; const e = clamp((Math.abs(m.v) - 2.6) / 5, 0, 1); A.play('thud', { v: .12 + e * .55, rate: 1.15 }); if (e > .15) { sentak(.012 + e * .022); m.guncang?.(e, 'polisi'); if (e > .55) m.kata?.('polisi'); } setTimeout(() => m.nb = 0, 700); } } m.y += (h - m.y) * Math.min(1, dt * 26); m.p += (sl * 1.1 + clamp((v0 - m.v) / dt * .006, -.04, .05) - m.p) * Math.min(1, dt * 14); }
    m.guncang?.(Math.max(0, Math.abs((m.v - v0) / dt) - 5.2) * dt * .055 + Math.max(0, Math.abs(m.v * yr) - 3.2) * dt * .085, 'halus'); m.rem = rem || (gas <= 0 && m.v > 1);
    q.y = m.y; q.roll = m.r; q.pitch = m.p; pose(); duduk(); A.mesin?.(Math.abs(m.v), Math.max(0, gas)); const t = Math.round(Math.abs(m.v) * 3.6) + ' km/j', sp = $('spd'); if (sp.textContent !== t) sp.textContent = t;
  };
  // the drawing: body, steering part, two rolling wheels, box and helmet
  m.gambar = () => {
    if (!m.on) { q.y = 0; q.roll = -.10; q.pitch = 0; } Ar.taruh(q); Ar.cahaya(q.a, q.x, .9, q.z); K.copy(q.mat); const put = (o, X) => { o.isi(X, W3, q.a); };
    put(bag.b, K); S1.makeTranslation(-TP.x, -TP.y, -TP.z); N.makeRotationAxis(AX, m.on ? m.s : .30).multiply(S1); S1.makeTranslation(TP.x, TP.y, TP.z).multiply(N); N.multiplyMatrices(K, S1); put(bag.s, N); const roda = (B, c) => { M.makeRotationX(m.putar); M.setPosition(c); S1.makeTranslation(-c.x, -c.y, -c.z); M.multiply(S1); return S1.multiplyMatrices(B, M).clone(); }; put(bag.d, roda(N, RD)); put(bag.r, roda(K, RR));
    box.lihat(m.kotak); if (m.kotak) { M.makeTranslation(0, .845, -.70); put(box, S1.multiplyMatrices(K, M)); }
    const a = me(); if (a.helm) { const h = a.bone('head'); h.updateWorldMatrix(true, false); const z = a.id === 'nisa' ? 1.07 : 1.0; M.makeScale(z, z, z); M.setPosition(0, .098 * a.S, .012); S1.multiplyMatrices(h.matrixWorld, M); } else { E.set(-.15, .3, .12); M.makeRotationFromEuler(E); M.setPosition(-.262, 1.225, .332); S1.multiplyMatrices(N, M); } put(helm, S1); visor.isi(S1, W3, q.a); const show = a.visible && !(a.helm && g.cam.position.distanceTo(t1.setFromMatrixPosition(S1)) < .5); helm.lihat(show); visor.lihat(show);
  };
  m.pulang = () => { if (m.on) m.turun(1); m.kotak = false; m.guncang = m.kata = null; m.kunci = 0; m.taruh(...RUMAH); };
  m.dekat = () => Math.hypot(q.x - me().pos.x, q.z - me().pos.z);
  return m;
}
