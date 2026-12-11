/*
  The coverage map: a dotted world with Dubai as the hub and the routes out of it.
  Land comes from Natural Earth 110m (public domain) via world-atlas, decoded here and
  sampled onto a grid, so the page ships one small still SVG and no map library.
  Run: node tools/build-map.mjs  ->  public/assets/iso/world.svg
*/
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const topo = JSON.parse(readFileSync(join(HERE, "_data", "land110.json"), "utf8"));

/* ---------- decode the topology into lon/lat rings ---------- */
const [sx, sy] = topo.transform.scale;
const [tx, ty] = topo.transform.translate;
const arcs = topo.arcs.map((arc) => {
  let x = 0, y = 0;
  return arc.map(([dx, dy]) => { x += dx; y += dy; return [x * sx + tx, y * sy + ty]; });
});
const ringOf = (idx) => idx.flatMap((i, n) => {
  const a = i < 0 ? [...arcs[~i]].reverse() : arcs[i];
  return n === 0 ? a : a.slice(1);
});
const rings = [];
for (const g of topo.objects.land.geometries) {
  const polys = g.type === "MultiPolygon" ? g.arcs : [g.arcs];
  for (const poly of polys) for (const r of poly) rings.push(ringOf(r));
}

/* Antarctica wraps the whole globe at the pole and would smear a row of dots across the
   frame, so it is dropped: the page's routes never go there. */
// a ring that crosses the date line jumps from +180 to -180 and would leave the shape open,
// flipping the inside test for a whole row of ocean: unwrap it into one continuous run first
const unwrap = (r) => {
  const out = [[...r[0]]];
  for (let i = 1; i < r.length; i++) {
    let [x, y] = r[i]; const prev = out[i - 1][0];
    while (x - prev > 180) x -= 360;
    while (x - prev < -180) x += 360;
    out.push([x, y]);
  }
  return out;
};
// Antarctica wraps the pole and is off every route here
const keep = rings.filter((r) => Math.min(...r.map((p) => p[1])) > -80).map(unwrap);
rings.length = 0; rings.push(...keep);

