// Procedural surfaces for the close system view: stars (granulation, spots, limb darkening, glow)
// and planets by type (rocky, earth-like, desert, gas giant, ice giant, hot), lit by their star.
// Everything is drawn by shaders from a few numbers; no image files, almost no memory.
// Colours are illustrative; sizes and positions stay the catalogue values used elsewhere.

const NOISE = `
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0);const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.0-g;vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+C.yyy;vec3 x3=x0-D.yyy;i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857;vec3 ns=n_*D.wyz-D.xzx;vec4 j=p-49.0*floor(p*ns.z*ns.z);
  vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.0*x_);vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);vec4 s0=floor(b0)*2.0+1.0;vec4 s1=floor(b1)*2.0+1.0;vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));}
float fbm(vec3 p){float s=0.0,a=0.5;for(int i=0;i<5;i++){s+=a*snoise(p);p*=2.03;a*=0.5;}return s;}
`;

const VERTEX = `
#include <common>
#include <logdepthbuf_pars_vertex>
varying vec3 vPos;
varying vec3 vNormalView;
void main(){
  vPos = normalize(position);
  vNormalView = normalize(normalMatrix * normal);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  #include <logdepthbuf_vertex>
}`;

// Wavelength band shared by every surface (the same "Hullámhossz-sáv" choice as the star field):
// 0 visible, 1 near infrared, 2 far infrared, 3 millimetre, 4 radio, 5 ultraviolet, 6 X-ray, 7 gamma.
const BAND_INDEX = { visible: 0, nir: 1, fir: 2, mm: 3, radio: 4, uv: 5, xray: 6, gamma: 7 };
const BAND_TINT = [[1, 1, 1], [1.0, 0.72, 0.55], [1.0, 0.55, 0.45], [0.7, 0.9, 1.0], [0.55, 0.85, 1.0], [0.72, 0.6, 1.0], [0.75, 0.95, 1.0], [0.85, 0.75, 1.0]];
const HALO = [0.55, 0.4, 0.15, 0.2, 0.7, 0.6, 0.8, 0.25];     // glow strength: corona in X-ray and radio, little in far IR
const bandUniform = { value: 0 };
// Simulated time in days since J2000 (the system clock): rotation, drifting clouds and bands, evolving spots.
const timeUniform = { value: 0 };
export function setSurfaceTime(days) { timeUniform.value = days; }
const tintUniform = { value: null };
export function setSurfaceBand(key) { bandUniform.value = BAND_INDEX[key] ?? 0; if (tintUniform.value) tintUniform.value.set(...BAND_TINT[bandUniform.value]); }
export function surfaceBand() { return bandUniform.value; }

