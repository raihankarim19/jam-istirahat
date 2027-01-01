// Other people in the building: a few still at their desks, a few crossing the lobby. Known bodies in other clothes, brought in quietly after the game has started.
import * as T from 'three';
import * as Ch from './chars.js';
import { ada } from './load.js';
const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), PI = Math.PI, R = Math.random;
// who, which chair or where, doing what
const D = {
  5: [['tamu3', 61, 'ketik'], ['rani', 72, 'ketik'], ['bagus', 47, 'ketik'], ['maya', 92, 'ketik'], ['tamu1', 104, 'baca']],
  2: [['gilang', 5, 'ketik'], ['wulan', 6, 'ketik'], ['yoga', 2, 'ketik']],
  // the lobby, and the canteen at lunch time (L: a seat out of doors)
  1: [['gilang', 7, 'hp'], ['eko', [12.85, -45.59, PI / 2], 'jaga'], ['wati', [12.85, -42.17, PI / 2], 'jaga'], ['yoga', 'L55', 'makan'], ['maya', 'L40', 'makan'], ['wulan', [[-1.2, 4.4], [.5, 3.6], [.6, 8.2], [4.2, 13.4], [9.4, 14.6], [12.4, 15.8]], 'jalan'], ['rt', 'L42', 'makan'], ['bagus', [[6.6, 1.0], [5.4, -4.4], [-.2, -4.2], [-6.4, -4.8], [-5.8, 1.6], [-.4, 3.0]], 'jalan'], ['tamu3', 'L58', 'makan'], ['rani', 8, 'ngobrol'], ['tamu1', [[-24.2, -27.0], [-24.2, 6.0], [-24.4, 30.0], [-24.2, 6.0]], 'jalan']]
};
const NEED = { 5: ['orang1', 'orang2'], 2: [], 1: ['orang2'] };
export function figuran(g) {
  const { W } = g, jadi = {}; let lalu = 9;
  const buat = async lv => {
    for (const p of NEED[lv]) await Ch.ambil(p);
    for (let [n, di, apa] of D[lv].slice(0, lv === 1 ? [3, 8, 12][g.opt.q] : g.opt.q ? 9 : 2)) {
      const r = Ch.recs().find(c => c.name === n); if (!r) continue;
      const lain = ada('cb_' + n + '_x') ? '_x' : '', tx = await g.tekstur(r, 'cb_' + n + lain, 'jauh_' + n + lain), id = 'x' + lv + '_' + n, q = new Ch.Actor(id, tx, { a2c: g.opt.q > 0, q: g.opt.q, rec: n }); q.cube.k = 1; g.scene.add(q.root); q.mkFar(tx.jauh); q.info = {}; q.lvl = lv; q.apa = apa; q.visible = false; q.fase = R() * 9; q.figur = 1; const S = g.kursi(lv);
      if (typeof di === 'string') di = S.length - 79 + +di.slice(1); if (apa === 'jaga') { q.pos.set(di[0], 0, di[1]); q.yaw = di[2]; } else if (Array.isArray(di)) { q.rute = di; q.ri = R() * di.length | 0; q.pos.set(di[q.ri][0], 0, di[q.ri][1]); q.jeda = R() * 3; } else { g.sitAt(q, S[di]); q.seatI = di; q.sit = 1; const y = q.yaw; const d = n === 'rani' ? .15 : .085; q.pos.x += Math.sin(y) * d; q.pos.z += Math.cos(y) * d; } q.homeYaw = q.yaw; g.actors[id] = q; (jadi[lv] ||= []).push(q);
      await new Promise(r => setTimeout(r, 120));
    }
  };
  const kerja = (q, dt, t) => {
    const d = q.pos.distanceTo(g.me.pos), lihat = d < 2.3 && !g.isBusy?.(); q.talking = false;
    if (q.apa === 'ketik') { const s = Math.sin, f = q.fase, diam = s(t * .31 + f) > .55; if (lihat) { q.handT.L = q.handT.R = null; } else { const y = .795, a = diam ? 0 : .010; q.handT.L = V(.105 + .012 * s(t * 1.3 + f), y + a * Math.abs(s(t * 9 + f)), .43); q.handT.R = V(-(diam ? .24 : .105) - .012 * s(t * 1.1 + f), y + a * Math.abs(s(t * 8.3 + f + 1)), diam ? .40 : .43); q.handT.L.o = q.handT.R.o = 'meja'; q.gripT.L = q.gripT.R = .22; } q.look = lihat ? g.me.head(q.lv || (q.lv = V())) : V(q.pos.x + Math.sin(q.yaw) * .95 + .18 * s(t * .4 + f), 1.10, q.pos.z + Math.cos(q.yaw) * .95); q.leanT = .25; q.smileT = lihat ? .5 : 0; }
    else if (q.apa === 'makan') { const f = (t * .3 + q.fase) % 1, ngobrol = Math.sin(t * .23 + q.fase * 2) > .35; q.look = lihat ? g.me.head(q.lv || (q.lv = V())) : ngobrol ? V(q.pos.x + .7, 1.12, q.pos.z + Math.cos(q.yaw) * 1.6) : V(q.pos.x, .80, q.pos.z + Math.cos(q.yaw) * .5); q.talking = ngobrol && !lihat; q.leanT = .55; q.smileT = lihat || ngobrol ? .5 : .1; if (ngobrol || lihat) { q.handT.R = null; q.chew = false; } else { const u = f < .5 ? 0 : Math.sin((f - .5) * 2 * PI), k = q.h / 1.72, a = V(-.10, .86, .44), b = V(-.03, 1.13 * k, .20); q.handT.R = a.lerp(b, u); q.handT.R.o = u > .4 ? 'suap' : 'meja'; q.gripT.R = .55; q.chew = f > .8 || f < .25; } }
    else if (q.apa === 'baca' || q.apa === 'hp') { q.look = lihat ? g.me.head(q.lv || (q.lv = V())) : V(q.pos.x + Math.sin(q.yaw) * .5, .86, q.pos.z + Math.cos(q.yaw) * .5); q.smileT = lihat ? .5 : .1; if (q.apa === 'hp' && !q.shot) q.play('phone', { mask: 'up', len: 24, loop: true }); }
    else if (q.apa === 'jaga') { const dkt = d < 4.6; q.look = dkt ? g.me.head(q.lv || (q.lv = V())) : V(q.pos.x + 2, 1.15 + .25 * Math.sin(t * .21 + q.fase), q.pos.z + 1.4 * Math.sin(t * .17 + q.fase)); q.smileT = dkt ? .55 : .15; const e = ((dkt ? Math.atan2(g.me.pos.x - q.pos.x, g.me.pos.z - q.pos.z) : q.homeYaw) - q.yaw + 3 * PI) % (2 * PI) - PI; q.yaw += Math.max(-1, Math.min(1, e)) * Math.min(1, dt * 2.2); }
    else if (q.apa === 'ngobrol') { const o = jadi[1]?.find(z => z.apa === 'hp'); q.look = lihat ? g.me.head(q.lv || (q.lv = V())) : o ? o.head(q.lv || (q.lv = V())) : null; q.talking = !lihat && Math.sin(t * .37 + q.fase) > -.1; q.smileT = .4; }
    else { // on foot
      if (q.path) { g.jalan(q, dt); q.look = d < 2.4 ? g.me.head(q.lv || (q.lv = V())) : null; q.smileT = d < 2.4 ? .5 : .1; return; } q.speed = 0; q.jeda -= dt; if (q.jeda < 0) { q.ri = (q.ri + 1) % q.rute.length; g.go(q, [q.rute[q.ri]], 1.12 + q.fase * .02); q.jeda = R() < .3 ? 2 + R() * 5 : .05; }
    }
  };
  return { async siap(lv) { if (jadi[lv] || !D[lv]) return; jadi[lv] = []; try { await buat(lv); } catch (e) { console.warn('figur', e.message); } }, D: jadi,
    tick(dt, t) { const tutup = g.mode || g.S.zomNow || g.sepi; for (const l in jadi) for (const q of jadi[l]) { q.visible = W.level === +l && !tutup; if (q.visible) kerja(q, dt, t); } if ((lalu -= dt) < 0) { lalu = 3; if (!jadi[W.level]) this.siap(W.level); } } };
}