/* ---------- a bounding box per ring, so the test stays cheap ---------- */
const boxes = rings.map((r) => {
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const [x, y] of r) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  return [x0, y0, x1, y1];
});
function inRing(k, lon, lat) {
  const r = rings[k];
  let inside = false;
  for (let i = 0, j = r.length - 1; i < r.length; j = i++) {
    const [xi, yi] = r[i], [xj, yj] = r[j];
    if ((yi > lat) !== (yj > lat) && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}
function onLand(lon, lat) {
  let inside = false;
  for (let k = 0; k < rings.length; k++) {
    const [x0, y0, x1, y1] = boxes[k];
    // the ray runs to the right, so only a ring wholly to the point's left, or off its
    // latitude, can be skipped; an unwrapped ring may sit a turn of the globe away
    if (lat < y0 || lat > y1) continue;
    for (const l of [lon - 360, lon, lon + 360]) {
      if (l > x1 || l < x0 - 0.001) continue;
      if (inRing(k, l, lat)) inside = !inside;
    }
  }
  return inside;
}

/* ---------- the frame: equirectangular, the far north and the deep south cut off ---------- */
const W = 1200, H = 470;
const LON0 = -170, LON1 = 186, LAT0 = -48, LAT1 = 74;
const px = (lon) => ((((lon - LON0) % 360) + 360) % 360) / (LON1 - LON0) * W;
const py = (lat) => (LAT1 - lat) / (LAT1 - LAT0) * H;
const at = (lon, lat) => [+px(lon).toFixed(1), +py(lat).toFixed(1)];

const STEP = 2.5;
const dots = [];
for (let lat = LAT1; lat >= LAT0; lat -= STEP) {
  for (let lon = LON0; lon <= LON1; lon += STEP) {
    const l = lon > 180 ? lon - 360 : lon;
    if (onLand(l, lat)) dots.push(at(lon, lat));
  }
}

/* ---------- the desk and where it ships ---------- */
const HUB = { lon: 55.3, lat: 25.3, name: "Dubai" };
const OUT = [
  { lon: 3.4, lat: 6.5 },     // the Gulf of Guinea
  { lon: 36.8, lat: -1.3 },   // east Africa
  { lon: 28.0, lat: -26.2 },  // southern Africa
  { lon: 72.9, lat: 19.1 },   // south Asia
  { lon: 114.2, lat: 22.3 },  // east Asia
  { lon: 0.0, lat: 51.5 },    // north-west Europe
  { lon: 29.0, lat: 41.0 },   // the Bosphorus
  { lon: -46.6, lat: -23.5 }, // south America
  { lon: -99.1, lat: 19.4 },  // central America
];

const hub = at(HUB.lon, HUB.lat);
const arcPath = (a, b) => {
  const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
  const dx = b[0] - a[0], dy = b[1] - a[1];
  const len = Math.hypot(dx, dy);
  const bow = Math.min(90, len * 0.22);
  return `M${a[0]} ${a[1]}Q${(mx - (dy / len) * bow).toFixed(1)} ${(my + (dx / len) * bow).toFixed(1)} ${b[0]} ${b[1]}`;
};

/* the map ships as its own file, so it carries the brand's ink and its motion itself:
   an <img> runs a standalone SVG's own CSS and SMIL, so the routes flow and the lots fly
   without a line of script on the page. */
const STYLE = `<style>
.l path{fill:none;stroke:#b9b2a6;stroke-width:3;stroke-linecap:round}
.r path{fill:none;stroke:#8f4718;stroke-width:1.5;stroke-dasharray:3 6;opacity:.55;
  animation:flow 1.8s linear infinite}
@keyframes flow{to{stroke-dashoffset:-9}}
.e circle{fill:#8f4718;opacity:.5;animation:land 4s ease-in-out infinite}
@keyframes land{0%,70%,100%{opacity:.45;r:4}82%{opacity:1;r:6}}
.h circle{fill:none;stroke:#8f4718}
.h circle:nth-child(1){fill:#8f4718;stroke:none;opacity:.12;animation:ping 4s ease-out infinite}
@keyframes ping{0%{opacity:.26;r:7}70%,100%{opacity:0;r:26}}
.h circle:nth-child(2){opacity:.4}
.h circle:nth-child(3){fill:#8f4718;stroke:none}
.p circle{fill:#15181b}
@media (prefers-reduced-motion: reduce){
  .r path,.e circle,.h circle:nth-child(1){animation:none}
  .h circle:nth-child(1){opacity:.12}
  .p{display:none}
}
</style>`;

const DUR = [5.2, 6.1, 5.6, 6.6, 4.8, 5.9, 4.4, 7.2, 6.8];   // one flight time per route
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" class="bm-world" role="img" aria-label="A dotted world map with the Dubai desk marked and routes drawn from it to west, east and southern Africa, south and east Asia, Europe, Turkey and Latin America">${STYLE}
<g class="l bm-world__land"><path d="${dots.map(([x, y]) => `M${x} ${y}h0`).join("")}"/></g>
<g class="r bm-world__routes">${OUT.map((d, i) => `<path id="rt${i}" d="${arcPath(hub, at(d.lon, d.lat))}"/>`).join("")}</g>
<g class="e bm-world__ends">${OUT.map((d, i) => { const [x, y] = at(d.lon, d.lat); return `<circle cx="${x}" cy="${y}" r="4" style="animation-delay:${((DUR[i % DUR.length]) - 0.6).toFixed(1)}s;animation-duration:${DUR[i % DUR.length]}s"/>`; }).join("")}</g>
<g class="h bm-world__hub"><circle cx="${hub[0]}" cy="${hub[1]}" r="20"/><circle cx="${hub[0]}" cy="${hub[1]}" r="11"/><circle cx="${hub[0]}" cy="${hub[1]}" r="5.2"/></g>
<g class="p bm-world__lots">${OUT.map((d, i) => `<circle r="3.2"><animateMotion dur="${DUR[i % DUR.length]}s" begin="${(i * 0.7).toFixed(1)}s" repeatCount="indefinite" keyPoints="0;1" keyTimes="0;1" calcMode="spline" keySplines="0.4 0 0.2 1"><mpath href="#rt${i}"/></animateMotion><animate attributeName="opacity" dur="${DUR[i % DUR.length]}s" begin="${(i * 0.7).toFixed(1)}s" repeatCount="indefinite" values="0;1;1;0" keyTimes="0;0.08;0.9;1"/></circle>`).join("")}</g>
</svg>`;

writeFileSync(join(HERE, "..", "public", "assets", "iso", "world.svg"), svg);
console.log("world.svg", dots.length, "dots,", Math.round(svg.length / 1024), "KB");
