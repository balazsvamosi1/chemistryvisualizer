const deg = d => d * Math.PI / 180;
const KM_PER_LY = 9460730472580.8;
const KM_PER_SOURCE_AXIS = 149597870.7;   // source catalogues give semi-major axes in astronomical units; converted to km at once
const OBLIQUITY = 23.4392911 * Math.PI / 180;   // J2000 ecliptic -> ICRS equator
const fmt = (v, digits = 3) => Number(v).toLocaleString('hu-HU', { maximumFractionDigits: digits });

function moonGeocentric(date) {
  const d = date.getTime() / 86400000 + 2440587.5 - 2451545;
  const L = deg(218.316 + 13.176396 * d), M = deg(134.963 + 13.064993 * d), F = deg(93.272 + 13.229350 * d);
  const lon = L + deg(6.289) * Math.sin(M), lat = deg(5.128) * Math.sin(F), r = 385001 - 20905 * Math.cos(M);
  return [r * Math.cos(lat) * Math.cos(lon), r * Math.cos(lat) * Math.sin(lon), r * Math.sin(lat)];
}
// Position on an orbit in the orbit's reference frame (ecliptic for the Solar System), km.
function orbitPoint(a, e, inc, peri, node, E) {
  const w = deg(peri - node), O = deg(node), I = deg(inc), x = a * (Math.cos(E) - e), y = a * Math.sqrt(1 - e * e) * Math.sin(E);
  const cw = Math.cos(w), sw = Math.sin(w), co = Math.cos(O), so = Math.sin(O), ci = Math.cos(I), si = Math.sin(I);
  return [(cw * co - sw * so * ci) * x + (-sw * co - cw * so * ci) * y, (cw * so + sw * co * ci) * x + (-sw * so + cw * co * ci) * y, sw * si * x + cw * si * y];
}
const eclipticToIcrs = ([x, y, z]) => [x, y * Math.cos(OBLIQUITY) - z * Math.sin(OBLIQUITY), y * Math.sin(OBLIQUITY) + z * Math.cos(OBLIQUITY)];
function solveKepler(M, e) { let E = M; for (let i = 0; i < 15; i++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E)); return E; }
function solarElements(row, date) {
  const T = ((date.getTime() / 86400000 + 2440587.5) - 2451545) / 36525;
  const [a, e, I, L, peri, node] = row[3].map((v, i) => v + row[4][i] * T);
  return { a: a * KM_PER_SOURCE_AXIS, e, I, peri, node, E: solveKepler(deg(((L - peri + 180) % 360 + 360) % 360 - 180), e) };
}
const kmText = km => km >= 1e9 ? fmt(km / 1e9, 2) + ' milliárd km' : km >= 1e6 ? fmt(km / 1e6, 2) + ' millió km' : fmt(km, 0) + ' km';
const distText = ly => ly < 0.01 ? kmText(ly * KM_PER_LY) : ly >= 1e9 ? fmt(ly / 1e9, 2) + ' milliárd ly' : ly >= 1e6 ? fmt(ly / 1e6, 2) + ' millió ly' : fmt(ly, ly < 10 ? 3 : 1) + ' ly';
export { deg, KM_PER_LY, KM_PER_SOURCE_AXIS, fmt, moonGeocentric, orbitPoint, solveKepler, solarElements, kmText, distText, eclipticToIcrs };
