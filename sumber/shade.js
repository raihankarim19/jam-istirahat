// Shared lighting model: baked day + lamp lightmaps, ambient-cube probes for moving things,
// analytic body occlusion, box-projected reflections and the planar floor mirror.
import * as T from 'three';
export const G = {
  uDay: { value: new T.Color(1, 1, 1) }, uLamp: { value: new T.Color(1, 1, 1) }, uPadam: { value: 0 },
  uLM: { value: null }, uLM2: { value: null }, uLMR: { value: new T.Vector2(4, 4) },
  uSph: { value: Array.from({ length: 20 }, () => new T.Vector4(0, -50, 0, 0)) },
  uRefl: { value: null }, uRes: { value: new T.Vector2(1, 1) }, uReflOn: { value: 0 }, uReflM: { value: new T.Matrix4() },
  uBoxMin: { value: new T.Vector3(-7.5, 0, -7.2) }, uBoxMax: { value: new T.Vector3(8.6, 2.85, 4.5) }, uBoxPos: { value: new T.Vector3(0.6, 1.5, -1.6) },
  uEnvK: { value: 1 }, uTime: { value: 0 },
  uShT: { value: null }, uShM: { value: new T.Matrix4() }, uKey: { value: new T.Vector3(.34, .86, .38).normalize() }, uShOn: { value: 0 }, uCut: { value: .05 }, uLow: { value: 0 }, uShK: { value: new T.Vector3(.55, 0, .16) }, uSunB: { value: 1 },
  uSunD: { value: new T.Vector3(-.4, .39, -.83).normalize() }, uSunC: { value: new T.Color(0, 0, 0) }, uSnT: { value: null }, uSnM: { value: new T.Matrix4() }, uSnP: { value: new T.Vector2(.0003, .001) }, uSdT: { value: null }, uSdM: { value: new T.Matrix4() }, uSdP: { value: 0 }, uOs: { value: 1 }, uFill: { value: new T.Vector4(0, 1, 0, 0) }, uCeil: { value: .95 },
  uLgt: { value: null }, uKot: { value: null }, uNs: { value: null }, uSky: { value: new T.Vector4(0, 0, 0, 0) }, uAlas: { value: new T.Color(.2, .2, .18) }, uSkT: { value: null }, uSkM: { value: new T.Matrix4() }, uSkP: { value: 0 }, uBasah: { value: .5 }
};
// the open air: sky and skyline as they are drawn, looked up in any direction (crisp reflections on glass, paint, water and puddles)
export const langitGLSL = `
uniform sampler2D uLgt,uKot;uniform vec4 uSky;uniform vec3 uAlas;
vec3 langit(vec3 d){if(uSky.x<=0.)return vec3(0.);float lon=atan(d.x,-d.z)*.15915494+.5,la=degrees(asin(clamp(d.y,-1.,1.)));vec3 s=textureLod(uLgt,vec2(lon+uSky.y,clamp(1.-pow(clamp((la+3.)/90.,0.,1.),.6896552),.0008,.9992)),0.).rgb;vec4 k=vec4(0.);if(la<31.&&la>-5.){k=textureLod(uKot,vec2(lon,max((31.-la)/36.,.0085)),0.);k.rgb*=k.rgb;}return mix(mix(s*s,k.rgb,k.a)*uSky.x,uAlas,smoothstep(.012,-.03,d.y));}
`;
// one directional shadow map that follows the camera; only people cast into it
export const shadowGLSL = `
uniform highp sampler2DShadow uShT;uniform mat4 uShM;uniform vec3 uKey,uShK;uniform float uShOn,uSunB;
float shTap(vec3 c){return texture(uShT,c);}
float shadowAt(vec3 p,vec3 n,float rad){if(uShOn<.5)return 1.;vec4 q=uShM*vec4(p+n*.018+uKey*.012,1.);vec3 c=q.xyz*.5+.5;if(c.x<.01||c.y<.01||c.x>.99||c.y>.99||c.z>1.)return 1.;
 float a=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)*6.283;vec2 r=vec2(cos(a),sin(a))*rad;vec2 e=vec2(-r.y,r.x);float s=0.;
 s+=shTap(c+vec3(r,0.));s+=shTap(c-vec3(r,0.));s+=shTap(c+vec3(e,0.));s+=shTap(c-vec3(e,0.));s+=shTap(c+vec3((r+e)*.35,0.));s+=shTap(c-vec3((r+e)*.35,0.));s*=1./6.;
 vec2 b=smoothstep(vec2(.5),vec2(.42),abs(c.xy-.5));return mix(1.,s,b.x*b.y);}
`;
// real sunlight: one sharp map of the building, one of the people walking through the beam
export const sunGLSL = `
uniform highp sampler2DShadow uSnT,uSdT,uSkT;uniform mat4 uSnM,uSdM,uSkM;uniform vec3 uSunD,uSunC;uniform vec2 uSnP;uniform float uSdP,uOs,uLow,uCut,uSkP;
float diDalam(vec3 p){return step(-22.3,p.x)*step(p.x,22.3)*step(-18.3,p.z)*(1.-smoothstep(5.6,6.8,p.z));}
vec3 sunC(vec3 p){return uSunC*(uOs<1.?mix(uOs,1.,diDalam(p)):1.);}
float sunVis(vec3 p,vec3 n){if(uSunC.r<.001)return 0.;float s=-1.,gz=1.-saturate(dot(n,uSunD));gz*=gz;gz*=gz;
 if(uSkP>0.){vec3 q=(uSkM*vec4(p+n*(.007+.034*gz),1.)).xyz*.5+.5;vec2 a=abs(q.xy-.5);if(max(a.x,a.y)<.494&&q.z<1.){vec2 e=vec2(uSkP*1.15);s=texture(uSkT,q+vec3(e,0.))+texture(uSkT,q-vec3(e,0.))+texture(uSkT,q+vec3(e.x,-e.y,0.))+texture(uSkT,q+vec3(-e.x,e.y,0.));if(s<.002)return 0.;if(uLow>.5||s>3.998)s*=.25;else{s+=texture(uSkT,q)*2.;s+=texture(uSkT,q+vec3(e.x*1.6,0.,0.))+texture(uSkT,q-vec3(e.x*1.6,0.,0.))+texture(uSkT,q+vec3(0.,e.y*1.6,0.))+texture(uSkT,q-vec3(0.,e.y*1.6,0.));s*=.1;}}}
 if(s<0.){vec3 c=(uSnM*vec4(p+n*(.014+.040*gz),1.)).xyz*.5+.5;if(c.x<=0.||c.y<=0.||c.x>=1.||c.y>=1.||c.z>=1.){
#ifdef LUAR
 return 1.;
#else
 return 0.;
#endif
 }vec2 e=uSnP*1.25;s=texture(uSnT,c+vec3(e,0.));s+=texture(uSnT,c-vec3(e,0.));s+=texture(uSnT,c+vec3(e.x,-e.y,0.));s+=texture(uSnT,c+vec3(-e.x,e.y,0.));if(s<.002)return 0.;if(uLow>.5)s*=.25;else if(s<3.998){s+=texture(uSnT,c)*2.;s+=texture(uSnT,c+vec3(e.x,0.,0.));s+=texture(uSnT,c-vec3(e.x,0.,0.));s+=texture(uSnT,c+vec3(0.,e.y,0.));s+=texture(uSnT,c-vec3(0.,e.y,0.));s*=.1;}else s=1.;}
 if(uSdP>0.&&s>.004){vec3 d=(uSdM*vec4(p+n*.02+uSunD*.012,1.)).xyz*.5+.5;if(d.x>0.&&d.y>0.&&d.x<1.&&d.y<1.&&d.z<1.){if(uLow>.5)return s*texture(uSdT,d);vec2 r=vec2(uSdP,uSdP*.4);float k=texture(uSdT,d)*2.;k+=texture(uSdT,d+vec3(r.x,r.y,0.));k+=texture(uSdT,d-vec3(r.x,r.y,0.));k+=texture(uSdT,d+vec3(-r.y,r.x,0.));k+=texture(uSdT,d+vec3(r.y,-r.x,0.));s*=k/6.;}}
 return s;}
float sggx(float nh,float a){float a2=a*a,d=nh*nh*(a2-1.)+1.;return a2/(3.14159*d*d);}
vec3 sunSpec(vec3 n,vec3 v,float nl,float ro,vec3 f0){vec3 h=normalize(uSunD+v);float a=max(ro*ro,.012),nh=saturate(dot(n,h)),vh=saturate(dot(v,h)),nv=max(dot(n,v),.06);float vis=.5/mix(2.*nl*nv,nl+nv,a);return (f0+(1.-f0)*pow(1.-vh,5.))*min(sggx(nh,a)*vis*nl,7.)*3.14159;}
`;
const common = `
uniform vec3 uDay,uLamp,uBoxMin,uBoxMax,uBoxPos;uniform float uEnvK,uTime;
varying vec3 vWP;
vec3 boxDir(vec3 d){vec3 a=(uBoxMax-vWP)/d,b=(uBoxMin-vWP)/d;vec3 m=max(a,b);float t=min(min(m.x,m.y),m.z);
 vec3 c=step(uBoxMin-.05,vWP)*step(vWP,uBoxMax+.05);return c.x*c.y*c.z>.5?vWP+d*t-uBoxPos:d;}
`;
const envSpec = `
vec3 Ngeo=inverseTransformDirection(normal,viewMatrix);
vec3 rd=reflect(-geometryViewDir,normal);rd=normalize(mix(rd,normal,material.roughness*material.roughness));rd=inverseTransformDirection(rd,viewMatrix);
#ifdef USE_ENVMAP
radiance+=textureCubeUV(envMap,boxDir(rd),material.roughness).rgb*uEnvK;
#endif
`;
const vsPars = '#include <common>\nvarying vec3 vWP;', vsMain = '#include <project_vertex>\nvWP=(modelMatrix*vec4(transformed,1.)).xyz;';
const chain = (m, key, fn) => { m.onBeforeCompile = fn; m.customProgramCacheKey = () => key; return m; };
export function staticMat(m, o = {}) {
  const vl = !!o.vl, luar = !!o.luar, tanah = !!o.tanah, un = { uOut: { value: o.out || 1 }, uVR: { value: o.vr || new T.Vector2(1, 1) }, uLM2: { value: o.lm2 || G.uLM2.value }, uLMR: { value: o.lmr || G.uLMR.value.clone() } }; if (!vl) { m.lightMap = o.lm || G.uLM.value; m.lightMapIntensity = 1; }
  const floor = !!o.floor, sph = !!o.sph, fab = o.fab | 0, leaf = !!o.leaf, nrm = !!m.normalMap;
  return chain(m, 's' + (floor ? 'f' : '') + (sph ? 'o' : '') + (vl ? 'v' : '') + (fab ? 'b' + fab : '') + (leaf ? 'l' : '') + (nrm ? 'n' : '') + (luar ? 'L' : '') + (tanah ? 't' : ''), s => {
    Object.assign(s.uniforms, G, un);
    s.vertexShader = s.vertexShader.replace('#include <common>', vsPars + (vl ? 'attribute vec4 aDay,aLam;varying vec3 vDay,vLam;' : '')).replace('#include <project_vertex>', vsMain + (vl ? 'vDay=aDay.xyz;vLam=aLam.xyz;' : ''));
    s.fragmentShader = (luar ? '#define LUAR\n' : '') + s.fragmentShader.replace('#include <common>', '#include <common>' + common + (luar ? langitGLSL : '') + (tanah ? 'uniform sampler2D uNs;uniform float uBasah;float gBs;' : '') + `
uniform sampler2D uLM2;uniform vec2 uLMR,uVR;uniform float uOut,uCeil;${vl ? 'varying vec3 vDay,vLam;' : ''}${sph ? shadowGLSL : ''}${sunGLSL}${floor ? 'uniform sampler2D uRefl;uniform mat4 uReflM;uniform float uReflOn;' : ''}
${sph ? `uniform vec4 uSph[20];
float bodyOcc(vec3 p,vec3 n){float o=1.;for(int k=0;k<20;k+=4){vec4 h=uSph[k+2];if(h.w<=0.)continue;vec2 e=h.xz-p.xz;if(dot(e,e)>1.7)continue;for(int i=k;i<k+4;i++){vec4 s=uSph[i];vec3 d=s.xyz-p;float l2=dot(d,d);float c=dot(n,d)*inversesqrt(l2);o*=1.-clamp(c,0.,1.)*clamp(s.w*s.w/l2,0.,.92);}}return o;}` : ''}`)
      .replace('#include <lights_fragment_maps>', `
${vl ? 'vec3 irr=vDay*vDay*uVR.x*uDay*uOut+vLam*vLam*uVR.y*uLamp;' : `vec3 l1=texture2D(lightMap,vLightMapUv).rgb,l2=texture2D(uLM2,vLightMapUv).rgb;l1*=l1;l2*=l2;
vec3 irr=l1*uLMR.x*uDay*uOut+l2*uLMR.y*uLamp;`}
${sph ? `vec3 gN=inverseTransformDirection(normalize(vNormal),viewMatrix);irr*=bodyOcc(vWP,gN);if(uShOn>.5){float nk=dot(gN,uKey);if(nk>.05){float sh=shadowAt(vWP,gN,uShK.y);float day=dot(irr,vec3(.33));float k=uShK.x*smoothstep(uShK.z*.2,uShK.z,day)*smoothstep(.05,.35,nk);irr*=1.-(1.-sh)*k;}}` : ''}
vec3 wNs=inverseTransformDirection(normal,viewMatrix),wGs=inverseTransformDirection(normalize(vNormal),viewMatrix);float nS=dot(wNs,uSunD),sV=0.;irr*=1.+uCeil*smoothstep(.35,.9,-wGs.y)*smoothstep(2.05,2.6,vWP.y);
${leaf ? '{float q=length(vViewPosition);if(q<1.1&&fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))>(q-.35)/.75)discard;}' : ''}float so=clamp(dot(irr,vec3(.33))*1.5,0.04,1.);
if(dot(wGs,uSunD)>0.&&nS>0.){sV=sunVis(vWP,wGs);irr+=sunC(vWP)*sV*nS;}${leaf ? 'else{float bk=sunVis(vWP,-wGs)*max(0.,-nS);irr+=sunC(vWP)*bk*vec3(.62,.80,.22);}irr*=vec3(1.02,1.08,.92);' + (luar ? 'diffuseColor.rgb*=vec3(.92,.76,1.05);' : '') : ''}
irradiance+=irr*PI;
${envSpec}
${luar ? `if(material.roughness<.24){vec3 r0=inverseTransformDirection(reflect(-geometryViewDir,normal),viewMatrix);radiance=mix(langit(r0),radiance,smoothstep(.10,.24,material.roughness));}so=mix(so,1.,.35);` : ''}
radiance*=so;
if(sV>0.)reflectedLight.directSpecular+=sunC(vWP)*sV*sunSpec(wNs,inverseTransformDirection(geometryViewDir,viewMatrix),nS,material.roughness,material.specularColor);
${fab ? `float shn=pow(1.-saturate(dot(normal,geometryViewDir)),2.6);reflectedLight.indirectDiffuse+=irr*shn*${fab > 1 ? '(.03+sqrt(diffuseColor.rgb)*.85)' : '(.045+diffuseColor.rgb*.55)'};` : ''}
${floor ? `if(uReflOn>.5){vec4 rq=uReflM*vec4(vWP,1.);vec2 u=rq.xy/rq.w*.5+.5;u+=(normal.xy-normalize(vNormal).xy)*.03;float vd=length(vViewPosition);float lod=1.2+material.roughness*3.4;vec2 px=vec2(.004,.011)*(1.+material.roughness*2.)/max(vd*.25,.6);
px=max(px,exp2(lod)/vec2(textureSize(uRefl,0))*.85);vec3 rr=textureLod(uRefl,u,lod).rgb*.22+(textureLod(uRefl,u+vec2(0,px.y),lod).rgb+textureLod(uRefl,u-vec2(0,px.y),lod).rgb)*.15+(textureLod(uRefl,u+vec2(px.x,px.y*2.2),lod+.6).rgb+textureLod(uRefl,u-vec2(px.x,px.y*2.2),lod+.6).rgb)*.13+(textureLod(uRefl,u+vec2(px.x*1.2,-px.y*.5),lod+.3).rgb+textureLod(uRefl,u-vec2(px.x*1.2,-px.y*.5),lod+.3).rgb)*.11;radiance=rr*1.25;}` : ''}
`);
    // ground out of doors: never the same patch twice, darker and shiny where water is still standing
    if (tanah) s.fragmentShader = s.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>
{vec2 q=vWP.xz;float a=texture2D(uNs,q*.0123).r,b=texture2D(uNs,q*.047+.31).g,c=texture2D(uNs,q*.21+.7).b,d=length(vViewPosition);float up=smoothstep(.8,.97,abs(vWP.y)<.03?1.:0.);
diffuseColor.rgb*=mix(.74,1.20,clamp(a*.55+b*.45,0.,1.))*mix(1.,mix(.86,1.12,c),smoothstep(30.,6.,d));float p=a*.62+b*.30+c*.08;gBs=smoothstep(.545,.60,p)*uBasah*up;float t=smoothstep(.49,.56,p)*uBasah*up;diffuseColor.rgb*=mix(1.,.52,t);}`)
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nnormal=normalize(mix(normal,normalize(vNormal),gBs));')
      .replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.045,gBs);');
    // packed maps: normal in red and green, roughness variation in blue
    if (nrm) s.fragmentShader = s.fragmentShader.replace('#include <roughnessmap_fragment>', 'vec3 nPk=texture2D(normalMap,vNormalMapUv).xyz;float roughnessFactor=clamp(roughness*nPk.z*2.,.03,1.);').replace('#include <normal_fragment_maps>', 'vec2 nXY=(nPk.xy*2.-1.)*normalScale;normal=normalize(tbn*normalize(vec3(nXY,sqrt(max(.05,1.-dot(nXY,nXY))))));');
  });
}
// ambient cube: +x -x +y -y +z -z
export const cube = () => ({ value: Array.from({ length: 6 }, () => new T.Vector3(.5, .5, .5)) });
export function probeMat(m, cu, o = {}) { // small loose things
  const u = { uCube: cu, uTint: o.tint || { value: new T.Color(1, 1, 1) }, uBat: o.batik || { value: null }, uBatC: o.batc || { value: new T.Color(1, 1, 1) } };
  return chain(m, 'p' + (o.char ? 'c' : '') + (o.a2c ? 'a' : '') + (o.batik ? 'b' : ''), s => {
    Object.assign(s.uniforms, G, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', vsPars + (o.char ? 'attribute vec4 aPat;attribute float aRough;varying vec4 vPat;varying float vR;' : ''))
      .replace('#include <project_vertex>', vsMain + (o.char ? 'vPat=aPat;vR=aRough;' : ''));
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>' + common + `uniform vec3 uCube[6];uniform vec3 uTint;
${o.char ? 'varying vec4 vPat;varying float vR;uniform sampler2D uBat;uniform vec3 uBatC;' : ''}
vec3 ambCube(vec3 n){vec3 q=n*n;return q.x*(n.x>0.?uCube[0]:uCube[1])+q.y*(n.y>0.?uCube[2]:uCube[3])+q.z*(n.z>0.?uCube[4]:uCube[5]);}` + sunGLSL)
      .replace('#include <map_fragment>', '#include <map_fragment>' + (o.char ? `
${o.batik ? 'if(vPat.z>.5)diffuseColor.rgb*=texture2D(uBat,vPat.xy).rgb*1.12;' : 'diffuseColor.rgb*=mix(vec3(1.),uTint,step(.5,vPat.z));'}` : ''))
      .replace('#include <roughnessmap_fragment>', o.char ? 'float roughnessFactor=vR;' : '#include <roughnessmap_fragment>')
      .replace('#include <alphatest_fragment>', o.a2c ? 'diffuseColor.a=clamp(diffuseColor.a*1.35,0.,1.);if(diffuseColor.a<uCut)discard;' : '#include <alphatest_fragment>')
      .replace('#include <opaque_fragment>', o.a2c ? 'gl_FragColor=vec4(outgoingLight,diffuseColor.a);' : '#include <opaque_fragment>')
      .replace('#include <lights_fragment_maps>', `
vec3 wn=inverseTransformDirection(normal,viewMatrix);vec3 irr=ambCube(wn);
${o.char ? `float ao=vPat.w;irr*=mix(ao*ao,ao,.4);
float skin=step(vPat.z,.5)*step(.46,vR)*step(vR,.53);irr+=skin*vec3(.10,.028,.018)*ambCube(-wn)*(.4+.6*ao);` : ''}
float so=clamp(dot(irr,vec3(.33))*1.6,0.03,1.);float nS=dot(wn,uSunD);if(nS>0.){float sV=sunVis(vWP,wn);if(sV>0.){irr+=sunC(vWP)*sV*nS;reflectedLight.directSpecular+=sunC(vWP)*sV*sunSpec(wn,inverseTransformDirection(geometryViewDir,viewMatrix),nS,material.roughness,material.specularColor);}}
irradiance+=irr*PI;
${envSpec}
radiance*=so${o.char ? '*ao' : ''};
${o.char ? 'float rim=pow(1.-saturate(dot(normal,geometryViewDir)),4.);irradiance+=rim*ambCube(normalize(wn+vec3(0,.4,0)))*1.1*ao;' : ''}
`);
  });
}

// people: skin with subsurface tint, cloth weave, glossy eyes, soft hair cards, glasses
export function charMat(kind, tx, cu, o = {}) {
  const lens = kind === 'lens', hair = kind === 'hair', skinny = kind === 'body' || kind === 'head', nm = kind === 'body' ? tx.bodyN : kind === 'head' ? tx.headN : null;
  const m = new T.MeshStandardMaterial({ side: T.DoubleSide, map: lens ? null : kind === 'body' ? tx.body : kind === 'head' ? tx.head : hair ? tx.hair : kind === 'equip' ? tx.equip : tx.acc, metalness: 0, roughness: lens ? .04 : kind === 'acc' ? .34 : .55 });
  if (nm) { m.normalMap = nm; const k = kind === 'body' ? 1.45 : 1.1; m.normalScale.set(k, k); }
  const a2c = hair && o.a2c; if (hair) { m.alphaTest = a2c ? 0 : .42; m.alphaToCoverage = !!a2c; if (a2c) m.alphaTest = .02; }
  if (lens) { m.transparent = true; m.depthWrite = false; m.blending = T.CustomBlending; m.blendSrc = T.OneFactor; m.blendDst = T.OneMinusSrcAlphaFactor; m.color.set('#000'); }
  const u = { uCube: cu, uWeave: { value: tx.weave }, uPore: { value: tx.pore }, uFade: o.fade || { value: 1 } }, det = skinny && o.q > 0;
  return chain(m, 'ch' + kind + (a2c ? 'a' : '') + (det ? 'd' : ''), s => {
    Object.assign(s.uniforms, G, u);
    const amb = 'uniform vec3 uCube[6];vec3 ambCube(vec3 n){vec3 q=n*n;return q.x*(n.x>0.?uCube[0]:uCube[1])+q.y*(n.y>0.?uCube[2]:uCube[3])+q.z*(n.z>0.?uCube[4]:uCube[5]);}';
    s.vertexShader = s.vertexShader.replace('#include <common>', vsPars + 'attribute vec4 normalA;uniform vec3 uKey;varying vec3 vKeyC;varying float vAO;' + amb).replace('attribute vec4 normalA;', '')
      .replace('#include <project_vertex>', vsMain + 'vKeyC=max(vec3(0.),ambCube(uKey)-ambCube(-uKey));vAO=aAO;').replace('varying float vAO;', 'varying float vAO;attribute float aAO;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>' + common + amb + shadowGLSL + sunGLSL + `varying vec3 vKeyC;varying float vAO;uniform sampler2D uWeave,uPore;uniform vec4 uFill;float gSkin,gR;vec3 gN;
float ggx(float nh,float a){float a2=a*a,d=nh*nh*(a2-1.)+1.;return a2/(3.14159*d*d);}
vec3 strand(vec3 n,vec3 l,vec3 v,float t){vec3 T=normalize(vec3(n.x*.12,-1.,n.z*.12+.10)-n*dot(n,vec3(0.,-1.,.10)));T=normalize(T+n*(.10+t*.30));vec3 h=normalize(l+v);float d=dot(T,h),s=sqrt(max(0.,1.-d*d));float d2=dot(normalize(T+n*.22),h),s2=sqrt(max(0.,1.-d2*d2));return (vec3(.92,.96,1.)*pow(s,70.)*.16+vec3(.60,.46,.36)*pow(s2,22.)*.10)*smoothstep(-.1,.45,dot(n,l));}`)
      .replace('#include <map_fragment>', skinny ? 'vec4 tc=texture2D(map,vMapUv);gSkin=clamp(tc.a*2.-1.,0.,1.);diffuseColor.rgb*=tc.rgb;' : hair ? 'vec4 tc=texture2D(map,vMapUv);diffuseColor*=tc;gSkin=0.;' : 'gSkin=0.;\n#include <map_fragment>')
      .replace('#include <roughnessmap_fragment>', nm ? 'gN=texture2D(normalMap,vNormalMapUv).xyz;float roughnessFactor=clamp(gN.z,.05,1.);' : 'float roughnessFactor=roughness;')
      .replace('#include <normal_fragment_maps>', nm ? `vec3 gNg=normal;vec2 xy=(gN.xy*2.-1.)*normalScale;${det ? 'float eyeM=step(roughnessFactor,.13);vec2 dt=mix(texture2D(uWeave,vNormalMapUv*' + (kind === 'body' ? '46.' : '34.') + ').xy,texture2D(uPore,vNormalMapUv*' + (kind === 'body' ? '20.' : '17.') + ').xy,gSkin)*2.-1.;float dv=length(vViewPosition);xy+=dt*(1.-eyeM)*mix(.42,.30,gSkin)*smoothstep(3.2,.7,dv);' : ''}vec3 mapN=normalize(vec3(xy,sqrt(max(.02,1.-dot(xy,xy)))));normal=normalize(tbn*mapN);` : 'vec3 gNg=normal;')
      .replace('#include <alphatest_fragment>', a2c ? 'diffuseColor.a=clamp((diffuseColor.a-.30)/max(fwidth(diffuseColor.a),.0001)*.6+.5,0.,1.);if(diffuseColor.a<uCut)discard;' : '#include <alphatest_fragment>')
      .replace('#include <opaque_fragment>', lens ? 'float fr=pow(1.-abs(dot(normal,geometryViewDir)),3.);gl_FragColor=vec4(reflectedLight.indirectSpecular*(.7+fr*3.)+reflectedLight.directSpecular,.05+.25*fr);' : 'gl_FragColor=vec4(outgoingLight,' + (hair ? 'diffuseColor.a' : '1.') + ');')
      .replace('#include <lights_fragment_maps>', `
vec3 wn=inverseTransformDirection(normal,viewMatrix),wg=inverseTransformDirection(gNg,viewMatrix),wv=inverseTransformDirection(geometryViewDir,viewMatrix);
float ao=vAO;vec3 aoc=mix(vec3(mix(ao*ao,ao,.45)),pow(vec3(max(ao,.02)),vec3(.62,.95,1.05)),gSkin);
vec3 irr=ambCube(wn);if(gSkin>.01){vec3 ig=ambCube(normalize(wg+wn*.35));irr=mix(irr,vec3(mix(irr.r,ig.r,.85),mix(irr.g,ig.g,.35),mix(irr.b,ig.b,.2)),gSkin);}
float nl=dot(wn,uKey),ng=dot(wg,uKey);float sh=shadowAt(vWP,wg,uShK.y*.55)*mix(1.,ao,.35);
vec3 wr=mix(vec3(0.),vec3(.34,.12,.07),gSkin)${hair ? '+.35' : ''};vec3 dl=clamp((mix(vec3(nl),vec3(ng,nl,nl),gSkin*.7)+wr)/((1.+wr)*(1.+wr)),0.,1.);
vec3 shc=mix(vec3(sh),vec3(pow(max(sh,.0001),.55),sh,sh),gSkin);
float kk=.86;irr=max(irr-vKeyC*kk*max(nl,0.),irr*.12)*aoc+vKeyC*kk*dl*shc*1.12*mix(ao,1.,.5);
${skinny ? 'irr+=gSkin*vec3(.055,.013,.008)*ambCube(-wn)*(.3+.7*ao);' : ''}
{float fl=saturate(dot(mix(wn,wg,gSkin*.5),uFill.xyz)*.62+.38);irr+=vec3(1.04,.98,.90)*uFill.w*fl*fl*mix(ao,1.,.25);}
float so=clamp(dot(irr,vec3(.33))*1.5,.03,1.);
{float sg=dot(wg,uSunD),sn=dot(wn,uSunD);if(sg>-.35){float sV=sunVis(vWP,wg);if(sV>0.){vec3 ds=clamp((mix(vec3(sn),vec3(mix(sg,sn,.35),sn,sn),gSkin)+wr)/((1.+wr)*(1.+wr)),0.,1.)*mix(vec3(sV),vec3(pow(sV,.6),sV,sV),gSkin);irr+=sunC(vWP)*ds*mix(1.,ao,.3)*${hair ? '.45' : '.78'};if(sn>0.)reflectedLight.directSpecular+=sunC(vWP)*sV*sunSpec(wn,wv,sn,max(material.roughness,.12),vec3(.04))*${hair ? '.10' : 'mix(.35,1.,gSkin)'};}}}
irradiance+=irr*PI;
${envSpec}
radiance*=so*mix(ao*ao,1.,.15)${kind === 'head' ? '*mix(.16,1.,max(gSkin,step(material.roughness,.2)))' : hair ? '*.22' : ''};
{vec3 hv=normalize(uKey+wv);float nh=saturate(dot(wn,hv)),vh=saturate(dot(wv,hv));float a=max(material.roughness*material.roughness,.02);float sp=ggx(nh,a);${skinny ? 'sp=mix(sp,sp*.62+ggx(nh,min(a*2.2,1.))*.55,gSkin);' : ''}float F=.04+.96*pow(1.-vh,5.);float vis=.25/mix(max(dot(wn,wv),.08)+.02,1.,a);${hair || kind === 'head' ? `float hm=${hair ? '1.' : '(1.-gSkin)*step(.16,material.roughness)'};float tx=min(1.,dot(diffuseColor.rgb,vec3(${hair ? '6.' : '9.'})));vec3 kh=strand(wg,uKey,wv,tx)*vKeyC*3.1*sh+strand(wg,uSunD,wv,tx)*sunC(vWP)*sunVis(vWP,wg)*.95;reflectedLight.directSpecular+=kh*hm*ao*(.06+.30*tx);` : 'float hm=0.;'}reflectedLight.directSpecular+=vKeyC*3.1*sp*F*vis*saturate(nl)*sh*(1.-hm*.85);}
float rv=1.-saturate(dot(normal,geometryViewDir)),rim=rv*rv*rv;irradiance+=uFill.w*3.1*rv*rv*saturate(dot(wn,normalize(vec3(-uFill.x,.30,-uFill.z)))+.12)*mix(vec3(1.02,1.,.96),vec3(1.05,.92,.84),gSkin)*(.35+.65*ao);irradiance+=rim*ambCube(normalize(wn+vec3(0.,.35,0.)))*mix(1.3,.75,gSkin)*ao;${kind === 'body' ? 'reflectedLight.indirectDiffuse+=(1.-gSkin)*rim*irr*.035;' : ''}
`);
  });
}

// cars and scooters: one drawing each, many copies. alpha of the picture says where the owner's colour goes; light around each copy comes as three vectors
export function kendMat(map, nm) {
  const m = new T.MeshStandardMaterial({ map, normalMap: nm, roughness: 1, metalness: 1 });
  return chain(m, 'kend', s => {
    Object.assign(s.uniforms, G);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP;attribute vec4 aCol,aR,aG,aB;attribute vec3 aW;varying vec4 vR,vG,vB;varying vec3 vW;').replace('#include <project_vertex>', `#include <project_vertex>
vec4 wq=vec4(transformed,1.);
#ifdef USE_INSTANCING
wq=instanceMatrix*wq;
#endif
vWP=(modelMatrix*wq).xyz;vR=aR;vG=aG;vB=aB;vW=aW;vR.w=aR.w;vAoK=aCol.x;`).replace('varying vec3 vW;', 'varying vec3 vW;varying float vAoK;');
    s.fragmentShader = '#define LUAR\n' + s.fragmentShader.replace('#include <common>', '#include <common>' + common + langitGLSL + sunGLSL + 'varying vec4 vR,vG,vB;varying vec3 vW;varying float vAoK;vec4 nK;')
      .replace('#include <map_fragment>', 'vec4 tK=texture2D(map,vMapUv);float cK=clamp(tK.a*2.-1.,0.,1.);diffuseColor.rgb=tK.rgb*mix(vec3(1.),vW,cK);')
      .replace('#include <roughnessmap_fragment>', 'nK=texture2D(normalMap,vNormalMapUv);float roughnessFactor=clamp(nK.z,.035,1.);')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor=clamp(2.-nK.a*2.,0.,1.);')
      .replace('#include <normal_fragment_maps>', 'vec2 nX=nK.xy*2.-1.;nX*=step(.012,length(nX));normal=normalize(tbn*normalize(vec3(nX,sqrt(max(.05,1.-dot(nX,nX))))));')
      .replace('#include <lights_fragment_maps>', `
vec3 wn=inverseTransformDirection(normal,viewMatrix);vec4 n4=vec4(wn,1.);vec3 irr=max(vec3(0.),vec3(dot(vR,n4),dot(vG,n4),dot(vB,n4)))*mix(.35,1.,vAoK)*vAoK;float so=clamp(dot(irr,vec3(.33))*1.7,.04,1.);
float nS=dot(wn,uSunD);if(nS>0.){float sV=sunVis(vWP,wn);if(sV>0.){irr+=sunC(vWP)*sV*nS;reflectedLight.directSpecular+=sunC(vWP)*sV*sunSpec(wn,inverseTransformDirection(geometryViewDir,viewMatrix),nS,max(material.roughness,.11),material.specularColor);}}
irradiance+=irr*PI;
${envSpec}
{vec3 r0=inverseTransformDirection(reflect(-geometryViewDir,normal),viewMatrix);radiance=mix(langit(r0),radiance,smoothstep(.12,.30,material.roughness));}
radiance*=mix(so,1.,.35)*vAoK;
`);
  });
}

// people across the room: one draw, light taken per vertex, sun still falls on them
export function farMat(map, cu) {
  return new T.ShaderMaterial({ side: T.DoubleSide, uniforms: { ...G, map: { value: map }, uCube: cu, uT: { value: new T.Vector3(1, 1, 1) } }, vertexShader: `#include <common>
#include <skinning_pars_vertex>
attribute vec4 aAO;uniform vec3 uCube[6];varying vec2 vU;varying vec3 vWP,vN,vI;varying float vH;
vec3 ambCube(vec3 n){vec3 q=n*n;return q.x*(n.x>0.?uCube[0]:uCube[1])+q.y*(n.y>0.?uCube[2]:uCube[3])+q.z*(n.z>0.?uCube[4]:uCube[5]);}
void main(){vU=uv;
#include <beginnormal_vertex>
#include <skinbase_vertex>
#include <skinnormal_vertex>
#include <begin_vertex>
#include <skinning_vertex>
vec4 w=modelMatrix*vec4(transformed,1.);vWP=w.xyz;vN=normalize(mat3(modelMatrix)*objectNormal);vH=aAO.y;float ao=aAO.x;vI=ambCube(vN)*mix(ao*ao,ao,.6);gl_Position=projectionMatrix*viewMatrix*w;}`,
    fragmentShader: `#include <common>
uniform sampler2D map;uniform vec3 uT;varying vec2 vU;varying vec3 vWP,vN,vI;varying float vH;${sunGLSL}
void main(){vec4 t=texture2D(map,vU);if(vH>.5&&t.a<.42)discard;vec3 n=normalize(gl_FrontFacing?vN:-vN),l=vI;float s=dot(n,uSunD);if(s>0.)l+=sunC(vWP)*sunVis(vWP,n)*s*.78;float r=1.-abs(dot(n,normalize(cameraPosition-vWP)));gl_FragColor=vec4(t.rgb*uT*l+l*r*r*r*.03,1.);}` });
}
