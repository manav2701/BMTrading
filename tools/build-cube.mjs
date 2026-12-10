/*
  The BigMan case: the BM cube drawn as a real shipping case on a pallet, whose four trays are the
  four trade lines. One geometry, four poses — in each, one tray is drawn out and lit.

    1 new            sealed boxes under a seal strip
    2 refurbished    phones on a bench tray with the bit rail and a QC card
    3 used           a mixed lot, three grade stamps on the tray floor
    4 back-to-back   the tray is empty on purpose: in-port, out-port and the route between them

  Built with the Anatomy kit (kit/iso-kit.mjs, MIT; vendored as tools/iso-kit.mjs).
  Run: node tools/build-cube.mjs  ->  app/cube-figures.js
*/
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import * as k from "./iso-kit.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const W = 660;
const H = 560;

/* ---------- the world ---------- */
const PAL = { x: -72, y: -72, w: 144, d: 144, r: 2 };   // pallet
const PAL_H = 11;
const CASE = { x: -58, y: -58, w: 116, d: 116, r: 5 };  // the cube itself
const BASE = PAL_H;                                      // the case stands on the pallet
const TRAY_H = 27;                                       // four trays of 27 = 108
const PLINTH = 6;                                        // the case's own foot
const LID = 9;
const CASE_TOP = BASE + PLINTH + TRAY_H * 4 + LID;
const OUT = 74;                                          // how far a tray runs out, along +x
const FRONT = CASE.x + CASE.w;                           // the face the trays leave through

// a tray's floor, at its own z
const trayZ = (i) => BASE + PLINTH + TRAY_H * (3 - i);   // tray 0 is the top one
const trayPlan = (slide) => ({ x: CASE.x + 4 + slide, y: CASE.y + 5, w: CASE.w - 8, d: CASE.d - 10, r: 3 });

const P = k.fitProjection(
  [
    ...k.boxCorners(PAL, 0, 0),
    ...k.boxCorners(CASE, BASE, CASE_TOP),
    [FRONT + OUT + 10, CASE.y, BASE + PLINTH],
    [FRONT + OUT + 10, CASE.y + CASE.d, BASE + PLINTH + TRAY_H],
  ],
  W, H, { pad: 26, azimuth: 45, elevation: 31 },
);

const at = (p) => k.iso(p, P);
const S = (paths, style) => k.solidSvg(paths, style);
const L = (d, style) => k.lineSvg(d, style);
const D = (points, style) => k.dotsSvg(points, style);
const slab = (plan, z, h, steps = 2, bev = 0.5) => k.slabOf(plan, z, h, P, steps, bev);
const cyl = (x, y, r, z, h, steps = 14, bev = 0) => k.cylinder(x, y, r, z, h, P, steps, bev);
const byDepth = (pts) => [...pts].sort((a, b) => k.depthOf([a[0], a[1], 0], P) - k.depthOf([b[0], b[1], 0], P));

/* ---------- the pallet: three bearers, seven deck boards, corner plates ---------- */
function pallet() {
  const out = [`<path class="iso-halo" d="${k.haloOf(PAL, 0, PAL_H, P)}"/>`];
  // bearers (the blocks the forks go between)
  for (const y of [PAL.y + 6, PAL.y + PAL.d / 2 - 7, PAL.y + PAL.d - 20]) {
    out.push(S(slab({ x: PAL.x + 3, y, w: PAL.w - 6, d: 14, r: 1 }, 0, 5, 4, 0.4), { tone: "lo" }));
  }
  // deck boards with a 4-unit gap, each with two nail dots at the ends
  const boards = 5, gap = 5;
  const bw = (PAL.w - gap * (boards - 1)) / boards;
  for (let i = 0; i < boards; i++) {
    const x = PAL.x + i * (bw + gap);
    out.push(S(slab({ x, y: PAL.y, w: bw, d: PAL.d, r: 0.8 }, 5, PAL_H - 5, 4, 0.4), { tone: "lo" }));
    out.push(D([at([x + bw / 2, PAL.y + 7, PAL_H]), at([x + bw / 2, PAL.y + PAL.d - 7, PAL_H])], { size: 0.42, tone: "lo" }));
  }
  // corner plates with their screws
  for (const [x, y] of byDepth(k.corners(PAL, 9))) {
    out.push(S(slab({ x: x - 6, y: y - 6, w: 12, d: 12, r: 1.5 }, PAL_H, 0.9, 4, 0.3), { tone: "mid", crease: "none" }));
    out.push(L(k.ring(x, y, 2.4, PAL_H + 0.9, P, 12), { tone: "lo" }));
    out.push(D([at([x, y, PAL_H + 0.9])], { size: 0.5 }));
  }
  return out.join("");
}

