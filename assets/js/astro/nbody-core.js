// N-body gravity for one star system, in SI units (m, kg, s) and double precision.
//
// Massive bodies (star, planets, moons) pull on each other; test particles (asteroids, comets, belt members)
// feel every massive body but pull on nothing — physically right for small bodies, and cheap.
// Integrator: Yoshida's 4th-order symplectic composition of leapfrog (kick-drift-kick); fixed step.
// The simulation watches itself: energy and angular-momentum drift, collisions, escapes, close encounters.
// Optional general relativity around the central star (first post-Newtonian term of a single mass, as JPL's
// ephemerides have it for the Sun): Mercury's perihelion turns 43″ per century more, as observed.

export const G = 6.67430e-11;
const C2 = 299792458 ** 2;
const W1 = 1 / (2 - Math.cbrt(2)), W0 = -Math.cbrt(2) * W1;
const YOSHIDA_DRIFT = [W1 / 2, (W0 + W1) / 2, (W0 + W1) / 2, W1 / 2];
const YOSHIDA_KICK = [W1, W0, W1];

export class NBodySystem {
  // bodies: [{name, mass (kg), radius (m), r [m×3], v [m/s×3], parent (index or -1)}]; particles: {r Float64Array, v Float64Array, names?}
  constructor(bodies, particles = null, options = {}) {
    this.relativity = !!options.relativity;
    this.n = bodies.length;
    this.names = bodies.map(b => b.name);
    this.mass = Float64Array.from(bodies, b => b.mass);
    this.radius = Float64Array.from(bodies, b => b.radius || 0);
    this.parent = Int32Array.from(bodies, b => b.parent ?? -1);
    this.alive = new Uint8Array(this.n).fill(1);
    this.r = new Float64Array(this.n * 3);
    this.v = new Float64Array(this.n * 3);
    bodies.forEach((b, i) => { this.r.set(b.r, i * 3); this.v.set(b.v, i * 3); });
    this.a = new Float64Array(this.n * 3);
    this.p = particles?.r ? Float64Array.from(particles.r) : new Float64Array(0);
    this.pv = particles?.v ? Float64Array.from(particles.v) : new Float64Array(0);
    this.pAlive = new Uint8Array(this.p.length / 3).fill(1);
    this.pNames = particles?.names || [];
    this.t = 0;
    this.events = [];
    this.escaped = new Uint8Array(this.n);
    if (!this.n || !this.mass.every(x => Number.isFinite(x) && x > 0) || !this.r.every(Number.isFinite) || !this.v.every(Number.isFinite) || this.p.length !== this.pv.length || this.p.length % 3 || !this.p.every(Number.isFinite) || !this.pv.every(Number.isFinite)) throw new Error('Invalid N-body initial state');
    this.toBarycentre();
    this.prevR = Float64Array.from(this.r);       // positions at the last event check: collisions along the whole step
    this.e0 = this.energy();
    this.l0 = this.angularMomentum();
    this.L0 = this.angularMomentumVector();
    this.energyScale = this.absoluteEnergyScale();
    this.minSeparationRatio = Infinity;
  }

  toBarycentre() {
    let m = 0;
    const R = [0, 0, 0], V = [0, 0, 0];
    for (let i = 0; i < this.n; i++) {
      if (!this.alive[i]) continue;
      m += this.mass[i];
      for (let k = 0; k < 3; k++) { R[k] += this.mass[i] * this.r[i * 3 + k]; V[k] += this.mass[i] * this.v[i * 3 + k]; }
    }
    for (let k = 0; k < 3; k++) { R[k] /= m; V[k] /= m; }
    for (let i = 0; i < this.n; i++) for (let k = 0; k < 3; k++) { this.r[i * 3 + k] -= R[k]; this.v[i * 3 + k] -= V[k]; }
    for (let j = 0; j < this.p.length / 3; j++) for (let k = 0; k < 3; k++) { this.p[j * 3 + k] -= R[k]; this.pv[j * 3 + k] -= V[k]; }
  }

