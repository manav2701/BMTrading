/*
  The order, told as one desk. A low bookcase carries the order book and the lot; the four
  poses are the four steps of an order, and each one moves on its own.

    1 send your list     the book is out of the shelf and open, the list ruled on its pages,
                         the phone it came in on lying beside it
    2 read the quote     the same book, the next spread, the amount set on the right page
    3 we match and grade the book is back on its shelf and the carton is stamped APPROVED
    4 it ships           the carton is gone and the freighter is away over the desk

  The BM stays: it is pressed into the lid of the carton, the way it was into the case.

  Built with the Anatomy kit (kit/iso-kit.mjs, MIT; vendored as tools/iso-kit.mjs).
  Run: node tools/build-shelf.mjs  ->  public/assets/iso/step-*.svg
*/
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import * as k from "./iso-kit.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const W = 700;
const H = 400;

/* ---------- the world ---------- */
const CASE = { x: -112, y: -34, w: 224, d: 68, r: 1.5 };
const LEG_H = 13;
const FLOOR = LEG_H + 4;          // the lower shelf's own floor
const DECK_Z = 72;                // the underside of the top deck
const DECK_T = 6;
const TOP = DECK_Z + DECK_T;      // what everything on top stands on
const SIDE_W = 9;                 // the two end panels

const PLANE_Z = TOP + 54;         // how high the freighter runs

/* The three desk poses share one camera, so they cross-fade in register. The freighter
   has left these poses, so the frame no longer reserves sky for it; what it does reserve
   is the floor off the right end, where the monogram stands. */
let P = k.fitProjection(
  [
    ...k.boxCorners(CASE, 0, TOP + 42),
    [132, -6, 0], [170, 10, 22],
  ],
  W, H, { pad: 14, azimuth: 45, elevation: 31 },
);

const at = (p) => k.iso(p, P);
const S = (paths, style) => k.solidSvg(paths, style);
const L = (d, style) => k.lineSvg(d, style);
const D = (points, style) => k.dotsSvg(points, style);
const slab = (plan, z, h, steps = 2, bev = 0.4) => k.slabOf(plan, z, h, P, steps, bev);
const cyl = (x, y, r, z, h, steps = 16, bev = 0) => k.cylinder(x, y, r, z, h, P, steps, bev);
const G = (body, extra = "") => `<g ${extra}>${body}</g>`;

/* ======================= the bookcase ======================= */
function bookcase() {
  const out = [`<path class="iso-halo" d="${k.haloOf(CASE, 0, 2, P)}"/>`];

  // four turned legs, far pair first
  const legs = [
    [CASE.x + 10, CASE.y + 10], [CASE.x + CASE.w - 10, CASE.y + 10],
    [CASE.x + 10, CASE.y + CASE.d - 10], [CASE.x + CASE.w - 10, CASE.y + CASE.d - 10],
  ].sort((a, b) => k.depthOf([a[0], a[1], 0], P) - k.depthOf([b[0], b[1], 0], P));
  for (const [x, y] of legs) {
    out.push(S(cyl(x, y, 4.2, 0, LEG_H - 2, 14, 0.5), { tone: "lo" }));
    out.push(S(cyl(x, y, 5.4, LEG_H - 2, 2, 14, 0.4), { tone: "mid" }));
  }

  // the lower shelf it all stands on
  out.push(S(slab({ ...CASE, y: CASE.y + 1, d: CASE.d - 2 }, LEG_H, 4, 2, 0.5), { tone: "mid", crease: "faint" }));

  // the back panel, set in so the shelf reads as a box
  out.push(S(slab({ x: CASE.x + SIDE_W, y: CASE.y + CASE.d - 5, w: CASE.w - SIDE_W * 2, d: 4, r: 0.5 }, FLOOR, DECK_Z - FLOOR, 2, 0.3),
    { tone: "lo", crease: "none" }));

  // the two end panels
  for (const px of [CASE.x, CASE.x + CASE.w - SIDE_W]) {
    out.push(S(slab({ x: px, y: CASE.y + 1, w: SIDE_W, d: CASE.d - 2, r: 0.8 }, FLOOR, DECK_Z - FLOOR, 2, 0.5),
      { tone: "hi", crease: "faint" }));
  }

  return out.join("");
}