/* ---------- the case: plinth, four corner posts, the lid with the cube's own inset ---------- */
function plinth() {
  return S(slab(CASE, BASE, PLINTH, 6, 0.8), { tone: "lo" })
    + L(k.planOutline(k.insetPlan(CASE, 6), BASE + PLINTH, P, 2), { tone: "faint" });
}

function posts(back) {
  // the four vertical corner posts; the two far ones are drawn behind the trays, the two near ones in front
  const z0 = BASE + PLINTH, h = TRAY_H * 4;
  const all = k.corners(CASE, 4).map(([x, y]) => [x, y, k.depthOf([x, y, 0], P)]);
  const sorted = [...all].sort((a, b) => a[2] - b[2]);
  const take = back ? sorted.slice(0, 2) : sorted.slice(2);
  const out = [];
  for (const [x, y] of take) {
    out.push(S(slab({ x: x - 4, y: y - 4, w: 8, d: 8, r: 1.4 }, z0, h, 4, 0.5), { tone: "mid" }));
    // the rivets that hold the post, one per tray line
    out.push(D([0, 1, 2, 3].map((i) => at([x, y, z0 + TRAY_H * i + TRAY_H / 2])), { size: 0.42, tone: "lo" }));
  }
  return out.join("");
}

function shellBack() {
  // the back and left walls, drawn behind everything that sits in the case
  const z0 = BASE + PLINTH, h = TRAY_H * 4;
  const out = [];
  out.push(S(slab({ x: CASE.x, y: CASE.y + CASE.d - 4, w: CASE.w, d: 4, r: 0.6 }, z0, h, 4, 0.4), { tone: "lo" }));
  out.push(S(slab({ x: CASE.x, y: CASE.y, w: 4, d: CASE.d, r: 0.6 }, z0, h, 4, 0.4), { tone: "lo" }));
  return out.join("");
}

function lid(litTop) {
  const z = BASE + PLINTH + TRAY_H * 4;
  const out = [];
  out.push(S(slab(CASE, z, LID, 6, 0.9), { tone: "hi", lit: litTop }));
  // the logo's own top: a square groove, then the diamond inside it
  out.push(L(k.planOutline(k.insetPlan(CASE, 11), z + LID, P, 2), { tone: "lo" }));
  const t = z + LID;
  // the logo's own top: a stepped square pocket with a raised boss in the middle
  out.push(S(slab({ x: -32, y: -32, w: 64, d: 64, r: 2 }, t - 2.4, 2.4, 2, 0.5), { tone: "mid", crease: "faint" }));
  out.push(L(k.planOutline({ x: -24, y: -24, w: 48, d: 48, r: 1.5 }, t - 2.4, P, 2), { tone: "lo" }));
  out.push(S(slab({ x: -11, y: -11, w: 22, d: 22, r: 1.5 }, t - 2.4, 3.6, 2, 0.4), { tone: "hi" }));
  // four lid screws
  for (const [x, y] of byDepth(k.corners(CASE, 17))) {
    out.push(L(k.ring(x, y, 2.2, t, P, 12), { tone: "lo" }));
    out.push(D([at([x, y, t])], { size: 0.45 }));
  }
  // the strap line round the lid's side
  out.push(L(k.sideSeam(k.ringOf(CASE, 2), z + LID * 0.45, P), { tone: "faint" }));
  return out.join("");
}

