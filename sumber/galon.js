// Whose turn was it to change the water jug? Nisa and Zoel settle it with the empty one. Loud, harmless, and over quickly.
import * as T from 'three';
import { tween } from './props.js';
import { buatGalon, buih } from './bantu.js';
const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), PI = Math.PI, R = Math.random, rnd = a => a[R() * a.length | 0], Y = V(0, 1, 0);
// the shouting. Clips are made from this table
export const GL = {
  me: { kena: ['Gila kamu!', 'Kamu yang gila!', 'Rasain!', 'Siapa yang ngabisin airnya, hah?', 'Gila kamu!', 'Kamu yang gila!'], aduh: ['Aduh!', 'Aduh, kepalaku!', 'Eh, sakit tahu!'], luput: ['Eits, nggak kena!', 'Lewat!', 'Kurang cepet!'], slip: ['Eh, licin!', 'Yah, meleset.'] },
  dimas: { kena: ['Gila kamu!', 'Kamu yang gila!', 'Enak aja nuduh-nuduh!', 'Nih, giliranmu!', 'Gila kamu!', 'Kamu yang gila!'], aduh: ['Aduh!', 'Salah gue apa sih?', 'Aduh, kepala gue!'], luput: ['Nggak kena!', 'Woi, hampir!', 'Meleset!'], slip: ['Eh, eh, licin!', 'Yah.'] },
  kevin: ['Eh, eh, udah dong, Kak!', 'Kak, pelan-pelan!', 'Waduh, waduh!'], tasya: ['Videoin, videoin!', 'Gila, seru banget!', 'Ih, bunyinya!'], yoga: ['Awas belakang!', 'Seri ini mah.', 'Udah, nanti penyok.'], ratih: ['Ya ampun, galonnya kan mau ditukar!', 'Eh, udah, udah!', 'Zoel, minta maaf aja!']
};
const PENONTON = [['kevin', 3.5, 1.30, -1.5], ['tasya', 3.9, 2.10, -1.6], ['yoga', 3.7, 2.95, -1.8], ['ratih', 2.75, .75, -.9]];
export function adu(g, C, kit) {
  const { S, U, A, npcs } = g, { el, wait } = U, me = () => g.me, gerak = (t, f) => new Promise(r => tween(t, f, r)); let bu = null;
  const gal = () => { const o = g.galon ||= buatGalon(); if (!o.parent) g.scene.add(o); bu ||= buih(g, g.scene); return o; };
  // the jug in both hands: H where the hands are, th how far it is swung (0 = straight ahead, PI/2 = up, more = behind the head)
  const bawa = (a, H, th, mir = 0) => { const o = gal(), u = V(Math.sin(mir) * Math.cos(th), Math.sin(th), Math.cos(th) * Math.cos(mir)), c = Math.cos(a.yaw), s = Math.sin(a.yaw), w = v => V(v.x * c + v.z * s, v.y, v.z * c - v.x * s), k = a.h / 1.72; a.handT.R = V(H.x - .03, H.y * k, H.z).addScaledVector(u, -.03); a.handT.L = V(H.x + .03, H.y * k, H.z).addScaledVector(u, .07); a.handO.R = a.handO.L = 'tali'; a.hk = 60; a.hw = 40; a.gripT.L = a.gripT.R = .95; o.visible = true; o.position.copy(a.pos).add(w(V(H.x, H.y * k, H.z).addScaledVector(u, .25))); o.quaternion.setFromUnitVectors(Y, w(u).negate()); };
  const lepas = a => { a.handT.R = a.handT.L = null; a.handO.R = a.handO.L = null; a.hk = a.hw = 0; a.gripT.L = a.gripT.R = .25; };
  const P0 = { siap: [V(0, .98, .32), .62], angkat: [V(0, 1.50, .05), 2.45], pukul: [V(0, 1.50, .50), .30], ikut: [V(0, 1.08, .52), -.50] }, mix = (a, b, e) => [a[0].clone().lerp(b[0], e), a[1] + (b[1] - a[1]) * e];
  return async function main(o = {}) {
    const a = me(), b = npcs.dimas, G = gal(), X = 1.5, za = 1.56, zb = 2.82, simp = PENONTON.map(([k]) => { const n = npcs[k]; return [k, n.pos.clone(), n.yaw, n.sitT, n.at, n.lock, n.path, n.seatI]; }), kun = [b.at, b.lock, b.pos.clone(), b.yaw, b.sitT]; let ha = 100, hb = 100, tamat = 0, ke = 0;
    const taruh = (n, x, z, y) => { n.path = null; if (n.sitT) g.stand(n); n.sit = n.sitT = 0; n.moveSit = false; n.speed = 0; n.pos.set(x, 0, z); n.yaw = n.homeYaw = y; n.lock = true; n.look = null; };
    await U.fade(o.judul || '', async () => { taruh(a, X, za, 0); taruh(b, X, zb, PI); for (const [k, x, z, y] of PENONTON) { npcs[k].visible = true; npcs[k].off = false; taruh(npcs[k], x, z, y); npcs[k].look = V(X, 1.3, 2.2); } const h = npcs.bram; if (h) { h.vis0 = h.visible; h.visible = false; } bawa(a, ...P0.siap); g.setShot(V(g.portrait ? -2.35 : -2.6, 1.30, 2.17), V(X, 1.02, 2.19), g.portrait ? 49 : 33, { cut: 1, pf: 1.2 }); }, 250);
    // ---- screen
    const bar = (n, c) => { const e = el('div', { className: 'gg' }, el('b', { textContent: n }), el('i', {}, el('u', { style: 'background:' + c }))); e.set = v => e.querySelector('u').style.width = Math.max(0, v) + '%'; return e; }, ba = bar(C.nama(S.char), '#19b39b'), bb = bar('Zoel', '#f5b733'), ga = U.gauge(.40, .60); let klik = null;
    U.mini('Adu galon', 'Pukulan pertama punyamu.', el('div', { className: 'gz' }, ba, bb), ga, el('div', { style: 'height:12px' }), U.tapBtn('Getok!', () => { const f = klik; klik = null; f?.(); })); const btn = document.querySelector('#mbx .btn.big'), tulis = (t, s) => { btn.textContent = t; U.miniSub(s); };
    const kata = (t, p, tr) => { const v = p.clone().project(g.cam), e = el('b', { className: tr ? 'dor gila' : 'dor', textContent: t, style: `left:${tr ? Math.max(27, Math.min(73, (v.x * .5 + .5) * 100)) : (v.x * .5 + .5) * 100}%;top:${(.5 - v.y * .5) * 100}%` }); document.body.append(e); setTimeout(() => e.remove(), tr ? 1300 : 800); }, bicara = (n, t, d = 0) => setTimeout(() => { if (tamat) return; A.speak(n === a ? S.char : n.id, t, n, { v: 1.15, lepas: 1 }); if (/^(Gila kamu|Kamu yang gila)!$/.test(t)) kata(t.toUpperCase(), n.head(V()).add(V(0, .27, 0)), 1); }, d), sorak = () => { if (R() < .42) { const [k] = rnd(PENONTON); setTimeout(() => { if (!tamat) { A.speak(k, rnd(GL[k]), npcs[k], { v: .7, lepas: 1 }); } }, 900); } for (const [k] of PENONTON) if (R() < .3) npcs[k].play(rnd(['laugh', 'clap', 'shrug'])); };
    const suara = n => n === a ? GL.me : GL.dimas; g.mode = { langkah: dt => bu.jalan(dt), tombol: null };
    // the marker runs along the bar. bolak: back and forth until you tap; otherwise once across, the blow lands in the middle of the green
    const tepat = (laju, bolak, lihat) => new Promise(r => { let v = 0, d = 1, h = -1; const beres = q => { stop(); klik = null; r(q); }; klik = () => { h = v; const e = Math.abs(v - .5); beres(e < .045 ? 2 : e < .115 ? 1 : 0); }; g.cheat = () => beres(2); const stop = U.loop(dt => { v += d * laju * dt; if (v > 1) { if (!bolak) { beres(-1); return false; } v = 1; d = -1; } if (v < 0) { v = 0; d = 1; } ga.set(v); lihat?.(v); }); });
    // both hands go to the sore spot
    const aduh = v => { v.root.updateMatrixWorld(); const y = v.head(V()).y; v.hk = 17; v.hw = 15; for (const [k, s] of [['L', 1], ['R', -1]]) { const t = V(s * .112, y + .045, .035); t.o = { d: V(-s * .42, .80, -.42), n: V(-s * .90, -.42, -.10) }; v.handT[k] = t; } }, sembuh = v => { v.handT.L = v.handT.R = null; };
    const dor = async (p, v, q) => { // p swings, v is in the way
      const s = p.pos.z < v.pos.z ? 1 : -1, z0 = p.pos.z; A.play('lempar', { v: .8, rate: .8 }); await gerak(.12, e => { bawa(p, ...mix(P0.angkat, P0.pukul, e * e)); p.pos.z = z0 + s * .16 * e; });
      if (q > 0) {
        const h = v.head(V()); v.pk = q > 1 ? 1.5 : 1.25; v.pks = R() < .5 ? -1 : 1; g.shot.goyang = q > 1 ? .34 : .22; A.play('bonk', { v: 1, rate: .92 + R() * .2 }); kata(q > 1 ? rnd(['BONK!', 'TUNG!']) : rnd(['Bonk!', 'Dug!']), h.clone().add(V(0, .18, 0))); bu.tambah(h.x, h.y + .05, h.z, q > 1 ? 16 : 9, { v: 1.7, t: .7, g: 3, s: .045, c: [1, .86, .35], up: 1.0 }); bu.tambah(h.x, h.y, h.z, 5, { v: .7, t: .6, g: 0, s: .22, c: [.92, .92, .9], tb: 1, a: .4 }); await wait(60); bicara(v, rnd(suara(v).aduh)); bicara(p, suara(p).kena[ke++ % 6], 620); sorak(); aduh(v);
        const g0 = v.pos.z, c = s * .10; gerak(.25, e => { v.pos.z = g0 + c * Math.sin(e * PI * .5); }); await gerak(.20, e => bawa(p, ...mix(P0.pukul, P0.ikut, e))); await wait(420); sembuh(v);
      } else { // through thin air, all the way round
        bicara(v, rnd(suara(v).luput), 160); const y0 = p.yaw; await gerak(.62, e => { bawa(p, V(0, 1.18, .44), -.05 - .2 * Math.sin(e * PI)); p.yaw = y0 + 2 * PI * e * (2 - e); }); p.yaw = y0; bicara(p, rnd(suara(p).slip), 200); sorak(); await wait(200);
      }
      p.pos.z = z0; await oper(p, v);
    };
    const oper = async (p, v) => { // the jug bounces off, the other one grabs it
      const o0 = G.position.clone(), q0 = G.quaternion.clone(), m = V(X - .28, .16, (za + zb) / 2 - .1); lepas(p); A.play('bonk', { v: .4, rate: 1.25 }); await gerak(.30, e => { G.position.lerpVectors(o0, m, e); G.position.y = o0.y + (m.y - o0.y) * e * e; G.rotateX(.24); }); A.play('bonk', { v: .3, rate: 1.4 }); v.jgT = .8; await gerak(.22, () => { }); const p1 = G.position.clone(), q1 = G.quaternion.clone(); bawa(v, ...P0.siap); const p2 = G.position.clone(), q2 = G.quaternion.clone(); v.jgT = 0; await gerak(.24, e => { bawa(v, ...P0.siap); G.position.lerpVectors(p1, p2, e); G.quaternion.slerpQuaternions(q1, q2, e); }); bawa(v, ...P0.siap);
    };
    let giliran = 0, n = 0; await wait(250); if (!o.sunyi) { bicara(a, 'Gila kamu!'); await wait(1000); bicara(b, 'Kamu yang gila!'); await wait(1450); }
    while (ha > 0 && hb > 0) {
      n++; if (giliran === 0) {
        tulis('Getok!', 'Ketuk pas penandanya di tengah hijau.'); await gerak(.26, e => bawa(a, ...mix(P0.siap, P0.angkat, e))); let t = 0; const q = await tepat(1.15 + Math.min(.8, n * .06), 1, () => { t += .016; bawa(a, P0.angkat[0].clone().add(V(0, Math.sin(t * 7) * .012, 0)), P0.angkat[1] + Math.sin(t * 5) * .06); }); if (q === 0) b.jgT = 1; await dor(a, b, q); b.jgT = 0; if (q > 0) { hb -= q > 1 ? 27 : 18; bb.set(hb); }
      } else {
        tulis('Nunduk!', 'Zoel siap-siap. Nunduk pas di hijau.'); ga.set(0); await gerak(.24, e => bawa(b, ...mix(P0.siap, P0.angkat, e))); await wait(200 + R() * 700); let nun = 0; const q = await tepat(1.05 + Math.min(.7, n * .05), 0, v => { bawa(b, P0.angkat[0], P0.angkat[1] + Math.max(0, v - .1) * .35); }); if (q > 0) { a.jgT = 1; nun = 1; } await dor(b, a, nun ? 0 : 1); a.jgT = 0; if (!nun) { ha -= 17; ba.set(ha); }
      } giliran ^= 1; g.shot.goyang = 0;
    }
    const menang = hb <= 0 ? 1 : 0; g.cheat = null; tamat = 1; klik = null; U.miniClose(); lepas(a); lepas(b); G.visible = true; G.position.set(X - .5, .135, 2.25); G.rotation.set(PI / 2, 0, .7); A.play('win', { v: .5 }); a.leanT = b.leanT = 1.6; for (const [k] of PENONTON) npcs[k].play('clap'); await wait(900); a.leanT = b.leanT = 0; g.shot.goyang = 0;
    if (!o.lanjut) beres(); return menang;
    function beres() { g.mode = null; G.visible = false; a.jgT = b.jgT = 0; if (npcs.bram?.vis0 !== undefined) { npcs.bram.visible = npcs.bram.vis0 && g.W.level === 5; delete npcs.bram.vis0; } for (const [k, p, y, s, at, lk, , si] of simp) { const n = npcs[k]; n.lock = lk; n.look = null; n.at = at; if (n.visible) g.place(n, g.kursi(5)); } [b.at, b.lock] = kun; g.place(b, g.kursi(5)); }
  };
}
// two people, one full jug: three pulls on the beat, then over it goes
export function pasang(g, C) {
  const { U, A, npcs } = g, { wait } = U, gerak = (t, f) => new Promise(r => tween(t, f, r));
  return async function main() {
    const a = g.me, b = npcs.dimas, D = g.P.disp, J = buatGalon(1), dx = D.position.x, dz = D.position.z; g.scene.add(J); const ta = (n, x, z, y) => { n.path = null; if (n.sitT) g.stand(n); n.sit = n.sitT = 0; n.moveSit = false; n.pos.set(x, 0, z); n.yaw = n.homeYaw = y; n.lock = n !== a; }; let y = .235, n = 0, sum = 0;
    await U.fade('', async () => { D.isi(-1); ta(a, dx + .52, dz - .46, -PI / 2 - .2); ta(b, dx - .40, dz - .62, .5); J.position.set(dx + .06, y, dz - .56); g.setShot(V(dx + 1.35, 1.42, dz - 2.35), V(dx + .05, .86, dz - .35), g.portrait ? 48 : 36, { cut: 1 }); a.jgT = b.jgT = .75; }, 250);
    const pegang = () => { for (const [k, s] of [[a, 1], [b, -1]]) { k.hk = 26; k.hw = 24; k.root.updateMatrixWorld(); const L = V(J.position.x + .10 * s, J.position.y - .10, J.position.z - .05), Q = V(J.position.x + .02 * s, J.position.y + .10, J.position.z - .10); k.handT.L = k.root.worldToLocal(s > 0 ? L.clone() : Q.clone()); k.handT.R = k.root.worldToLocal(s > 0 ? Q.clone() : L.clone()); k.gripT.L = k.gripT.R = .5; } }; pegang(); g.mode = { langkah: () => pegang(), tombol: null };
    const ga = U.gauge(.40, .60); let klik = null; U.mini('Angkat bareng', 'Ketuk pas di hijau, tiga kali.', ga, U.el('div', { style: 'height:12px' }), U.tapBtn('Angkat!', () => { const f = klik; klik = null; f?.(); })); const hit = ['Satu!', 'Dua!', 'Tiga!'];
    while (n < 3) { const q = await new Promise(r => { let v = 0, d = 1; const beres = e => { stop(); klik = null; r(e); }; klik = () => { const e = Math.abs(v - .5); beres(e < .05 ? 2 : e < .12 ? 1 : 0); }; g.cheat = () => beres(2); const stop = U.loop(dt => { v += d * (1.0 + n * .22) * dt; if (v > 1) { v = 1; d = -1; } if (v < 0) { v = 0; d = 1; } ga.set(v); }); }); if (q) { A.speak(n % 2 ? 'dimas' : g.S.char, hit[n], n % 2 ? b : a, { lepas: 1 }); n++; sum += q; const y0 = y; y = [.55, .95, 1.42][n - 1]; a.jgT = b.jgT = [.35, 0, 0][n - 1]; A.play('grunt', { v: .5 }); await gerak(.34, e => { J.position.y = y0 + (y - y0) * e * (2 - e); }); } else { A.speak('dimas', 'Eh, eh, berat!', b, { lepas: 1 }); A.play('no'); const y0 = y; await gerak(.24, e => { J.position.y = y0 - .05 * Math.sin(e * PI); }); } }
    g.cheat = null; U.miniClose(); await gerak(.5, e => { J.position.set(dx + .06 * (1 - e), 1.42 + .16 * Math.sin(e * PI) - .215 * e, dz - .56 * (1 - e)); J.rotation.x = -PI * e; }); A.play('bonk', { v: .5, rate: .7 }); g.mode = null; J.visible = false; g.scene.remove(J); D.isi(1); for (const k of [a, b]) { k.handT.L = k.handT.R = null; k.hk = k.hw = 0; k.gripT.L = k.gripT.R = .25; k.jgT = 0; } A.play('glek', { v: .8 }); D.gelembung = 2.2; await wait(1400); return sum;
  };
}
// thirsty, hand on the tap, and nothing comes out
export function minum(g, C) {
  const { A } = g, { wait } = g.U;
  return async () => {
    const m = g.me, D = g.P.disp, x = D.position.x + .10, z = D.position.z - .70; m.path = null; if (m.sitT) g.stand(m); await wait(60); const p0 = m.pos.clone(), y0 = m.yaw, d = ((0 - y0 + PI) % (2 * PI) + 2 * PI) % (2 * PI) - PI; g.setShot(V(x + (g.portrait ? 1.30 : 1.45), 1.52, z - (g.portrait ? 1.15 : .95)), V(x - .02, g.portrait ? 1.06 : 1.10, z + .36), g.portrait ? 42 : 34, { dof: .35, focus: V(x, 1.1, z + .3), pf: 1 });
    await new Promise(r => tween(.45, e => { m.pos.set(p0.x + (x - p0.x) * e, 0, p0.z + (z - p0.z) * e); m.yaw = y0 + d * e; }, r)); m.leanT = .7; m.hk = 12; m.look = V(D.position.x, .85, D.position.z - .2); m.root.updateMatrixWorld(); const t = m.root.worldToLocal(V(D.position.x + .055, .825, D.position.z - .235)); m.handT.R = t; m.gripT.R = .35; await wait(520); for (let i = 0; i < 3; i++) { t.z += .022; A.play('click', { v: .7, rate: .8 + i * .1 }); await wait(230); t.z -= .022; await wait(240); } D.gelembung = .5; A.play('glek', { v: .25, rate: 1.5 }); await wait(500); m.handT.R = null; m.gripT.R = .25; m.leanT = 0; m.hk = 0; m.look = null;
  };
}
