// Loading: a small first download that gets the game on screen, everything sharper and later comes in behind it.
import * as T from 'three';
import { MeshoptDecoder as D } from './meshopt_decoder.mjs';
import { F } from './isi.js'; // logical name -> [file, bytes]
export const small = matchMedia('(pointer: coarse)').matches; // phones: some pictures have a lighter version
export const nama = n => small && F[n + '@1k'] ? n + '@1k' : n, ada = n => !!F[n], alamat = n => 'a/' + F[n][0], ukuran = n => F[nama(n)]?.[1] || 0;
const seen = { got: 0, need: 0, cb: null, set: new Set() };
export const onProgress = f => { seen.cb = f; };
export const expect = L => { for (const n of L) if (!seen.set.has(n)) { seen.set.add(n); seen.need += ukuran(n); } };
const tick = (n, k) => { if (!seen.set.has(n)) return; seen.got += k; seen.cb && seen.cb(Math.min(1, seen.got / Math.max(1, seen.need))); };
const bawa = new Map(); // downloads already on their way or waiting to be used
async function grab(n, o) {
  const r = await fetch(alamat(nama(n)), o); if (r.status === 404) dispatchEvent(new Event('usang')); if (!r.ok) throw new Error(n + ' ' + r.status);
  if (!r.body || !seen.set.has(n)) { const b = new Uint8Array(await r.arrayBuffer()); tick(n, b.length); return b; }
  const rd = r.body.getReader(), parts = []; let k = 0; for (;;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); k += value.length; tick(n, value.length); }
  const out = new Uint8Array(k); let at = 0; for (const p of parts) { out.set(p, at); at += p.length; } return out;
}
const coba = async (n, o, again = 3) => { try { return await grab(n, o); } catch (e) { if (!again) throw e; await new Promise(r => setTimeout(r, 700 * (4 - again))); return coba(n, o, again - 1); } }; // shaky mobile signal: try again
export function bytes(n, o) { let p = bawa.get(n); if (p) { bawa.delete(n); return p; } return coba(n, o); }
// fetch ahead, one after the other, without getting in the way
export async function bekal(L) { for (const n of L) { if (!ada(n) || bawa.has(n)) continue; const p = coba(n, { priority: 'low' }, 1); p.catch(() => bawa.delete(n)); bawa.set(n, p); try { await p; } catch { } } }
export const gunzip = async b => new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
export const json = async n => { const b = await bytes(n); return JSON.parse(new TextDecoder().decode(b[0] === 31 && b[1] === 139 ? await gunzip(b) : b)); };
// geometry, people, movement: small streams put back into one plain buffer
export async function pack(n) {
  const [u] = await Promise.all([bytes(n).then(gunzip), D.ready]), dv = new DataView(u.buffer, u.byteOffset), ml = dv.getUint32(4, true), meta = JSON.parse(new TextDecoder().decode(u.subarray(8, 8 + ml))), base = 8 + (ml + 3 & ~3), buf = new ArrayBuffer(meta.size), out = new Uint8Array(buf);
  for (const [dst, cnt, st, kind, at, len, ...x] of meta.seg) {
    const src = u.subarray(base + at, base + at + len);
    if (kind === 0) out.set(src, dst);
    else if (kind === 1) { const sp = st + 3 & ~3; if (sp === st) D.decodeVertexBuffer(out.subarray(dst, dst + cnt * st), cnt, st, src); else { const t = new Uint8Array(cnt * sp); D.decodeVertexBuffer(t, cnt, sp, src); const a = new Uint16Array(t.buffer), b = new Uint16Array(buf, dst, cnt * st / 2), w = st / 2, p = sp / 2; for (let i = 0, k = 0; i < cnt; i++) for (let j = 0; j < w; j++) b[k++] = a[i * p + j]; } }
    else if (kind === 2) { const t = new Uint32Array(cnt); D.decodeIndexBuffer(new Uint8Array(t.buffer), cnt, 4, src); if (st === 2) new Uint16Array(buf, dst, cnt).set(t); else new Uint32Array(buf, dst, cnt).set(t); }
    else if (kind === 3) { const t = new Uint16Array(cnt * 2); D.decodeVertexBuffer(new Uint8Array(t.buffer), cnt, 4, src); const f = new Float32Array(buf, dst, cnt * 2), a = x[2] / 65535, b = x[3] / 65535; for (let i = 0; i < cnt * 2; i += 2) { f[i] = x[0] + t[i] * a; f[i + 1] = x[1] + t[i + 1] * b; } }
    else if (kind === 4) { const t = new Int16Array(cnt * 4), nb = x[0], fr = cnt / nb, q = new Int16Array(buf, dst, cnt * 4); D.decodeVertexBuffer(new Uint8Array(t.buffer), cnt, 8, src); for (let b = 0; b < nb; b++) for (let f = 0; f < fr; f++) { const s = (b * fr + f) * 4, d = (f * nb + b) * 4; q[d] = t[s]; q[d + 1] = t[s + 1]; q[d + 2] = t[s + 2]; q[d + 3] = t[s + 3]; } }
    else if (kind === 5) { const t = out.subarray(dst, dst + cnt * 4); D.decodeVertexBuffer(t, cnt, 4, src); for (let i = 0; i < t.length; i += 4) { const g = t[i], r = g + t[i + 1] - 128, b = g + t[i + 2] - 128; t[i] = r < 0 ? 0 : r > 255 ? 255 : r; t[i + 1] = g; t[i + 2] = b < 0 ? 0 : b > 255 ? 255 : b; } }
    else if (kind === 6) D.decodeVertexBuffer(out.subarray(dst, dst + cnt * st), cnt, st, src, 'OCTAHEDRAL');
  }
  return { meta, buf };
}
// ------------------------------------------------ pictures
const M = new Map(); // tiny versions, good enough for the first seconds
export async function mini(n) { const u = await bytes(n), ml = new DataView(u.buffer, u.byteOffset).getUint32(0, true), j = JSON.parse(new TextDecoder().decode(u.subarray(4, 4 + ml))); for (const k in j) M.set(k, u.slice(4 + ml + j[k][0], 4 + ml + j[k][0] + j[k][1])); }
const jenis = b => b[0] === 0x52 ? 'image/webp' : b[0] === 0xff ? 'image/jpeg' : b[0] === 0x89 ? 'image/png' : 'image/avif';
export async function gambar(b) {
  const f = new Blob([b], { type: jenis(b) }); try { return await createImageBitmap(f, { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }); } catch { }
  const u = URL.createObjectURL(f), i = new Image(); i.src = u; await i.decode(); URL.revokeObjectURL(u); return i;
}
// pictures that belong to one storey only. On a phone they go soft again while you are elsewhere, so memory stays small
const LT = {}; for (const [lv, s] of [[[5], 'lm_day lm_lamp t_art t_rug t_terr t_velv t_wood n_velv n_wood'], [[5, 2], 'city_siang city_sore city_malam t_decal t_blue t_ceil t_fab t_granite t_hias t_stone n_ceil n_fab'], [[2], 'lm2_day lm2_lamp'], [[1], 'lm1_day lm1_lamp lmL_day lmL_lamp langit_siang langit_sore langit_malam kota_siang kota_sore kota_malam t_luar t_decal1 t_lobby t_desk t_goods t_granm t_marb t_relief n_relief t_walnuto t_acr n_acr t_batu n_batu t_dek n_dek t_emasp n_emasp t_gent n_gent t_gentg t_kaca n_kaca t_kulit n_kulit t_marbl t_stonew t_blok t_asph t_pave t_grass t_kawat t_pagar t_mpv n_mpv t_suv n_suv t_hatch n_hatch t_motor n_motor']]) for (const k of s.split(' ')) LT[k] = lv;
export const lantai = { kini: 5, mau: 0, cepat: 0, batas: small ? 330 : 1e9, pakai: 0 }; const diLantai = n => () => LT[n].includes(lantai.kini) || LT[n].includes(lantai.mau);
const awas = []; let urut = 0, lunak = false, jamR = 0;
function rawat() { // least recently needed first
  let tot = 0, tua = null; for (const q of awas) { if (q.bila()) q.akhir = urut; tot += q.mb; if (q.akhir < urut - 7 && (!tua || q.akhir < tua.akhir)) tua = q; } urut++; lantai.pakai = tot; if (tot <= lantai.batas || !tua || lunak) return; lunak = true;
  gambar(M.get(tua.n)).then(im => { const { n, t, p, bila } = tua; awas.splice(awas.indexOf(tua), 1); t.dispose(); t.onUpdate = null; t.image = im; t.needsUpdate = true; antre.push({ n, t, p, bila }); pompa(); }).catch(() => 0).finally(() => { lunak = false; if (tot > lantai.batas + 20) jamR = Math.min(jamR, 3); });
}
const antre = []; let hidup = false, turun = 0, kerja = false, jeda = 0; export const sisa = () => antre.length, unduhan = () => antre.reduce((a, q) => a + !q.b, 0);
// o: repeat, linear, aniso, nomip, p priority (small first), bila() put it on the card only when this is true, wait: skip the tiny version
export async function tex(n, o = {}) {
  const t = new T.Texture(); t.name = n; t.flipY = false; t.colorSpace = o.linear ? T.NoColorSpace : T.SRGBColorSpace; if (o.repeat) t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = o.aniso || 4; if (o.nomip) { t.generateMipmaps = false; t.minFilter = T.LinearFilter; }
  const k = !o.wait && M.get(n); t.image = await gambar(k || await bytes(n)); t.needsUpdate = true; if (k) { antre.push({ n, t, p: o.p ?? 5, bila: o.bila || (small && LT[n] ? diLantai(n) : undefined) }); if (hidup) pompa(); } return t;
}
function pompa() { while (turun < 4) { let i = null; for (const q of antre) if (!q.b && !q.jalan && (!i || q.p < i.p)) i = q; if (!i) return; i.jalan = 1; turun++; bytes(i.n, { priority: 'low' }).then(b => { i.b = b; }, () => { i.gagal = 1; antre.splice(antre.indexOf(i), 1); }).finally(() => { turun--; pompa(); }); } }
export const lanjut = () => { hidup = true; pompa(); };
// once per frame: at most one sharper picture goes to the card, so nothing stutters
export function giliran(semua) {
  if (!semua && --jamR < 0) { jamR = 40; rawat(); } if (lantai.cepat > 0) { lantai.cepat--; jeda = 0; } if (kerja || (!semua && --jeda > 0)) return; let i = null; for (const q of antre) if (q.b && (!i || q.p < i.p) && (semua || !q.bila || q.bila())) i = q; if (!i) { jeda = 12; return; }
  if (i.im) { const t = i.t; antre.splice(antre.indexOf(i), 1); t.dispose(); t.image = i.im; t.needsUpdate = true; if (i.bila && M.has(i.n)) awas.push({ n: i.n, t, p: i.p, bila: i.bila, akhir: urut, mb: i.im.width * i.im.height * (t.generateMipmaps ? 5.33 : 4) / 1e6 }); if (i.im.close) t.onUpdate = () => { t.onUpdate = null; const m = i.im; t.image = { width: m.width, height: m.height, complete: true }; m.close(); }; jeda = 3; return; }
  kerja = true; gambar(i.b).then(m => { i.im = m; }, () => antre.splice(antre.indexOf(i), 1)).finally(() => { kerja = false; });
}
// wait until these are sharp (portraits, photo mode)
export const segera = f => { for (const q of antre) if (f(q.n)) q.p = -1; };