// What a star's surface looks like in each band (the Sun as the model; SDO, SOHO, NuSTAR, radio images):
// visible granulation and limb darkening; infrared flatter and calmer; ultraviolet chromospheric network
// with a brighter limb; X-ray a dark disc with bright active regions and corona; radio a limb-brightened disc.
const STAR_FRAGMENT = `
#include <logdepthbuf_pars_fragment>
uniform vec3 uColor;
uniform float uSeed;
uniform float uTeff;
uniform int uBand;
uniform vec3 uTint;
uniform float uTime;
varying vec3 vPos;
varying vec3 vNormalView;
${NOISE}
void main(){
  #include <logdepthbuf_fragment>
  vec3 p = vPos + uSeed;
  vec3 slow = vec3(uTime * 0.021, uTime * 0.013, uTime * 0.017);     // active regions evolve over weeks
  float mu = clamp(vNormalView.z, 0.0, 1.0);
  float granules = snoise(p * 55.0 + vec3(0.0, 0.0, uTime * 3.1)) * 0.5 + snoise(p * 110.0 + vec3(uTime * 2.3, 0.0, 0.0)) * 0.25;
  float faculae = fbm(p * 7.0 + slow * 2.0);
  float activity = smoothstep(0.25, 0.6, fbm(p * 4.0 + 11.0 + slow)) * smoothstep(0.85, 0.2, abs(vPos.z));
  float spots = smoothstep(0.55, 0.75, fbm(p * 4.0 + 11.0 + slow)) * smoothstep(0.85, 0.2, abs(vPos.z));
  float hot = clamp((uTeff - 3000.0) / 5000.0, 0.05, 1.5);      // hotter stars are brighter in UV
  vec3 col;
  if (uBand == 0) {
    float limb = 0.25 + 0.75 * pow(mu, 0.7);
    col = uColor * (1.0 + 0.22 * granules + 0.15 * faculae) * (1.0 - 0.7 * spots) * limb;
    col *= mix(vec3(1.0, 0.6, 0.3), vec3(1.0), pow(mu, 0.45));
  } else if (uBand == 1) {
    float limb = 0.5 + 0.5 * pow(mu, 0.5);
    col = uTint * (0.85 + 0.12 * granules) * (1.0 - 0.45 * spots) * limb;
  } else if (uBand == 2 || uBand == 3) {
    col = uTint * (0.55 + 0.1 * faculae) * (0.9 + 0.1 * (1.0 - mu)) * (uBand == 2 ? 0.8 : 0.65);
  } else if (uBand == 4) {
    float limb = 0.55 + 0.45 * pow(1.0 - mu, 1.5);
    col = uTint * (limb * 0.6 + 0.6 * activity);
  } else if (uBand == 5) {
    float cells = 1.0 - abs(snoise(p * 26.0));
    float network = smoothstep(0.75, 0.97, cells);
    col = uTint * hot * (0.55 + 0.8 * network + 1.4 * activity) * (0.8 + 0.4 * (1.0 - mu));
  } else if (uBand == 6) {
    float loops = smoothstep(0.55, 1.0, 1.0 - abs(snoise(p * vec3(14.0, 14.0, 5.0))));
    float regions = smoothstep(0.05, 0.5, fbm(p * 3.0 + 11.0 + slow)) * smoothstep(0.9, 0.2, abs(vPos.z));
    col = uTint * (0.05 + regions * (0.45 + 0.9 * loops) + 0.4 * pow(1.0 - mu, 3.0));
  } else {
    col = uTint * (0.015 + 0.6 * smoothstep(0.62, 0.8, fbm(p * 4.0 + 11.0 + slow)));
  }
  gl_FragColor = vec4(col, 1.0);
}`;

