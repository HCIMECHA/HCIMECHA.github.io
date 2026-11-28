/* stage.js : 상단 픽셀 아트 장면(로봇 팔과 손이 클로버를 주고받음). 보통 고칠 필요 없습니다. */
const Stage = (() => {
/* ===== Pixel-art handover stage (v2, styled after the reference) =====
   Pure pixel-buffer renderer: render(tSeconds) fills sbuf (RGBA, SW x SH).
   Robot: 2-link arm + 2-finger gripper, every joint solved by inverse kinematics (motor angles).
   Human: unified hand silhouette, 3-phalanx index finger and thumb solved to pinch the stem. */
const SW = 169, SH = 59, LOOP = 12;
const sbuf = new Uint8ClampedArray(SW * SH * 4);
const R = Math.PI / 180;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const hex = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const mk = (o, f, h, s) => ({ o: hex(o), f: hex(f), h: hex(h), s: hex(s) });
const PAL = {
  skin:   mk('#594330', '#deb08c', '#e9c8aa', '#bd916f'),
  steel:  mk('#2a2f33', '#b1b7bd', '#e9edf0', '#868c93'),
  dark:   mk('#121618', '#3d4447', '#5d676b', '#272c2f'),
  sleeve: mk('#24432b', '#488451', '#5f9c68', '#335c3b'),
  cuff:   mk('#24432b', '#9bcaa6', '#cfe9d6', '#81b68e'),
  pad:    mk('#0e1214', '#2b3236', '#566267', '#191e21')
};
const LEAF_L = hex('#8fd17a'), LEAF_M = hex('#70b464'), LEAF_D = hex('#49814c'), LEAF_V = hex('#2c5632'), LEAF_O = hex('#214027');
const STEM = hex('#49814c'), STEM_H = hex('#70b464');
const NAIL = hex('#f3dccb'), LED_ON = hex('#59e08e'), LED_OFF = hex('#2c7a50');
const TXT = hex('#7fd06c'), TXT_O = hex('#1c3a22'), SPARK = hex('#d6f3c9');

function px(x, y, c) {
  x = Math.floor(x); y = Math.floor(y);
  if (x < 0 || y < 0 || x >= SW || y >= SH) return;
  const i = (y * SW + x) * 4;
  sbuf[i] = c[0]; sbuf[i + 1] = c[1]; sbuf[i + 2] = c[2]; sbuf[i + 3] = 255;
}
const LX = -0.6, LY = -0.8;                       // light from the upper left
/* mode 0 = outline + fill, 1 = outline only, 2 = fill only (used to merge shapes into one silhouette) */
function capsule(ax, ay, bx, by, r, p, mode = 0) {
  const vx = bx - ax, vy = by - ay, l2 = vx * vx + vy * vy || 1e-6;
  const x0 = Math.floor(Math.min(ax, bx) - r - 2), x1 = Math.ceil(Math.max(ax, bx) + r + 2);
  const y0 = Math.floor(Math.min(ay, by) - r - 2), y1 = Math.ceil(Math.max(ay, by) + r + 2);
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    const X = x + .5, Y = y + .5;
    const t = clamp(((X - ax) * vx + (Y - ay) * vy) / l2, 0, 1);
    const dx = X - (ax + vx * t), dy = Y - (ay + vy * t), d = Math.hypot(dx, dy);
    if (d <= r) { if (mode !== 1) { const lit = (dx * LX + dy * LY) / r; px(x, y, lit > 0.55 ? p.h : lit < -0.45 ? p.s : p.f); } }
    else if (d <= r + 1 && mode !== 2) px(x, y, p.o);
  }
}
function rrect(x0, y0, x1, y1, rad, p, mode = 0, bevel = 1.8) {
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, hw = (x1 - x0) / 2, hh = (y1 - y0) / 2;
  for (let y = Math.floor(y0 - 2); y <= Math.ceil(y1 + 2); y++) for (let x = Math.floor(x0 - 2); x <= Math.ceil(x1 + 2); x++) {
    const X = x + .5, Y = y + .5;
    const qx = Math.abs(X - cx) - (hw - rad), qy = Math.abs(Y - cy) - (hh - rad);
    const d = Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - rad;
    if (d <= 0) { if (mode !== 1) px(x, y, Y < y0 + bevel ? p.h : Y > y1 - bevel - 0.4 ? p.s : p.f); }
    else if (d <= 1 && mode !== 2) px(x, y, p.o);
  }
}
function disc(cx, cy, r, p) { capsule(cx, cy, cx, cy, r, p); }
/* flat-ended strap with a 3-band bevel (light / base / shade), like the reference arm links */
function strap(ax, ay, bx, by, hw, p) {
  const vx = bx - ax, vy = by - ay, len = Math.hypot(vx, vy) || 1e-6, ux = vx / len, uy = vy / len;
  let nx = uy, ny = -ux; if (nx * LX + ny * LY < 0) { nx = -nx; ny = -ny; }   // normal facing the light
  const m = hw + 2;
  for (let y = Math.floor(Math.min(ay, by) - m); y <= Math.ceil(Math.max(ay, by) + m); y++)
    for (let x = Math.floor(Math.min(ax, bx) - m); x <= Math.ceil(Math.max(ax, bx) + m); x++) {
      const X = x + .5 - ax, Y = y + .5 - ay, along = X * ux + Y * uy, side = X * nx + Y * ny;
      if (along < -0.5 || along > len + 0.5) continue;
      const a = Math.abs(side);
      if (a <= hw) px(x, y, side > hw * 0.35 ? p.h : side < -hw * 0.3 ? p.s : p.f);
      else if (a <= hw + 1) px(x, y, p.o);
    }
}

/* ---------- timeline helpers ---------- */
function track(keys, pc) {
  if (pc <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    const [p1, v1] = keys[i - 1], [p2, v2] = keys[i];
    if (pc <= p2) { if (p2 === p1) return v2; let u = (pc - p1) / (p2 - p1); u = u * u * (3 - 2 * u); return v1 + (v2 - v1) * u; }
  }
  return keys[keys.length - 1][1];
}
/* Story (12 s loop, keys in seconds). Luck is passed, not kept: the robot gives the clover, the hand closes around it,
   then the hand lifts and offers it back and opens while the robot takes it. Both sides move. */
const HAND_X = 72, HAND_Y = 14, HAND_W = 97;
const REST = [117, 38];                          // clover centre on the resting palm
function handRest(lift, dx) { const f = Math.pow(1 - (REST[0] - HAND_X) / (HAND_W - 1), 1.3); return [REST[0] + dx, REST[1] - lift * f]; }
const LIFT_HOLD = 8, DX_HOLD = -5, HOLD = handRest(LIFT_HOLD, DX_HOLD);
const K_PX  = [[0, 78], [0.8, 78], [2.2, 104], [3.2, 116], [3.9, 116], [5.0, 110], [5.8, 92], [6.4, 104], [7.2, HOLD[0]], [8.0, HOLD[0]], [8.8, 106], [10.6, 78], [12, 78]];
const K_PY  = [[0, 20], [0.8, 20], [2.2, 26], [3.2, 31], [3.9, 31], [5.0, 24], [5.8, 18], [6.4, 22], [7.2, HOLD[1]], [8.0, HOLD[1]], [8.8, 26], [10.6, 20], [12, 20]];
const K_PHI = [[0, 30], [0.8, 30], [2.2, 46], [3.2, 52], [3.9, 52], [5.0, 48], [5.8, 36], [6.4, 46], [7.2, 52], [8.0, 52], [8.8, 48], [10.6, 30], [12, 30]];
const K_GAP = [[0, 0], [3.4, 0], [4.0, 4], [7.3, 4], [7.9, 0], [12, 0]];
const K_CANG = [[0, 30], [0.8, 30], [2.2, 46], [3.2, 52], [3.9, 52], [4.4, 15], [7.3, 15], [8.0, 20], [8.8, 48], [10.6, 30], [12, 30]];
const K_LIFT  = [[0, 0], [1.5, 0], [2.6, 1.5], [3.5, 1], [4.2, 0], [5.0, 0], [6.0, LIFT_HOLD], [7.9, LIFT_HOLD], [9.4, 0], [12, 0]];
const K_DX    = [[0, 0], [5.0, 0], [6.0, DX_HOLD], [7.9, DX_HOLD], [9.4, 0], [12, 0]];
const K_CURL  = [[0, 0.1], [3.5, 0.1], [4.1, 0.2], [4.8, 0.6], [5.6, 0.6], [6.2, 0.35], [7.6, 0.35], [8.3, 0], [9.4, 0], [12, 0.1]];
const K_THUMB = [[0, 0], [4.0, 0], [4.8, 1], [5.6, 1], [6.4, 0.4], [7.6, 0.4], [8.3, 0], [12, 0]];
const HEAD_R = 6.6;                              // clover head half-size
const GRIP = 23;                                 // wrist to pinch point

/* ---------- inverse kinematics ---------- */
function ik2(S, T, L1, L2, up) {
  const dx = T[0] - S[0], dy = T[1] - S[1];
  const d = clamp(Math.hypot(dx, dy), Math.abs(L1 - L2) + 0.01, L1 + L2 - 0.01);
  const a = Math.atan2(dy, dx);
  const th = Math.acos(clamp((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1));
  const a1 = up ? a - th : a + th;
  const E = [S[0] + L1 * Math.cos(a1), S[1] + L1 * Math.sin(a1)];
  const ex = T[0] - E[0], ey = T[1] - E[1], el = Math.hypot(ex, ey) || 1;
  return { E, W: [E[0] + L2 * ex / el, E[1] + L2 * ey / el], a1, a2: Math.atan2(ey, ex) };
}

/* rotated rounded rectangle, bevel bands follow the world light */
function rrectRot(cx, cy, ang, x0, y0, x1, y1, rad, p, bevel) {
  const ca = Math.cos(ang), sa = Math.sin(ang);
  const cs = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]].map(([x, y]) => [cx + x * ca - y * sa, cy + x * sa + y * ca]);
  const bx0 = Math.floor(Math.min(...cs.map(c => c[0])) - 2), bx1 = Math.ceil(Math.max(...cs.map(c => c[0])) + 2);
  const by0 = Math.floor(Math.min(...cs.map(c => c[1])) - 2), by1 = Math.ceil(Math.max(...cs.map(c => c[1])) + 2);
  const hw = (x1 - x0) / 2, hh = (y1 - y0) / 2, mx = (x0 + x1) / 2, my = (y0 + y1) / 2;
  const edges = [[0, -1], [0, 1], [-1, 0], [1, 0]].map(([nx, ny]) => (nx * ca - ny * sa) * LX + (nx * sa + ny * ca) * LY);
  for (let y = by0; y <= by1; y++) for (let x = bx0; x <= bx1; x++) {
    const X = x + .5 - cx, Y = y + .5 - cy, lx = X * ca + Y * sa, ly = -X * sa + Y * ca;
    const qx = Math.abs(lx - mx) - (hw - rad), qy = Math.abs(ly - my) - (hh - rad);
    const d = Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - rad;
    if (d <= 0) {
      const near = [ly < y0 + bevel, ly > y1 - bevel, lx < x0 + bevel, lx > x1 - bevel];
      let c = p.f;
      if (near.some((n, i) => n && edges[i] > 0.5)) c = p.h; else if (near.some((n, i) => n && edges[i] < -0.5)) c = p.s;
      px(x, y, c);
    } else if (d <= 1) px(x, y, p.o);
  }
}