function deck() {
  const out = [];
  // the top deck, a touch proud of the carcass on every side
  out.push(S(slab({ x: CASE.x - 3, y: CASE.y - 2, w: CASE.w + 6, d: CASE.d + 4, r: 2 }, DECK_Z, DECK_T, 3, 0.6),
    { tone: "hi", crease: "faint" }));
  // the grain, two long strokes down the deck
  out.push(L(k.lineOnTop([CASE.x + 6, CASE.y + 12], [CASE.x + CASE.w - 6, CASE.y + 12], TOP, P), { tone: "faint" }));
  out.push(L(k.lineOnTop([CASE.x + 6, CASE.y + 44], [CASE.x + CASE.w - 6, CASE.y + 44], TOP, P), { tone: "faint" }));
  return out.join("");
}

/* ---------- a standing book: a block with a spine band and its leaves ---------- */
function standing(x, y, w, d, z, h, { tone = "hi", lit = false, lean = 0, band = true } = {}) {
  const out = [];
  const plan = { x, y, w, d, r: 0.6 };
  out.push(S(slab(plan, z, h - lean, 2, 0.35), { tone, lit, crease: "faint" }));
  // the leaves: a few ticks down the fore edge
  for (let i = 1; i <= 3; i++) {
    const zz = z + (h - lean) * (i / 4);
    out.push(L(k.lineOnTop([x + 0.6, y + d], [x + w - 0.6, y + d], zz, P), { tone: "faint" }));
  }
  if (band) {
    const b0 = z + (h - lean) * 0.6, b1 = z + (h - lean) * 0.78;
    out.push(S(slab({ x: x - 0.3, y: y - 0.3, w: w + 0.6, d: d + 0.6, r: 0.6 }, b0, b1 - b0, 2, 0.2),
      { tone: lit ? "hi" : "mid", lit, crease: "none" }));
  }
  return out.join("");
}

/* ---------- the row of books on the lower shelf ---------- */
function lowerShelf() {
  const out = [];
  const z = FLOOR;
  const h = DECK_Z - FLOOR - 4;
  // widths, how much shorter than the compartment, and the gap left after each
  const run = [
    [9, 2, 2.4], [7, 9, 2.4], [11, 0, 2.4], [8, 5, 14],
    [10, 3, 2.4], [7, 11, 2.4], [9, 1, 2.4], [8, 7, 18],
    [11, 4, 2.4], [8, 10, 2.4], [9, 2, 2.4], [7, 6, 2.4], [10, 0, 2.4],
  ];
  let x = CASE.x + SIDE_W + 5;
  for (let i = 0; i < run.length; i++) {
    const [w, drop, gap] = run[i];
    if (x + w > CASE.x + CASE.w - SIDE_W - 5) break;
    out.push(standing(x, CASE.y + 14, w, 34, z, h - drop, { tone: i % 4 === 1 ? "mid" : "hi", band: i % 3 !== 1 }));
    x += w + gap;
  }
  return out.join("");
}

/* ======================= what stands on the deck ======================= */
const END_X = CASE.x + 14;             // the bookend the row leans on
const ROW_X = END_X + 5;               // where the standing books start
const ROW_D = 26;                      // how deep a book on top is
const ROW_Y = CASE.y + 20;
const BOOK_H = 34;
const WIDTHS = [7, 6, 8, 7];           // four books on top

function bookend(x) {
  const out = [];
  out.push(S(slab({ x, y: ROW_Y - 1, w: 4, d: ROW_D + 2, r: 0.6 }, TOP, BOOK_H + 4, 2, 0.4), { tone: "mid", crease: "faint" }));
  out.push(S(slab({ x, y: ROW_Y - 1, w: 16, d: ROW_D + 2, r: 0.6 }, TOP, 2, 2, 0.3), { tone: "mid", crease: "none" }));
  return out.join("");
}

/* the row on top. `out` names the book that has been taken off the shelf, or -1 for none */
function topRow(out = -1) {
  const parts = [];
  let x = ROW_X;
  for (let i = 0; i < WIDTHS.length; i++) {
    if (i === out) { x += WIDTHS[i] + 2; continue; }      // its slot stands empty
    parts.push(standing(x, ROW_Y, WIDTHS[i], ROW_D, TOP, BOOK_H - (i % 2) * 3, {
      tone: i === 0 ? "mid" : "hi", lit: i === out, band: true,
    }));
    x += WIDTHS[i] + 2;
  }
  const last = x;
  return { svg: bookend(END_X) + parts.join("") + bookend(last + 1), end: last + 5 };
}

