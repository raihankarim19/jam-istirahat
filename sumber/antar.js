// Lunch by scooter. The soup is in a plastic bag, so corners, speed bumps and sudden stops all cost something.
import * as T from 'three';
import { mat } from './props.js';
const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), PI = Math.PI, clamp = (v, a, b) => Math.min(b, Math.max(a, v));
// free play: who ordered, where they wait, what they say (full bag, half a bag)
export const AL = {
  joko: ['Wah, sotonya dateng! Taruh di pos ya.', 'Lho, kuahnya tinggal kenangan. Nggak apa-apa, tetep saya makan kok.'],
  salim: ['Alhamdulillah, masih panas. Hati-hati ya baliknya.', 'Kuahnya udah nyampe duluan di jalan ya. Nggak apa-apa.'],
  kevin: ['Makasih, Kak! Wah, es tehnya masih penuh.', 'Kak... ini es teh apa es doang?'],
  sinta: ['Punyaku ya? Makasih, Kak. Rapi banget bungkusnya.', 'Eh, plastiknya basah. Ya udah deh, sini.'],
  me: ['Pesanan!', 'Permisi, permisi.', 'Aduh, polisi tidur!', 'Pelan, pelan. Kuahnya, kuahnya.']
};
const TUJU = { joko: [-3.25, 42.6, -PI / 2, 'Pos satpam', 'Soto ayam'], salim: [-33.2, 2.2, PI / 2, 'Masjid Nurul Iman', 'Soto babat'], kevin: [-12.0, -32.6, 0, 'Lapangan', 'Es teh lima'], sinta: [11.6, 21.6, -PI / 2, 'Laswon', 'Nasi rames'] };
export function antar(g, C, kit) {
  const { S, U, A, W, npcs } = g, { el, $, wait } = U, me = () => g.me; let hud = null, isi = 100, tutur = 0, ring = null, mati = null, batalB = null;
  const suara = (i, t = 5) => { const n = performance.now(); if (n - tutur < t * 1000) return; tutur = n; A.speak(S.char, AL.me[i], me(), { v: .9, lepas: 1 }); };
  // ------------------------------------------------ the bag of soup
  const segar = () => { if (!hud) return; const b = hud.querySelector('.zb i'); b.style.width = isi + '%'; b.style.background = isi > 70 ? '#f0b64a' : isi > 40 ? '#e08a3a' : '#d5432c'; hud.querySelector('.zn').textContent = isi > 85 ? 'Kuahnya masih penuh' : isi > 60 ? 'Tumpah dikit' : isi > 30 ? 'Tinggal setengah' : 'Tinggal mi-nya'; };
  const kuah = {
    mulai(judul, sisa) { isi = 100; hud?.remove(); hud = el('div', { id: 'antar' }, el('div', { className: 'za' }, el('div', { className: 'zt' }, el('b', { textContent: judul || 'Antar pesanan' }), el('span', { textContent: sisa || '' })), el('div', { className: 'zb' }, el('i')), el('div', { className: 'zn' }))); document.body.append(hud); document.body.classList.add('antar'); $('hud').hidden = false; const Mt = g.motor; Mt.kotak = true; Mt.guncang = (e, jenis) => { const h = e * (jenis === 'polisi' ? 24 : jenis === 'tabrak' ? 32 : 58); if (h < .001) return; isi = Math.max(0, isi - h); if (jenis !== 'halus' && h > 3) { A.play(h > 9 ? 'tumpah' : 'kuah', { v: .6 }); U.toast(h > 9 ? 'Kuahnya tumpah' : 'Kuahnya goyang'); if (jenis === 'polisi') suara(2); else suara(3); } segar(); }; Mt.kata = k => { if (k === 'orang') suara(1); }; segar(); },
    teks(j, s) { if (hud) { hud.querySelector('.zt b').textContent = j; hud.querySelector('.zt span').textContent = s || ''; } },
    isi: () => isi, sela(v) { if (hud) hud.hidden = v; $('hud').hidden = v; },
    selesai() { hud?.remove(); hud = null; $('hud').hidden = true; document.body.classList.remove('antar'); if (g.motor) { g.motor.guncang = null; g.motor.kata = null; g.motor.kotak = false; } return isi; }
  };
  // a bright ring on the ground where to stop
  const tanda = (x, z) => { if (!ring) { ring = new T.Group(); const m = new T.MeshBasicMaterial({ color: '#f5b733', transparent: true, opacity: .75, depthWrite: false, side: T.DoubleSide }), a = new T.Mesh(new T.RingGeometry(1.55, 1.78, 56), m), b = new T.Mesh(new T.CylinderGeometry(1.66, 1.66, 1.5, 48, 1, true), new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending, vertexShader: 'varying float h;void main(){h=uv.y;gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}', fragmentShader: 'varying float h;void main(){gl_FragColor=vec4(vec3(1.,.70,.18)*.42*pow(1.-h,2.),1.);}' })); a.rotation.x = -PI / 2; a.position.y = .022; b.position.y = .76; ring.add(a, b); ring.name = 'glow'; g.scene.add(ring); } ring.visible = x != null; if (x != null) ring.position.set(x, 0, z); };
  // ride there, stop inside the ring
  const sampai = (x, z, r = 2.3) => new Promise((ok, gagal) => { g.tujuan = V(x, 1.3, z); if (!g.lagiMain) g.cabut = () => { sudah = 1; kuah.selesai(); gagal(Object.assign(new Error('batal'), { batal: 1 })); }; else g.lagiMain.batal = () => { batalB?.(); }; tanda(x, z); const Mt = g.motor; let sudah = 0; mati = () => { sudah = 1; ok(false); }; g.cheat = () => { Mt.taruh(x, z, Mt.q.yaw); }; U.loop(() => { if (sudah) return false; ring.scale.setScalar(1 + .04 * Math.sin(performance.now() / 240)); const d = Math.hypot(Mt.q.x - x, Mt.q.z - z); if (Mt.on && d < r) { g.busy(true); if (Math.abs(Mt.v) < .25) { sudah = 1; ok(true); return false; } } }); }).finally(() => { mati = null; g.cabut = null; g.cheat = null; g.tujuan = null; tanda(); });
  // ------------------------------------------------ free play: four orders
  const bebas = async () => {
    A.olahraga?.(); await g.loadL1(); const Mt = g.motor, L = ['joko', 'sinta', 'salim', 'kevin'], lama = {}; let batal = false; await g.ride(1, 'Kantin Empang', [14.5, -28.6], -PI / 2); for (const k of L) { const a = npcs[k]; lama[k] = [a.lvl, a.off, a.visible, a.at, a.pos.clone(), a.yaw, a.pose]; const [x, z, y] = TUJU[k]; C.muncul(k, x, z, y, 1); a.pose = null; a.script = true; } Mt.taruh(13.2, -27.2, -PI / 2); await Mt.naik(1); Mt.kunci = 1; const t0 = performance.now(), keluar = el('button', { className: 'zx', id: 'udah', textContent: 'Udahan', on: { click: () => batalB() } }); batalB = () => { batal = true; mati?.(); }; document.body.append(keluar); kuah.mulai('Antar pesanan', `1 dari ${L.length}`); g.busy(false);
    try {
      const st = { joko: [-5.3, 42.6], sinta: [8.6, 21.6], salim: [-30.3, 2.2], kevin: [-12, -30.0] }; for (let i = 0; i < L.length && !batal; i++) { const k = L[i], [, , , tempat, apa] = TUJU[k]; kuah.teks(`${apa}: ${tempat}`, `${i + 1} dari ${L.length}`); if (!await sampai(...st[k])) break; kuah.sela(true); const a = npcs[k]; a.script = false; g.face(a, me().pos, 1); a.homeYaw = a.yaw; g.talkShot(a); if (!i) suara(0, 0); await wait(350); a.gesture?.('yes'); await kit.say(k, AL[k][isi > 55 ? 0 : 1]); U.dlgClose(); g.endShot(); A.play('ok', { v: .5 }); kuah.sela(false); a.script = true; g.busy(false); }
      if (batal) { kuah.selesai(); return null; } const w = (performance.now() - t0) / 1000, k = Math.round(kuah.selesai()); if (k >= 70) g.ach('kuah'); g.stat('gaul', 6); g.busy(true); await new Promise(r => { g.cheat = r; U.mini('Semua pesanan sampai', `Kuah yang selamat ${k} persen, waktunya ${w >= 60 ? Math.floor(w / 60) + ' menit ' : ''}${Math.floor(w % 60)} detik.`, U.tapBtn('Sip', r)); }); g.cheat = null; U.miniClose(); return k;
    } finally { keluar.remove(); kuah.selesai(); Mt.kunci = 0; for (const k of L) { const a = npcs[k], q = lama[k]; [a.lvl, a.off, a.visible, a.at] = q; a.pos.copy(q[4]); a.yaw = a.homeYaw = q[5]; a.pose = q[6]; a.script = a.lock = false; a.visible = (a.lvl || a.info.lv || 5) === W.level && !a.off; } g.busy(false); }
  };
  return { kuah, sampai, bebas, tanda };
}