/* ---------- clover: four heart-shaped leaves, stem points along `ang` ---------- */
function heartIn(l, a, S) {                          // l = lateral, a = distance from the tip along the leaf axis
  const k = 2.2 / S, x = l * k, y = -1 + a * k;
  return Math.pow(x * x + y * y - 1, 3) - x * x * y * y * y <= 0;
}
function drawLeaf(cx, cy, ang, S) {
  const ca = Math.cos(ang), sa = Math.sin(ang), M = S + 2;
  const inside = (X, Y) => { const dx = X - cx, dy = Y - cy, a = dx * ca + dy * sa, l = -dx * sa + dy * ca; return a >= -0.2 && heartIn(l, a, S); };
  const cells = [];
  for (let y = Math.floor(cy - M); y <= Math.ceil(cy + M); y++) for (let x = Math.floor(cx - M); x <= Math.ceil(cx + M); x++)
    if (inside(x + .5, y + .5)) cells.push([x, y]);
  const set = new Set(cells.map(c => c[0] + ',' + c[1]));
  for (const [x, y] of cells) for (const [ox, oy] of [[1, 0], [-1, 0], [0, 1], [0, -1]])
    if (!set.has((x + ox) + ',' + (y + oy))) px(x + ox, y + oy, LEAF_O);
  for (const [x, y] of cells) {
    const lit = ((x + .5 - cx) * LX + (y + .5 - cy) * LY) / S;
    px(x, y, lit > 0.22 ? LEAF_L : lit < -0.2 ? LEAF_D : LEAF_M);
  }
  for (let a = 1; a < S * 0.75; a++) px(cx + ca * a, cy + sa * a, LEAF_V);            // centre vein
}
function drawClover(cx, cy, stemAng) {
  const ca = Math.cos(stemAng), sa = Math.sin(stemAng);
  const rot = (x, y) => [cx + x * ca - y * sa, cy + x * sa + y * ca];
  for (let i = 0; i <= 28; i++) {
    const t = i / 28, C = [2, 0.5], M = [10, 5.5], T = [19, 3];
    const x = (1 - t) * (1 - t) * C[0] + 2 * (1 - t) * t * M[0] + t * t * T[0];
    const y = (1 - t) * (1 - t) * C[1] + 2 * (1 - t) * t * M[1] + t * t * T[1];
    const q = rot(x, y); px(q[0], q[1], i % 4 === 1 ? STEM_H : STEM);
  }
  for (const ang of [-90, 0, 90, 180]) drawLeaf(cx, cy, ang * R, 6.6);
  px(cx - 0.5, cy - 0.5, LEAF_V); px(cx + 0.5, cy + 0.5, LEAF_V);
}