/* ---------- the book, open on the deck ---------- */
/* Everything that stands on the deck is laid out left to right with a clear gap: the top
   row of books and its bookend, then the open book, the phone in front of it, and the
   carton off to the right. Nothing crosses anything, in plan or on screen. */
const PG_W = 42, PG_D = 44, PG_T = 3;
const OPEN_X = -40, OPEN_Y = CASE.y + 4;

/* lines: how many ruled strokes to draw on each page, and whether to carry the amount */
function openBook(left, right, { amount = null, lit = true } = {}) {
  const out = [];
  const z = TOP;
  const lx = OPEN_X, rx = OPEN_X + PG_W + 3;
  // the two boards
  out.push(S(slab({ x: lx, y: OPEN_Y, w: PG_W, d: PG_D, r: 1 }, z, PG_T, 2, 0.3), { tone: "hi", lit, crease: "faint" }));
  out.push(S(slab({ x: rx, y: OPEN_Y, w: PG_W, d: PG_D, r: 1 }, z, PG_T, 2, 0.3), { tone: "hi", lit, crease: "faint" }));
  // the spine standing between them
  out.push(S(slab({ x: lx + PG_W, y: OPEN_Y, w: 3, d: PG_D, r: 0.4 }, z, PG_T + 1.6, 2, 0.3), { tone: "mid", lit, crease: "none" }));

  // the ruling. The left page always carries the list; the right carries what the pose says.
  const rule = (x0, n, cls) => {
    const d = [];
    for (let i = 0; i < n; i++) {
      const y = OPEN_Y + 7 + i * 5;
      const w = i % 3 === 2 ? PG_W - 20 : PG_W - 10;
      d.push(k.lineOnTop([x0 + 4, y], [x0 + 4 + w, y], z + PG_T, P));
    }
    return L(d.join(""), { tone: "mid", free: true, className: cls });
  };
  out.push(rule(lx, left, "bm-rule bm-rule--l"));
  if (right > 0) out.push(rule(rx, right, "bm-rule bm-rule--r"));

  if (amount) {
    // The figure, set across the right page: a top face carries it, so it lies on the paper.
    // It has the page to itself — the ruling that used to run above and below it only made
    // it look smaller — so it can be set large, with "Only" under it.
    const cx = rx + PG_W / 2, mid = OPEN_Y + PG_D / 2, zz = z + PG_T + 0.2;
    out.push(`<g class="bm-amount">`
      + k.faceTextSvg(k.topMatrix([cx, mid - 3], zz, P, "x"), amount,
        { size: 9, tone: "lit", anchor: "middle" })
      + k.faceTextSvg(k.topMatrix([cx, mid + 8], zz, P, "x"), "Only",
        { size: 5.5, tone: "lit", anchor: "middle" })
      + `</g>`);
  }
  return out.join("");
}

/* ---------- the phone the list came in on ---------- */
const PH = { x: -10, y: CASE.y + 52, w: 34, d: 17, r: 2.4 };
function phone({ lit = true } = {}) {
  const z = TOP;
  const out = [];
  out.push(S(slab(PH, z, 2.6, 4, 0.7), { tone: "hi", crease: "faint" }));
  // the screen, a shade inset, and the band of a message on it
  const scr = { x: PH.x + 2.4, y: PH.y + 1.6, w: PH.w - 7, d: PH.d - 3.2, r: 1.4 };
  out.push(S(slab(scr, z + 2.6, 0.5, 4, 0.2), { tone: "mid", lit, crease: "none" }));
  // the message on it, ruled across the screen and kept inside it whatever shape it is
  const d = [];
  for (let i = 0; i < 4; i++) {
    const y = scr.y + scr.d * (0.18 + i * 0.21);
    d.push(k.lineOnTop([scr.x + 2, y], [scr.x + scr.w - (i === 3 ? 9 : 2), y], z + 3.1, P));
  }
  out.push(L(d.join(""), { tone: "faint", free: true, className: "bm-screen" }));
  out.push(L(k.ring(PH.x + PH.w - 1.6, PH.y + PH.d / 2, 1.4, z + 2.6, P, 12), { tone: "faint" }));
  return out.join("");
}