const PLANET_FRAGMENT = `
#include <logdepthbuf_pars_fragment>
uniform int uKind;          // 0 rocky, 1 earth-like, 2 desert, 3 gas giant, 4 ice giant, 5 hot
uniform float uSeed;
uniform vec3 uA, uB, uC;    // palette
uniform vec3 uLight;        // direction to the star, object space
uniform vec3 uAtmosphere;
uniform float uAtmo;        // atmosphere rim strength
uniform float uTemp;        // equilibrium temperature (K), for the thermal bands
uniform int uBand;
uniform vec3 uTint;
uniform float uTime;
varying vec3 vPos;
varying vec3 vNormalView;
${NOISE}
void main(){
  #include <logdepthbuf_fragment>
  vec3 n = normalize(vPos);
  vec3 p = n * 2.0 + uSeed;
  float lat = n.z;
  vec3 col; vec3 glow = vec3(0.0);
  if (uKind == 0) {                      // rocky, cratered
    float h = fbm(p * 2.5);
    float craters = smoothstep(0.35, 0.6, abs(snoise(p * 9.0)));
    col = mix(uA, uB, 0.5 + 0.5 * h) * (0.85 + 0.25 * craters);
  } else if (uKind == 1) {               // earth-like: oceans, land, ice caps, clouds
    float h = fbm(p * 1.6);
    vec3 land = mix(uB, uC, smoothstep(0.1, 0.45, h));
    col = h > 0.04 ? land : mix(uA * 0.7, uA, smoothstep(-0.4, 0.04, h));
    col = mix(col, vec3(0.93), smoothstep(0.78, 0.86, abs(lat)));
    float clouds = smoothstep(0.15, 0.55, fbm(p * 2.2 + vec3(5.0 + uTime * 0.31, uTime * 0.17, 3.0 + uTime * 0.23)));   // weather changes daily
    col = mix(col, vec3(0.97), clouds * 0.75);
  } else if (uKind == 2) {               // desert / Mars-like
    float h = fbm(p * 2.2);
    col = mix(uA, uB, smoothstep(-0.3, 0.4, h));
    col = mix(col, vec3(0.92, 0.9, 0.88), smoothstep(0.86, 0.93, abs(lat)));
  } else if (uKind == 3) {               // gas giant: latitude bands with turbulence
    float t = lat * 9.0 + fbm(p * vec3(1.0, 1.0, 3.5) + vec3(uTime * 0.05, uTime * 0.03, 0.0)) * 1.6;
    float bands = 0.5 + 0.5 * sin(t);
    col = mix(uA, uB, bands);
    col = mix(col, uC, smoothstep(0.55, 0.9, sin(t * 0.5 + 1.7)) * 0.5);
    col *= 0.9 + 0.15 * snoise(p * vec3(2.0, 2.0, 12.0));
  } else if (uKind == 4) {               // ice giant: faint bands
    float t = lat * 5.0 + fbm(p * 1.5 + vec3(uTime * 0.02)) * 0.6;
    col = mix(uA, uB, 0.5 + 0.5 * sin(t)) * (0.95 + 0.05 * snoise(p * 6.0));
  } else {                               // hot planet: dark night side glows
    float t = lat * 7.0 + fbm(p * 2.0) * 2.0;
    col = mix(uA, uB, 0.5 + 0.5 * sin(t));
    glow = uC * (0.35 + 0.35 * smoothstep(0.0, 0.6, fbm(p * 3.0)));
  }
  float day = max(dot(n, normalize(uLight)), 0.0);
  float rim = pow(1.0 - clamp(vNormalView.z, 0.0, 1.0), 3.0) * uAtmo * (0.25 + 0.75 * day);
  vec3 lit = col * (0.04 + 0.96 * day) + uAtmosphere * rim + glow * (1.0 - day);
  float grey = dot(col, vec3(0.3, 0.5, 0.2));
  if (uBand == 1) {            // near infrared: reflected light; methane makes ice giants dark, plants bright
    float r = uKind == 4 ? grey * 0.25 : uKind == 1 ? max(grey, 0.45 * smoothstep(0.04, 0.2, fbm(p * 1.6))) : grey;
    lit = uTint * r * (0.03 + 0.97 * day) + uTint * uAtmo * rim * 0.4 + glow * (1.0 - day);
  } else if (uBand >= 2 && uBand <= 4) {   // thermal glow on both sides; warmer day side
    float heat = clamp(uTemp / 320.0, 0.05, 2.5) * (uBand == 2 ? 1.0 : uBand == 3 ? 0.6 : 0.35);
    float t = heat * (0.75 + 0.25 * day) * (0.9 + 0.1 * fbm(p * 2.0));
    lit = uTint * t * (0.6 + 0.4 * pow(clamp(vNormalView.z, 0.0, 1.0), 0.4));
    if (uBand == 4 && uKind == 3) lit += uTint * 0.6 * smoothstep(0.75, 0.0, abs(lat)) * pow(1.0 - clamp(vNormalView.z, 0.0, 1.0), 2.0);
  } else if (uBand == 5) {     // ultraviolet: surfaces dark, scattering atmospheres bright and hazy
    lit = uTint * (grey * 0.35 + uAtmo * 0.5) * (0.03 + 0.97 * day) + uTint * uAtmo * rim * 1.5;
  } else if (uBand >= 6) {     // X-ray / gamma: only faint scattered sunlight; giant planets have polar aurorae
    float aurora = uKind == 3 ? smoothstep(0.8, 0.95, abs(lat)) * (0.7 + 0.3 * snoise(p * 8.0)) : 0.0;
    lit = uTint * (0.04 * day * (uBand == 6 ? 1.0 : 0.3) + aurora * (uBand == 6 ? 0.9 : 0.15));
  }
  gl_FragColor = vec4(lit, 1.0);
}`;