/* ---------- robot (every joint is a motor) ---------- */
function servoBox(c, ang, moving, size) {
  const h = size / 2;
  rrect(c[0] - h, c[1] - h, c[0] + h, c[1] + h, 1.4, PAL.dark, 0, 1.2);
  for (let y = -1; y <= 1; y++) for (let x = -2; x <= 1; x++) px(c[0] + x, c[1] + y, PAL.steel.f);
  px(c[0] + 1, c[1] + 1, PAL.dark.f);
  px(c[0] + Math.cos(ang) * 1.6, c[1] + Math.sin(ang) * 1.6, PAL.dark.o);
  px(c[0] + h - 1.5, c[1] - h + 1.5, moving ? LED_ON : LED_OFF);
}
function servoDisc(c, ang, moving, r) {
  disc(c[0], c[1], r, PAL.dark); disc(c[0], c[1], r - 1.6, PAL.steel);
  px(c[0] + Math.cos(ang) * (r - 2.4), c[1] + Math.sin(ang) * (r - 2.4), PAL.dark.o);
  px(c[0] + r - 1, c[1] - r + 1, moving ? LED_ON : LED_OFF);
}
const SHOULDER = [10, 52], LINK1 = 52, LINK2 = 50;
function drawRobot(P, phi, gap, moving) {
  const u = [Math.cos(phi), Math.sin(phi)], nrm = [-Math.sin(phi), Math.cos(phi)];
  const loc = (lx, ly, o) => [o[0] + u[0] * lx + nrm[0] * ly, o[1] + u[1] * lx + nrm[1] * ly];
  const Wt = [P[0] - u[0] * GRIP, P[1] - u[1] * GRIP];
  rrect(0, 49, 21, 61, 1.5, PAL.dark, 0, 1.2);                                   // base block
  const arm = ik2(SHOULDER, Wt, LINK1, LINK2, true), W = arm.W;
  strap(SHOULDER[0], SHOULDER[1], arm.E[0], arm.E[1], 3.6, PAL.steel);
  strap(arm.E[0], arm.E[1], W[0], W[1], 3.2, PAL.steel);
  servoBox(SHOULDER, arm.a1, moving, 11);
  servoDisc(arm.E, arm.a2, moving, 4.2);
  // gripper body (tilted by the wrist motor): tall light block with a round motor and a green LED
  rrectRot(W[0], W[1], phi, -4, -12, 7, 12, 1.6, PAL.steel, 2);
  const m = loc(1.5, 0, W); disc(m[0], m[1], 3.2, PAL.dark); disc(m[0], m[1], 1.8, PAL.pad); px(m[0] - 0.5, m[1], moving ? LED_ON : LED_OFF);
  for (const sgn of [-1, 1]) {                                                    // two 2-link fingers, solved in the gripper's own frame
    const piv = [7, sgn * 9], tip = [GRIP, sgn * (HEAD_R + 2.1 + gap)];
    const f = ik2(piv, tip, 9.5, 9.5, sgn < 0);
    const p0 = loc(piv[0], piv[1], W), p1 = loc(f.E[0], f.E[1], W), p2 = loc(f.W[0], f.W[1], W);
    strap(p0[0], p0[1], p1[0], p1[1], 1.9, PAL.steel);
    strap(p1[0], p1[1], p2[0], p2[1], 1.7, PAL.steel);
    rrect(p1[0] - 1.9, p1[1] - 1.9, p1[0] + 1.9, p1[1] + 1.9, 0.8, PAL.dark, 0, 1);
    disc(p2[0], p2[1], 2.3, PAL.pad); px(p2[0] - 1, p2[1] - 1, PAL.pad.h);
  }
}