/* ---------- the carton: what actually ships, with the BM pressed into its lid ---------- */
const BOX = { x: 72, y: CASE.y + 16, w: 38, d: 34, r: 1.6 };
const BOX_H = 26;

/* the monogram, standing in bars on the lid, the way it stood on the case */
const GL_H = 11, GL_BAR = 1.9, GL_TH = 2.2, B_W = 7.5, M_W = 9, GL_GAP = 2.2;
const B_BARS = [
  [0, GL_BAR, 0, GL_H], [0, B_W, GL_H - GL_BAR, GL_H], [0, B_W, (GL_H - GL_BAR) / 2, (GL_H + GL_BAR) / 2],
  [0, B_W, 0, GL_BAR], [B_W - GL_BAR, B_W, (GL_H + GL_BAR) / 2, GL_H - GL_BAR],
  [B_W - GL_BAR, B_W, GL_BAR, (GL_H - GL_BAR) / 2],
];
const M_BARS = [
  [0, GL_BAR, 0, GL_H], [M_W - GL_BAR, M_W, 0, GL_H],
  [M_W / 2 - GL_BAR / 2, M_W / 2 + GL_BAR / 2, 0, GL_H * 0.62],
  [GL_BAR, M_W / 2 - GL_BAR / 2, GL_H * 0.62, GL_H], [M_W / 2 + GL_BAR / 2, M_W - GL_BAR, GL_H * 0.62, GL_H],
];
/* It stands on the floor off the right end of the desk, not on the carton's lid: on the
   lid it sat under the stamp and the two read as one smudge. `sc` scales it, since
   standing on its own it has to carry further. */
const MONO = { x: 150, y: 2, sc: 1.7 };
function monogram(cx, cy, z, sc = 1) {
  const total = (B_W + GL_GAP + M_W) * sc;
  const ox = cx - total / 2, y0 = cy - (GL_TH * sc) / 2;
  const bars = [...B_BARS, ...M_BARS.map(([a, b, c, d]) => [a + B_W + GL_GAP, b + B_W + GL_GAP, c, d])];
  bars.sort((a, b) => (a[0] + a[1]) - (b[0] + b[1]) || a[2] - b[2]);
  return bars.map(([u0, u1, v0, v1]) =>
    S(slab({ x: ox + u0 * sc, y: y0, w: (u1 - u0) * sc, d: GL_TH * sc, r: 0.3 * sc },
      z + v0 * sc, (v1 - v0) * sc, 2, 0.2 * sc), { tone: "hi", lit: true, crease: "none" })).join("");
}

function carton({ stamped = false, lift = 0 } = {}) {
  const z = TOP + lift;
  const out = [];
  if (lift > 0) out.push(`<path class="iso-halo" d="${k.haloOf(BOX, TOP, 1, P)}"/>`);
  out.push(S(slab(BOX, z, BOX_H, 2, 0.6), { tone: "hi", crease: "faint" }));
  // the tape down the lid and the seam round it
  out.push(S(slab({ x: BOX.x + BOX.w / 2 - 3, y: BOX.y - 0.4, w: 6, d: BOX.d + 0.8, r: 0.3 }, z + BOX_H, 0.7, 2, 0.2),
    { tone: "mid", crease: "none" }));
  out.push(L(k.planOutline(k.insetPlan(BOX, 3), z + BOX_H + 0.7, P, 2), { tone: "faint" }));
  if (stamped) {
    // APPROVED, read off the face that turns toward us, with the stamp still over it
    out.push(`<g class="bm-ink bm-stampword">${k.faceTextSvg(
      // the face that turns toward us is the one at y + d; on y it would be drawn on the
      // box's blind side and read as a smear across the lid
      k.sideMatrix([BOX.x + BOX.w / 2, BOX.y + BOX.d], z + BOX_H * 0.46, P, "left"),
      "APPROVED", { size: 5.4, anchor: "middle" },
    )}</g>`);
    // the impression it leaves: two red rings and the word, pressed into the lid
    // Two rings and three short bars: at the size the lid gives it a word would be a smear,
    // and this is what a rubber stamp looks like from across a room anyway. The word itself
    // is on the front face, in the same red, where there is room to read it.
    const mx = BOX.x + BOX.w - 14, my = BOX.y + BOX.d - 13, mz = z + BOX_H + 0.9;
    const bars = [-2.6, 0, 2.6].map((dy, i) => {
      const half = i === 1 ? 4.4 : 3.2;
      return `<path d="${k.lineOnTop([mx - half, my + dy], [mx + half, my + dy], mz, P)}"/>`;
    }).join("");
    out.push(`<g class="bm-ink bm-stampmark">`
      + `<path d="${k.ring(mx, my, 7.6, mz, P, 44)}"/>`
      + `<path d="${k.ring(mx, my, 6.2, mz, P, 44)}"/>`
      + bars + `</g>`);
    out.push(G(stamp(mx, my, z + BOX_H + 1), 'class="bm-stamp"'));
  }
  return out.join("");
}