  accelerations() {
    const { n, r, a, mass, alive } = this;
    a.fill(0);
    for (let i = 0; i < n; i++) {
      if (!alive[i]) continue;
      for (let j = i + 1; j < n; j++) {
        if (!alive[j]) continue;
        const dx = r[j * 3] - r[i * 3], dy = r[j * 3 + 1] - r[i * 3 + 1], dz = r[j * 3 + 2] - r[i * 3 + 2];
        const d2 = dx * dx + dy * dy + dz * dz;
        if (!(d2 > 0) || !Number.isFinite(d2)) throw new Error('Singular or invalid massive-body separation');
        const inv = 1 / (d2 * Math.sqrt(d2));
        const fi = G * mass[j] * inv, fj = G * mass[i] * inv;
        a[i * 3] += fi * dx; a[i * 3 + 1] += fi * dy; a[i * 3 + 2] += fi * dz;
        a[j * 3] -= fj * dx; a[j * 3 + 1] -= fj * dy; a[j * 3 + 2] -= fj * dz;
      }
    }
  }

  // a = GM/(c²r³) · [(4GM/r − v²)·r + 4(r·v)·v] relative to the star; the star takes the reaction (momentum kept).
  relativisticStar(v, a) {
    const { n, r, mass, alive } = this, mu = G * mass[0];
    for (let i = 1; i < n; i++) {
      if (!alive[i]) continue;
      const x = r[i * 3] - r[0], y = r[i * 3 + 1] - r[1], z = r[i * 3 + 2] - r[2];
      const vx = v[i * 3] - v[0], vy = v[i * 3 + 1] - v[1], vz = v[i * 3 + 2] - v[2];
      const d = Math.sqrt(x * x + y * y + z * z), v2 = vx * vx + vy * vy + vz * vz, rv = x * vx + y * vy + z * vz;
      const f = mu / (C2 * d * d * d), radial = 4 * mu / d - v2;
      const ax = f * (radial * x + 4 * rv * vx), ay = f * (radial * y + 4 * rv * vy), az = f * (radial * z + 4 * rv * vz);
      a[i * 3] += ax; a[i * 3 + 1] += ay; a[i * 3 + 2] += az;
      const back = mass[i] / mass[0];
      a[0] -= ax * back; a[1] -= ay * back; a[2] -= az * back;
    }
  }

  kickParticles(h) {
    const { n, r, mass, alive, p, pv, pAlive } = this;
    for (let q = 0; q < pAlive.length; q++) {
      if (!pAlive[q]) continue;
      let ax = 0, ay = 0, az = 0;
      for (let i = 0; i < n; i++) {
        if (!alive[i]) continue;
        const dx = r[i * 3] - p[q * 3], dy = r[i * 3 + 1] - p[q * 3 + 1], dz = r[i * 3 + 2] - p[q * 3 + 2];
        const d2 = dx * dx + dy * dy + dz * dz;
        if (d2 === 0) { pAlive[q] = 0; break; }
        const f = G * mass[i] / (d2 * Math.sqrt(d2));
        ax += f * dx; ay += f * dy; az += f * dz;
      }
      pv[q * 3] += ax * h; pv[q * 3 + 1] += ay * h; pv[q * 3 + 2] += az * h;
    }
  }

  drift(h) {
    for (let k = 0; k < this.r.length; k++) this.r[k] += this.v[k] * h;
    for (let k = 0; k < this.p.length; k++) this.p[k] += this.pv[k] * h;
  }

  kick(h, particles) {
    this.accelerations();
    if (this.relativity && this.alive[0]) {
      // The relativistic term depends on velocity: take it at the kick's midpoint velocity (two fixed-point passes),
      // so the step stays time-symmetric; with the start velocity it would be only first-order accurate.
      const newton = Float64Array.from(this.a), mid = new Float64Array(this.v.length);
      for (let pass = 0; pass < 2; pass++) {
        for (let k = 0; k < mid.length; k++) mid[k] = this.v[k] + this.a[k] * h / 2;
        this.a.set(newton);
        this.relativisticStar(mid, this.a);
      }
    }
    for (let k = 0; k < this.v.length; k++) this.v[k] += this.a[k] * h;
    if (particles) this.kickParticles(h);
  }

  // Conservative encounter timescale from crossing and free-fall times.
  // CPU only: the GPU particle path requires a uniform timestep.
  encounterStep(maxDt, fraction = 0.03) {
    let limit = maxDt;
    for (let i = 0; i < this.n; i++) if (this.alive[i]) {
      for (let j = i+1; j < this.n; j++) if (this.alive[j]) {
        const d = Math.hypot(...[0,1,2].map(k=>this.r[3*i+k]-this.r[3*j+k]));
        const v = Math.hypot(...[0,1,2].map(k=>this.v[3*i+k]-this.v[3*j+k]));
        if (!(d>0)) throw new Error('Overlapping point masses');
        limit = Math.min(limit, fraction * Math.sqrt(d**3/(G*(this.mass[i]+this.mass[j]))), v>0 ? fraction*d/v : Infinity);
      }
    }
    // Binary subdivision limits changes in the step; this is not globally symplectic.
    return maxDt / 2**Math.max(0,Math.ceil(Math.log2(maxDt/limit)));
  }

