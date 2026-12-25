// Sound: one sprite for effects, three streamed-in music loops, ambience, and babble voices.
import { bytes } from './load.js';
export const vol = { music: .5, sfx: .85, voice: 1 };
let C, SP, S, mg, sg, vg, rv, cur = null, curN = '', L = { x: 0, z: 0, yaw: 0 };
const M = {}, loops = {}, files = {};
export const listener = L;
export async function preload() { const [a, j] = await Promise.all([bytes('assets/sfx.mp3'), bytes('assets/sfx.json')]); files.sfx = a; SP = JSON.parse(new TextDecoder().decode(j)); files.m_pantry = await bytes('assets/m_pantry.mp3'); files.m_sore = await bytes('assets/m_sore.mp3'); files.m_gosip = await bytes('assets/m_gosip.mp3'); }
let SP2 = null, S2 = null; // second sprite and lobby music arrive with the ground floor
export async function extra() { const [a, j, m] = await Promise.all([bytes('assets/sfx1.mp3'), bytes('assets/sfx1.json'), bytes('assets/m_lobi.mp3')]); files.sfx1 = a; files.m_lobi = m; SP2 = JSON.parse(new TextDecoder().decode(j)); if (C) await late(); }
async function late() { if (files.sfx1 && !S2) S2 = await dec(files.sfx1); if (files.m_lobi && !M.m_lobi) { M.m_lobi = await dec(files.m_lobi); if (curN === 'm_lobi') { curN = ''; music('m_lobi'); } } }
export function amb(o) { if (!C) return; for (const k in o) { if (o[k] > .01) loop(k, k, o[k]); else stop(k, .5); } }
const dec = b => C.decodeAudioData(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength));
export async function unlock() {
  if (C) { C.resume(); return; }
  try {
    C = new (window.AudioContext || window.webkitAudioContext)(); C.resume(); mg = C.createGain(); sg = C.createGain(); vg = C.createGain(); mg.gain.value = vol.music; sg.gain.value = vol.sfx; vg.gain.value = vol.voice; const cp = C.createDynamicsCompressor(); cp.threshold.value = -14; cp.ratio.value = 4; mg.connect(cp); sg.connect(cp); vg.connect(cp); cp.connect(C.destination);
    const n = C.sampleRate * .7 | 0, ir = C.createBuffer(2, n, C.sampleRate); for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / n * 7); } rv = C.createConvolver(); rv.buffer = ir; const rg = C.createGain(); rg.gain.value = .16; rv.connect(rg); rg.connect(sg);
    S = await dec(files.sfx); loop('amb', 'amb', .5);
    for (const k of ['m_pantry', 'm_sore', 'm_gosip']) M[k] = await dec(files[k]); const w = curN; curN = ''; music(w || 'm_sore'); await late();
  } catch (e) { console.log('audio off', e.message); }
}
export function music(n, f = 1.4) {
  if (n === curN) return; curN = n; if (!C || (n && !M[n])) return; const t = C.currentTime; if (cur) { cur.g.gain.cancelScheduledValues(t); cur.g.gain.setValueAtTime(cur.g.gain.value, t); cur.g.gain.linearRampToValueAtTime(0, t + f); cur.s.stop(t + f + .1); cur = null; }
  if (!n) return; const s = C.createBufferSource(), g = C.createGain(); s.buffer = M[n]; s.loop = true; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t + f); s.connect(g); g.connect(mg); s.start(); cur = { s, g };
}
export const track = () => curN;
export function setVol() { if (!C) return; mg.gain.setTargetAtTime(vol.music, C.currentTime, .05); sg.gain.setTargetAtTime(vol.sfx, C.currentTime, .05); vg.gain.setTargetAtTime(vol.voice, C.currentTime, .05); }
export function duck(v) { if (C) mg.gain.setTargetAtTime(vol.music * v, C.currentTime, .25); }
function node(n, o) { const x = !SP[n], e = x ? SP2 && SP2[n] : SP[n]; if (!C || !e || !(x ? S2 : S)) return null; const s = C.createBufferSource(), g = C.createGain(); s.buffer = x ? S2 : S; s.playbackRate.value = o.rate || 1; let v = o.v ?? 1, pan = 0; if (o.pos) { const dx = o.pos.x - L.x, dz = o.pos.z - L.z, d = Math.hypot(dx, dz); v *= 1 / (1 + Math.max(0, d - 1.2) * .55); if (d > (o.jauh || 16)) return null; const c = Math.cos(L.yaw), q = Math.sin(L.yaw); pan = Math.max(-.8, Math.min(.8, (-dx * c + dz * q) / (d + .8))); } g.gain.value = v; let out = g; s.connect(g); if (C.createStereoPanner && pan) { const p = C.createStereoPanner(); p.pan.value = pan; g.connect(p); out = p; } out.connect(sg); if (o.wet !== 0) out.connect(rv); return { s, g, e, v }; }
export function play(n, o = {}) { const k = node(n, o); if (!k) return; k.s.start(C.currentTime + (o.delay || 0), k.e[0], k.e[1]); return k; }
export function loop(id, n, v = 1, pos) { if (loops[id]) { loops[id].g.gain.setTargetAtTime(v, C.currentTime, .1); return; } const k = node(n, { v, pos, wet: 0 }); if (!k) return; k.s.loop = true; k.s.loopStart = k.e[0] + .02; k.s.loopEnd = k.e[0] + k.e[1] - .03; k.s.start(0, k.e[0] + .02); loops[id] = k; }
export function stop(id, f = .15) { const k = loops[id]; if (!k) return; delete loops[id]; k.g.gain.setTargetAtTime(0, C.currentTime, f); k.s.stop(C.currentTime + f * 6); }
// ------------------------------------------------ voices. Each story has one file of short clips; a clip is unpacked when it is needed
const PK = {}, key = (w, t) => { let h = 2166136261; const s = w + '|' + t; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); }, sini = () => self.__g?.S?.char || 'raka';
const bungkus = n => PK[n] || (PK[n] = (async () => { try { const [i, b] = await Promise.all([bytes(`assets/suara/${n}.json`, 1), bytes(`assets/suara/${n}.mp3`, 2)]); PK[n].i = JSON.parse(new TextDecoder().decode(i)); PK[n].b = b; } catch { delete PK[n]; } })());
export const need = async ch => { const c = sini(), L = ['umum', 'umum_' + c, ch, ch + '_' + c]; await Promise.race([Promise.all(L.map(bungkus)), new Promise(r => setTimeout(r, 6000))]); };
const cari = (w, t) => { const k = key(w, t); for (const n in PK) { const q = PK[n]; if (q.i && q.i[k]) return [q, ...q.i[k]]; } return null; };
const sim = new Map(), buka = async (q, o, l) => { const k = q.b.byteOffset + ':' + o + ':' + l; if (sim.has(k)) return sim.get(k); const p = C.decodeAudioData(q.b.slice(o, o + l).buffer); sim.set(k, p); if (sim.size > 24) sim.delete(sim.keys().next().value); return p; };
let kini = null; export const hush = () => { if (kini) { const k = kini; kini = null; k.stop(); } };
// returns { dur, end: promise, stop } or null when there is no clip (then the text stands alone)
export function speak(w, t, a, o = {}) {
  if (!C || C.state !== 'running' || vol.voice < .02) return null; const f = cari(w, t); if (!f) { if (self.__sunyi) self.__sunyi.push(w + '|' + t); return null; } hush(); const [q, at, len, dur] = f; let ok, src = null, mati = false; const end = new Promise(r => ok = r), g = C.createGain(), an = C.createAnalyser(); an.fftSize = 512; const D = new Uint8Array(512); g.gain.value = o.v ?? 1;
  const h = { dur, end, stop: () => { if (mati) return; mati = true; if (a?.vox === lv) a.vox = null; try { g.gain.setTargetAtTime(0, C.currentTime, .025); src?.stop(C.currentTime + .1); } catch { } if (kini === h) kini = null; ok(); } }, lv = () => { an.getByteTimeDomainData(D); let s = 0; for (let i = 0; i < 512; i += 2) { const v = (D[i] - 128) / 128; s += v * v; } return Math.min(1, Math.sqrt(s / 256) * 5.2); };
  buka(q, at, len).then(b => { if (mati) return; src = C.createBufferSource(); src.buffer = b; src.connect(g); g.connect(an); let out = g; if (o.pos) { const dx = o.pos.x - L.x, dz = o.pos.z - L.z, d = Math.hypot(dx, dz), c = Math.cos(L.yaw), s = Math.sin(L.yaw), p = C.createStereoPanner?.(); g.gain.value = (o.v ?? 1) / (1 + Math.max(0, d - 1.2) * .5); if (p) { p.pan.value = Math.max(-.8, Math.min(.8, (-dx * c + dz * s) / (d + .8))); g.connect(p); out = p; } } out.connect(vg); out.connect(rv); src.start(); if (a) a.vox = lv; src.onended = h.stop; }).catch(h.stop); setTimeout(h.stop, dur * 1000 + 900); if (!o.lepas) kini = h; return h;
}
// a word or two from someone nearby
let gm = null; export function murmur(k, a, pos) { if (kini) return; gm = gm || import('./data.js').then(m => m.GUMAM); gm.then(G => { const L = G[k]; if (!L || kini) return; const h = speak(k, L[Math.random() * L.length | 0], a, { v: pos ? .8 : .7, pos, lepas: 1 }); if (h && a) { a.talking = true; h.end.then(() => a.talking = false); } }); }
export function murmurKata(L, k) { speak(k, L[Math.random() * L.length | 0], null, { v: .8, lepas: 1 }); }
export const step = (srf, run) => play(srf + (Math.random() * 4 | 0), { v: run ? .75 : .42, rate: .92 + Math.random() * .18 });
export const hidden = h => { if (C) h ? C.suspend() : C.resume(); };