/* the stamp itself: a pad, a stem and a knob */
function stamp(x, y, z) {
  const out = [];
  out.push(S(slab({ x: x - 7, y: y - 5, w: 14, d: 10, r: 1 }, z, 3, 2, 0.4), { tone: "mid", lit: true, crease: "faint" }));
  out.push(S(cyl(x, y, 2.4, z + 3, 7, 14, 0.4), { tone: "hi" }));
  out.push(S(cyl(x, y, 5.2, z + 10, 4.4, 16, 1), { tone: "hi", lit: true }));
  out.push(L(k.knurl(x, y, 5.2, z + 10, z + 14.4, 12, P), { tone: "faint" }));
  return out.join("");
}

/* ---------- the freighter ---------- */
/* The freighter runs down -y, which in this camera is up and to the right: the way it is
   drawn is the way it flies, so the nose leads. `sc` scales the whole aircraft. */
function plane(cx, cy, z, sc = 1) {
  const out = [];
  const FUS = 62 * sc, FW = 13 * sc;                 // the hull, nose at -y
  const NOSE = cy - FUS / 2, TAIL = cy + FUS / 2;
  const body = { x: cx - FW / 2, y: NOSE, w: FW, d: FUS, r: 6 * sc };
  // no halo: it is a contact shadow, and nothing the freighter flies over is in the frame

  // one wing a side, meeting the hull, with an engine slung under it
  for (const sgn of [1, -1]) {
    const inner = sgn > 0 ? cx + FW / 2 - 1.5 * sc : cx - FW / 2 - 29.5 * sc;
    out.push(S(slab({ x: inner, y: cy - 10 * sc, w: 31 * sc, d: 17 * sc, r: 1.6 * sc },
      z + 3.4 * sc, 2 * sc, 2, 0.5 * sc), { tone: "mid", crease: "faint" }));
    out.push(S(cyl(sgn > 0 ? inner + 17 * sc : inner + 14 * sc, cy - 1.5 * sc, 3 * sc,
      z - 0.6 * sc, 10 * sc, 12, 0.6 * sc), { tone: "lo" }));
  }

  // the hull, then the nose cone off its front
  out.push(S(slab(body, z, FW - 2 * sc, 5, 1.9 * sc), { tone: "hi", crease: "faint" }));
  out.push(S(slab({ x: cx - FW / 2 + 2.4 * sc, y: NOSE - 5 * sc, w: FW - 4.8 * sc, d: 10 * sc, r: 3.6 * sc },
    z + 1.5 * sc, FW - 6 * sc, 5, 1.7 * sc), { tone: "hi", crease: "none" }));

  // the tailplane a side, and the fin above it in the brand's amber
  for (const sgn of [1, -1]) {
    const inner = sgn > 0 ? cx + FW / 2 - sc : cx - FW / 2 - 12 * sc;
    out.push(S(slab({ x: inner, y: TAIL - 11 * sc, w: 13 * sc, d: 9 * sc, r: 0.8 * sc },
      z + 3.4 * sc, 1.7 * sc, 2, 0.3 * sc), { tone: "mid", crease: "faint" }));
  }
  out.push(S(slab({ x: cx - 1.4 * sc, y: TAIL - 12 * sc, w: 2.8 * sc, d: 10.5 * sc, r: 0.7 * sc },
    z + FW - 2.5 * sc, 11 * sc, 2, 0.6 * sc), { tone: "hi", lit: true, crease: "faint" }));

  // the windows down the near side
  const pts = [];
  for (let i = 0; i < 9; i++) pts.push(at([cx - FW / 2, NOSE + (10 + i * 5) * sc, z + FW - 5 * sc]));
  out.push(D(pts, { size: 0.7 * sc, tone: "faint" }));

  // the trail it leaves, running back off the tail
  out.push(L(k.wireSvg(at([cx, TAIL + 5 * sc, z + 4 * sc]), at([cx, TAIL + 76 * sc, z + 4 * sc]),
    { tone: "faint", dotted: true, ends: "none", size: 1.2 * sc }), { tone: "faint", free: true, className: "bm-trail" }));
  return out.join("");
}