/* ---------- a tray ---------- */
function trayFront(i, slide, lit) {
  const z = trayZ(i);
  const x = FRONT - 4 + slide;
  const face = { x, y: CASE.y + 3, w: 5, d: CASE.d - 6, r: 1 };
  const out = [];
  out.push(S(slab(face, z, TRAY_H - 2, 4, 0.5), { tone: lit ? "hi" : "mid", lit }));
  // the handle: two posts and a bar
  const hy = [CASE.y + 34, CASE.y + CASE.d - 34];
  const hz = z + TRAY_H / 2 - 1;
  for (const y of hy) out.push(S(cyl(x + 5, y, 1.5, hz - 1, 2, 10), { tone: "mid" }));
  out.push(S(k.extrude([[x + 6, hy[0] - 1.6], [x + 9, hy[0] - 1.6], [x + 9, hy[1] + 1.6], [x + 6, hy[1] + 1.6]], hz - 1.4, 2.8, P, { bevel: 0.4 }), { tone: "mid" }));
  out.push(L(k.knurl(x + 7.5, (hy[0] + hy[1]) / 2, 1.2, hz - 1.4, hz + 1.4, 10, P), { tone: "faint" }));
  // the label plate with its three rule lines
  const lp = { x: x + 0.4, y: CASE.y + 10, w: 4.2, d: 19, r: 0.8 };
  out.push(S(slab(lp, z + 5, 0.8, 3, 0.2), { tone: "lo", crease: "none" }));
  out.push(L([0, 1, 2].map((n) => k.lineOnTop([lp.x + 1, lp.y + 4 + n * 5], [lp.x + lp.w - 1, lp.y + 4 + n * 5], z + 5.8, P)).join(""), { tone: "faint" }));
  return out.join("");
}

function trayBody(i, slide, lit) {
  const z = trayZ(i);
  const plan = trayPlan(slide);
  const out = [];
  out.push(S(slab(plan, z, 3, 5, 0.5), { tone: lit ? "hi" : "lo", lit }));          // floor
  // the four low walls of the tray
  const wall = 4.5;
  out.push(S(slab({ x: plan.x, y: plan.y, w: plan.w, d: 2, r: 0.5 }, z + 3, wall, 4, 0.3), { tone: "lo" }));
  out.push(S(slab({ x: plan.x, y: plan.y + plan.d - 2, w: plan.w, d: 2, r: 0.5 }, z + 3, wall, 4, 0.3), { tone: "lo" }));
  out.push(S(slab({ x: plan.x, y: plan.y, w: 2, d: plan.d, r: 0.5 }, z + 3, wall, 4, 0.3), { tone: "lo" }));
  // the runner the tray slides on, under its near edge
  if (slide > 0) {
    out.push(S(slab({ x: CASE.x + 6, y: plan.y + 1, w: plan.w + slide - 2, d: 2.4, r: 0.6 }, z - 2.2, 2.2, 3, 0.3), { tone: "mid" }));
    out.push(D([at([plan.x + plan.w - 6, plan.y + 2.2, z - 2.2]), at([CASE.x + 10, plan.y + 2.2, z - 2.2])], { size: 0.42, tone: "lo" }));
  }
  return out.join("");
}

/* ---------- what is in each tray ---------- */
function contentNew(slide, lit) {
  const z = trayZ(0) + 3;
  const plan = trayPlan(slide);
  const out = [];
  const bw = 28, bd = 44, bh = 11;
  const x0 = plan.x + 9, y0 = plan.y + 8;
  const cells = [];
  for (let c = 0; c < 3; c++) for (let r = 0; r < 2; r++) cells.push([x0 + c * (bw + 4), y0 + r * (bd + 5)]);
  for (const [x, y] of byDepth(cells)) {
    const box = { x, y, w: bw, d: bd, r: 1.2 };
    out.push(S(slab(box, z, bh, 4, 0.5), { tone: "mid", lit }));
    // the shrink-wrap seam down the middle and the seal strip across it
    out.push(L(k.lineOnTop([x + bw / 2, y + 1.5], [x + bw / 2, y + bd - 1.5], z + bh, P), { tone: "faint" }));
    out.push(S(slab({ x: x + 2, y: y + bd / 2 - 2.6, w: bw - 4, d: 5.2, r: 0.6 }, z + bh, 0.5, 3, 0.2), { tone: "lo", crease: "none" }));
    out.push(D([at([x + bw / 2, y + bd / 2, z + bh + 0.5])], { size: 0.45, tone: "hi" }));
  }
  return out.join("");
}

