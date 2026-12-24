// Loading helpers: packed binaries (gzip + base64 inside JSON), textures, progress.
import * as T from 'three';
const seen = { got: 0, need: 0, cb: null };
export const onProgress = f => { seen.cb = f; };
export const expect = n => { seen.need += n; };
const small = matchMedia('(pointer: coarse)').matches; // phones: keep some textures smaller in memory
const tick = n => { seen.got += n; seen.cb && seen.cb(Math.min(1, seen.got / Math.max(1, seen.need))); };
export async function bytes(url, again = 3) {
  try { return await grab(url); } catch (e) { if (!again) throw e; await new Promise(r => setTimeout(r, 700 * (4 - again))); return bytes(url, again - 1); } // shaky mobile signal: try again
}
async function grab(url) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(url + ' ' + r.status);
  if (!r.body) { const b = new Uint8Array(await r.arrayBuffer()); tick(b.length); return b; }
  const rd = r.body.getReader(), parts = []; let n = 0;
  for (;;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); n += value.length; tick(value.length); }
  const out = new Uint8Array(n); let o = 0; for (const p of parts) { out.set(p, o); o += p.length; }
  return out;
}
export async function pack(url) {
  const j = JSON.parse(new TextDecoder().decode(await bytes(url)));
  const s = atob(j.gz), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i);
  const buf = await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  return { meta: j.meta, buf };
}
export async function tex(url, o = {}) {
  const b = await bytes(url), type = url.endsWith('.webp') ? 'image/webp' : url.endsWith('.png') ? 'image/png' : 'image/jpeg';
  const src = URL.createObjectURL(new Blob([b], { type })); let im = new Image(); im.src = src; await im.decode(); URL.revokeObjectURL(src);
  if (small && o.cap && im.width > o.cap) { const c = document.createElement('canvas'); c.width = o.cap; c.height = Math.round(im.height * o.cap / im.width); const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(im, 0, 0, c.width, c.height); im = c; }
  const t = new T.Texture(im); t.flipY = false; t.colorSpace = o.linear ? T.NoColorSpace : T.SRGBColorSpace;
  if (o.repeat) t.wrapS = t.wrapT = T.RepeatWrapping;
  t.anisotropy = o.aniso || 4; if (o.nomip) { t.generateMipmaps = false; t.minFilter = T.LinearFilter; }
  t.needsUpdate = true; return t;
}