/* ======================= the four poses ======================= */
const OUT_BOOK = 2;   // the third book on top is the order book

function pose1() {
  const row = topRow(OUT_BOOK);
  return [
    bookcase(), lowerShelf(), deck(), row.svg,
    monogram(MONO.x, MONO.y, 0, MONO.sc),
    G(openBook(7, 0), 'class="bm-book bm-book--in"'),
    G(phone(), 'class="bm-phone"'),
    carton(),
  ].join("");
}

function pose2() {
  const row = topRow(OUT_BOOK);
  return [
    bookcase(), lowerShelf(), deck(), row.svg,
    monogram(MONO.x, MONO.y, 0, MONO.sc),
    G(openBook(7, 0, { amount: "$ 48,500" }), 'class="bm-book bm-book--turn"'),
    G(phone({ lit: false }), 'class="bm-phone bm-phone--off"'),
    carton(),
  ].join("");
}

function pose3() {
  const row = topRow(-1);              // the book is back in its slot
  return [
    bookcase(), lowerShelf(), deck(), row.svg,
    monogram(MONO.x, MONO.y, 0, MONO.sc),
    G(phone({ lit: false }), 'class="bm-phone bm-phone--off"'),
    carton({ stamped: true }),
  ].join("");
}

/* Nothing of the desk is left in the last pose: the lot has gone, so the frame goes with
   it. The freighter gets a camera of its own, fitted to the aircraft, so it fills the
   stage instead of sitting where the desk used to be; its trail is left out of the fit
   and runs off the bottom of the frame, which is what a trail should do. */
function pose4() {
  const SC = 1;
  const FUS = 62 * SC, FW = 13 * SC, SPAN = FW / 2 + 29 * SC;
  const keep = P;
  P = k.fitProjection(
    [
      [-SPAN, -FUS / 2 - 6 * SC, 0], [SPAN, -FUS / 2 - 6 * SC, 0],
      [-SPAN, FUS / 2 + 2 * SC, 0], [SPAN, FUS / 2 + 2 * SC, 0],
      [-SPAN, -FUS / 2 - 6 * SC, FW + 14 * SC], [SPAN, FUS / 2 + 2 * SC, FW + 14 * SC],
    ],
    W, H, { pad: 30, azimuth: 45, elevation: 31 },
  );
  const svg = G(plane(0, 0, 0, SC), 'class="bm-plane bm-plane--big"');
  P = keep;
  return svg;
}

/* ======================= dressing ======================= */
const LABELS = [
  "A low bookcase. The order book is out of its slot and lying open on the deck, the list ruled down its left page, the phone it came in on beside it, a sealed carton to the right",
  "The same desk, the book turned to its next spread: the list on the left, the quoted amount written large across the right page",
  "The book back in its slot on the deck, and the carton beside it stamped APPROVED, the stamp still over it",
  "A freighter running out across the frame, nose up and away: the lot has left the desk",
];

/* the motion each pose carries. It loops, so a pose moves whenever it is on screen, with
   no script on the page to start it: an <img> runs a standalone SVG's own CSS. */
