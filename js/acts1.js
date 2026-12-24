// Everything you can do on the ground floor and in the forecourt.
import * as T from 'three';
import { NPC, CHAT } from './data.js';
import { P1, liftDoor } from './props1.js';
const BARANG = [['Es kopi susu', 12, 'es', 'Yang biasa dibeli Tasya.'], ['Nasi kepal ayam', 9, 'nasi', 'Masih hangat.'], ['Roti sobek cokelat', 8, 'roti', 'Baru datang tadi.'], ['Keripik singkong pedas', 10, 'kripik', 'Yang level tiga habis.'], ['Air mineral', 5, 'air', 'Dingin.']];
export function makeActs1(g, up) {
  const { S, V, W, P, Pr, A, U, npcs } = g, { $, el, wait } = U, PI = Math.PI, me = () => g.me, rnd = a => a[Math.random() * a.length | 0], say = g.say, { wrap, spot, reach, step, tell, ask, chat } = up, rp = n => n ? 'Rp' + n + '.000' : 'Rp0';
  if (S.duit == null) S.duit = 50; S.cart = S.cart || []; let tapMiss = 0;
  const inside = () => me().pos.x > -9.6; // lobby side of the gates
  // ------------------------------------------------ access card
  const tapCard = i => wrap(async () => {
    const z = P1.lanes[i], lob = inside(), s = lob ? 1 : -1, x = -9.6 + s * .92; await spot(x, z + .02, -s * PI / 2, .4); g.setShot(V(x + s * 1.35, 1.52, z + .95), V(-9.6 + s * .35, 1.0, z - .35), 40, { dof: .5, focus: V(-9.6 + s * .4, 1, z - .57) }); await wait(420);
    const pad = V(-9.6 + s * .40, 1.03, z - .575), ok = Math.random() > (S.ach.tap ? .1 : .34) || tapMiss; reach('R', pad); await wait(420);
    if (!ok) { tapMiss = 1; A.play('deny'); await wait(250); me().handT.R = null; await say('me', rnd(['Merah. Kebalik kayaknya.', 'Eh, salah kartu. Ini kartu kereta.'])); reach('R', pad); await wait(420); }
    A.play('gate'); P1.gate(i, 1); await wait(300); me().handT.R = null; if (!tapMiss) g.ach('tap'); tapMiss = 0; await wait(250); const m = me(), a = m.pos.clone(), b = V(-9.6 - s * 1.35, 0, z); m.speed = 1.35; await new Promise(r => Pr.tween(1.55, (e, t) => { m.pos.lerpVectors(a, b, t); m.speed = 1.4; }, r)); m.speed = 0; P1.gate(i, 0); if (s < 0) { if (npcs.joko.pos.distanceTo(m.pos) < 4) npcs.joko.play('yes', { mask: 'head' }); g.ev('tap'); }
  })();
  // ------------------------------------------------ lift
  const lift = wrap(async () => {
    await spot(-13.2, -7.75, 0, .5); g.setShot(V(-14.6, 1.6, -9.9), V(-13.2, 1.25, -6.7), 46); reach('R', V(-12.38, 1.18, -6.75)); await wait(380); A.play('click'); me().handT.R = null; await wait(300);
    A.play('lift'); await new Promise(r => Pr.tween(.9, e => liftDoor(e), r)); const m = me(), a = m.pos.clone(); await new Promise(r => Pr.tween(1.1, (e, t) => { m.pos.lerpVectors(a, V(-13.2, 0, -5.7), t); m.speed = 1.2; }, r)); m.speed = 0; Pr.tween(.8, e => liftDoor(1 - e)); await wait(350);
    await g.ride(5, 'Lantai 5');
  });
  // ------------------------------------------------ minimarket
  const shelf = wrap(async () => {
    const m = me(); g.setShot(m.pos.clone().add(V(-1.4, 1.75, 1.9)), m.pos.clone().add(V(.5, 1.05, -1.1)), 46); m.play('ponder', { mask: 'up' });
    await new Promise(done => { const L = el('div', { className: 'shop' }), sum = () => S.cart.reduce((a, i) => a + BARANG[i][1], 0), dr = () => { L.replaceChildren(...BARANG.map((b, i) => el('button', { className: 'btn', html: `<b>${b[0]}</b><span>${rp(b[1])}${S.cart.filter(x => x === i).length ? ' &times; ' + S.cart.filter(x => x === i).length : ''}</span>`, on: { click: () => { if (S.cart.length >= 5) { U.miniSub('Udah lima, nanti susah bawanya.'); return; } S.cart.push(i); A.play('pick', { v: .6 }); U.miniSub(b[3]); dr(); } } }))); foot.textContent = `Keranjang ${rp(sum())}. Saldo ${rp(S.duit)}.`; }, foot = el('p', {}); U.mini('Pojok 24', step() === 'eskopi' ? 'Es kopi susu satu buat Pak Ujang. Bayarnya di kasir.' : 'Mau ambil apa?', L, foot, el('div', { className: 'row' }, el('button', { className: 'btn', textContent: 'Kosongkan', on: { click: () => { S.cart = []; dr(); } } }), el('button', { className: 'btn p', textContent: 'Selesai', on: { click: () => done() } }))); dr(); });
    U.miniClose(); if (S.cart.length) U.toast(`${S.cart.length} barang, bayar di kasir`, 'Keranjang:');
  });
  const scan = total => new Promise(done => { // line the wandering phone camera up with the QR code
    const c = el('canvas', { width: 520, height: 300, className: 'wide' }), x = c.getContext('2d'); let t = Math.random() * 6, on = 1, miss = 0; const pos = () => [Math.sin(t * 1.9) * 120 + Math.sin(t * 3.7) * 34, Math.cos(t * 2.3) * 52]; const hit = () => { const [a, b] = pos(), ok = Math.abs(a) < 46 && Math.abs(b) < 40; if (ok) { on = 0; A.play('scan'); U.miniSub('Berhasil.'); setTimeout(() => done(miss), 700); } else { miss++; A.play('no'); U.miniSub(rnd(['Miring. Coba lagi.', 'Ketutup jempol.', 'Goyang, belum kebaca.'])); } };
    U.mini(`Bayar ${rp(total)}`, 'Ketuk waktu kode QR-nya masuk ke kotak.', c, U.tapBtn('Pindai', () => on && hit()));
    U.loop(dt => { if (!c.isConnected) return false; if (on) t += dt; const [a, b] = pos(); x.fillStyle = '#20313a'; x.fillRect(0, 0, 520, 300); x.save(); x.translate(260 + a, 150 + b); x.rotate(Math.sin(t) * .08); x.fillStyle = '#c8201f'; x.fillRect(-72, -104, 144, 24); x.fillStyle = '#fff'; x.fillRect(-72, -80, 144, 170); P1.qr(x, -54, -66, 108); x.restore(); const ok = Math.abs(a) < 46 && Math.abs(b) < 40; x.strokeStyle = ok ? '#2fe08a' : '#fff'; x.lineWidth = 7; for (const [p, q] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { x.beginPath(); x.moveTo(260 + p * 98, 150 + q * 98 - q * 34); x.lineTo(260 + p * 98, 150 + q * 98); x.lineTo(260 + p * 98 - p * 34, 150 + q * 98); x.stroke(); } if (!on) return false; });
  });
  const cashier = wrap(async () => {
    const n = 'sinta', a = npcs[n]; await spot(16.6, 23.85, 0, .4); a.look = me().head(V()); g.talkShot(a); if (!S.cart.length) { await chat(n); await say('me', 'Lihat-lihat dulu ya, Mbak.'); return; }
    const sum = S.cart.reduce((q, i) => q + BARANG[i][1], 0); await ask(n, `Totalnya ${rp(sum)}, Kak. Ada kartu member?`, [['Nggak ada. Pakai QR ya', 'Boleh. Scan yang di sini.'], ['Ada, tapi ketinggalan', 'Sebut nomor HP juga bisa. Nggak usah? Oke. Scan di sini ya.']]); if (sum > S.duit) { A.play('deny'); await say(n, `Saldonya kurang ${rp(sum - S.duit)}, Kak. ATM-nya di lobi ya, dekat pilar.`); S.cart = []; return; }
    U.dlgClose(); g.setShot(V(17.45, 1.42, 23.65), V(16.7, 1.05, 24.65), 40); me().play('phone', { mask: 'up', len: 30, loop: true }); await scan(sum); me().stopPlay(); U.miniClose(); S.duit -= sum; const c = S.cart; S.cart = []; A.play('coin', { v: .5 }); g.talkShot(a); let es = 0, en = 0, k = 0; for (const i of c) { const id = BARANG[i][2]; if (id === 'es') es++; else if (id === 'air') en += 5; else k += id === 'nasi' ? 14 : 8; }
    if (es) { P1.es.visible = true; g.hold(P1.es, 'R'); P1.es.userData.oy = -.06; me().handT.R = V(-.16, 1.10, .33); me().keepHand = true; S.inv.es = es; } if (k) g.stat('kenyang', k); if (en) g.stat('energi', en); await say(n, es && step() === 'eskopi' ? 'Ini es kopinya. Tutupnya agak longgar, dipegang tegak ya, Kak.' : 'Makasih, Kak. Struknya mau dibawa?'); if (es) { me().handT.R = V(-.16, 1.10, .33); if (step() === 'eskopi') g.ev('eskopi'); }
  });
  const minumEs = wrap(async () => { const m = me(); g.setShot(m.head(V()).add(V(Math.sin(m.yaw) * 1.2 + .3, 0, Math.cos(m.yaw) * 1.2)), m.head(V()).add(V(0, -.1, 0)), 36, { dof: 1, focus: m.head(V()) }); await wait(300); for (let i = 0; i < 3; i++) { up.mouth(m); await wait(420); A.play('sip'); await wait(420); } m.keepHand = false; g.hold(null, 'R'); P1.es.visible = false; delete S.inv.es; g.stat('energi', 16); await say('me', rnd(['Seger.', 'Es batunya banyak banget.'])); });
  // ------------------------------------------------ pentol
  const pentol = wrap(async () => {
    const n = 'udin', a = npcs[n]; await spot(11.0, 10.95, 0, .4); a.look = me().head(V()); g.talkShot(a); const r = await ask(n, rnd(CHAT.udin).t, [[`Satu tusuk ya, Mang. ${rp(5)}`, null], ['Nanti dulu, Mang', 'Siap. Saya di sini sampai jam tiga.']]); if (r) return; if (S.duit < 5) { A.play('deny'); await say(n, 'Kurang dikit, Kak. Di lobi ada ATM kok, saya tungguin.'); return; }
    U.dlgClose(); S.duit -= 5; A.play('coin'); P1.balls.forEach(b => b.forEach(m => m.visible = false)); P1.sk.visible = true; g.hold(P1.sk, 'R'); me().handT.R = V(-.10, 1.18, .42); me().keepHand = true; g.setShot(V(11.9, 1.62, 10.45), V(10.95, 1.14, 11.7), 42); await wait(350); let c = 0;
    const q = await U.rings('Tusuk pentol', 'Ketuk pas lingkarannya nyentuh garis.', 5, 'Tusuk', async h => { A.play('skewer'); if (h) { P1.balls[4 - c]?.forEach(m => m.visible = true); c++; P.emit(2, V(10.9, 1.25, 12.0), 2, .1); } await wait(120); }, 1.18); U.miniClose(); g.talkShot(a); if (q >= 5) g.ach('pentol'); await say(n, q >= 5 ? 'Wih, kena semua. Sering jajan di sini ya?' : q >= 3 ? 'Nih, saya tambahin satu yang jatuh tadi.' : 'Licin ya, Kak. Sini, saya bantuin.');
    U.dlgClose(); const m = me(); g.setShot(m.head(V()).add(V(-.45, .02, -1.25)), m.head(V()).add(V(0, -.08, 0)), 36, { dof: 1, focus: m.head(V()) }); m.yaw = PI; for (let i = 0; i < Math.max(1, c); i++) { up.mouth(m); await wait(340); A.play('crunch' + (i % 4), { v: .25, rate: .7 }); const b = P1.balls.find(b => b[0].visible); b?.forEach(o => o.visible = false); m.chew = true; m.handT.R = V(-.14, 1.08, .34); await wait(460); } m.chew = false; m.keepHand = false; g.hold(null, 'R'); P1.sk.visible = false; g.stat('kenyang', 5 + c * 3); g.stat('gaul', 3);
  });
  // ------------------------------------------------ small things
  const atm = wrap(async () => { await spot(7.72, .75, PI / 2, .4); g.setShot(V(6.9, 1.75, -.25), V(8.4, 1.15, .8), 42); reach('R', V(8.4, 1.05, .75)); await wait(400); A.play('beep'); const r = await say('me', `Di dompet tinggal ${rp(S.duit)}.`, { ch: ['Tarik Rp50.000', 'Tarik Rp100.000', 'Cek saldo saja'] }); U.dlgClose(); if (r === 2) { A.play('beep'); await say('me', 'Masih cukup sampai gajian. Cukup-cukupin.'); return; } if ((S.atm || 0) >= 3) { A.play('deny'); await say('me', 'Udah tiga kali hari ini. Jangan lagi deh.'); return; } S.atm = (S.atm || 0) + 1; A.play('atm'); await wait(1500); A.play('coin'); S.duit += r ? 100 : 50; me().handT.R = null; U.toast(rp(S.duit), 'Dompet:'); });
  const buku = wrap(async () => { await spot(-3.9, -7.1, PI, .4); g.setShot(V(-2.4, 1.6, -6.2), V(-3.9, .9, -7.9), 42); await wait(300); const L = ['Novel yang belum selesai kubaca', 'Buku resep punya Ibu', 'Buku latihan TOEFL']; const r = await say('me', 'Bukunya boleh ditaruh di sini, nanti ada yang ambil.', { ch: L }); reach('R', V(-3.9, 1.12, -7.8)); await wait(380); A.play('paper'); A.play('thud', { v: .4, delay: .1 }); await wait(400); me().handT.R = null; g.ach('buku'); g.stat('wibawa', S.buku ? 1 : 6); S.buku = 1; await say('me', ['Kalau ada yang baca, kasih tahu endingnya ya.', 'Halaman tengahnya kena minyak dikit.', 'Masih bersih, jarang dibuka.'][r] || 'Beres.'); });
  const relief = wrap(async () => { await spot(-5.4, 3.0, -PI / 2, .5); g.setShot(V(-3.2, 1.8, 4.4), V(-9, 1.45, .2), 50); await wait(900); await say('me', rnd(['Baru sadar ini gunung semua, dari ujung ke ujung.', 'Kena cahaya sore bagus banget dindingnya.'])); });
  const cafe = wrap(async () => { await spot(-5.2, -9.95, PI, .4); g.setShot(V(-3.6, 1.7, -8.1), V(-5.0, 1.5, -11.4), 46); await wait(400); await say('me', 'Lagi tutup. Ada tulisannya, istirahat, balik jam satu.'); });
  const emas = wrap(async () => { await spot(3.4, -9.55, PI, .4); g.setShot(V(1.9, 1.6, -7.9), V(3.4, 1.35, -11.6), 46); await wait(400); await say('me', 'Ibu pernah nitip tanya harga yang satu gram. Lupa terus.'); });
  const papan = wrap(async () => { await spot(-15.9, -8.8, -PI / 2, .4); g.fitShot(V(-17.19, 1.6, -8.8), V(1, 0, 0), 1.5, 1.5, { fov: 40, max: 3.4 }); await wait(500); await say('me', 'Lantai 5, Pengembangan Usaha. Iya, bener.'); });
  // ------------------------------------------------ people
  const talk = n => wrap(async () => {
    const a = npcs[n], m = me(), st = step(); a.lock = true; const pth = a.path; a.path = null; if (!m.sitT) g.face(m, a.pos, 1); a.look = m.head(V()); m.look = a.head(V()); if (!a.sitT && n !== 'tamu3') up.turnTo(a, m.pos); const ps = a.pose; a.pose = null; g.talkShot(a); await wait(200); a.smileT = .5;
    try {
      if (n === 'rudi' && st === 'paket') { await ask(n, 'Atas nama Bu Lestari ya? Kakak yang dari lantai lima?', [['Iya, Mas', 'Ini, Kak. Hati-hati, tulisannya pecah belah.'], ['Cepet banget, Mas', 'Yang mesen nelepon terus. Katanya ada yang mau pensiun.']]); P1.pkt.visible = true; g.hold(P1.pkt, 'L'); P1.pkt.userData.oy = -.10; m.handT.L = V(.17, 1.02, .30); m.keepL = true; S.inv.pkt = 1; A.play('pick'); await tell(n, '~ya Salam ya buat bapaknya.'); g.stat('gaul', 4); g.ev('paket'); return; }
      if (n === 'maya' && st === 'paket') { await tell(n, 'Paket ya? Abangnya nunggu di halaman, yang pakai jaket hijau.'); return; }
      await chat(n);
    } finally { a.lock = false; a.talking = false; a.look = null; a.pose = ps; m.look = null; if (pth) g.go(a, pth, .95); }
  })();
  // ------------------------------------------------ what is near me
  const items = () => {
    const m = me(), L = [], p = m.pos, st = step(); if (m.moveSit) return L; const add = (id, q, l, i, f, n, r = 1.2, pr = 0) => L.push({ id, p: q, l, i, f, n: n || l, r, pr });
    if (m.sitT) { add('up', [p.x, m.seatObj.h + .7, p.z], 'Berdiri', 'walk', () => g.stand(m), 'Berdiri', 9); return L; }
    P1.lanes.forEach((z, i) => { const s = p.x > -9.6 ? 1 : -1; if (!P1.want[i]) add('tp' + i, [-9.6 + s * .8, 1.05, z], 'Tap kartu', 'card', () => tapCard(i), 'Tempel kartu akses', 1.15, st === 'tap' ? .4 : 0); });
    add('lf', [-13.2, 1.3, -7.0], 'Lift', 'door', lift, 'Naik ke lantai 5', 1.35, .1); add('dr', [-16.6, 1.6, -8.8], 'Direktori', 'eye', papan, 'Lihat direktori', 1.2);
    for (const [x, z] of [[15.9, 22.7], [17.9, 22.7], [14.8, 18.9], [16.9, 18.9], [19.1, 18.9], [20.7, 21.6], [16.9, 20.8], [15.0, 20.8]]) add('sh' + x + z, [x, 1.2, z], 'Ambil', 'bag', shelf, 'Ambil barang', 1.15, st === 'eskopi' && !S.cart.length ? .3 : 0);
    add('ks', [16.6, 1.2, 24.3], 'Kasir', 'coin', cashier, S.cart.length ? 'Bayar di kasir' : 'Ngobrol dengan kasir', 1.25, S.cart.length ? .5 : 0); add('pt', [11.0, 1.2, 11.6], 'Pentol', 'food', pentol, 'Beli pentol', 1.35, .2);
    add('at', [8.4, 1.2, .75], 'ATM', 'coin', atm, 'Tarik tunai', 1.2); add('bk', [-3.9, 1.1, -7.75], 'Buku', 'book', buku, 'Sumbang buku', 1.15); add('rl', [-6.2, 1.5, 3.0], 'Relief', 'eye', relief, 'Lihat relief', 1.3, -.3); add('kf', [-5.2, 1.2, -10.7], 'Kedai', 'cup', cafe, 'Lihat kedai kopi', 1.2); add('em', [3.4, 1.2, -10.2], 'Galeri', 'eye', emas, 'Lihat galeri emas', 1.2);
    for (const k in npcs) { const a = npcs[k]; if (a.info.lv !== 1 || a.lock || k === 'sinta' || k === 'udin') continue; add('n_' + k, [a.pos.x, a.sit > .5 ? 1.35 : a.h, a.pos.z], 'Ngobrol', 'chat', () => talk(k), 'Ngobrol sama ' + NPC[k].name, k === 'maya' ? 2.0 : 1.5, .25); }
    if (S.inv.es && step() !== 'antar2' && step() !== 'paket' && step() !== 'paket2') { const s = g.nearSeat(.95); if (!s) add('ms', [p.x + Math.sin(m.yaw) * .6, 1.3, p.z + Math.cos(m.yaw) * .6], 'Minum', 'cup', minumEs, 'Minum es kopi', 1, -.6); }
    if (!m.path) { const s = g.nearSeat(.95); if (s) add('st' + W.seats.indexOf(s.s), [s.s.x, s.s.h + .35, s.s.z], 'Duduk', 'seat', () => g.sitAt(m, s.s), 'Duduk', 1, -.18); } return L;
  };
  // visitors who wander about
  const WAY = [[-2.6, -3.4], [1.2, -3.0], [3.0, -1.0], [-.6, 1.6], [-3.6, 3.2], [-4.4, -1.0], [-4.2, -6.4]]; let wi = 0, ww = 3, fo = 0;
  const tick = (dt, now) => { const t = npcs.tamu1, m = me(); if (t && !t.lock && !t.path) { ww -= dt; if (ww < 0) { ww = 3 + Math.random() * 6; wi = (wi + 1 + (Math.random() * 3 | 0)) % WAY.length; g.go(t, [WAY[wi]], .95); } } if (m.pos.z > 7.4) g.ach('turun'); fo -= dt; if (fo < 0) { fo = .09; if (m.pos.z > 2) for (let i = 0; i < 2; i++) { const a = Math.random() * 6.28; P.emit(2, V(Math.cos(a) * .5, 1.75 + Math.random() * .3, 25 + Math.sin(a) * .5), 1, .1); } } };
  return { items, tick, talk, lift, shelf, cashier, pentol, atm, buku, relief, tapCard };
}