  // One 4th-order step of length dt seconds. particles=false when the GPU integrates them instead.
  step(dt, particles = true) {
    if (!Number.isFinite(dt) || dt <= 0) throw new Error('Invalid integration step');
    for (let s = 0; s < 3; s++) {
      this.drift(YOSHIDA_DRIFT[s] * dt);
      this.kick(YOSHIDA_KICK[s] * dt, particles);
    }
    this.drift(YOSHIDA_DRIFT[3] * dt);
    this.t += dt;
  }

  // Advance the massive bodies only, `steps` steps of dt, and return what the GPU needs to move the test
  // particles alongside: for each step the bodies' mid-step positions in km and their GM in km³/s² (float32).
  advanceBodies(dt, steps) {
    const out = new Float32Array(steps * this.n * 4), before = new Float64Array(this.r.length);
    for (let s = 0; s < steps; s++) {
      before.set(this.r);
      this.step(dt, false);
      this.checkBodies(dt);
      for (let i = 0; i < this.n; i++) {
        const o = (s * this.n + i) * 4;
        for (let k = 0; k < 3; k++) out[o + k] = (before[i * 3 + k] + this.r[i * 3 + k]) / 2 / 1000;
        out[o + 3] = this.alive[i] ? G * this.mass[i] / 1e9 : 0;
      }
    }
    return out;
  }

  energy() {
    const { n, r, v, mass, alive } = this;
    let e = 0;
    for (let i = 0; i < n; i++) {
      if (!alive[i]) continue;
      e += 0.5 * mass[i] * (v[i * 3] ** 2 + v[i * 3 + 1] ** 2 + v[i * 3 + 2] ** 2);
      for (let j = i + 1; j < n; j++) {
        if (!alive[j]) continue;
        e -= G * mass[i] * mass[j] / Math.hypot(r[j * 3] - r[i * 3], r[j * 3 + 1] - r[i * 3 + 1], r[j * 3 + 2] - r[i * 3 + 2]);
      }
    }
    return e;
  }

  angularMomentumVector() {
    const { n, r, v, mass, alive } = this, L = [0, 0, 0];
    for (let i = 0; i < n; i++) {
      if (!alive[i]) continue;
      const m = mass[i], x = r[i * 3], y = r[i * 3 + 1], z = r[i * 3 + 2], vx = v[i * 3], vy = v[i * 3 + 1], vz = v[i * 3 + 2];
      L[0] += m * (y * vz - z * vy); L[1] += m * (z * vx - x * vz); L[2] += m * (x * vy - y * vx);
    }
    return L;
  }

  angularMomentum() { return Math.hypot(...this.angularMomentumVector()); }

  absoluteEnergyScale() {
    let scale = 0;
    for (let i = 0; i < this.n; i++) {
      if (!this.alive[i]) continue;
      scale += 0.5 * this.mass[i] * (this.v[3*i]**2 + this.v[3*i+1]**2 + this.v[3*i+2]**2);
      for (let j = i+1; j < this.n; j++) if (this.alive[j]) {
        scale += G * this.mass[i] * this.mass[j] / Math.hypot(...[0,1,2].map(k => this.r[3*j+k]-this.r[3*i+k]));
      }
    }
    return scale;
  }

  // Relative drift of energy and angular momentum since the start (collisions reset the reference).
  drift_() {
    const L = this.angularMomentumVector();
    return { energy: Math.abs(this.energy() - this.e0) / Math.max(Math.abs(this.e0), this.energyScale * 1e-12, Number.MIN_VALUE),
      momentum: Math.hypot(...L.map((x,k) => x-this.L0[k])) / (this.l0 || 1) };
  }

  // Collisions (merge, momentum kept), particle impacts, moons leaving their planet, bodies leaving the system,
  // and close passes where the fixed step may be too coarse.
  checkEvents(dt) {
    this.checkBodies(dt);
    this.checkParticles();
  }

