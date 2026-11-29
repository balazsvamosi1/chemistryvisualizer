// Kepler orbits for fictional belts, asteroids and comets (and the starting state of the N-body simulation).
// Everything in km and days, relative to the central star; orientation from the system's plane.
// A belt is generated from its seed, so the same belt comes back every time.

export const GM_SUN_KM3_S2 = 1.32712440018e11;
const DAY_S = 86400;

// Robust Kepler solver: Newton's method from a starting guess that also converges for comets (e close to 1).
export function eccentricAnomaly(M, e) {
  M = ((M % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
  let E = e < 0.8 ? M : Math.PI;
  for (let i = 0; i < 30; i++) {
    const f = E - e * Math.sin(E) - M, step = f / (1 - e * Math.cos(E));
    E -= step;
    if (Math.abs(step) < 1e-12) break;
  }
  return E;
}

// A deterministic random generator (mulberry32), so a belt's seed always gives the same asteroids.
export function random(seed) {
  let s = (seed >>> 0) || 1;
  return () => {
    s = (s + 0x6D2B79F5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Orbit basis from the system plane: node line k, inclination about it, then the periastron direction.
// plane: {n, u, v} unit vectors (arrays). Returns P (to periastron) and Q (90° ahead, in the orbit plane).
export function orbitBasis(plane, inclination, node, periapsis) {
  const [n0, u0, v0] = [plane.n, plane.u, plane.v];
  const k = u0.map((x, i) => x * Math.cos(node) + v0[i] * Math.sin(node));
  const kxn = [k[1] * n0[2] - k[2] * n0[1], k[2] * n0[0] - k[0] * n0[2], k[0] * n0[1] - k[1] * n0[0]];
  const n = n0.map((x, i) => x * Math.cos(inclination) + kxn[i] * Math.sin(inclination));
  const m = [n[1] * k[2] - n[2] * k[1], n[2] * k[0] - n[0] * k[2], n[0] * k[1] - n[1] * k[0]];
  const P = k.map((x, i) => x * Math.cos(periapsis) + m[i] * Math.sin(periapsis));
  const Q = [n[1] * P[2] - n[2] * P[1], n[2] * P[0] - n[0] * P[2], n[0] * P[1] - n[1] * P[0]];
  return { P, Q };
}

// One orbit: {a km, e, P, Q, meanMotion rad/day, M0 rad at J2000}.
export function elements(a, e, basis, massSun, phase) {
  const meanMotion = Math.sqrt(GM_SUN_KM3_S2 * massSun / a ** 3) * DAY_S;
  return { a, e, P: basis.P, Q: basis.Q, meanMotion, M0: phase };
}

// Position (km) and velocity (km/s) at `days` since J2000.
export function state(el, days) {
  const E = eccentricAnomaly(el.M0 + el.meanMotion * days, el.e);
  const b = el.a * Math.sqrt(1 - el.e * el.e), c = Math.cos(E), s = Math.sin(E);
  const x = el.a * (c - el.e), y = b * s;
  const Edot = el.meanMotion / DAY_S / (1 - el.e * c);              // rad/s
  const vx = -el.a * s * Edot, vy = b * c * Edot;
  return { r: el.P.map((p, i) => p * x + el.Q[i] * y), v: el.P.map((p, i) => p * vx + el.Q[i] * vy) };
}

const deg = d => (Number(d) || 0) * Math.PI / 180;

// A belt's asteroids: semi-major axes spread uniformly between the edges, eccentricity and inclination up to
// their maxima, random node, periastron and starting place. Returns the element list.
export function beltElements(belt, plane, massSun) {
  const rnd = random(Number(belt.seed) || 1), count = Math.max(0, Math.min(20000, Number(belt.count) || 0));
  const inner = Number(belt.inner_km), outer = Number(belt.outer_km);
  const emax = Math.max(0, Math.min(0.89, Number(belt.eccentricity_max) || 0)), imax = deg(belt.inclination_max_deg);
  const out = [];
  for (let i = 0; i < count; i++) {
    const a = inner + (outer - inner) * rnd();
    const basis = orbitBasis(plane, imax * rnd(), 2 * Math.PI * rnd(), 2 * Math.PI * rnd());
    out.push(elements(a, emax * rnd(), basis, massSun, 2 * Math.PI * rnd()));
  }
  return out;
}

export function asteroidElements(rec, plane, massSun) {
  const d = rec.derived || {};
  const a = Number(d.semi_major_axis_km || rec.semi_major_axis_km);
  if (!(a > 0)) return null;
  const e = Math.max(0, Math.min(0.999, Number(d.eccentricity ?? rec.eccentricity) || 0));
  const basis = orbitBasis(plane, deg(rec.inclination_deg), deg(rec.node_deg), deg(rec.periapsis_deg));
  const phase = rec.phase_deg != null && rec.phase_deg !== '' ? deg(rec.phase_deg) : hashAngle(rec.name);
  return elements(a, e, basis, massSun, phase);
}

function hashAngle(text) {
  let x = 2166136261;
  for (const ch of String(text)) x = Math.imul(x ^ ch.charCodeAt(0), 16777619);
  return ((x >>> 0) % 100000) / 100000 * 2 * Math.PI;
}

// The orbit as a closed line (km), for drawing.
export function orbitLine(el, points = 160) {
  const out = [];
  const b = el.a * Math.sqrt(1 - el.e * el.e);
  for (let i = 0; i <= points; i++) {
    const E = i / points * 2 * Math.PI, x = el.a * (Math.cos(E) - el.e), y = b * Math.sin(E);
    out.push(el.P.map((p, j) => p * x + el.Q[j] * y));
  }
  return out;
}