// Star colours shared with the star map. The map colours a star by its Gaia BP−RP colour index through the
// palette below; here a temperature or a spectral type is first turned into that index, so a star looks the
// same on the map and up close. The temperature relation is the map shader's own (Ballesteros 2012 on 0.85·BP−RP).
const teffOfIndex = c => 4600 * (1 / (0.92 * 0.85 * c + 1.7) + 1 / (0.92 * 0.85 * c + 0.62));
export function teffFromColourIndex(c) {
  return Number.isFinite(Number(c)) && c !== null && c !== '' ? teffOfIndex(Math.min(4.5, Math.max(-0.3, Number(c)))) : null;
}
export function colourIndexFromTeff(teff) {
  const t = Number(teff);
  if (!(t > 0)) return NaN;
  let lo = -0.4, hi = 6;                                   // teffOfIndex falls as the index grows
  if (t >= teffOfIndex(lo)) return lo;
  if (t <= teffOfIndex(hi)) return hi;
  for (let i = 0; i < 50; i++) { const mid = (lo + hi) / 2; if (teffOfIndex(mid) > t) lo = mid; else hi = mid; }
  return (lo + hi) / 2;
}
// Gaia BP−RP by spectral class, at subclass 0 and 9.9 (Pecaut & Mamajek 2013, main sequence); L, T, Y brown dwarfs very red.
const CLASS_INDEX = { O: [-0.40, -0.32], B: [-0.30, -0.02], A: [0.0, 0.35], F: [0.38, 0.70], G: [0.73, 0.95], K: [0.98, 1.80],
  M: [1.84, 4.6], L: [4.6, 5.0], T: [5.0, 5.2], Y: [5.2, 5.4], D: [0.0, 0.0] };       // D: white dwarf
export function colourIndexFromSpectral(type) {
  const m = /^\s*(?:sd|d|esd)?\s*([OBAFGKMLTYD])\s*([0-9](?:\.[0-9])?)?/i.exec(String(type || ''));
  if (!m) return NaN;
  const [start, end] = CLASS_INDEX[m[1].toUpperCase()];
  const sub = m[2] == null ? 5 : Number(m[2]);
  return start + (end - start) * Math.min(sub, 9.9) / 9.9;
}
// The star map palette (universe3d.js starColor): blue, white, yellow, orange, red along the colour index.
export function starPalette(c) {
  const t = Math.min(1, Math.max(0, (c + 0.4) / 3.9));
  const mix = (a, b, f) => a.map((v, i) => v + (b[i] - v) * f);
  const blue = [0.62, 0.74, 1.0], white = [1.0, 0.98, 0.95], yellow = [1.0, 0.88, 0.66], orange = [1.0, 0.70, 0.45], red = [1.0, 0.52, 0.38];
  if (t < 0.18) return mix(blue, white, t / 0.18);
  if (t < 0.38) return mix(white, yellow, (t - 0.18) / 0.20);
  if (t < 0.62) return mix(yellow, orange, (t - 0.38) / 0.24);
  return mix(orange, red, (t - 0.62) / 0.38);
}
export function temperatureColour(teff) {
  const c = colourIndexFromTeff(teff || 5772);
  return starPalette(Number.isFinite(c) ? c : 0.82);
}

const hash = s => { let x = 2166136261; for (const ch of String(s)) x = Math.imul(x ^ ch.charCodeAt(0), 16777619); return ((x >>> 0) % 100000) / 1000; };

function tint(THREE) {
  if (!tintUniform.value) tintUniform.value = new THREE.Vector3(...BAND_TINT[bandUniform.value]);
  return tintUniform;
}

let glowTexture = null;
function glow(THREE) {
  if (glowTexture) return glowTexture;
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const ctx = c.getContext('2d'), g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(255,255,255,0.9)'); g.addColorStop(0.18, 'rgba(255,255,255,0.45)');
  g.addColorStop(0.45, 'rgba(255,255,255,0.12)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 128, 128);
  glowTexture = new THREE.CanvasTexture(c);
  glowTexture.userData.shared = true;
  return glowTexture;
}

// A star of radius `radius` (scene units) and temperature `teff` (K): surface sphere and glow.
export function makeStar(THREE, radius, teff, name = '') {
  const colour = temperatureColour(teff);
  const group = new THREE.Group();
  const surface = new THREE.Mesh(new THREE.SphereGeometry(radius, 96, 64), new THREE.ShaderMaterial({
    vertexShader: VERTEX, fragmentShader: STAR_FRAGMENT,
    uniforms: { uColor: { value: new THREE.Vector3(...colour.map(v => 0.2 + 0.78 * v)) }, uSeed: { value: hash(name) },
      uTeff: { value: teff || 5772 }, uBand: bandUniform, uTint: tint(THREE), uTime: timeUniform } }));
  surface.onBeforeRender = () => {               // the Sun turns once in ~25.4 days at its equator; others assumed alike
    surface.rotation.z = 2 * Math.PI * ((timeUniform.value / 25.38) % 1);
    surface.updateMatrixWorld();
  };
  group.add(surface);
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow(THREE), color: new THREE.Color(...colour), transparent: true, opacity: 0.55,
    depthWrite: false, blending: THREE.AdditiveBlending }));
  halo.scale.set(radius * 7, radius * 7, 1);
  halo.onBeforeRender = () => {
    const band = bandUniform.value;
    halo.material.opacity = HALO[band];
    if (band) halo.material.color.setRGB(...BAND_TINT[band]); else halo.material.color.setRGB(...colour);
    const size = radius * (band === 4 ? 10 : band === 6 ? 9 : 7);
    halo.scale.set(size, size, 1);
  };
  group.add(halo);
  group.userData.surface = surface;
  return group;
}