  checkBodies(dt) {
    const { n, r, v, radius, alive, prevR } = this;
    for (let i = 0; i < n; i++) {
      if (!alive[i]) continue;
      for (let j = i + 1; j < n; j++) {
        if (!alive[j]) continue;
        // closest approach along the step (relative motion taken as straight within one step), so a fast pass
        // cannot jump over a collision between two step ends
        const a0 = [prevR[j * 3] - prevR[i * 3], prevR[j * 3 + 1] - prevR[i * 3 + 1], prevR[j * 3 + 2] - prevR[i * 3 + 2]];
        const a1 = [r[j * 3] - r[i * 3], r[j * 3 + 1] - r[i * 3 + 1], r[j * 3 + 2] - r[i * 3 + 2]];
        const da = [a1[0] - a0[0], a1[1] - a0[1], a1[2] - a0[2]], len2 = da[0] ** 2 + da[1] ** 2 + da[2] ** 2;
        const s = len2 ? Math.max(0, Math.min(1, -(a0[0] * da[0] + a0[1] * da[1] + a0[2] * da[2]) / len2)) : 1;
        const closest = Math.hypot(a0[0] + s * da[0], a0[1] + s * da[1], a0[2] + s * da[2]);
        const d = Math.hypot(...a1);
        const speed = Math.hypot(v[j * 3] - v[i * 3], v[j * 3 + 1] - v[i * 3 + 1], v[j * 3 + 2] - v[i * 3 + 2]);
        if (closest <= radius[i] + radius[j]) { this.merge(i, j); continue; }
        this.minSeparationRatio = Math.min(this.minSeparationRatio, speed > 0 ? d / (speed * dt) : Infinity);
      }
    }
    this.checkRoche();
    this.checkEscapes();
    prevR.set(r);
  }

  // Tidal disruption: a body inside the fluid Roche limit of what it orbits, d = 2.44·R·(M_parent/M)^(1/3), is
  // pulled apart into a ring. The simulation hands its mass and momentum to the parent (the ring stays around
  // it) and reports it; a solid rocky body can hold together somewhat closer (rigid limit 1.26 instead of 2.44).
  checkRoche() {
    const { n, r, mass, radius, alive, parent } = this;
    for (let i = 1; i < n; i++) {
      const p = parent[i];
      if (!alive[i] || p < 0 || !alive[p] || !(radius[i] > 0)) continue;
      const limit = 2.44 * radius[i] * Math.cbrt(mass[p] / mass[i]);
      if (limit <= radius[p] + radius[i]) continue;               // it would hit the surface first: a collision
      const d = Math.hypot(r[i * 3] - r[p * 3], r[i * 3 + 1] - r[p * 3 + 1], r[i * 3 + 2] - r[p * 3 + 2]);
      if (d < limit && this.staysInOrbit(i, p)) {      // a body plunging into the planet hits it before it can come apart
        this.merge(p, i, this.names[i] + ' a Roche-határon (' + Math.round(limit / 1000).toLocaleString('hu-HU') + ' km) belülre került: ' +
          this.names[p] + ' árapálya szétszakította, gyűrű lesz belőle', 'roche');
      }
    }
  }

  checkParticles() {
    const { n, r, radius, alive } = this;
    for (let q = 0; q < this.pAlive.length; q++) {
      if (!this.pAlive[q]) continue;
      for (let i = 0; i < n; i++) {
        if (!alive[i] || !radius[i]) continue;
        const d = Math.hypot(this.p[q * 3] - r[i * 3], this.p[q * 3 + 1] - r[i * 3 + 1], this.p[q * 3 + 2] - r[i * 3 + 2]);
        if (d <= radius[i]) {
          this.pAlive[q] = 0;
          if (this.pNames[q]) this.events.push({ t: this.t, kind: 'impact', text: this.pNames[q] + ' becsapódott: ' + this.names[i] });
          else (this.impacts ||= {})[this.names[i]] = ((this.impacts ||= {})[this.names[i]] || 0) + 1;
          break;
        }
      }
    }
  }

  checkEscapes() {
    const { n, r, v, mass, alive } = this;
    for (let i = 1; i < n; i++) {                     // bound to its parent (moon → planet, planet → star)?
      if (!alive[i] || this.escaped[i]) continue;
      const p = this.parent[i] >= 0 ? this.parent[i] : 0;
      if (!alive[p]) continue;
      const dx = r[i * 3] - r[p * 3], dy = r[i * 3 + 1] - r[p * 3 + 1], dz = r[i * 3 + 2] - r[p * 3 + 2];
      const dv2 = (v[i * 3] - v[p * 3]) ** 2 + (v[i * 3 + 1] - v[p * 3 + 1]) ** 2 + (v[i * 3 + 2] - v[p * 3 + 2]) ** 2;
      const specific = 0.5 * dv2 - G * (mass[i] + mass[p]) / Math.hypot(dx, dy, dz);
      if (specific > 0) {
        this.escaped[i] = 1;
        this.events.push({ t: this.t, kind: 'escape', text: this.names[i] + (p === 0 ? ' elhagyja a rendszert' : ' kiszakadt ' + this.names[p] + ' vonzásából') });
      }
    }
  }

