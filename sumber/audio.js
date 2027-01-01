// Sound: one sprite for effects, three streamed-in music loops, ambience, and babble voices.
import { bytes, json, ada, alamat, ukuran, bekal } from './load.js';
export const vol = { music: .5, sfx: .85, voice: 1 };
let C, SP, S, mg, sg, vg, rv, cur = null, curN = '', L = { x: 0, z: 0, yaw: 0 };
const M = {}, loops = {}, files = {};
export const listener = L;
// effects first, then the index of every voice clip, then the music, one after the other
export async function preload() { try { const [a, j] = await Promise.all([bytes('sfx'), json('sfx_i')]); files.sfx = a; SP = j; if (C) await efek(); V = await json('suara_i'); await bekal(['m_sore', 'm_pantry', 'm_gosip']); } catch (e) { console.log('audio', e.message); } }
async function efek() { if (S || !files.sfx) return; const b = files.sfx; files.sfx = null; S = await dec(b); loop('amb', 'amb', .5); if (curN && !cur) { const n = curN; curN = ''; music(n); } }
let SP2 = null, S2 = null; // second sprite and lobby music arrive with the ground floor
export async function extra() { if (files.x) return; files.x = 1; const [a, j] = await Promise.all([bytes('sfx1'), json('sfx1_i')]); files.sfx1 = a; SP2 = { ...SP2, ...j }; if (C) await late(); bekal(['m_lobi']); }
// a third set for the livelier scenes; each entry carries its own buffer
export async function seru() { if (files.y) return; files.y = 1; try { const [a, j] = await Promise.all([bytes('sfx2'), json('sfx2_i')]); const pasang = async () => { const b = await dec(a); SP2 = SP2 || {}; for (const k in j) SP2[k] = [...j[k], b]; }; if (C) await pasang(); else files.z = pasang; } catch { files.y = 0; } }
// what the power-ups of the hungry night sound like
export async function heboh() { if (files.h) return files.h; return files.h = (async () => { try { const [a, j] = await Promise.all([bytes('sfx4'), json('sfx4_i')]); const pasang = async () => { const b = await dec(a); SP2 = SP2 || {}; for (const k in j) SP2[k] = [...j[k], b]; }; if (C) await pasang(); else files.zh = pasang; } catch { files.h = null; } })(); }
// a crowd with a loudhailer
export async function demo() { if (files.d) return files.d; return files.d = (async () => { try { const [a, j] = await Promise.all([bytes('sfx5'), json('sfx5_i')]); const pasang = async () => { const b = await dec(a); SP2 = SP2 || {}; for (const k in j) SP2[k] = [...j[k], b]; }; if (C) await pasang(); else files.zd = pasang; } catch { files.d = null; } })(); }
// sounds for the grounds: ball, hoop, shuttle, pond, birds
export async function olahraga() { if (files.o) return files.o; return files.o = (async () => { try { const [a, j] = await Promise.all([bytes('sfx3'), json('sfx3_i')]); const pasang = async () => { const b = await dec(a); SP2 = SP2 || {}; for (const k in j) SP2[k] = [...j[k], b]; }; if (C) await pasang(); else files.zo = pasang; } catch { files.o = null; } })(); }
async function late() { if (files.zd) { const f = files.zd; files.zd = null; await f(); } if (files.zh) { const f = files.zh; files.zh = null; await f(); } if (files.zo) { const f = files.zo; files.zo = null; await f(); } if (files.z) { const f = files.z; files.z = null; await f(); } if (files.sfx1 && !S2) { const b = files.sfx1; files.sfx1 = null; S2 = await dec(b); } }
// music is unpacked when it is wanted, at 32 kHz, and only the last two pieces stay in memory
let OC = null; const lagu = n => M[n] || (M[n] = (async () => { const b = await (files[n] || (files[n] = bytes(n))); OC = OC || new (window.OfflineAudioContext || window.webkitOfflineAudioContext)(2, 8, 32000); const r = await OC.decodeAudioData(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength)); M[n].b = r; for (const k in M) if (k !== n && k !== curN && Object.keys(M).length > 2) delete M[k]; return r; })());
export function amb(o) { if (!C) return; for (const k in o) { if (o[k] > .01) loop(k, k, o[k]); else stop(k, .5); } }
const dec = b => C.decodeAudioData(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength));
export async function unlock() {
  if (C) { C.resume(); return; }
  try {
    C = new (window.AudioContext || window.webkitAudioContext)(); C.resume(); mg = C.createGain(); sg = C.createGain(); vg = C.createGain(); mg.gain.value = vol.music; sg.gain.value = vol.sfx; vg.gain.value = vol.voice; const cp = C.createDynamicsCompressor(); cp.threshold.value = -14; cp.ratio.value = 4; mg.connect(cp); sg.connect(cp); vg.connect(cp); cp.connect(C.destination);
    const n = C.sampleRate * .7 | 0, ir = C.createBuffer(2, n, C.sampleRate); for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / n * 7); } rv = C.createConvolver(); rv.buffer = ir; const rg = C.createGain(); rg.gain.value = .16; rv.connect(rg); rg.connect(sg);
    const w = curN; curN = ''; music(w || 'm_sore'); await efek(); await late();
  } catch (e) { console.log('audio off', e.message); }
}
export const lagi = () => curN; export function music(n, f = 1.4) {
  if (n === curN) return; curN = n; if (!C) return; const t = C.currentTime; if (cur) { cur.g.gain.cancelScheduledValues(t); cur.g.gain.setValueAtTime(cur.g.gain.value, t); cur.g.gain.linearRampToValueAtTime(0, t + f); cur.s.stop(t + f + .1); cur = null; }
  if (!n) return; if (!M[n]?.b) { lagu(n).then(() => { if (curN === n && !cur) { curN = ''; music(n, f); } }).catch(() => { delete M[n]; }); return; } const s = C.createBufferSource(), g = C.createGain(); s.buffer = M[n].b; s.loop = true; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t + f); s.connect(g); g.connect(mg); s.start(); cur = { s, g };
}
export const track = () => curN;
export function setVol() { if (!C) return; mg.gain.setTargetAtTime(vol.music, C.currentTime, .05); sg.gain.setTargetAtTime(vol.sfx, C.currentTime, .05); vg.gain.setTargetAtTime(vol.voice, C.currentTime, .05); }
export function duck(v) { if (C) mg.gain.setTargetAtTime(vol.music * v, C.currentTime, .25); }
function node(n, o) { const x = !SP?.[n], e = x ? SP2 && SP2[n] : SP[n]; if (!C || !e || !(x ? e[2] || S2 : S)) return null; const s = C.createBufferSource(), g = C.createGain(); s.buffer = x ? e[2] || S2 : S; s.playbackRate.value = o.rate || 1; let v = o.v ?? 1, pan = 0; if (o.pos) { const dx = o.pos.x - L.x, dz = o.pos.z - L.z, d = Math.hypot(dx, dz); v *= 1 / (1 + Math.max(0, d - 1.2) * .55); if (d > (o.jauh || 16)) return null; const c = Math.cos(L.yaw), q = Math.sin(L.yaw); pan = Math.max(-.8, Math.min(.8, (-dx * c + dz * q) / (d + .8))); } g.gain.value = v; let out = g; s.connect(g); if (C.createStereoPanner && pan) { const p = C.createStereoPanner(); p.pan.value = pan; g.connect(p); out = p; } out.connect(sg); if (o.wet !== 0) out.connect(rv); return { s, g, e, v }; }
export function play(n, o = {}) { const k = node(n, o); if (!k) return; k.s.start(C.currentTime + (o.delay || 0), k.e[0], k.e[1]); return k; }
export function loop(id, n, v = 1, pos) { if (loops[id]) { loops[id].g.gain.setTargetAtTime(v, C.currentTime, .1); return; } const k = node(n, { v, pos, wet: 0 }); if (!k) return; k.s.loop = true; k.s.loopStart = k.e[0] + .02; k.s.loopEnd = k.e[0] + k.e[1] - .03; k.s.start(0, k.e[0] + .02); loops[id] = k; }
export function stop(id, f = .15) { const k = loops[id]; if (!k) return; delete loops[id]; k.g.gain.setTargetAtTime(0, C.currentTime, f); k.s.stop(C.currentTime + f * 6); }
// ------------------------------------------------ voices. Each story has one file of short clips; a clip is unpacked when it is needed
const PK = {}, key = (w, t) => { let h = 2166136261; const s = w + '|' + t; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); }, sini = () => self.__g?.S?.char || 'raka';
// clips lie in story order, so the first lines are there after a moment; one that is still far away is fetched on its own
let V = null, urut = Promise.resolve(), LP = [];
const alir = n => { if (PK[n]) return PK[n].p; if (!ada('s_' + n)) return; const q = PK[n] = { b: new Uint8Array(ukuran('s_' + n)), got: 0 }; q.p = (async () => { try { const r = await fetch(alamat('s_' + n), { priority: 'low' }), rd = r.body.getReader(); for (;;) { const { done, value } = await rd.read(); if (done) break; q.b.set(value, q.got); q.got += value.length; } } catch { delete PK[n]; } })(); return q.p; };
export const need = async ch => { const c = sini(); LP = [ch, ch + '_' + c, 'umum_' + c, 'umum', 'abun']; for (const n of LP) urut = urut.then(() => alir(n)); for (let i = 0; i < 15 && !V; i++) await new Promise(r => setTimeout(r, 100)); };
const cari = (w, t) => { if (!V) return null; const k = key(w, t); for (const n of LP) if (V[n]?.[k]) return [n, ...V[n][k]]; for (const n in V) if (V[n][k]) return [n, ...V[n][k]]; return null; };
const potong = async (n, o, l) => { const q = PK[n]; if (q) for (let i = 0; i < 12 && q.got < o + l && o + l - q.got < 2e5; i++) await new Promise(r => setTimeout(r, 90)); if (q && q.got >= o + l) return q.b.slice(o, o + l).buffer; const r = await fetch(alamat('s_' + n), { headers: { Range: `bytes=${o}-${o + l - 1}` } }), b = await r.arrayBuffer(); return r.status === 206 ? b : b.slice(o, o + l); };
const sim = new Map(), buka = (n, o, l) => { const k = n + ':' + o; if (sim.has(k)) return sim.get(k); const p = potong(n, o, l).then(b => C.decodeAudioData(b)); p.catch(() => sim.delete(k)); sim.set(k, p); if (sim.size > 24) sim.delete(sim.keys().next().value); return p; };
let kini = null; export const hush = () => { if (kini) { const k = kini; kini = null; k.stop(); } };
// returns { dur, end: promise, stop } or null when there is no clip (then the text stands alone)
export function speak(w, t, a, o = {}) {
  if (!C || C.state !== 'running' || vol.voice < .02) return null; const f = cari(w, t); if (!f) { if (self.__sunyi) self.__sunyi.push(w + '|' + t); return null; } hush(); const [q, at, len, dur] = f; let ok, src = null, mati = false; const end = new Promise(r => ok = r), g = C.createGain(), an = C.createAnalyser(); an.fftSize = 512; const D = new Uint8Array(512); g.gain.value = o.v ?? 1;
  const h = { dur, end, stop: () => { if (mati) return; mati = true; if (a?.vox === lv) a.vox = null; try { g.gain.setTargetAtTime(0, C.currentTime, .025); src?.stop(C.currentTime + .1); } catch { } if (kini === h) kini = null; ok(); } }, lv = () => { an.getByteTimeDomainData(D); let s = 0; for (let i = 0; i < 512; i += 2) { const v = (D[i] - 128) / 128; s += v * v; } return Math.min(1, Math.sqrt(s / 256) * 5.2); };
  buka(q, at, len).then(b => { if (mati) return; src = C.createBufferSource(); src.buffer = b; src.connect(g); g.connect(an); let out = g; if (o.pos) { const dx = o.pos.x - L.x, dz = o.pos.z - L.z, d = Math.hypot(dx, dz), c = Math.cos(L.yaw), s = Math.sin(L.yaw), p = C.createStereoPanner?.(); g.gain.value = (o.v ?? 1) / (1 + Math.max(0, d - 1.2) * .5); if (p) { p.pan.value = Math.max(-.8, Math.min(.8, (-dx * c + dz * s) / (d + .8))); g.connect(p); out = p; } } out.connect(vg); out.connect(rv); src.start(); if (a) a.vox = lv; src.onended = h.stop; setTimeout(h.stop, dur * 1000 + 500); }).catch(h.stop); setTimeout(h.stop, dur * 1000 + 4500); if (!o.lepas) kini = h; return h;
}
// a word or two from someone nearby
let gm = null; export function murmur(k, a, pos) { if (kini) return; gm = gm || import('./data.js').then(m => m.GUMAM); gm.then(G => { const L = G[k]; if (!L || kini) return; const h = speak(k, L[Math.random() * L.length | 0], a, { v: pos ? .8 : .7, pos, lepas: 1 }); if (h && a) { a.talking = true; h.end.then(() => a.talking = false); } }); }
export function murmurKata(L, k) { speak(k, L[Math.random() * L.length | 0], null, { v: .8, lepas: 1 }); }
export const step = (srf, run) => play(srf + (Math.random() * 4 | 0), { v: run ? .75 : .42, rate: .92 + Math.random() * .18 });
export const hidden = h => { if (C) h ? C.suspend() : C.resume(); };
// the scooter: engine note built from a few oscillators, so it follows the throttle; a small double horn
let EM = null;
export function mesin(v, gas = 0) {
  if (!C || !sg) return; const t = C.currentTime; if (v === null) { if (!EM) return; const e = EM; EM = null; e.g.gain.setTargetAtTime(0, t, .18); e.w.gain.setTargetAtTime(0, t, .1); setTimeout(() => { for (const o of e.L) try { o.stop(); } catch { } }, 1200); return; }
  if (!EM) {
    const g = C.createGain(), a = C.createOscillator(), b = C.createOscillator(), n = C.createBufferSource(), nb = C.createBuffer(1, C.sampleRate, C.sampleRate), d = nb.getChannelData(0); let l = 0; for (let i = 0; i < d.length; i++) { l = l * .86 + (Math.random() * 2 - 1) * .14; d[i] = l * 3; } n.buffer = nb; n.loop = true; a.type = 'sawtooth'; b.type = 'square';
    const am = C.createGain(), bm = C.createGain(), nm = C.createGain(), p1 = C.createBiquadFilter(), p2 = C.createBiquadFilter(), lp = C.createBiquadFilter(), w = C.createGain(), wf = C.createBiquadFilter(); am.gain.value = .5; bm.gain.value = .22; nm.gain.value = .16; p1.type = p2.type = 'peaking'; p1.frequency.value = 135; p1.Q.value = 1.3; p1.gain.value = 11; p2.frequency.value = 410; p2.Q.value = 1.1; p2.gain.value = 7; lp.type = 'lowpass'; lp.frequency.value = 700; wf.type = 'bandpass'; wf.frequency.value = 520; wf.Q.value = .5; w.gain.value = 0; g.gain.value = 0;
    a.connect(am); b.connect(bm); n.connect(nm); for (const x of [am, bm, nm]) x.connect(p1); p1.connect(p2); p2.connect(lp); lp.connect(g); g.connect(sg); n.connect(wf); wf.connect(w); w.connect(sg); a.start(); b.start(); n.start(); EM = { g, a, b, lp, w, r: 13, L: [a, b, n] };
  }
  const rp = v < .15 && gas < .05 ? 13.5 : Math.min(62, 25 + gas * 19 + v * 2.5); EM.r += (rp - EM.r) * .09; const f = EM.r * (1 + .012 * Math.sin(t * 23)); EM.a.frequency.setTargetAtTime(f, t, .03); EM.b.frequency.setTargetAtTime(f * .5, t, .03); EM.lp.frequency.setTargetAtTime(420 + EM.r * 17 + gas * 520, t, .06); EM.g.gain.setTargetAtTime(.085 + gas * .075 + (EM.r - 13) * .0008, t, .08); EM.w.gain.setTargetAtTime(Math.min(.30, v * v * .0034), t, .2);
}
const nada = (f, t0, d, v) => { const o = C.createOscillator(), g = C.createGain(), l = C.createBiquadFilter(); o.type = 'square'; o.frequency.value = f; l.type = 'bandpass'; l.frequency.value = f * 3.1; l.Q.value = .7; g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(v, t0 + .008); g.gain.setValueAtTime(v, t0 + d - .02); g.gain.linearRampToValueAtTime(0, t0 + d); o.connect(l); l.connect(g); g.connect(sg); g.connect(rv); o.start(t0); o.stop(t0 + d + .02); };
export const klakson = () => { if (!C) return; const t = C.currentTime; for (const [a, d] of [[0, .09], [.14, .16]]) { nada(415, t + a, d, .20); nada(523, t + a, d, .16); } };
export const starter = () => { if (!C) return; const t = C.currentTime; for (let i = 0; i < 7; i++) nada(74 + i * 2, t + i * .055, .038, .22); };