// Planet type from what the catalogue tells: Solar System names first, else radius and temperature.
export function planetKind(name, planet) {
  const solar = { 'Merkúr': 'mercury', 'Vénusz': 'venus', 'Föld': 'earth', 'Mars': 'mars', 'Jupiter': 'jupiter',
    'Szaturnusz': 'saturn', 'Uránusz': 'uranus', 'Neptunusz': 'neptune', 'Hold': 'moon' };
  if (solar[name]) return solar[name];
  const radius = Number(planet?.pl_rade) || Number(planet?.radius_earth) || 0;
  const temp = Number(planet?.pl_eqt) || 0;
  if (temp > 1200) return radius > 4 ? 'hotjupiter' : 'lava';
  if (radius >= 6) return temp > 450 ? 'warmjupiter' : 'jupiter';
  if (radius >= 2.5) return 'neptune';
  if (radius >= 1.6) return temp > 400 ? 'venus' : 'subneptune';
  if (temp > 400) return 'mercury';
  if (temp > 0 && temp < 180) return 'icy';
  if (temp >= 180 && temp <= 340) return 'earth';
  return 'rocky';
}

const PALETTES = {      // kind index, A, B, C, atmosphere colour, atmosphere strength
  mercury:     [0, [0.42, 0.40, 0.38], [0.66, 0.63, 0.60], [0, 0, 0], [0, 0, 0], 0],
  moon:        [0, [0.45, 0.45, 0.44], [0.72, 0.72, 0.70], [0, 0, 0], [0, 0, 0], 0],
  rocky:       [0, [0.40, 0.33, 0.28], [0.62, 0.55, 0.47], [0, 0, 0], [0.6, 0.6, 0.65], 0.2],
  icy:         [0, [0.62, 0.68, 0.74], [0.88, 0.92, 0.96], [0, 0, 0], [0.7, 0.8, 1.0], 0.25],
  venus:       [4, [0.86, 0.76, 0.52], [0.95, 0.88, 0.68], [0, 0, 0], [1.0, 0.9, 0.7], 0.6],
  earth:       [1, [0.07, 0.22, 0.48], [0.25, 0.42, 0.18], [0.55, 0.48, 0.33], [0.45, 0.65, 1.0], 0.9],
  mars:        [2, [0.55, 0.25, 0.13], [0.78, 0.45, 0.26], [0, 0, 0], [0.9, 0.6, 0.45], 0.25],
  jupiter:     [3, [0.78, 0.66, 0.52], [0.93, 0.88, 0.80], [0.66, 0.38, 0.25], [0.95, 0.9, 0.8], 0.4],
  saturn:      [3, [0.86, 0.78, 0.58], [0.95, 0.90, 0.74], [0.80, 0.70, 0.50], [0.95, 0.9, 0.75], 0.35],
  warmjupiter: [3, [0.70, 0.50, 0.35], [0.88, 0.72, 0.55], [0.55, 0.30, 0.20], [1.0, 0.8, 0.6], 0.45],
  uranus:      [4, [0.55, 0.80, 0.84], [0.68, 0.88, 0.90], [0, 0, 0], [0.6, 0.9, 0.95], 0.6],
  neptune:     [4, [0.20, 0.36, 0.80], [0.32, 0.52, 0.92], [0, 0, 0], [0.4, 0.6, 1.0], 0.6],
  subneptune:  [4, [0.35, 0.60, 0.70], [0.55, 0.75, 0.82], [0, 0, 0], [0.6, 0.85, 0.95], 0.6],
  hotjupiter:  [5, [0.45, 0.16, 0.08], [0.75, 0.32, 0.12], [1.0, 0.45, 0.15], [1.0, 0.5, 0.25], 0.6],
  lava:        [5, [0.12, 0.08, 0.07], [0.30, 0.16, 0.10], [1.0, 0.38, 0.08], [1.0, 0.45, 0.2], 0.3],
};