function contentRefurb(slide, lit) {
  const z = trayZ(1) + 3;
  const plan = trayPlan(slide);
  const out = [];
  // the bit rail along the back wall
  const rail = { x: plan.x + 8, y: plan.y + plan.d - 15, w: 62, d: 7, r: 1 };
  out.push(S(slab(rail, z, 3, 4, 0.4), { tone: "lo" }));
  out.push(L(Array.from({ length: 11 }, (_, n) => k.rise([rail.x + 5 + n * 5.2, rail.y + 3.5], z + 3, z + 7.5, P)).join(""), { tone: "mid" }));
  out.push(D(Array.from({ length: 11 }, (_, n) => at([rail.x + 5 + n * 5.2, rail.y + 3.5, z + 7.5])), { size: 0.4, tone: "mid" }));
  // three phones, opened, each with its board showing
  const pw = 24, pd = 48;
  const seats = [[plan.x + 10, plan.y + 7], [plan.x + 40, plan.y + 7], [plan.x + 70, plan.y + 7]];
  for (const [x, y] of byDepth(seats)) {
    out.push(S(slab({ x, y, w: pw, d: pd, r: 2.6 }, z, 2.6, 6, 0.4), { tone: "mid", lit }));
    out.push(S(slab({ x: x + 2.5, y: y + 4, w: pw - 5, d: pd - 20, r: 1 }, z + 2.6, 0.7, 4, 0.2), { tone: "hi", crease: "none" }));
    out.push(L(k.planOutline({ x: x + 4.5, y: y + 7, w: pw - 9, d: 12, r: 0.6 }, z + 3.3, P, 2), { tone: "lo" }));
    out.push(D([at([x + pw / 2, y + pd - 8, z + 2.6]), at([x + pw / 2 - 5, y + pd - 8, z + 2.6]), at([x + pw / 2 + 5, y + pd - 8, z + 2.6])], { size: 0.4, tone: "lo" }));
    // the battery-health card tucked at the foot
    out.push(S(slab({ x: x + 3, y: y - 5.5, w: pw - 6, d: 4.5, r: 0.5 }, z, 0.6, 3, 0.2), { tone: "lo", crease: "none" }));
  }
  return out.join("");
}

function contentUsed(slide, lit) {
  const z = trayZ(2) + 3;
  const plan = trayPlan(slide);
  const out = [];
  // a mixed lot: phones stacked in three leaning piles, each pile stamped with its grade
  const piles = [[plan.x + 12, plan.y + 10, 5], [plan.x + 44, plan.y + 12, 4], [plan.x + 76, plan.y + 9, 6]];
  for (const [x, y, n] of byDepth(piles)) {
    for (let i = 0; i < n; i++) {
      const off = (i % 2 ? 1.6 : -1.1) * (i / 2);
      out.push(S(slab({ x: x + off, y: y + off * 0.6, w: 24, d: 46, r: 2.4 }, z + i * 2.4, 2.2, 6, 0.35), { tone: i === n - 1 ? "mid" : "lo", lit: lit && i === n - 1 }));
    }
    // the grade stamp on the tray floor in front of the pile
    out.push(S(slab({ x: x + 5, y: y - 7, w: 13, d: 5, r: 0.6 }, z, 0.6, 3, 0.2), { tone: "lo", crease: "none" }));
    out.push(L(k.lineOnTop([x + 7, y - 4.5], [x + 16, y - 4.5], z + 0.6, P), { tone: "faint" }));
  }
  return out.join("");
}

