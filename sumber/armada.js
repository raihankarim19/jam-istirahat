// Everything on wheels: parked cars and scooters, traffic on the main road, and the one you ride yourself.
import * as T from 'three';
import { G, kendMat } from './shade.js';
import { pack } from './load.js';
import { probe } from './world.js';
import { terhalang } from './luar.js';
const PI = Math.PI, V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), M = new T.Matrix4(), Q = new T.Quaternion(), E = new T.Euler(0, 0, 0, 'YXZ'), P = V(), SC = V(1, 1, 1), C = new T.Color(), fr = new T.Frustum(), PV = new T.Matrix4(), sph = new T.Sphere(), bx = new T.Box3();
export const UK = { mpv: [4.42, 1.76, 1.69], suv: [4.58, 1.83, 1.81], hatch: [3.76, 1.66, 1.5], motor: [1.9, .7, 1.2] };
const cu = { value: Array.from({ length: 6 }, () => V()), k: 1 };
// light around a point, squeezed into three vectors (one per colour): direction in xyz, average in w
function cahaya(q, x, y, z) { cu.k = 1; probe(cu, x, y, z, 1.0); const f = cu.value; ['x', 'y', 'z'].forEach((c, i) => { const m = (f[0][c] + f[1][c] + f[2][c] + f[3][c] + f[4][c] + f[5][c]) / 6; q[i * 4] = (f[0][c] - f[1][c]) / 2; q[i * 4 + 1] = (f[2][c] - f[3][c]) / 2; q[i * 4 + 2] = (f[4][c] - f[5][c]) / 2; q[i * 4 + 3] = m; }); return q; }
const wadah = (geo, mat, n) => { // room for n copies of one shape
  const g = new T.BufferGeometry(); g.index = geo.index; for (const k in geo.attributes) g.setAttribute(k, geo.attributes[k]); for (const [k, w] of [['aW', 3], ['aR', 4], ['aG', 4], ['aB', 4]]) { const a = new T.InstancedBufferAttribute(new Float32Array(n * w), w); a.setUsage(T.DynamicDrawUsage); g.setAttribute(k, a); }
  const m = new T.InstancedMesh(g, mat, n); m.instanceMatrix.setUsage(T.DynamicDrawUsage); m.frustumCulled = false; m.count = 0; m.cap = n; m.layers.enable(2); return m;
};
const isi = (m, q) => { const i = m.count; if (i >= m.cap) return false; m.setMatrixAt(i, q.mat); const a = m.geometry.attributes; a.aW.array.set(q.w, i * 3); a.aR.array.set(q.a.subarray(0, 4), i * 4); a.aG.array.set(q.a.subarray(4, 8), i * 4); a.aB.array.set(q.a.subarray(8, 12), i * 4); m.count = i + 1; return true; };
const kirim = m => { if (!m.count) return; m.instanceMatrix.needsUpdate = true; for (const k of ['aW', 'aR', 'aG', 'aB']) m.geometry.attributes[k].needsUpdate = true; };
export async function armada(tx) {
  const p = await pack('kend'), geo = {}, A = (K, a) => new K(p.buf, a[0], a[1]);
  for (const e of p.meta.meshes) { const g = new T.BufferGeometry(), q = A(Uint16Array, e.pos), F = new Float32Array(e.v * 3); for (let i = 0; i < F.length; i++) F[i] = q[i] / 65535 * e.ex[i % 3] + e.lo[i % 3]; g.setAttribute('position', new T.BufferAttribute(F, 3)); g.setAttribute('normal', new T.BufferAttribute(A(Int8Array, e.nrm).slice(), 4, true)); g.setAttribute('uv', new T.BufferAttribute(A(Float32Array, e.uv).slice(), 2)); g.setAttribute('aCol', new T.BufferAttribute(A(Uint8Array, e.col).slice(), 4, true)); g.setIndex(new T.BufferAttribute(A(e.w === 2 ? Uint16Array : Uint32Array, e.idx).slice(), 1)); geo[e.n] = g; }
  const mat = {}; for (const k of ['mpv', 'suv', 'hatch', 'motor']) mat[k] = kendMat(tx['t_' + k], tx['n_' + k]); mat.visor = mat.motor.clone(); { const f = mat.motor.onBeforeCompile; mat.visor.transparent = true; mat.visor.depthWrite = false; mat.visor.onBeforeCompile = s => { f(s); s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', 'float gF=pow(1.-saturate(abs(dot(normal,geometryViewDir))),3.);gl_FragColor=vec4(outgoingLight,.42+.5*gF);'); }; mat.visor.customProgramCacheKey = () => 'visor'; }
  const grup = new T.Group(), L0 = {}, L1 = {}, BY = {}, semua = [], CAP = { mpv: [6, 26], suv: [6, 22], hatch: [6, 22], motor: [9, 44] }; grup.name = 'rombongan'; grup.matrixAutoUpdate = false;
  for (const k in CAP) { L0[k] = wadah(geo[k + 0], mat[k], CAP[k][0]); L1[k] = wadah(geo[k + 1], mat[k], CAP[k][1]); BY[k] = wadah(geo[k + 1], mat[k], CAP[k][1]); BY[k].visible = false; grup.add(L0[k], L1[k], BY[k]); }
  const taruh = q => { E.set(q.pitch || 0, q.yaw, q.roll || 0); Q.setFromEuler(E); P.set(q.x, q.y || 0, q.z); SC.setScalar(q.s ?? 1); M.compose(P, Q, SC); q.mat.copy(M); };
  const tambah = (m, x, z, yaw, w, o = {}) => { C.set(w); const q = { m, x, z, yaw, w: [C.r, C.g, C.b], mat: new T.Matrix4(), a: new Float32Array(12), on: true, ...o }; taruh(q); semua.push(q); return q; };
  // soft dark patch under whatever moves, and lamps after dark
  const gs = new T.PlaneGeometry(1, 1); gs.rotateX(-PI / 2); const bay = new T.InstancedMesh(gs, new T.ShaderMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, vertexShader: 'varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 u;void main(){vec2 a=abs(u);float d=length(max(a-vec2(.62,.80),0.)/vec2(.38,.20));gl_FragColor=vec4(0.,0.,0.,.72*smoothstep(1.,0.,d));}' }), 24); bay.frustumCulled = false; bay.count = 0; bay.renderOrder = 2.2; bay.name = 'glow bay'; grup.add(bay);
  const lm = new T.InstancedMesh(new T.PlaneGeometry(1, 1), new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: { k: { value: 0 } }, vertexShader: 'attribute vec4 aW;varying vec2 u;varying vec4 c;void main(){u=uv*2.-1.;c=aW;vec4 w=instanceMatrix*vec4(aW.w>1.5?vec3(position.x,0.,-position.y):vec3(0.),1.);vec4 v=viewMatrix*w;if(aW.w<1.5)v.xy+=position.xy*(.55+.012*length(v.xyz));gl_Position=projectionMatrix*v;}', fragmentShader: 'varying vec2 u;varying vec4 c;uniform float k;void main(){float d=length(u),a=c.w>1.5?smoothstep(1.,.0,length(u*vec2(1.,1.)))*.55*smoothstep(-1.,-.5,u.y):pow(max(0.,1.-d),2.6)*3.2+smoothstep(.16,.08,d)*6.;gl_FragColor=vec4(c.rgb*a*k,1.);}' }), 96); lm.geometry.setAttribute('aW', new T.InstancedBufferAttribute(new Float32Array(96 * 4), 4)); lm.frustumCulled = false; lm.count = 0; lm.renderOrder = 7; lm.name = 'glow lampu'; grup.add(lm); for (const m of grup.children) m.zone = 9; // never treated as small clutter
  const titik = (q, x, y, z, r, gg, b, w, sx = 1, sz = 1) => { const i = lm.count; if (i >= 96) return; M.makeTranslation(x, y, z); if (w > 1.5) M.scale(P.set(sx, 1, sz)); M.premultiply(q.mat); lm.setMatrixAt(i, M); lm.geometry.attributes.aW.array.set([r, gg, b, w], i * 4); lm.count = i + 1; };
  const g = {
    grup, geo, mat, semua, L0, tambah, taruh, cahaya, UK, malam: 0,
    hapus(q) { const i = semua.indexOf(q); if (i >= 0) semua.splice(i, 1); g.kotor = true; },
    terang() { for (const q of semua) q.basi = true; g.kotor = true; }, // the light changed: look it up again
    satu(n, m) { const o = wadah(geo[n], mat[m], 1); o.zone = 9; o.count = 1; if (m === 'visor') { o.renderOrder = 6; o.layers.disable(2); } grup.add(o); return { o, isi(X, w, a) { o.count = 0; isi(o, { mat: X, w, a }); kirim(o); }, lihat(v) { o.visible = v; } }; },
    // which copies are worth drawing, and how finely
    pilih(cam, q_) {
      PV.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); fr.setFromProjectionMatrix(PV); for (const k in L0) L0[k].count = L1[k].count = 0; bay.count = lm.count = 0; const c = cam.position, near = [6.5, 10, 15][q_], mlm = g.malam > .5, t = Math.tan(cam.fov * PI / 360) / .55;
      for (const q of semua) {
        if (!q.on) continue; const d = Math.hypot(q.x - c.x, q.z - c.z) * t, r = q.m === 'motor' ? 1.1 : 2.6; if (q.dyn) taruh(q); if (d > 170) continue; sph.center.set(q.x, .8, q.z); sph.radius = r; if (!fr.intersectsSphere(sph)) continue;
        bx.min.set(q.x - r, 0, q.z - r); bx.max.set(q.x + r, 1.9, q.z + r); if (terhalang(c, bx)) continue; if (q.basi !== false || q.dyn) { cahaya(q.a, q.x, .9, q.z); q.basi = false; }
        if (!q.tutup && !q.hero) { if (!(d < near && isi(L0[q.m], q))) isi(L1[q.m], q); }
        if (q.dyn && !q.tutup && bay.count < 24) { const [l, w] = UK[q.m]; E.set(0, q.yaw, 0); Q.setFromEuler(E); P.set(q.x, .012, q.z); SC.set(w * 1.25, 1, l * 1.12); bay.setMatrixAt(bay.count++, M.compose(P, Q, SC)); }
        if (mlm && q.lampu) { if (q.m === 'motor') { titik(q, 0, .945, .54, 1, .93, .8, 0); titik(q, 0, .80, -.98, 1, .06, .03, 0); titik(q, 0, .03, 3.0, 1, .9, .72, 2, 2.6, 5.2); } else { const [l, w, h] = UK[q.m], y = h * .41, e = w * .37; for (const s of [-1, 1]) { titik(q, s * e, y, l * .5 + .03, 1, .95, .84, 0); titik(q, s * e, h * .55, -l * .5 - .03, 1, .05, .03, 0); } titik(q, 0, .03, l * .5 + 3.6, 1, .92, .76, 2, 3.8, 7.6); } }
      }
      for (const k in L0) { kirim(L0[k]); kirim(L1[k]); L0[k].visible = L0[k].count > 0; L1[k].visible = L1[k].count > 0; } bay.instanceMatrix.needsUpdate = true; bay.visible = bay.count > 0; lm.visible = lm.count > 0; if (lm.count) { lm.instanceMatrix.needsUpdate = true; lm.geometry.attributes.aW.needsUpdate = true; lm.material.uniforms.k.value = g.malam; }
    },
    // the sun sees all of them, a hair slimmer so that nothing shades itself
    semua_(on) { for (const k in L0) { if (on) { const b = BY[k]; b.count = 0; for (const q of semua) if (q.on && !q.tutup && !q.hero && q.m === k && b.count < b.cap) { M.copy(q.mat).scale(SC.setScalar(.975)); b.setMatrixAt(b.count++, M); } b.instanceMatrix.needsUpdate = true; b.visible = b.count > 0; L0[k]._v = L0[k].visible; L1[k]._v = L1[k].visible; L0[k].visible = L1[k].visible = false; } else { BY[k].visible = false; L0[k].visible = L0[k]._v; L1[k].visible = L1[k]._v; } } bay.visible = on ? false : bay.count > 0; lm.visible = on ? false : lm.count > 0; }
  };
  return g;
}
// ------------------------------------------------ the main road: keep left, keep your distance, wait for people crossing
const WR = ['#d9dcdf', '#1c2026', '#8a8d90', '#e9e7e0', '#7d1f1c', '#2a3f5c', '#cfd2d4', '#15171a', '#5b6b4a', '#a9adb0', '#e6e6e2', '#3a2f28'];
export function lalulintas(A, n) {
  const L = [], rnd = (a, b) => a + Math.random() * (b - a), J = ['mpv', 'mpv', 'suv', 'hatch', 'hatch', 'mpv'];
  for (let i = 0; i < n; i++) { const a = i % 2 ? 1 : -1, x = -118 + (i + .5) / n * 236 + rnd(-6, 6), q = A.tambah(J[i % 6], x, a > 0 ? 64.55 : 69.45, a * PI / 2, WR[(i * 7 + 3) % 12], { dyn: 1, lampu: 1, arah: a, v: rnd(7, 10), v0: rnd(7.5, 11) }); L.push(q); }
  return { L, henti: 0, // henti: somebody is on the crossing
    langkah(dt) { for (const q of L) { let ahead = 60; for (const o of L) if (o !== q && o.arah === q.arah) { const d = (o.x - q.x) * q.arah; if (d > 0 && d < ahead) ahead = d; } let want = q.v0; if (ahead < 16) want = Math.min(want, Math.max(0, (ahead - 6.2) * 1.0)); if (this.henti) { const d = (-5 - q.arah * 5.2 - q.x) * q.arah; if (d > -.6 && d < 26) want = Math.min(want, d < .5 ? 0 : d * .62); } q.v += Math.max(-7 * dt, Math.min(2.4 * dt, want - q.v)); if (q.v < .02) q.v = 0; q.x += q.arah * q.v * dt; q.z += ((q.arah > 0 ? 64.55 : 69.45) - q.z) * Math.min(1, dt); if (q.x * q.arah > 126) { q.x = -126 * q.arah; const dep = Math.min(...L.filter(o => o !== q && o.arah === q.arah).map(o => (o.x - q.x) * q.arah).filter(d => d > 0), 99); if (dep < 9) q.x -= q.arah * (9 - dep); C.set(WR[Math.random() * 12 | 0]); q.w = [C.r, C.g, C.b]; q.v0 = rnd(7.5, 11.5); } q.s = Math.min(1, (128 - Math.abs(q.x)) / 6 + .02); } } };
}