  // Bound to p, with the closest point of its current orbit above the surface (not on its way to an impact)?
  staysInOrbit(i, p) {
    const { r, v, mass, radius } = this, mu = G * (mass[i] + mass[p]);
    const x = [0, 1, 2].map(k => r[i * 3 + k] - r[p * 3 + k]), u = [0, 1, 2].map(k => v[i * 3 + k] - v[p * 3 + k]);
    const d = Math.hypot(...x), speed2 = u[0] ** 2 + u[1] ** 2 + u[2] ** 2;
    if (speed2 / 2 - mu / d >= 0) return false;                 // a flyby, not an orbit
    const h2 = (x[1] * u[2] - x[2] * u[1]) ** 2 + (x[2] * u[0] - x[0] * u[2]) ** 2 + (x[0] * u[1] - x[1] * u[0]) ** 2;
    const e = Math.sqrt(Math.max(0, 1 + 2 * (speed2 / 2 - mu / d) * h2 / (mu * mu)));
    return h2 / (mu * (1 + e)) > radius[i] + radius[p];         // periapsis above contact
  }

  merge(i, j, text = null, kind = 'collision') {
    const m = this.mass[i] + this.mass[j], keep = text ? i : this.mass[i] >= this.mass[j] ? i : j, gone = keep === i ? j : i;
    for (let k = 0; k < 3; k++) {
      this.v[keep * 3 + k] = (this.mass[i] * this.v[i * 3 + k] + this.mass[j] * this.v[j * 3 + k]) / m;
      this.r[keep * 3 + k] = (this.mass[i] * this.r[i * 3 + k] + this.mass[j] * this.r[j * 3 + k]) / m;
    }
    if (!text) this.radius[keep] = Math.cbrt(this.radius[i] ** 3 + this.radius[j] ** 3);   // a ring leaves the planet's size alone
    this.mass[keep] = m;
    this.alive[gone] = 0;
    this.events.push({ t: this.t, kind, text: text || this.names[gone] + ' összeütközött ezzel: ' + this.names[keep] });
    this.e0 = this.energy();           // a collision dissipates energy: measure the drift from here on
    this.l0 = this.angularMomentum();
    this.L0 = this.angularMomentumVector();
    this.energyScale = this.absoluteEnergyScale();
    for (let k = 0; k < this.n; k++) if (this.parent[k] === gone) this.parent[k] = k === keep ? this.parent[gone] : keep;   // a survivor orbits what the lost body orbited
  }
}

// A safe fixed step: a small fraction of the shortest orbit (around its parent) in the system.
export function suggestedStep(bodies, fraction = 1 / 400) {
  let shortest = Infinity;
  bodies.forEach((b, i) => {
    if (i === 0) return;
    const p = bodies[b.parent >= 0 ? b.parent : 0];
    const d = Math.hypot(b.r[0] - p.r[0], b.r[1] - p.r[1], b.r[2] - p.r[2]);
    const period = 2 * Math.PI * Math.sqrt(d ** 3 / (G * (p.mass + b.mass)));
    if (period > 0) shortest = Math.min(shortest, period);
  });
  return Number.isFinite(shortest) ? shortest * fraction : 86400;
}

// How far the numbers can be trusted, from the energy drift and the closest pass relative to the step.
export function reliability(drift, minSeparationRatio) {
  if (!Number.isFinite(drift.energy) || !Number.isFinite(drift.momentum) || Number.isNaN(minSeparationRatio) || drift.energy > 1e-2 || drift.momentum > 1e-2 || minSeparationRatio < 2) return { level: 'bad', text: 'Megbízhatatlan: túl nagy az energiahiba vagy túl közeli találkozás a lépésközhöz képest.' };
  if (drift.energy > 1e-4 || drift.momentum > 1e-4 || minSeparationRatio < 10) return { level: 'warn', text: 'Figyelem: nő a numerikus hiba; kisebb lépésköz ajánlott.' };
  return { level: 'ok', text: 'A monitorozott energia- és perdülethiba a határértéken belül van.' };
}