function contentB2B(slide, lit) {
  const z = trayZ(3) + 3;
  const plan = trayPlan(slide);
  const out = [];
  // nothing is held here: an in-port and an out-port, and the route the lot takes between them
  const inAt = [plan.x + 14, plan.y + plan.d - 20];
  const outAt = [plan.x + plan.w - 16, plan.y + 18];
  for (const [x, y] of byDepth([inAt, outAt])) {
    out.push(S(cyl(x, y, 10, z, 2.2, 20, 0.4), { tone: "mid" }));
    out.push(S(cyl(x, y, 6.4, z + 2.2, 3.4, 20, 0.4), { tone: "hi", lit }));
    out.push(L(k.knurl(x, y, 6.4, z + 2.2, z + 5.6, 16, P), { tone: "faint" }));
    out.push(L(k.ring(x, y, 2.6, z + 5.6, P, 14), { tone: "mid" }));
    out.push(D([at([x, y, z + 5.6])], { size: 0.6, tone: "hi" }));
  }
  const via = [[inAt[0] + 26, inAt[1]], [inAt[0] + 26, outAt[1]]];
  out.push(k.wireSvg(at([...inAt, z + 5.6]), at([...outAt, z + 5.6]), {
    via: via.map(([x, y]) => at([x, y, z + 5.6])), tone: "hi", size: 1.4,
  }));
  // the routing slip, the one piece of paper the desk does hold
  const slip = { x: plan.x + 34, y: plan.y + plan.d - 24, w: 26, d: 17, r: 0.8 };
  out.push(S(slab(slip, z, 0.7, 3, 0.2), { tone: "lo", crease: "none" }));
  out.push(L([0, 1, 2, 3].map((n) => k.lineOnTop([slip.x + 3, slip.y + 3.5 + n * 3.4], [slip.x + slip.w - 3 - (n === 3 ? 8 : 0), slip.y + 3.5 + n * 3.4], z + 0.7, P)).join(""), { tone: "faint", free: true }));
  return out.join("");
}

const CONTENT = [contentNew, contentRefurb, contentUsed, contentB2B];

/* ---------- one pose ---------- */
function pose(open) {
  const body = [];
  body.push(pallet());
  body.push(plinth());
  body.push(shellBack());
  body.push(posts(true));
  // the trays, back to front: the one drawn out is the nearest thing in the case
  for (let i = 3; i >= 0; i--) {
    const slide = i === open ? OUT : 0;
    const lit = i === open;
    body.push(trayBody(i, slide, lit));
    body.push(CONTENT[i](slide, lit));
    body.push(trayFront(i, slide, lit));
  }
  body.push(posts(false));
  body.push(lid(false));
  return k.figureSvg({
    width: W, height: H, className: "bm-case",
    label: LABELS[open],
    body,
  });
}

const LABELS = [
  "A shipping case on a pallet, its top tray drawn out and holding six sealed phone boxes under seal strips",
  "The same case with its second tray out: three opened phones on a bench tray beside a rail of driver bits",
  "The same case with its third tray out: three leaning stacks of used phones, each stamped on the tray floor",
  "The same case with its lowest tray out and empty: an in-port and an out-port with the route drawn between them",
];

/* the brand's own ramp over the kit's light theme: polished steel, with the open tray in deep tech blue */
const BRAND = `.iso[data-theme="light"]{
--anatomy-paper:#eef0f6;--anatomy-face:#ffffff;--anatomy-top:#fafbfe;
--anatomy-shade-0:#9aa6b8;--anatomy-shade-1:#b3bdcb;--anatomy-shade-2:#c9d1dd;--anatomy-shade-3:#dde2ea;
--anatomy-lit-top:#f2f6ff;--anatomy-lit-shade:#9db1d6;
--anatomy-hi:#192026;--anatomy-mid:#4e5a68;--anatomy-lo:#7c8a99;--anatomy-faint:#aab4c1;--anatomy-lit:#00244a;
--anatomy-halo:#78819a;--anatomy-halo-opacity:.3;--anatomy-dot:#2f373d;--anatomy-weight:.8px;}
.iso-solid[data-lit]>.iso-fill{fill:#dfe8f8}
.iso-solid[data-lit]>.iso-edge{stroke-width:1.1px}
.iso-svg{background:none}`;

const FILES = ["case-new", "case-refurbished", "case-used", "case-back-to-back"];
const dir = join(HERE, "..", "public", "assets", "iso");
const sizes = [];
for (let i = 0; i < 4; i++) {
  const svg = pose(i).replace(
    "<svg ",
    '<svg xmlns:xlink="http://www.w3.org/1999/xlink" ',
  ).replace(/^(<svg[^>]*>)/, `$1<style>${k.ISO_CSS}${BRAND}</style>`)
    .replace('class="iso-svg bm-case"', 'class="iso-svg iso bm-case" data-theme="light"');
  writeFileSync(join(dir, FILES[i] + ".svg"), svg);
  sizes.push(FILES[i] + " " + Math.round(svg.length / 1024) + "KB");
}
console.log("wrote", sizes.join(", "));