/* ---------- human hand: Gemini pixel-art sprite (background removed, re-gridded to this resolution) ---------- */
const HAND = {"w":97,"h":41,"pal":{"0":"#fdc7a5","1":"#fdb88e","2":"#f7b894","3":"#f2a886","4":"#c97666","k":"#3b130b"},"rows":[".........................kkkk....................................................................","........................kk200kkkkkk..............................................................","........................k4112200002kkk...........................................................","........................k441111112000kkkkkkkkk...................................................","........................k4431111113120000kkkkkkk.................................................",".........................k44433113k1111122200000kkk..............................................","..........................k4444444k1111111111000002kk............................................","...........................k4444444331113113200000002kk..........................................","............................kk444k44443k434300000000002kk........................................","..............................kkkkkk44k444310000000000022k.......................................","....................................kkk4443110000000000002k......................................","......................................kk4433111000000000002k.....................................","......................................k444443111000000000002k....................................",".......kkkk..........................k44444443111100000000001kk..................................",".....kk0000kkkkkk.................kkk44444444431111200000000000kkkkkkk...........................",".....k1000000330kkkk.........kkkkk444444444444433111200000002120000003kkkkkk.....................",".....k31kkkkk3322003kkkkkkkkk44333344444444444444431111200001111120000000002kkkkkkkkk............","..kkkkkk3000kk11111341000001431111134444444444444444444430021111111111112000000000000kkkkkkkkkkkk","kk20002k33000k43111331111113311111114444k444444444444k4112111111111111111111111120000000000000000","k3000002k43113k444kkk3111134311111111k313333kkkkkk44111111111202111111111111111111111111111111111","k4310001k3k311kkkk300k44444k311311111343111111111111111111111200002111111111111111111111111111111",".k4433311k43113k3k3402kkkk4k31113431111k111111111111200000111311100000011111111111111111111111111","..kkk4444k44311kkk2431k200kk311111331113k31111111110000000011311111111211111111111111111111111111",".....k4444k441343kk4311k200k11111113k1111k3111111100000000011311111111111111111111111111111111111","......kk44k4443113k4411k113k111111114311134311111000000000111411111111111111111111111111111111111","........kkkk444311k4431kk344311111111k31111311100000000001111411111111111111111111111111111111111","...........kk44431k4431kk31k4311111113k3111112000000001111111431111111111111111111111111111111111","............kk44431k44341k11444100001133111100000000211111113431111111111111111111111111111111111",".............kk4444k444311k2344300000003300000000021111333334431111111111111111111111111111111111","..............kk4444k444313kkkkk30000003300000002111134444444443111111111111111111111111111111111","...............kk444kk44433k0002k3000000300001111113344444444444433111111111111111111111111111111",".................kk44k444431111232000000300111111344444444444444444443313111111111111111111111111","...................kkkk44443111113202112111133334444444444444444444444444333311111111111111111111","......................kk4444444333313333333444444444444kkkkkkk44444444444444444433331111111111111",".......................kkkk444444444444444444444444kkkk.......kkkkkkk4444444444444444443311111111","..........................kkkkkkk444444444444kkkkkk.................kkkkkk44444444444444444433333","................................kkkk444kkkkkk............................kkkkkk444444444444444444","...................................kkkk.......................................kkkkkkk444444444444","....................................................................................kkkkk44444444",".........................................................................................kkkkkk44","..............................................................................................kkk"]};
const HAND_RGB = {}; for (const k in HAND.pal) HAND_RGB[k] = hex(HAND.pal[k]);
/* The sprite is bent column by column: the whole arm lifts about the right edge (wrist side), the finger cluster curls
   upward about the knuckle line (x = 30), the thumb bends toward the palm about x = 38. Columns stay connected, so no seams. */