const MOTION = `
.bm-rule--l>*{stroke-dasharray:70;stroke-dashoffset:70;animation:bm-write 2.6s ease-out infinite}
.bm-rule--r>*{stroke-dasharray:70;stroke-dashoffset:70;animation:bm-write 2.6s ease-out .5s infinite}
@keyframes bm-write{0%{stroke-dashoffset:70}38%,100%{stroke-dashoffset:0}}
.bm-book--in{animation:bm-slide 2.6s cubic-bezier(.16,1,.3,1) infinite}
@keyframes bm-slide{0%{opacity:0;transform:translate(14px,-16px)}26%,100%{opacity:1;transform:none}}
.bm-book--turn{animation:bm-turn 3.4s ease-in-out infinite}
@keyframes bm-turn{0%,8%{opacity:.35}22%,100%{opacity:1}}
.bm-amount{animation:bm-amount 3.4s ease-out infinite}
@keyframes bm-amount{0%,18%{opacity:0;transform:translateY(5px)}34%,100%{opacity:1;transform:none}}
.bm-screen>*{stroke-dasharray:40;stroke-dashoffset:40;animation:bm-write 2.6s ease-out .3s infinite}
.bm-stamp{animation:bm-press 2.4s cubic-bezier(.5,0,.2,1) infinite;transform-origin:center}
@keyframes bm-press{0%{transform:translateY(-22px);opacity:0}18%{opacity:1}30%,54%{transform:translateY(0)}76%,100%{transform:translateY(-22px);opacity:.9}}
.bm-stampword,.bm-stampmark{animation:bm-ink 2.4s ease-out infinite}
@keyframes bm-ink{0%,26%{opacity:0}36%,100%{opacity:.92}}
.bm-away{animation:bm-away 4.2s ease-in-out infinite}
@keyframes bm-away{0%{opacity:0;transform:translateY(26px)}24%,64%{opacity:1;transform:none}100%{opacity:0;transform:translateY(-10px)}}
.bm-plane{animation:bm-fly 5s linear infinite}
@keyframes bm-fly{0%{opacity:0;transform:translate(-150px,86px)}14%{opacity:1}86%{opacity:1}100%{opacity:0;transform:translate(150px,-86px)}}
.bm-plane--big{animation-duration:6s}
@media (prefers-reduced-motion: reduce){
  .bm-rule--l>*,.bm-rule--r>*,.bm-screen>*{stroke-dashoffset:0;animation:none}
  .bm-book--in,.bm-book--turn,.bm-amount,.bm-stamp,.bm-stampword,.bm-stampmark,.bm-away,.bm-plane{animation:none;opacity:1;transform:none}
}`;

/* the brand's own ramp over the kit's light theme: warm paper and polished wood */
const BRAND = `.iso[data-theme="light"]{
--anatomy-paper:#f1efeb;--anatomy-face:#fbfaf7;--anatomy-top:#ffffff;
--anatomy-shade-0:#9a9183;--anatomy-shade-1:#b3ab9e;--anatomy-shade-2:#cac3b8;--anatomy-shade-3:#ded9d1;
--anatomy-lit-top:#fdf3e8;--anatomy-lit-shade:#c99a68;
--anatomy-hi:#15181b;--anatomy-mid:#4e4a44;--anatomy-lo:#7d776e;--anatomy-faint:#aaa49a;--anatomy-lit:#b45f23;
--anatomy-halo:#8a8278;--anatomy-halo-opacity:.3;--anatomy-dot:#2f2b27;--anatomy-weight:.8px;}
.iso-solid[data-lit]>.iso-fill{fill:#f6e4cf}
.iso-solid[data-lit]>.iso-edge{stroke-width:1.1px}
.iso-face-text{font-family:Outfit,system-ui,sans-serif;font-weight:600;letter-spacing:.02em}
.bm-ink path{fill:none;stroke:#c0392b;stroke-width:1.5px;stroke-linejoin:round}
.bm-ink text{fill:#c0392b;stroke:none;letter-spacing:.06em}
.iso-svg{background:none}`;

const POSES = [pose1, pose2, pose3, pose4];
const FILES = ["step-list", "step-quote", "step-grade", "step-ship"];
const dress = (body, i) => k.figureSvg({ width: W, height: H, className: "bm-shelf", label: LABELS[i], body })
  .replace(/^(<svg[^>]*>)/, `$1<style>${k.ISO_CSS}${BRAND}${MOTION}</style>`)
  .replace(/class="iso-svg (bm-shelf[^"]*)"/, 'class="iso-svg iso $1" data-theme="light"');

const dir = join(HERE, "..", "public", "assets", "iso");
const sizes = [];
for (let i = 0; i < POSES.length; i++) {
  const svg = dress(POSES[i](), i);
  writeFileSync(join(dir, FILES[i] + ".svg"), svg);
  sizes.push(FILES[i] + " " + Math.round(svg.length / 1024) + "KB");
}
console.log("wrote", sizes.join(", "));