// Sidereal rotation in days (negative: retrograde). Close-in planets (orbit under 30 days) are taken as tidally
// locked, always turning the same side to their star; other exoplanets get an assumed one-day rotation.
const SOLAR_ROTATION = { 'Merkúr': 58.646, 'Vénusz': -243.02, 'Föld': 0.99727, 'Hold': 27.3217, 'Mars': 1.02596, 'Jupiter': 0.41354,
  'Szaturnusz': 0.44401, 'Uránusz': -0.71833, 'Neptunusz': 0.67125 };
export function rotation(name, planet) {
  if (SOLAR_ROTATION[name]) return { days: SOLAR_ROTATION[name], locked: false, assumed: false };
  const hours = Number(planet?.day_length_hours);
  if (hours > 0) return { days: hours / 24, locked: false, assumed: false };
  const period = Number(planet?.pl_orbper || planet?.period_days);
  if (planet?.moon) return { days: period || 1, locked: true, assumed: true };
  if (period > 0 && period < 30) return { days: period, locked: true, assumed: true };
  return { days: 1, locked: false, assumed: true };
}

// Equilibrium temperature in kelvin: Solar System values, else the catalogue, else a mild default.
const SOLAR_TEMP = { 'Merkúr': 440, 'Vénusz': 737, 'Föld': 288, 'Hold': 250, 'Mars': 210, 'Jupiter': 165, 'Szaturnusz': 134, 'Uránusz': 76, 'Neptunusz': 72 };
export function planetTemperature(name, planet) {
  return SOLAR_TEMP[name] || Number(planet?.pl_eqt) || Number(planet?.equilibrium_temperature_k) || 300;
}

// A planet sphere of radius `radius` (scene units). Its uniform uLight (direction to the star in the
// planet's own frame) is refreshed before each frame from the planet's position in the system.
export function makePlanet(THREE, radius, name, planet) {
  const kind = planetKind(name, planet);
  const [index, a, b, c, atmosphere, strength] = PALETTES[kind] || PALETTES.rocky;
  const uniforms = { uKind: { value: index }, uSeed: { value: hash(name) }, uA: { value: new THREE.Vector3(...a) },
    uB: { value: new THREE.Vector3(...b) }, uC: { value: new THREE.Vector3(...c) }, uLight: { value: new THREE.Vector3(1, 0, 0) },
    uAtmosphere: { value: new THREE.Vector3(...atmosphere) }, uAtmo: { value: strength },
    uTemp: { value: planetTemperature(name, planet) }, uBand: bandUniform, uTint: tint(THREE), uTime: timeUniform };
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(radius, 64, 40), new THREE.ShaderMaterial({ vertexShader: VERTEX, fragmentShader: PLANET_FRAGMENT, uniforms }));
  const spin = rotation(name, planet);
  const toStar = new THREE.Vector3(), inverse = new THREE.Quaternion();
  const toParent = new THREE.Vector3();
  mesh.onBeforeRender = () => {
    const offset = mesh.parent?.userData?.starOffset;          // a moon: its group sits at the planet
    toStar.copy(mesh.position);
    if (offset) toStar.add(offset);
    if (toStar.lengthSq() === 0) return;
    toStar.negate().normalize();                               // direction to the star, in the system's frame
    toParent.copy(mesh.position).negate();
    const face = planet?.moon ? toParent : toStar;              // moons keep one side to their planet
    mesh.rotation.z = spin.locked ? Math.atan2(face.y, face.x) : 2 * Math.PI * ((timeUniform.value / spin.days) % 1);
    mesh.updateMatrixWorld();
    uniforms.uLight.value.copy(toStar).applyQuaternion(inverse.copy(mesh.quaternion).invert());   // into the turned surface
  };
  mesh.userData.rotation = spin;
  mesh.userData.kind = kind;
  return mesh;
}