function drawHand(lift, dx, curl, thumb) {
  const ox = HAND_X + Math.round(dx);
  const last = HAND.w - 1;
  for (let x = 0; x < HAND.w; x++) {
    const lo = -Math.round(lift * Math.pow(1 - x / last, 1.3));
    const co = -Math.round(curl * 9 * Math.pow(Math.max(0, 30 - x) / 30, 1.5));
    const to = Math.round(thumb * 3 * Math.pow(Math.max(0, 38 - x) / 14, 1.2));
    for (let y = 0; y < HAND.h; y++) {
      const c = HAND.rows[y][x]; if (c === '.') continue;
      let off = lo;
      if (x < 30 && y >= 13) off += co; else if (x >= 24 && x <= 37 && y <= 10) off += to;
      px(ox + x, HAND_Y + y + off, HAND_RGB[c]);
    }
  }
  for (let xx = ox + HAND.w; xx < SW; xx++)                       // keep the arm running to the edge when the hand slides left
    for (let y = 0; y < HAND.h; y++) { const c = HAND.rows[y][last]; if (c !== '.') px(xx, HAND_Y + y, HAND_RGB[c]); }
}

/* ---------- pixel text and sparkles ---------- */
const GLYPH = {
  L: ['1..', '1..', '1..', '1..', '111'], U: ['1.1', '1.1', '1.1', '1.1', '111'], C: ['111', '1..', '1..', '1..', '111'],
  K: ['1.1', '1.1', '11.', '1.1', '1.1'], '+': ['...', '.1.', '111', '.1.', '...'], '1': ['.1.', '11.', '.1.', '.1.', '111'], ' ': ['..', '..', '..', '..', '..']
};
function drawText(str, x, y) {
  for (const [col, ox, oy] of [[TXT_O, 1, 0], [TXT_O, -1, 0], [TXT_O, 0, 1], [TXT_O, 0, -1], [TXT, 0, 0]]) {
    let cx = x;
    for (const ch of str) {
      const g = GLYPH[ch]; if (!g) continue;
      for (let r = 0; r < 5; r++) for (let c = 0; c < g[r].length; c++) if (g[r][c] === '1') px(cx + c + ox, y + r + oy, col);
      cx += g[0].length + 1;
    }
  }
}
const GLINT = hex('#ffd84d'), GLINT_C = hex('#fffbe0');
function glint(cx, cy, k) {
  const n = Math.round(k * 3); if (n <= 0) return;
  for (let i = 1; i <= n; i++) { px(cx + i, cy, GLINT); px(cx - i, cy, GLINT); px(cx, cy + i, GLINT); px(cx, cy - i, GLINT); }
  px(cx, cy, GLINT_C); if (n >= 2) { px(cx + 1, cy, GLINT_C); px(cx - 1, cy, GLINT_C); px(cx, cy + 1, GLINT_C); px(cx, cy - 1, GLINT_C); }
}
function spark(cx, cy, size) {
  const n = Math.round(size); if (n <= 0) return;
  px(cx, cy, SPARK);
  for (let i = 1; i <= n; i++) { px(cx + i, cy, SPARK); px(cx - i, cy, SPARK); px(cx, cy + i, SPARK); px(cx, cy - i, SPARK); }
}

