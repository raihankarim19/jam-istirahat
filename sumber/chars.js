// Characters: Rocketbox-based skinned meshes, layered motion capture, look-at, hand/foot IK, faces.
import * as T from 'three';
import { farMat, charMat, cube } from './shade.js';
import { pack } from './load.js';
let P, A, NB, IX = {}, PAR, AR = [], AL = [], HN = []; const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), Q = () => new T.Quaternion();
const clips = { m: {}, f: {} }, MO = ['blink', 'aa', 'oh', 'smile', 'brow'];
export function setup(chars, anims) {
  P = chars; A = anims; for (const r of P.meta.chars) r.buf = P.buf; const b = P.meta.bones; NB = b.length; PAR = P.meta.parent; b.forEach((n, i) => IX[n] = i);
  for (const s of ['m', 'f']) for (const k in A.meta[s]) { const c = A.meta[s][k]; clips[s][k] = { n: c.n, r: c.r, v: c.v, q: new Int16Array(A.buf, c.q, c.n * NB * 4), h: new Int16Array(A.buf, c.h, c.n * 3) }; }
  if (!clips.f.excite) clips.f.excite = clips.f.talk2;
  AR = b.map((n, i) => /R$/.test(n) && i >= IX.shoulderR && i < IX.uplegR ? i : -1).filter(i => i >= 0); AL = b.map((n, i) => i >= IX.shoulderL && i < IX.uplegL ? i : -1).filter(i => i >= 0); HN = [IX.neck, IX.head];
}
export const recs = () => P.meta.chars, tambah = p => { for (const r of p.meta.chars) if (!P.meta.chars.some(q => q.name === r.name)) { r.buf = p.buf; P.meta.chars.push(r); } }; const PO = {}; export const ambil = n => PO[n] ||= pack(n).then(tambah); // more people arrive with the other storeys
let BF; const arr = (C, a) => new C(BF, a[0], a[1]);
const t1 = V(), t2 = V(), t3 = V(), t4 = V(), t5 = V(), t6 = V(), q1 = Q(), q2 = Q(), q3 = Q(), qa = Q(), qb = Q(), qc = Q(), X = V(1, 0, 0), Y = V(0, 1, 0), Z = V(0, 0, 1);
const damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt)), cl = (x, a, b) => Math.min(b, Math.max(a, x)), ss = x => { x = cl(x, 0, 1); return x * x * (3 - 2 * x); };
export const smooth = damp;
function sample(c, t, out, w, hip, loop = true) { // accumulate a clip pose into out with weight w
  let f = t * c.r; f = loop ? (f % c.n + c.n) % c.n : cl(f, 0, c.n - 1.001); const i = Math.floor(f), j = (i + 1) % c.n, k = f - i, s = 1 / 32767, q = c.q;
  for (let b = 0; b < NB; b++) {
    const a = (i * NB + b) * 4, d = (j * NB + b) * 4, o = b * 4, sg = q[a] * q[d] + q[a + 1] * q[d + 1] + q[a + 2] * q[d + 2] + q[a + 3] * q[d + 3] < 0 ? -k : k, e = 1 - k;
    const x = q[a] * e + q[d] * sg, y = q[a + 1] * e + q[d + 1] * sg, z = q[a + 2] * e + q[d + 2] * sg, v = q[a + 3] * e + q[d + 3] * sg;
    const g = (x * out[o] + y * out[o + 1] + z * out[o + 2] + v * out[o + 3] < 0 ? -w : w) * s; out[o] += x * g; out[o + 1] += y * g; out[o + 2] += z * g; out[o + 3] += v * g;
  }
  if (hip) for (let m = 0; m < 3; m++) hip[m] += (c.h[i * 3 + m] * (1 - k) + c.h[j * 3 + m] * k) / 15000 * w;
}
const norm = q => { for (let i = 0; i < NB; i++) { const o = i * 4, l = Math.hypot(q[o], q[o + 1], q[o + 2], q[o + 3]) || 1; q[o] /= l; q[o + 1] /= l; q[o + 2] /= l; q[o + 3] /= l; } };
const TALK = ['talk1', 'talk3', 'talk2'];
// where the fingers point and where the palm looks. x is towards the middle of the body
const HO = { cup: [[.35, .02, .94], [.94, -.05, -.34]], tray: [[.62, .05, .78], [.05, 1, -.05]], box: [[.10, .05, .99], [.99, -.10, -.08]], wave: [[-.10, .99, .04], [.05, -.04, 1]], lipat: [[.97, .10, .18], [.16, -.12, -.98]], meja: [[.25, -.05, .97], [0, -1, -.05]], tali: [[.05, -.90, .40], [.97, .05, -.10]], suap: [[.52, .62, -.58], [.30, -.40, -.86]] }, m1 = new T.Matrix4(), m2 = new T.Matrix4(), b1 = V(), b2 = V(), b3 = V(), qh = Q(), qr = Q();
const basis = (d, n, q, m) => { b1.copy(d).normalize(); b3.crossVectors(b1, n).normalize(); b2.crossVectors(b3, b1); return q.setFromRotationMatrix(m.makeBasis(b1, b2, b3)); };
export class Actor {
  constructor(id, tx, opt = {}) {
    const rec = P.meta.chars.find(c => c.name === (opt.rec || id)); BF = rec.buf; this.id = id; this.rec = rec; this.sex = rec.sex; this.C = clips[rec.sex]; this.S = rec.h; this.h = rec.h * (rec.sex === 'm' ? 1.82 : 1.74); this.eyeY = rec.eye;
    this.root = new T.Group(); this.cube = cube(); this.pos = this.root.position; this.yaw = 0;
    const J = this.J = []; for (let i = 0; i < NB; i++) J.push(V(...rec.joints.slice(i * 3, i * 3 + 3)));
    const bones = this.bones = J.map(() => new T.Bone());
    bones.forEach((b, i) => { const p = PAR[i]; b.position.copy(J[i]); if (p >= 0) { b.position.sub(J[p]); bones[p].add(b); } });
    this.restHip = bones[0].position.clone(); this.root.add(bones[0]); this.root.updateMatrixWorld(true);
    const inv = J.map(j => new T.Matrix4().makeTranslation(-j.x, -j.y, -j.z)), sk = this.skel = new T.Skeleton(bones, inv); { const up = sk.update, rt = this, m = new Float32Array(3); this.dirty = true; sk.update = function () { const e = rt.root.matrixWorld.elements; if (!rt.dirty && e[12] === m[0] && e[14] === m[1] && e[0] === m[2]) return; m[0] = e[12]; m[1] = e[14]; m[2] = e[0]; rt.dirty = false; up.call(this); }; } // send bones to the card once per pose, not once per pass
   
    this.meshes = rec.meshes.filter(m => m.k !== 'lens' || opt.q > 0).map(m => {
      const g = new T.BufferGeometry(), n = m.n, pq = arr(Uint16Array, m.pos), p = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) p[i * 3 + k] = pq[i * 3 + k] / 65535 * m.ex + m.lo[k];
      g.setAttribute('position', new T.BufferAttribute(p, 3)); { const nr = arr(Int8Array, m.nrm), nn = new Int8Array(n * 4), ao = new Uint8Array(n * 4); for (let i = 0; i < n; i++) { nn[i * 4] = nr[i * 4]; nn[i * 4 + 1] = nr[i * 4 + 1]; nn[i * 4 + 2] = nr[i * 4 + 2]; ao[i * 4] = nr[i * 4 + 3] * 2; } g.setAttribute('normal', new T.BufferAttribute(nn, 4, true)); g.setAttribute('aAO', new T.BufferAttribute(ao, 4, true)); } g.setAttribute('uv', new T.BufferAttribute(arr(Uint16Array, m.uv).slice(), 2, true));
      g.setAttribute('skinIndex', new T.BufferAttribute(arr(Uint8Array, m.si).slice(), 4)); g.setAttribute('skinWeight', new T.BufferAttribute(arr(Uint8Array, m.sw).slice(), 4, true)); g.setIndex(new T.BufferAttribute(arr(Uint16Array, m.idx).slice(), 1));
      const face = m.morph && m.morph.blink; if (face) { g.morphTargetsRelative = true; g.morphAttributes.position = MO.map(k => { const [a, d] = m.morph[k], ii = arr(Uint16Array, a), dd = arr(Int16Array, d), o = new Float32Array(n * 3); ii.forEach((v, i) => { for (let c = 0; c < 3; c++) o[v * 3 + c] = dd[i * 3 + c] / 30000; }); return new T.BufferAttribute(o, 3); }); }
      if (opt.ringan) return { k: m.k, geos: [g], visible: false, layers: { enable() { } } }; const mat = charMat(m.k, tx, this.cube, opt), s = new T.SkinnedMesh(g, mat); s.k = m.k; s.face = face;
      s.geos = [g, ...(m.lod || []).map(l => { const q = new T.BufferGeometry(); for (const k in g.attributes) q.setAttribute(k, g.attributes[k]); if (face) { q.morphTargetsRelative = true; q.morphAttributes = g.morphAttributes; } q.setIndex(new T.BufferAttribute(arr(Uint16Array, l).slice(), 1)); return q; })];
      s.bind(sk, new T.Matrix4()); s.frustumCulled = false; if (face) s.morphTargetInfluences = [0, 0, 0, 0, 0]; if (m.k === 'lens') s.renderOrder = 4; else if (m.k !== 'hair') s.layers.enable(1); if (m.k !== 'lens') s.layers.enable(2); this.root.add(s); return s;
    });
    this.fx = {}; for (const s of ['L', 'R']) { // finger flexion axes in rest space
      const h = J[IX['hand' + s]], d = J[IX['f2a' + s]].clone().sub(h).normalize(), e = J[IX['f1a' + s]].clone().sub(J[IX['f4a' + s]]), n = V().crossVectors(d, e).normalize(); if (n.y > 0) n.negate();
      const f = { n, d, a: [] }; for (let i = 1; i < 5; i++) { const a = J[IX[`f${i}c${s}`]].clone().sub(J[IX[`f${i}a${s}`]]).normalize(); f.a[i] = V().crossVectors(a, n).normalize(); }
      const td = J[IX['f0c' + s]].clone().sub(J[IX['f0a' + s]]).normalize(); f.a[0] = V().crossVectors(td, J[IX['f2a' + s]].clone().addScaledVector(n, .05).sub(J[IX['f0a' + s]]).normalize()).normalize(); basis(f.d, f.n, f.q0 = Q(), m1); f.q0.invert(); this.fx[s] = f;
    }
    this.q = new Float32Array(NB * 4); this.o = new Float32Array(NB * 4); this.hip = [0, 0, 0]; this.wq = J.map(Q); this.wp = J.map(() => V()); this.lay = new Map();
    const r = Math.random; this.speed = 0; this.t = r() * 40; this.phase = r() * 3; this.sit = 0; this.sitT = 0; this.seatH = .46; this.lean = 0; this.leanT = 0; this.idleC = 'idle'; this.nx = 4 + r() * 14; this.tkC = TALK[r() * 3 | 0];
    this.handT = { L: null, R: null }; this.handW = { L: 0, R: 0 }; this.handP = { L: V(), R: V() }; this.grip = { L: 0, R: 0 }; this.gripT = { L: .25, R: .25 };
    this.look = null; this.ly = 0; this.lp = 0; this.talk = 0; this.talking = false; this.blink = 0; this.nb = 1 + r() * 3; this.smile = .1; this.smileT = .1; this.dance = 0; this.danceT = 0; this.nod = 0; this.nap = 0; this.napT = 0; this.held = {}; this.handO = { L: null, R: null }; this.miring = 0; this.mr = 0; this.jg = 0; this.jgT = 0; this.pk = 0; this.pks = 1; this.root.rotation.order = 'YXZ'; this.bob = 0; this.mv = [0, 0]; this.sac = [0, 0, 0];
  }
  mkFar(t) { // the whole person as a single mesh with one small picture (made beforehand: body left, head and hair on the right)
    const R = { body: [0, 0, .5, 1], head: [.5, 0, .25, .5], hair: [.75, 0, .25, .5], equip: [.5, .5, .25, .5] }, L = this.meshes.filter(m => R[m.k]);
    const g = new T.BufferGeometry(), gs = L.map(m => m.geos[m.geos.length - 1]), n = gs.reduce((s, q) => s + q.attributes.position.count, 0), N = { position: [Float32Array, 3], normal: [Int8Array, 4, 1], aAO: [Uint8Array, 4, 1], uv: [Uint16Array, 2, 1], skinIndex: [Uint8Array, 4], skinWeight: [Uint8Array, 4, 1] };
    for (const k in N) { const [C, w, nm] = N[k], o = new C(n * w); let i = 0; gs.forEach((q, j) => { const s = q.attributes[k].array, r = R[L[j].k]; if (k === 'uv') for (let e = 0; e < s.length; e += 2) { o[i + e] = (r[0] + (.004 + s[e] / 65535 * .992) * r[2]) * 65535; o[i + e + 1] = (r[1] + (.004 + s[e + 1] / 65535 * .992) * r[3]) * 65535; } else o.set(s, i); if (k === 'aAO') for (let e = 1; e < s.length; e += 4) o[i + e] = L[j].k === 'hair' ? 255 : 0; i += s.length; }); g.setAttribute(k, new T.BufferAttribute(o, w, !!nm)); }
    const ix = []; let v = 0; for (const q of gs) { for (const j of q.index.array) ix.push(j + v); v += q.attributes.position.count; } g.setIndex(ix);
    const f = this.far = new T.SkinnedMesh(g, farMat(t, this.cube)); f.bind(this.skel, new T.Matrix4()); f.frustumCulled = false; f.visible = false; f.layers.enable(1); f.layers.enable(2); this.root.add(f);
  }
  lod(n) { for (const m of this.meshes) m.geometry = m.geos[Math.min(n, m.geos.length - 1)]; }
  set visible(v) { this.root.visible = v; } get visible() { return this.root.visible; }
  bone(n) { return this.bones[IX[n]]; }
  head(o = V()) { return this.bone('head').getWorldPosition(o).add(t4.set(0, .075 * this.S, 0)); }
  hand(s, o = V()) { const f = this.fx[s], h = this.bone('hand' + s); return h.localToWorld(o.copy(f.d).multiplyScalar(.092).addScaledVector(f.n, .032)); }
  gesture(k) { this.play(k === 'shake' || k === 'no' ? 'no' : 'yes', { mask: 'head' }); }
  // one-shot overlay: mask 'all' | 'up' | 'head' | 'R'
  play(k, o = {}) { const c = this.C[k]; if (!c) return 0; this.shot = { c, t: 0, L: Math.min(o.len || 99, c.n / c.r), m: o.mask || 'up', loop: !!o.loop }; if (o.loop) this.shot.L = o.len || 1e9; return this.shot.L; }
  stopPlay() { if (this.shot) this.shot.L = Math.min(this.shot.L, this.shot.t + .3); }
  mul(b, axis, a) { if (!a) return; q1.setFromAxisAngle(axis, a); qb.fromArray(this.q, b * 4); qb.premultiply(q1).normalize().toArray(this.q, b * 4); }
  setQ(b, axis, a, w) { q1.setFromAxisAngle(axis, a); qb.fromArray(this.q, b * 4).slerp(q1, w).toArray(this.q, b * 4); }
  fk(i) { const p = PAR[i], w = this.wq[i].fromArray(this.q, i * 4); if (p < 0) { this.wp[i].copy(this.bones[0].position); return; } w.premultiply(this.wq[p]); this.wp[i].copy(this.J[i]).sub(this.J[p]).applyQuaternion(this.wq[p]).add(this.wp[p]); }
  // two-bone IK on chain a-f-h (parent p)
  ik(p, a, f, h, tgt, w, pole, keep) {
    this.fk(p); this.fk(a); this.fk(f); this.fk(h); const A0 = this.wp[a], L1 = this.J[f].distanceTo(this.J[a]), L2 = this.J[h].distanceTo(this.J[f]), hw = keep ? qc.copy(this.wq[h]) : null, d = t1.copy(tgt).sub(A0); let l = d.length(); const lm = cl(l, .12, (L1 + L2) * .996); d.divideScalar(l || 1);
    const c = cl((L1 * L1 + lm * lm - L2 * L2) / (2 * L1 * lm), -1, 1), sn = Math.sqrt(1 - c * c), pp = t2.copy(pole).addScaledVector(d, -pole.dot(d)).normalize(), el = t3.copy(A0).addScaledVector(d, c * L1).addScaledVector(pp, sn * L1), en = t4.copy(A0).addScaledVector(d, lm);
    q1.setFromUnitVectors(t5.copy(this.wp[f]).sub(A0).normalize(), t6.copy(el).sub(A0).normalize()); const wa = this.wa || (this.wa = Q()), wf = this.wf || (this.wf = Q()); wa.copy(q1).multiply(this.wq[a]);
    qa.fromArray(this.q, f * 4).premultiply(wa); t5.copy(this.J[h]).sub(this.J[f]).normalize().applyQuaternion(qa); q2.setFromUnitVectors(t5, t6.copy(en).sub(el).normalize()); wf.copy(q2).multiply(qa);
    q3.copy(this.wq[p]).invert().multiply(wa); qb.fromArray(this.q, a * 4).slerp(q3, w).toArray(this.q, a * 4); q3.copy(wa).invert().multiply(wf); qb.fromArray(this.q, f * 4).slerp(q3, w).toArray(this.q, f * 4);
    if (keep) { this.fk(a); this.fk(f); q3.copy(this.wq[f]).invert().multiply(hw); q3.toArray(this.q, h * 4); }
  }
  // hips on the beat, knees loose, feet planted. n goes up by pi with every beat
  joged(n, w = 1) {
    const b = this.bones[0], S = this.S, s = Math.sin(n), c = Math.cos(n * 2), y = Math.sin(n + .6); b.position.x += s * .095 * S * w; b.position.y -= (.065 + .04 * c) * S * w; this.mul(0, Z, -s * .20 * w); this.mul(0, Y, y * .36 * w);
    this.mul(IX.spine1, Z, s * .30 * w); this.mul(IX.spine1, Y, -y * .40 * w); this.mul(IX.neck, Z, -s * .13 * w); this.mul(IX.head, X, .08 * c * w);
    for (const [k, g] of [['L', 1], ['R', -1]]) { for (const i of [0, IX.spine]) this.fk(i); const a = IX['upleg' + k], f = IX['leg' + k], h = IX['foot' + k]; this.fk(a); this.fk(f); this.fk(h); this.ik(IX.spine, a, f, h, V(this.J[h].x * 1.45, this.J[h].y, this.J[h].z), w, V(g * .30, .1, 1), true); }
  }
  want() { // which full-body clip should be playing
    if (this.dance > .5 || this.danceT > .5) return this.dk || 'dance'; if (this.sitT > .5) return this.sitK || (this.table ? 'sitT' : 'sitC');
    if (this.speed > .1) return 'loco'; if (this.pose) return this.pose; if (this.talking) return this.tkC; if (this.listen) return 'listen'; return this.idleC;
  }
  update(dt, time) {
    if (!this.root.visible) return; this.t += dt; const q = this.q, hip = this.hip, C = this.C; q.fill(0); hip[0] = hip[1] = hip[2] = 0;
    this.sit = damp(this.sit, this.sitT, 6, dt); this.lean = damp(this.lean, this.leanT, 5, dt); this.dance = damp(this.dance, this.danceT, 5, dt); this.nap = damp(this.nap, this.napT, 3, dt); this.talk = damp(this.talk, this.talking ? 1 : 0, 5, dt);
    // idle variety
    this.nx -= dt; if (this.nx < 0) { const r = Math.random(); if (this.idleC !== 'idle') { this.idleC = 'idle'; this.nx = 9 + r * 16; } else { this.idleC = r < .45 ? 'idle2' : r < .8 ? 'look' : r < .92 && !this.player ? 'stretch' : 'idle2'; this.nx = C[this.idleC].n / C[this.idleC].r - .4; const l = this.lay.get(this.idleC); if (l) l.t = 0; } if (this.talking) this.tkC = TALK[Math.random() * 3 | 0]; }
    // clip layers with cross-fades
    const w = this.want(); if (!this.lay.has(w)) this.lay.set(w, { w: this.lay.size ? 0 : 1, t: ['look', 'stretch', 'idle2'].includes(w) ? 0 : Math.random() * 6 }); let sum = 0; const kf = w === 'loco' ? 9 : 5;
    for (const [k, l] of this.lay) { l.w = damp(l.w, k === w ? 1 : 0, kf, dt); if (l.w < .004 && k !== w) this.lay.delete(k); else sum += l.w; }
    const v = this.speed / this.S, vw = C.walk.v, vr = C.run.v, wr = ss((v - vw * 1.35) / (vr * .8 - vw * 1.35)); if (v > .05) this.phase += dt * (v / (vw * (1 - wr) + vr * wr)) / (C.walk.n / C.walk.r * (1 - wr) + C.run.n / C.run.r * wr);
    for (const [k, l] of this.lay) { l.t += dt; const g = l.w / sum; if (k === 'loco') { if (wr < 1) sample(C.walk, this.phase * C.walk.n / C.walk.r, q, g * (1 - wr), hip); if (wr > 0) sample(C.run, this.phase * C.run.n / C.run.r, q, g * wr, hip); } else sample(C[k], l.t, q, g, hip); }
    norm(q);
    // overlay: seated conversation arms, or one-shot gestures
    const tk = this.talk, sh = this.shot; let ow = 0, om = null, oc = null, ot = 0, ol = true;
    if (sh) { sh.t += dt; const e = Math.min(1, sh.t * 4, (sh.L - sh.t) * 3.5); if (sh.t >= sh.L) this.shot = null; else { ow = ss(e); om = sh.m; oc = sh.c; ot = sh.t; ol = sh.loop; } }
    else if (this.sit > .5 && tk > .02) { ow = ss(tk) * .85; om = 'up'; oc = C[this.tkC]; ot = this.t; }
    if (oc) { const o = this.o; o.fill(0); sample(oc, ot, o, 1, om === 'all' ? this.oh || (this.oh = [0, 0, 0]) : null, ol); norm(o); const put = (i, k) => { qa.fromArray(o, i * 4); qb.fromArray(q, i * 4).slerp(qa, k).toArray(q, i * 4); }; if (om === 'all') { for (let i = 0; i < NB; i++) put(i, ow); for (let m = 0; m < 3; m++) hip[m] += (this.oh[m] - hip[m]) * ow; this.oh.fill(0); } else { for (const i of HN) put(i, ow * (om === 'head' ? 1 : .6)); if (om === 'up' || om === 'R') for (const i of AR) put(i, ow); if (om === 'up') { for (const i of AL) put(i, ow); put(IX.spine1, ow * .5); put(IX.spine2, ow * .5); } } }
    const s = this.sit, S = this.S, b0 = this.bones[0]; b0.position.set(this.restHip.x + hip[0] * S, this.restHip.y + hip[1] * S, this.restHip.z + hip[2] * S);
    if (s > .004) b0.position.lerp(t1.set(0, this.seatH + .105 * S + (this.bk || 0), -.03), s);
    // knees bent (ducking, washing, picking things up) and a knock on the head
    this.jg = damp(this.jg, this.jgT, 13, dt); const jg = this.jg * (1 - s); if (jg > .01) { b0.position.y -= jg * .40 * S; b0.position.z -= jg * .07 * S; this.mul(IX.spine, X, jg * .22); this.mul(IX.spine1, X, jg * .30); this.mul(IX.neck, X, -jg * .14); }
    if (this.pk > 0) { this.pk = Math.max(0, this.pk - dt * 1.7); const e = Math.min(1.1, this.pk) * Math.min(1, (this.pt = this.pk > 1.2 ? 0 : (this.pt || 0) + dt) * 9 + .35), w = Math.sin(this.pk * 26) * this.pk * .10; this.mul(IX.spine1, X, -.34 * e); this.mul(IX.spine2, Z, .22 * e * this.pks); this.mul(IX.neck, X, .55 * e); this.mul(IX.head, Z, (.38 * e + w) * this.pks); }
    if (this.lean > .01) { this.mul(IX.spine1, X, this.lean * .16); this.mul(IX.spine2, X, this.lean * .10); this.mul(IX.head, X, -this.lean * .16); }
    if (this.nap > .01) { this.mul(IX.spine1, X, -.12 * this.nap); this.mul(IX.neck, X, .35 * this.nap); this.mul(IX.head, X, .28 * this.nap); }
    if (this.id === 'bram' || this.rec.bk) for (const [k, g] of [['L', 1], ['R', -1]]) this.mul(IX['arm' + k], Z, g * .05);
    if (tk > .01) { const tt = this.t; this.mul(IX.head, X, tk * (Math.sin(tt * 3.1) * .022 + Math.sin(tt * 5.3) * .014)); this.mul(IX.head, Y, tk * Math.sin(tt * 1.7) * .035); }
    // gaze: spine -> neck -> head -> eyes
    let ty = 0, tp = 0; if (this.look) { t1.copy(this.look); this.root.worldToLocal(t1); t1.sub(t2.set(0, s > .5 ? this.seatH + this.eyeY - this.restHip.y + .105 : this.eyeY, .05)); ty = Math.atan2(t1.x, t1.z); tp = -Math.atan2(t1.y, Math.hypot(t1.x, t1.z)); if (Math.abs(ty) > 2) ty = tp = 0; ty = cl(ty, -1.25, 1.25); tp = cl(tp, -.5, .6); }
    this.ly = damp(this.ly, ty, 4.5, dt); this.lp = damp(this.lp, tp, 4.5, dt); const lk = 1 - this.dance;
    if (this.look || Math.abs(this.ly) > .01) { this.mul(IX.spine2, Y, this.ly * .16 * lk); this.mul(IX.neck, Y, this.ly * .30 * lk); this.mul(IX.head, Y, this.ly * .38 * lk); this.mul(IX.neck, X, this.lp * .32 * lk); this.mul(IX.head, X, this.lp * .42 * lk); }
    const sc = this.sac; sc[2] -= dt; if (sc[2] < 0) { sc[2] = .5 + Math.random() * 2.2; sc[0] = (Math.random() - .5) * (this.look ? .10 : .3); sc[1] = (Math.random() - .5) * .08; } this.ex = damp(this.ex || 0, this.ly * .16 + sc[0], 26, dt); this.ep = damp(this.ep || 0, this.lp * .2 + sc[1], 26, dt);
    q1.setFromAxisAngle(Y, this.ex); q2.setFromAxisAngle(X, this.ep); q1.multiply(q2); q1.toArray(q, IX.eyeL * 4); q1.toArray(q, IX.eyeR * 4);
    // legs when seated: keep the captured stance but plant the feet for this seat height
    if (s > .02) for (const [k, g] of [['L', 1], ['R', -1]]) { const a = IX['upleg' + k], f = IX['leg' + k], h = IX['foot' + k]; for (const i of [0, IX.spine]) this.fk(i); this.fk(a); this.fk(f); this.fk(h); const ft = this.wp[h], hi = this.seatH > .6; t6.set(cl(Math.abs(ft.x), .07, this.kn || .16) * g, (hi ? this.seatH - .47 : 0) + this.J[h].y, hi ? .30 : cl(ft.z, .30, .46)); if (this.kaki) t6.copy(this.kaki[k]); this.ik(IX.spine, a, f, h, t6.clone(), s, t5.set(g * .12, .5, 1).clone(), true); this.fk(f); q3.copy(this.wq[f]).invert(); q2.setFromAxisAngle(Y, g * .14); q3.multiply(q2); qb.fromArray(q, h * 4).slerp(q3, s).toArray(q, h * 4); this.setQ(IX['toe' + k], X, 0, s); }
    if (jg > .02) for (const [k, g] of [['L', 1], ['R', -1]]) { for (const i of [0, IX.spine]) this.fk(i); const a = IX['upleg' + k], f = IX['leg' + k], h = IX['foot' + k]; this.fk(a); this.fk(f); this.fk(h); this.ik(IX.spine, a, f, h, V(this.J[h].x * 1.25, this.J[h].y, this.J[h].z + g * .09 * S), Math.min(1, jg * 4), V(g * .28, .1, 1), true); }
    this.gyw = damp(this.gyw || 0, this.nada == null ? 0 : 1, 7, dt); if (this.nada != null) this.gyn = this.nada; if (this.gyw > .01 && s < .1) this.joged(this.gyn, this.gyw);
    // arms
    for (let i = 0; i <= IX.head; i++) this.fk(i);
    for (const [k, sg] of [['L', 1], ['R', -1]]) {
      let tg = this.handT[k], ho = tg?.o || this.handO[k] || (this.held[k] ? this.held[k].userData.ho || (this.held[k].userData.mid ? 'box' : 'cup') : this.tarik ? 'tali' : null); if (k === 'L' && this.held.R?.userData.mid) ho = 'box'; const kk = this.h / 1.72, pole = t5.set(sg * .6, -.8, -.35).clone();
      if (this.waveT && k === 'R') { tg = V(-.30 * kk - .05 * Math.sin(this.t * 9), 1.47 * kk + (this.sit > .5 ? this.seatH - .90 : 0), .20); ho = 'wave'; pole.set(-.42, -1, .06); } else if (this.lipat && this.speed < .1) { tg = V(k === 'R' ? .055 : -.065, (k === 'R' ? 1.215 : 1.145) * kk, k === 'R' ? .285 : .235); ho = 'lipat'; pole.set(sg * .75, -.65, -.1); }
      const want = tg ? 1 : 0; let H = tg; if (!tg && this.nap > .3) H = t1.set(sg * .08, this.seatH + .19, .20);
      this.handW[k] = damp(this.handW[k], want || (H ? .9 : 0), this.hw || 9, dt); if (H) { if (this.handW[k] < .05) { const h = IX['hand' + k]; for (const n of ['shoulder', 'arm', 'fore', 'hand']) this.fk(IX[n + k]); this.handP[k].copy(this.wp[h]); } this.handP[k].lerp(H, 1 - Math.exp(-(this.hk || 10) * dt)); }
      if (this.handW[k] > .01) { this.ik(IX['shoulder' + k], IX['arm' + k], IX['fore' + k], IX['hand' + k], this.handP[k], this.handW[k], pole); const h = IX['hand' + k]; if (ho) { let d, n; if (ho.d) { d = ho.d; n = ho.n; } else { const [a, b] = HO[ho]; d = V(a[0] * -sg, a[1] + (ho === 'wave' ? 0 : 0), a[2]); n = V(b[0] * -sg, b[1], b[2]); if (ho === 'wave') d.x += Math.sin(this.t * 9) * .20; } basis(d, n, qh, m2).multiply(this.fx[k].q0); for (const e of ['shoulder', 'arm', 'fore']) this.fk(IX[e + k]); qr.copy(this.wq[IX['fore' + k]]).invert().multiply(qh); qb.fromArray(q, h * 4).slerp(qr, Math.min(1, this.handW[k] * 1.05)).toArray(q, h * 4); } else qb.fromArray(q, h * 4).slerp(q3.identity(), this.handW[k] * .7).toArray(q, h * 4); }
      const g = this.grip[k] = damp(this.grip[k], this.gripT[k], 9, dt), f = this.fx[k], gw = Math.max(this.handW[k] * .8, ss((g - .27) / .2)) * (ho === 'wave' ? .35 : 1); if (gw > .02) for (let i = 0; i < 5; i++) { const gi = !i && this.held[k]?.userData.r ? -1.05 : i === 1 && this.idx && k === 'R' ? this.idx.v : Math.max(.14, g), m = i ? [.95, 1.25, .8] : [.35, .4, .5]; 'abc'.split('').forEach((c, j) => this.setQ(IX[`f${i}${c}${k}`], f.a[i], gi * m[j], gw)); }
    }
    for (let i = 0; i < NB; i++) this.bones[i].quaternion.fromArray(q, i * 4); this.dirty = true;
    // face
    const tt = this.t; this.nb -= dt; if (this.nb < 0) { this.blink = 1; this.nb = 1.4 + Math.random() * 3.8; } this.blink = Math.max(0, this.blink - dt * 6.5); this.smile = damp(this.smile, this.smileT, 4, dt);
    const bl = Math.max(this.nap > .5 ? 1 : 0, Math.sin(Math.min(1, this.blink) * Math.PI), cl(this.lp * .35, 0, .3)), en = Math.max(0, .55 + .45 * Math.sin(tt * 2.3) + .2 * Math.sin(tt * 1.1 + 2)), vx = this.vox ? this.vox() : -1, aa = vx >= 0 ? Math.min(1, vx * (1.5 + .3 * Math.sin(tt * 9))) : tk * en * Math.max(0, .34 + .36 * Math.sin(tt * 14.3) + .22 * Math.sin(tt * 8.7 + 1)), oh = vx >= 0 ? Math.min(1, vx * .8) * Math.max(0, .5 + .5 * Math.sin(tt * 7.3)) : tk * en * Math.max(0, .25 * Math.sin(tt * 6.1 + 2) + .3 * Math.sin(tt * 10.9));
    const ch = this.chew ? Math.max(0, Math.sin(tt * 11)) * .22 : 0; for (const m of this.meshes) if (m.face) { const I = m.morphTargetInfluences; I[0] = bl; I[1] = Math.min(.30, aa * .42 + ch); I[2] = Math.min(.24, oh * .4); I[3] = this.smile * (1 - aa * .5); I[4] = tk * (.25 + .3 * Math.sin(tt * 1.9)) + this.smile * .15; }
    this.mr = damp(this.mr, this.miring, 6, dt); this.root.rotation.set(this.mr, this.yaw, this.gl || 0);
  }
}
// where the hands go while dancing: thumbs in front, both up in the air, or one after the other
export const lambaian = (n, sg, kk, gaya, o = V()) => gaya === 0 ? o.set(sg * .19 + .13 * Math.sin(n), (1.22 + .09 * Math.sin(n * 2 + sg)) * kk, .40) : gaya === 1 ? o.set(sg * .22 + .17 * Math.sin(n), (1.74 + .05 * Math.cos(n * 2)) * kk, .12) : o.set(sg * .27, (1.12 + .46 * Math.max(0, Math.sin(n + (sg > 0 ? Math.PI : 0)))) * kk, .34);
// someone who skipped lunch: the same bones, a cheaper body, a crooked walk. Besides walking and grabbing they can be knocked
// into the air, frozen, set dancing, and driven round in circles by too much chilli
export class Zombi extends Actor {
  constructor(id, rec) { super(id, {}, { rec, ringan: 1 }); this.zom = 1; this.k = Math.random() * 9; this.sk = 1; this.hidup = false; this.sembuh = this.ser = this.kaget = 0; this.pulih(); }
  besar(s) { this.sk = s; this.root.scale.setScalar(s); }
  mul_(r, g, b) { this.far.material.uniforms.uT.value.set(r, g, b); }
  lod() { }
  pulih() { this.ud = 0; this.ty = this.tv = this.tp = this.tw = this.rb = 0; this.beku = this.pedas = 0; this.joget = 0; this.jw = this.pw = 0; this.sd = 0; this.putar = 0; this.dx = this.dz = this.kil = 0; }
  // up in the air: turns over in flight, bounces once, lies there for a moment and gets up again
  terbang(v, arah = 1) { this.ud = 1; this.tv = v; this.ty = Math.max(.01, this.ty); this.tw = arah * (4.5 + Math.random() * 5.5); this.rb = 0; this.ser = 0; }
  udara(dt) {
    if (this.ud === 1) { this.tv -= 11.5 * dt; this.ty += this.tv * dt; this.tp += this.tw * dt; if (this.ty <= 0 && this.tv < 0) { this.ty = 0; if (this.tv < -3) { this.tv *= -.36; this.tw *= .45; return 'pantul'; } this.ud = 2; this.rb = 0; this.tj = Math.round((this.tp - Math.PI / 2) / Math.PI) * Math.PI + Math.PI / 2; return 'jatuh'; } }
    else if (this.ud === 2) { this.rb += dt; const b = this.rb, naik = Math.round(this.tj / (2 * Math.PI)) * 2 * Math.PI; if (b < .75) this.tp = damp(this.tp, this.tj, 16, dt); else { const k = ss((b - .75) / .5); this.tp = this.tj + (naik - this.tj) * k; } if (b > 1.27) { this.ud = 0; this.tp = this.ty = 0; return 'bangun'; } }
    return null;
  }
  update(dt) {
    if (!this.root.visible) return; if (this.beku > 0) dt = 0; this.t += dt; this.jw = damp(this.jw, this.joget ? 1 : 0, 7, dt); this.pw = damp(this.pw, this.pedas > 0 ? 1 : 0, 9, dt);
    const q = this.q, hip = this.hip, C = this.C, t = this.t, k = this.k, S = this.S, se = this.sembuh > 0 ? ss(this.sembuh / .9) : 0, jg = this.jw, pd = this.pw, ud = this.ud, z = (1 - se) * (1 - jg), v = this.speed / S / this.sk, w = Math.min(1, v * 2.2), c = v > 1.9 ? C.run : C.walk; q.fill(0); hip[0] = hip[1] = hip[2] = 0;
    if (ud === 1 || ud === 3) sample(C.run, t * 2.6 + k, q, 1, null); else { const u = 1 - jg; this.phase += dt * v / c.v / (c.n / c.r) * (1 + z * .42 * Math.sin(t * 2.3 + k)); if (w > .01) sample(c, this.phase * c.n / c.r, q, w * u, hip); if (w < .99) sample(C.idle, t + k, q, (1 - w) * u, hip); if (jg > .01) sample(C.idle, t + k, q, jg, hip); } norm(q);
    const b0 = this.bones[0], girang = this.sembuh > .04 && this.sembuh < .86 && !ud ? (this.sembuh - .04) / .82 : 0, rb = Math.abs(Math.sin(this.tp));
    b0.position.set(this.restHip.x + hip[0] * S, this.restHip.y + hip[1] * S - .02 * z, this.restHip.z + hip[2] * S); if (ud) b0.position.y = this.restHip.y * (1 - rb) + .15 * rb + this.ty / this.sk; if (girang) { b0.position.y += Math.sin(girang * Math.PI) * .46; this.mul(0, Y, ss(girang) * 2 * Math.PI); } if (ud) { this.mul(0, X, this.tp); if (this.putar) this.mul(0, Y, this.putar); }
    if (!ud) { this.mul(IX.spine1, X, .20 * z - Math.min(1, this.kaget * 5) * .42 - pd * .16); this.mul(IX.spine1, Z, Math.sin(t * (1.7 + pd * 9) + k) * .11 * z); this.mul(IX.neck, X, -.12 * z - pd * .2); this.mul(IX.head, Z, (.24 * Math.sin(k * 5) + .09 * Math.sin(t * 1.3 + k)) * z); this.mul(IX.head, X, -.05 * z - pd * .22); }
    if (jg > .01 && !ud) this.joged(this.nada || 0, jg);
    for (let i = 0; i <= IX.head; i++) this.fk(i); const kk = this.h / 1.72, p = this.ser > 0 ? Math.sin((1 - this.ser / .85) * Math.PI) : 0;
    if (!ud) for (const [s, sg] of [['L', 1], ['R', -1]]) {
      const up = (this.lambai && s === 'R') || (girang > .02 && girang < .98), jo = jg > .05 && !up, W = up ? Math.max(se, girang ? .9 : 0) : jo ? jg * .96 : z * .96; if (W < .02) { continue; }
      const tg = jo ? lambaian(this.nada || 0, sg, kk, (k * 3 | 0) % 3, t6) : pd > .3 && !up ? t6.set(sg * (.13 + .05 * Math.sin(t * 21 + sg)), (1.40 + .05 * Math.sin(t * 25 + sg * 2)) * kk, (.27 + .05 * Math.sin(t * 23 + sg)) * kk) : up ? t6.set(girang ? sg * .34 * kk : -.30 * kk - .06 * Math.sin(t * 9), (girang ? 1.86 : 1.50) * kk, .16) : t6.set(sg * (.15 + .05 * Math.sin(t * 1.9 + k + sg)), (1.16 + .07 * Math.sin(k * 3 + sg * 2) + .05 * Math.sin(t * 2.6 + sg + k) + p * .22) * kk, (.44 + p * .10) * kk);
      if (girang) tg.y += Math.sin(girang * Math.PI) * .46; this.ik(IX['shoulder' + s], IX['arm' + s], IX['fore' + s], IX['hand' + s], tg.clone(), W, V(sg * .7, -.7, -.2)); if (!up && !jo) this.setQ(IX['hand' + s], X, .5 + .2 * Math.sin(t * 2 + sg), .8 * z);
    }
    for (let i = 0; i < NB; i++) this.bones[i].quaternion.fromArray(q, i * 4); this.dirty = true;
    this.root.rotation.set(0, this.yaw + (this.beku > 0 ? Math.sin(this.beku * 61) * .05 * Math.min(1, this.beku) : 0), 0); this.root.position.y = pd * Math.abs(Math.sin(t * 11 + k)) * .12;
  }
}
