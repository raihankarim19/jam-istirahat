// Light that lives for half a second: rings that open on the ground or face you, sparks, and small loose pieces that fly and fall.
// Everything is drawn from fixed pools, so a busy moment costs the same as a quiet one.
import * as T from 'three';
const PI = Math.PI, H = PI / 2, R = Math.random;
const dasar = { transparent: true, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide };
const UV = 'varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
export const cahaya = (fragmentShader, uniforms, vertexShader = UV) => new T.ShaderMaterial({ ...dasar, uniforms, vertexShader, fragmentShader });
export const tempel = (g, o, z = 6) => { o.renderOrder = z; o.visible = false; o.frustumCulled = false; g.scene.add(o); return o; };
export function cincinan(g, n = 14, warna = [1, 1, 1]) {
  const bidang = new T.PlaneGeometry(2, 2), L = Array.from({ length: n }, () => { const o = tempel(g, new T.Mesh(bidang, cahaya('varying vec2 u;varying float y;uniform vec3 c;uniform float k,w,isi,tg;void main(){float r=length(u);if(r>1.)discard;float a=smoothstep(w,0.,abs(r-(1.-w)))+isi*r*r;gl_FragColor=vec4(c*a*k*mix(1.,smoothstep(0.,.7,y),tg),1.);}', { c: { value: new T.Vector3() }, k: { value: 0 }, w: { value: .16 }, isi: { value: .15 }, tg: { value: 0 } }, 'varying vec2 u;varying float y;void main(){u=uv*2.-1.;vec4 q=modelMatrix*vec4(position,1.);y=q.y;gl_Position=projectionMatrix*viewMatrix*q;}'))); o.t = 1; o.d = 0; return o; }); let i = 0;
  return { semua: L,
    // a ring that opens: flat on the ground, or facing you
    buka(x, y, z, o = {}) { const q = L[i = (i + 1) % n], u = q.material.uniforms; q.position.set(x, y, z); q.t = 0; q.d = o.d || .45; q.r0 = o.r0 ?? .1; q.r1 = o.r1 ?? 1.2; q.kk = o.k ?? 1; q.tegak = !!o.tegak; u.c.value.set(...(o.c || warna)); u.w.value = o.w ?? .16; u.isi.value = o.isi ?? .15; u.tg.value = o.tegak ? 1 : 0; q.linier = o.linier; if (!q.tegak) q.rotation.set(-H, 0, 0); q.visible = true; return q; },
    jalan(dt, cam) { for (const q of L) { if (!q.visible) continue; q.t += dt; const k = q.t / q.d; if (k >= 1) { q.visible = false; continue; } const e = q.linier ? k : 1 - (1 - k) ** 2.4; q.scale.setScalar(q.r0 + (q.r1 - q.r0) * e); q.material.uniforms.k.value = q.kk * (1 - k) ** 1.2; if (q.tegak) q.quaternion.copy(cam.quaternion); } },
    bersih() { for (const q of L) q.visible = false; } };
}
// rice, confetti, ice and crumbs: one box, many times over
export function serpihan(g, mat, N = 170) {
  const o = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1), mat, N), L = Array.from({ length: N }, () => ({ t: 9, d: 0, p: new T.Vector3(), v: new T.Vector3(), r: new T.Euler(), w: new T.Vector3(), s: new T.Vector3() })), W = new T.Color(), m = new T.Matrix4(), q = new T.Quaternion(), z = new T.Vector3(); let at = 0;
  o.instanceMatrix.setUsage(T.DynamicDrawUsage); for (let i = 0; i < N; i++) o.setColorAt(i, W.set('#fff')); o.frustumCulled = false; o.visible = false; o.count = N; g.scene.add(o); for (let i = 0; i < N; i++) o.setMatrixAt(i, m.makeScale(0, 0, 0));
  return { o,
    tambah(x, y, z, n, k) { for (let i = 0; i < n; i++) { const j = at = (at + 1) % N, b = L[j], a = R() * 2 * PI, v = k.v * (.35 + R() * .8); b.t = 0; b.d = (k.t || 1.4) * (.7 + R() * .6); b.p.set(x + (R() - .5) * (k.r || .2), y + (R() - .5) * (k.r || .2), z + (R() - .5) * (k.r || .2)); b.v.set(Math.cos(a) * v, (k.up || 2) * (.5 + R() * .7), Math.sin(a) * v); b.r.set(R() * 6, R() * 6, R() * 6); b.w.set((R() - .5) * 22, (R() - .5) * 22, (R() - .5) * 22); const s = .7 + R() * .6; b.s.set(k.s[0] * s, k.s[1] * s, k.s[2] * s); b.g = k.g ?? 8; b.seret = k.seret ?? .4; o.setColorAt(j, W.set(k.c[R() * k.c.length | 0])); } o.instanceColor.needsUpdate = true; o.visible = true; },
    jalan(dt) { if (!o.visible) return; let ada = 0; for (let i = 0; i < N; i++) { const b = L[i]; if (b.t >= b.d) { if (!b.nol) { b.nol = 1; o.setMatrixAt(i, m.makeScale(0, 0, 0)); } continue; } b.nol = 0; ada = 1; b.t += dt; b.v.y -= b.g * dt; const s = 1 - Math.min(1, dt * b.seret); b.v.x *= s; b.v.z *= s; if (b.g < 5) b.v.y *= 1 - Math.min(1, dt * 1.6); b.p.addScaledVector(b.v, dt); if (b.p.y < .02) { b.p.y = .02; b.v.y *= -.32; b.v.x *= .6; b.v.z *= .6; b.w.multiplyScalar(.5); } b.r.x += b.w.x * dt; b.r.y += b.w.y * dt; b.r.z += b.w.z * dt; m.compose(b.p, q.setFromEuler(b.r), z.copy(b.s).multiplyScalar(Math.min(1, (b.d - b.t) * 4))); o.setMatrixAt(i, m); } o.instanceMatrix.needsUpdate = true; if (!ada) o.visible = false; },
    bersih() { for (const b of L) b.t = 9; o.visible = false; } };
}