/* ---------- scene ---------- */
const smooth = u => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); };
function state(t) {
  const P = [track(K_PX, t), track(K_PY, t)], phi = track(K_PHI, t) * R, gap = track(K_GAP, t);
  const lift = track(K_LIFT, t), dx = track(K_DX, t), thumb = track(K_THUMB, t);
  const curl = clamp(track(K_CURL, t) + 0.06 * Math.sin(t * 2 * Math.PI / 2.4), 0, 1);     // the hand is never frozen
  let C;
  if (t < 3.8 || t >= 7.9) C = P;                                                           // carried by the robot
  else { const w = smooth((t - 3.8) / 0.55), h = handRest(lift, dx); C = [116 + (h[0] - 116) * w, 31 + (h[1] - 31) * w]; }   // lies on / is held by the hand
  return { P, phi, gap, lift, dx, curl, thumb, C, cang: track(K_CANG, t) * R };
}
function render(tSec, fx) {                       // fx (optional): { hideClover: true } while the hunt game is open, { burst: seconds } after a win
  sbuf.fill(0);
  const t = ((tSec % LOOP) + LOOP) % LOOP, S = state(t), S2 = state(t + 0.05);
  const moving = Math.hypot(S2.P[0] - S.P[0], S2.P[1] - S.P[1]) > 0.004 || Math.abs(S2.gap - S.gap) > 0.004;
  drawHand(S.lift, S.dx, S.curl, S.thumb);
  const jit = fx && fx.shiver ? (Math.floor(tSec * 24) % 2) : 0;                            // the clover shivers when the pointer is close
  if (!(fx && fx.hideClover)) drawClover(S.C[0] + jit, S.C[1], S.cang);                           // the clover is in the meadow while you play: the hands wait empty
  drawRobot(S.P, S.phi, S.gap, moving);
  const gp = t % 5.2;                                                                          // an item glint on the clover every few seconds, the way treasure sparkles in a game
  if (!(fx && fx.hideClover) && gp < 0.6) glint(S.C[0] + 5, S.C[1] - 8, Math.sin(gp / 0.6 * Math.PI));
  for (const [a, b] of [[3.9, 5.3], [7.6, 9.0]]) if (t >= a && t <= b) {                    // sparkles at each exchange
    const k = Math.sin((t - a) / (b - a) * Math.PI) * 2.6;
    spark(S.C[0] - 12, S.C[1] - 12, k); spark(S.C[0] + 11, S.C[1] - 14, k * 0.8); spark(S.C[0] + 15, S.C[1] + 6, k * 0.7);
  }
  for (const ev of [4.2, 7.9]) {                                                            // "LUCK +1"
    const age = t - ev;
    if (age >= 0 && age <= 1.3 && !(age > 0.9 && Math.floor(age * 12) % 2)) drawText('LUCK +1', 134, 15 - Math.floor(age * 4));
  }
  if (fx && fx.burst !== undefined && fx.burst >= 0 && fx.burst < 1.6) {                    // welcome-back burst when the clover returns
    const k = Math.sin(fx.burst / 1.6 * Math.PI) * 3;
    spark(S.C[0] - 12, S.C[1] - 12, k); spark(S.C[0] + 11, S.C[1] - 14, k * 0.8); spark(S.C[0] + 15, S.C[1] + 6, k * 0.7);
    if (!(fx.burst > 1.1 && Math.floor(fx.burst * 12) % 2)) drawText('LUCK +1', 134, 15 - Math.floor(fx.burst * 4));
  }
  return sbuf;
}
return { render, sbuf, SW, SH, state, LOOP };
})();
