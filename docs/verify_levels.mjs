// 手绘投篮 · 笔记本大作战 — 15 关数据/物理解法验证脚本
// 用法: node docs/verify_levels.mjs [--verbose]
// 说明: 复刻 index.html 的 buildGeometry() 与 stepPhysics()，并加入本次迭代新增的
//       水平移动墙 walls[].move 与横向气流带 fans[] 规则，用于离线验证每关甜点解/
//       替代解/移动元素时机窗口在桌面(600x1000)与手机竖屏(600x600*ratio)下的成立性。

const G = 1700, BALL_R = 24, WIRE_R = 5, RIM_W = 104, BOARD_H = 132, POLE_W = 18;
const MAX_PULL = 190, FLOOR_H = 78, STAGE_W = 600;
const E_RIM = 0.62, E_BOARD = 0.55, E_BLOCK = 0.42, E_GROUND = 0.5, TAN_FRICTION = 0.86;
const H_FIXED = 1 / 240;

const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);

function makeLayout(H) {
  const floorY = H - FLOOR_H;
  return { W: STAGE_W, H, floorY, ballX: 120, ballY: floorY - BALL_R - 2 };
}

// ------------------------------------------------------------
// buildGeometry: 与 index.html 相同公式；新增 walls[].move / fans[]
// 墙高按【基准位置 x..x+w】计算（不按摆动后的范围），这样墙移到别处时才会形成时机挑战。
// ------------------------------------------------------------
function buildGeometry(L, H) {
  const lay = makeLayout(H);
  const { floorY, ballX, ballY } = lay;
  const rimH = clamp(H * 0.42, 360, 520) + (L.lift || 0);
  const rimX = L.rimX;
  const rimBaseY = floorY - rimH;
  const dx = rimX - ballX;
  const dy = ballY - rimBaseY;
  const th = clamp(Math.atan(2 * dy / dx + 1.15), 0.95, 1.31);
  const cs = Math.cos(th);
  const k = dx * Math.tan(th) - dy;
  const V0 = k > 1 ? Math.sqrt((G * dx * dx) / (2 * cs * cs * k)) : 1400;
  const SF = V0 / (MAX_PULL * 0.78);
  const T0 = dx / (V0 * cs);
  const vx0 = V0 * cs;
  const vy0 = -V0 * Math.sin(th);
  const arcYAtX = (x) => {
    const t = (x - ballX) / vx0;
    return ballY + vy0 * t + 0.5 * G * t * t;
  };
  const sample = (x1, x2, fn, init) => {
    let m = init;
    for (let i = 0; i <= 4; i++) m = fn(m, arcYAtX(x1 + (x2 - x1) * i / 4));
    return m;
  };
  const arcMaxY = (x1, x2) => sample(x1, x2, Math.max, -Infinity);
  const arcMinY = (x1, x2) => sample(x1, x2, Math.min, Infinity);

  const walls = (L.walls || []).map((w) => {
    const gap = w.clear === undefined ? 10 : w.clear;
    const topY = arcMaxY(w.x - BALL_R, w.x + w.w + BALL_R) + BALL_R + gap;
    return {
      x: w.x, y: topY, w: w.w, h: floorY - topY,
      move: w.move ? { ax: w.move.ax || 0, speed: w.move.speed || 1, phase: w.move.phase || 0 } : null,
    };
  });
  const blocks = (L.blocks || []).map((b) => {
    const gap = b.clear === undefined ? 12 : b.clear;
    const bottomY = arcMinY(b.x - BALL_R, b.x + b.w + BALL_R) - BALL_R - gap;
    return { x: b.x, y: bottomY - b.h, w: b.w, h: b.h };
  });
  const stars = (L.stars || []).map((s, i) => {
    const tt = s.t * T0;
    return {
      x: ballX + vx0 * tt + (s.dx || 0),
      y: ballY + vy0 * tt + 0.5 * G * tt * tt + (s.dy || 0),
      idx: i,
    };
  });
  const fans = (L.fans || []).map((f) => {
    const xc = f.x + f.w / 2;
    const yc = arcYAtX(xc) + (f.dy || 0);
    return {
      x: f.x, y: yc - f.up, w: f.w, h: f.up + f.down, ax: f.ax,
      xc, yc,
    };
  });
  return {
    ...lay, rimX, rimBaseY, rimH, walls, blocks, stars, fans,
    move: L.move ? { ay: L.move.ay || 0, speed: L.move.speed || 1 } : { ay: 0, speed: 1 },
    sweetTheta: th, sweetV0: V0, SF, T0, sweetVx: vx0, sweetVy: vy0, arcYAtX,
  };
}

const hoopYAt = (geo, t) => geo.rimBaseY + Math.sin(t * geo.move.speed) * geo.move.ay;
const wallRectAt = (w, t) => {
  if (!w.move) return w;
  return { ...w, x: w.x + Math.sin(t * w.move.speed + w.move.phase) * w.move.ax };
};

function circleRect(cx, cy, r, rc) {
  const nx = clamp(cx, rc.x, rc.x + rc.w);
  const ny = clamp(cy, rc.y, rc.y + rc.h);
  const dx = cx - nx, dy = cy - ny;
  return dx * dx + dy * dy < r * r;
}

function collideRect(b, rc, e) {
  const nx = clamp(b.x, rc.x, rc.x + rc.w);
  const ny = clamp(b.y, rc.y, rc.y + rc.h);
  const dx = b.x - nx, dy = b.y - ny;
  const d2 = dx * dx + dy * dy;
  if (d2 >= BALL_R * BALL_R) return false;
  let ux, uy, pen;
  if (d2 > 0.0001) {
    const d = Math.sqrt(d2);
    ux = dx / d; uy = dy / d; pen = BALL_R - d;
  } else {
    const left = b.x - rc.x, right = rc.x + rc.w - b.x;
    const top = b.y - rc.y, bottom = rc.y + rc.h - b.y;
    const m = Math.min(left, right, top, bottom);
    if (m === left) { ux = -1; uy = 0; pen = left + BALL_R; }
    else if (m === right) { ux = 1; uy = 0; pen = right + BALL_R; }
    else if (m === top) { ux = 0; uy = -1; pen = top + BALL_R; }
    else { ux = 0; uy = 1; pen = bottom + BALL_R; }
  }
  b.x += ux * pen; b.y += uy * pen;
  const vn = b.vx * ux + b.vy * uy;
  if (vn < 0) {
    const tx = -uy, ty = ux;
    let vt = b.vx * tx + b.vy * ty;
    const vnNew = -vn * e;
    vt *= TAN_FRICTION;
    b.vx = ux * vnNew + tx * vt;
    b.vy = uy * vnNew + ty * vt;
    return true;
  }
  return false;
}

function distPointRect(cx, cy, rc) {
  const nx = clamp(cx, rc.x, rc.x + rc.w);
  const ny = clamp(cy, rc.y, rc.y + rc.h);
  return Math.hypot(cx - nx, cy - ny);
}

// 模拟一次出手。shot = { theta(deg), power(0..1) }，tShoot = 松手时的关卡时钟(秒)
function simulateShot(L, H, shot, tShoot, opts = {}) {
  const geo = buildGeometry(L, H);
  const theta = shot.theta * Math.PI / 180;
  const power = shot.power;
  const v0 = geo.SF * (MAX_PULL * power);
  const b = { x: geo.ballX, y: geo.ballY, vx: Math.cos(theta) * v0, vy: -Math.sin(theta) * v0 };
  const h = H_FIXED;
  const res = {
    scored: false, stars: new Array(geo.stars.length).fill(false),
    tScore: null, flightT: 0, touchedRim: 0, touchedBoard: 0,
    hitWall: 0, hitBlock: 0, hitEvents: [], minWallClear: Infinity,
    wallGaps: geo.walls.map(() => Infinity), blockGaps: geo.blocks.map(() => Infinity),
    fanTime: 0, finalX: 0, finalY: 0, rest: false,
  };
  let ft = 0;
  let scoredAt = null;
  for (let step = 0; step < Math.floor(6.5 / h); step++) {
    const t = tShoot + ft;
    const rimY = hoopYAt(geo, t);
    const rimL = geo.rimX - RIM_W / 2, rimR = geo.rimX + RIM_W / 2;
    const prevY = b.y;

    // 风扇：进入区域后水平加速度 a；使用与竖直抛体一致的精确积分
    let ax = 0;
    for (const f of geo.fans) {
      const inside = opts.fanMode === 'circle'
        ? circleRect(b.x, b.y, BALL_R, { x: f.x, y: f.y, w: f.w, h: f.h })
        : (b.x >= f.x && b.x <= f.x + f.w && b.y >= f.y && b.y <= f.y + f.h);
      if (inside) { ax += f.ax; res.fanTime += h; }
    }
    if (opts.fanSemi) {
      b.x += b.vx * h; b.vx += ax * h;
    } else {
      b.x += b.vx * h + 0.5 * ax * h * h;
      b.vx += ax * h;
    }
    b.y += b.vy * h + 0.5 * G * h * h;
    b.vy += G * h;
    ft += h;

    // 净空统计（进球前；球心到障碍矩形距离 − 球半径）
    if (!res.scored) {
      for (let wi = 0; wi < geo.walls.length; wi++) {
        const rc = wallRectAt(geo.walls[wi], t);
        const gap = distPointRect(b.x, b.y, rc) - BALL_R;
        if (gap < res.wallGaps[wi]) res.wallGaps[wi] = gap;
      }
      for (let bi = 0; bi < geo.blocks.length; bi++) {
        const gap = distPointRect(b.x, b.y, geo.blocks[bi]) - BALL_R;
        if (gap < res.blockGaps[bi]) res.blockGaps[bi] = gap;
      }
    }

    // 1) 篮筐两端
    for (let e = 0; e < 2; e++) {
      const ex = e === 0 ? rimL : rimR;
      const dx = b.x - ex, dy = b.y - rimY;
      const d = Math.hypot(dx, dy) || 0.0001;
      const minD = BALL_R + WIRE_R;
      if (d < minD) {
        const nx = dx / d, ny = dy / d;
        const pen = minD - d;
        b.x += nx * pen; b.y += ny * pen;
        const vn = b.vx * nx + b.vy * ny;
        if (vn < 0) {
          const tx = -ny, ty = nx;
          let vt = b.vx * tx + b.vy * ty;
          const vnNew = -vn * E_RIM;
          vt *= TAN_FRICTION;
          b.vx = nx * vnNew + tx * vt;
          b.vy = ny * vnNew + ty * vt;
          res.touchedRim++;
        }
      }
    }
    // 2) 背板
    const board = { x: geo.rimX + RIM_W / 2 + 4, y: rimY - BOARD_H, w: POLE_W, h: BOARD_H + 8 };
    if (collideRect(b, board, E_BOARD)) res.touchedBoard++;

    // 3) 墙（含水平移动）与方块（只统计进球前的碰撞，进球后的落地滚动不计）
    if (!res.scored) {
      for (const w of geo.walls) {
        const rc = wallRectAt(w, t);
        if (collideRect(b, rc, E_BLOCK)) {
          res.hitWall++;
          if (res.hitEvents.length < 12) res.hitEvents.push({ type: 'wall', t: +(ft).toFixed(3), tLevel: +(t + h).toFixed(3), x: +b.x.toFixed(1), y: +b.y.toFixed(1), wallX: +rc.x.toFixed(1) });
        }
      }
      for (const k of geo.blocks) {
        if (collideRect(b, k, E_BLOCK)) {
          res.hitBlock++;
          if (res.hitEvents.length < 12) res.hitEvents.push({ type: 'block', t: +(ft).toFixed(3), tLevel: +(t + h).toFixed(3), x: +b.x.toFixed(1), y: +b.y.toFixed(1) });
        }
      }
    }

    // 4) 进球判定
    if (!res.scored && b.vy > 0 && prevY <= rimY && b.y > rimY) {
      if (b.x > rimL + 10 && b.x < rimR - 10) {
        res.scored = true; res.tScore = ft; scoredAt = ft;
      }
    }
    // 5) 星星
    for (let i = 0; i < geo.stars.length; i++) {
      const st = geo.stars[i];
      if (!res.stars[i] && Math.hypot(b.x - st.x, b.y - st.y) < BALL_R + 15) res.stars[i] = true;
    }
    // 6) 地面
    if (b.y + BALL_R > geo.floorY) {
      b.y = geo.floorY - BALL_R;
      if (b.vy > 0) {
        b.vy = -b.vy * E_GROUND;
        b.vx *= 0.88;
        if (Math.abs(b.vy) < 55) b.vy = 0;
      }
    }
    if (b.x - BALL_R < 0) { b.x = BALL_R; b.vx = -b.vx * 0.6; }
    if (b.x + BALL_R > geo.W) { b.x = geo.W - BALL_R; b.vx = -b.vx * 0.6; }

    // 结束条件：进筐即完成判定（保留 0.05s 余量）或落地静止 / 超时
    if (scoredAt !== null && ft - scoredAt > 0.05) break;
    const resting = (b.y + BALL_R >= geo.floorY - 1.5) && Math.abs(b.vy) < 40 && Math.abs(b.vx) < 46;
    if (resting) res.rest = true;
    if (resting && ft > 0.8) break;
    if (Math.abs(b.x) > 2000) break;
  }
  res.flightT = ft;
  res.finalX = b.x; res.finalY = b.y;
  res.starsGot = res.stars.filter(Boolean).length;
  res.allStars = res.starsGot === geo.stars.length;
  res.clean = res.scored && res.allStars && res.hitWall === 0 && res.hitBlock === 0;
  res.geo = geo;
  return res;
}

// 甜点解：78% 力度 + θ0
function sweetShot(L, H) {
  const geo = buildGeometry(L, H);
  return { theta: geo.sweetTheta * 180 / Math.PI, power: 0.78 };
}

// 扫描松手时机：返回 clean 命中的连续时间窗口（按周期取模），周期取所有运动元素周期的最小公倍近似
function periodOf(L) {
  const periods = [];
  if (L.move) periods.push(2 * Math.PI / L.move.speed);
  for (const w of (L.walls || [])) if (w.move) periods.push(2 * Math.PI / w.move.speed);
  if (!periods.length) return 0;
  // 返回全部周期的最小公倍数（连续近似：用最大公约式搜索）
  let p = periods[0];
  for (let i = 1; i < periods.length; i++) p = lcmApprox(p, periods[i]);
  return p;
}
function lcmApprox(a, b) {
  // 对浮点周期，找 k,l 使 k*a≈l*b，上限 20
  let best = a * b, bestErr = Infinity;
  for (let k = 1; k <= 24; k++) {
    for (let l = 1; l <= 24; l++) {
      const ka = k * a, lb = l * b;
      const err = Math.abs(ka - lb);
      if (err < 0.03 && ka < best) best = Math.max(ka, lb);
    }
  }
  return best === a * b ? a * b : best;
}

function scanTiming(L, H, shot, opts = {}) {
  const p = periodOf(L);
  const step = opts.step || 0.02;
  const total = p || 1;
  const samples = [];
  for (let ts = 0; ts < total; ts += step) {
    const r = simulateShot(L, H, shot, ts, opts);
    samples.push({ ts, r });
  }
  const ok = samples.filter((s) => s.r.clean);
  const scoreOnly = samples.filter((s) => s.r.scored);
  return { period: total, total, samples, ok, scoreOnly, okFrac: ok.length / samples.length };
}

function fmtWindows(okSamples, period) {
  if (!okSamples.length) return [];
  const wins = [];
  let start = okSamples[0].ts, prev = start;
  for (let i = 1; i < okSamples.length; i++) {
    const cur = okSamples[i].ts;
    if (cur - prev > 0.045) { wins.push([start, prev]); start = cur; }
    prev = cur;
  }
  wins.push([start, prev]);
  // 合并跨周期首尾
  if (wins.length > 1 && wins[0][0] <= 0.021 && wins[wins.length - 1][1] >= period - 0.06) {
    const last = wins.pop();
    wins[0] = [last[0], wins[0][1] + period];
  }
  return wins.map(([a, b]) => [a, b]);
}

// 无碰撞自由飞行（可开关风扇），用于分析风扇造成的横移偏差
function freeFlight(L, H, shot, tShoot = 0, withFans = true) {
  const geo = buildGeometry(L, H);
  const theta = shot.theta * Math.PI / 180;
  const v0 = geo.SF * (MAX_PULL * shot.power);
  const b = { x: geo.ballX, y: geo.ballY, vx: Math.cos(theta) * v0, vy: -Math.sin(theta) * v0 };
  const h = H_FIXED;
  const prevY0 = geo.ballY;
  const pts = [];
  let prevY = prevY0, ft = 0, fanT = 0;
  for (let step = 0; step < Math.floor(4 / h); step++) {
    let ax = 0;
    if (withFans) {
      for (const f of geo.fans) {
        if (b.x >= f.x && b.x <= f.x + f.w && b.y >= f.y && b.y <= f.y + f.h) { ax += f.ax; fanT += h; }
      }
    }
    prevY = b.y;
    b.x += b.vx * h + 0.5 * ax * h * h; b.vx += ax * h;
    b.y += b.vy * h + 0.5 * G * h * h; b.vy += G * h;
    ft += h;
    if (b.vy > 0 && prevY <= geo.rimBaseY && b.y > geo.rimBaseY) {
      return { t: ft, x: b.x, y: b.y, fanT, vx: b.vx, vy: b.vy };
    }
    if (b.y > geo.floorY) break;
  }
  return { t: ft, x: b.x, y: b.y, fanT, vx: b.vx, vy: b.vy };
}

export {
  G, BALL_R, WIRE_R, RIM_W, BOARD_H, POLE_W, MAX_PULL, FLOOR_H, STAGE_W,
  E_RIM, E_BOARD, E_BLOCK, E_GROUND, TAN_FRICTION,
  clamp, makeLayout, buildGeometry, simulateShot, sweetShot, scanTiming, fmtWindows, periodOf,
  hoopYAt, wallRectAt, circleRect, collideRect, distPointRect, freeFlight,
};

// ============================================================
//  最终 15 关数据（3 章 × 5 关）
//  与 docs/LEVELS.md 中的表格一一对应；物理字段与 index.html 现有 LEVELS 字段兼容。
// ============================================================
export const LEVELS = [
  // ---------- 第 1 章 数学课（数学本）：基础 + 少量移动筐 ----------
  { id: '1-1', chapter: 1, chapterName: '数学课', chapterTheme: 'math', title: '直线入筐',
    hint: '按住向后拖到 78% 甜点刻度附近，朝篮筐方向松手',
    challenge: '首发命中 ★★★，收齐 2/2 星',
    rimX: 500, lift: 0, walls: [], blocks: [], fans: [], move: null,
    stars: [{ t: 0.32 }, { t: 0.66 }] },
  { id: '1-2', chapter: 1, chapterName: '数学课', chapterTheme: 'math', title: '第一道篱笆',
    hint: '别贴地投！保持 78% 甜点力度，从绿篱笆顶上方越过',
    challenge: '首发命中 ★★★，收齐 2/2 星',
    rimX: 516, lift: 0, walls: [{ x: 272, w: 42 }], blocks: [], fans: [], move: null,
    stars: [{ t: 0.26, dy: 4 }, { t: 0.60 }] },
  { id: '1-3', chapter: 1, chapterName: '数学课', chapterTheme: 'math', title: '双篱笆',
    hint: '两道篱笆也不怕：甜点弹道会自动从两墙顶上方擦过',
    challenge: '首发命中 ★★★，收齐 3/3 星',
    rimX: 520, lift: 0, walls: [{ x: 236, w: 44 }, { x: 372, w: 34 }], blocks: [], fans: [], move: null,
    stars: [{ t: 0.20 }, { t: 0.50 }, { t: 0.80 }] },
  { id: '1-4', chapter: 1, chapterName: '数学课', chapterTheme: 'math', title: '悬空方块',
    hint: '方块挂在弹道最高点上方；篮筐抬高，甜点角度会自动变陡',
    challenge: '首发命中 ★★★，收齐 3/3 星',
    rimX: 514, lift: 16, walls: [{ x: 262, w: 42 }], blocks: [{ x: 342, w: 108, h: 88 }], fans: [], move: null,
    stars: [{ t: 0.24 }, { t: 0.50 }, { t: 0.80 }] },
  { id: '1-5', chapter: 1, chapterName: '数学课', chapterTheme: 'math', title: '会呼吸的篮筐',
    hint: '移动篮筐会上下起伏；等它回到中间高度附近出手更空心',
    challenge: '首发命中 ★★★，收齐 3/3 星（空心更佳）',
    rimX: 512, lift: 0, walls: [{ x: 232, w: 40 }, { x: 384, w: 38 }], blocks: [], fans: [],
    move: { ay: 16, speed: 1.25 }, stars: [{ t: 0.24 }, { t: 0.50 }, { t: 0.78 }] },

  // ---------- 第 2 章 美术课（美术本）：横移篱笆 + 风扇带 + 组合 ----------
  { id: '2-1', chapter: 2, chapterName: '美术课', chapterTheme: 'art', title: '会横移的篱笆',
    hint: '篱笆会左右滑：等它滑到中间偏右再松手，滑到最左别出手',
    challenge: '首发命中 ★★★，收齐 2/2 星',
    rimX: 508, lift: 0,
    walls: [{ x: 250, w: 40, clear: 14, move: { ax: 30, speed: 1.5, phase: 0 } }],
    blocks: [], fans: [], move: null,
    stars: [{ t: 0.28 }, { t: 0.62 }] },
  { id: '2-2', chapter: 2, chapterName: '美术课', chapterTheme: 'art', title: '风扇初体验',
    hint: '风扇带会把球往右推；78% 照常能进，想空心把角度再拉陡 1°',
    challenge: '首发命中 ★★★，收齐 3/3 星（空心更佳）',
    rimX: 516, lift: 0, walls: [{ x: 238, w: 40 }], blocks: [],
    fans: [{ x: 322, w: 92, up: 70, down: 70, ax: 160 }], move: null,
    stars: [{ t: 0.24 }, { t: 0.52 }, { t: 0.80 }] },
  { id: '2-3', chapter: 2, chapterName: '美术课', chapterTheme: 'art', title: '风往哪吹',
    hint: '风扇把球往左吹；78% 会碰筐，把角度放平 1° 就能空心',
    challenge: '首发命中 ★★★，收齐 3/3 星（空心更佳）',
    rimX: 520, lift: 10, walls: [{ x: 228, w: 38 }], blocks: [],
    fans: [{ x: 282, w: 96, up: 64, down: 76, ax: -220 }], move: null,
    stars: [{ t: 0.22 }, { t: 0.52 }, { t: 0.80 }] },
  { id: '2-4', chapter: 2, chapterName: '美术课', chapterTheme: 'art', title: '墙与风',
    hint: '横移篱笆 + 顺风带：等篱笆滑到右边再出手，风会送你进筐',
    challenge: '首发命中 ★★★，收齐 3/3 星',
    rimX: 512, lift: 0,
    walls: [{ x: 252, w: 40, clear: 16, move: { ax: 30, speed: 1.5, phase: 0 } }],
    blocks: [], fans: [{ x: 368, w: 86, up: 64, down: 70, ax: 150 }], move: null,
    stars: [{ t: 0.26 }, { t: 0.54 }, { t: 0.80 }] },
  { id: '2-5', chapter: 2, chapterName: '美术课', chapterTheme: 'art', title: '方格本大考',
    hint: '横移篱笆 + 悬空方块 + 移动篮筐：等篱笆往右摆时出手',
    challenge: '首发命中 ★★★，收齐 3/3 星',
    rimX: 514, lift: 14,
    walls: [{ x: 242, w: 40, clear: 16, move: { ax: 28, speed: 1.5, phase: 0 } }],
    blocks: [{ x: 354, w: 94, h: 84 }], fans: [], move: { ay: 14, speed: 1.25 },
    stars: [{ t: 0.24 }, { t: 0.52 }, { t: 0.80 }] },

  // ---------- 第 3 章 自然课（自然本）：两种新机制 + 移动筐 + 多障碍 ----------
  { id: '3-1', chapter: 3, chapterName: '自然课', chapterTheme: 'nature', title: '开篇：风与篱笆',
    hint: '后段篱笆会横移，末端有顺风带；等它滑到右边再松手',
    challenge: '首发命中 ★★★，收齐 3/3 星',
    rimX: 520, lift: 20,
    walls: [{ x: 232, w: 38 }, { x: 330, w: 38, clear: 16, move: { ax: 30, speed: 1.5, phase: 1.0 } }],
    blocks: [], fans: [{ x: 398, w: 66, up: 60, down: 70, ax: 120 }], move: null,
    stars: [{ t: 0.22 }, { t: 0.48 }, { t: 0.80 }] },
  { id: '3-2', chapter: 3, chapterName: '自然课', chapterTheme: 'nature', title: '双风扇',
    hint: '一右一左两道风正好抵消；等移动篮筐回中时空心',
    challenge: '首发命中 ★★★，收齐 2/2 星（筐回中空心）',
    rimX: 516, lift: 12, walls: [{ x: 246, w: 40 }], blocks: [],
    fans: [{ x: 180, w: 62, up: 56, down: 64, ax: 180 }, { x: 352, w: 84, up: 64, down: 70, ax: -180 }],
    move: { ay: 16, speed: 1.25 },
    stars: [{ t: 0.26 }, { t: 0.64 }] },
  { id: '3-3', chapter: 3, chapterName: '自然课', chapterTheme: 'nature', title: '高筐与移动墙',
    hint: '篮筐更高、墙会横移、方块悬空、篮筐还在动；避开墙最左端',
    challenge: '首发命中 ★★★，收齐 3/3 星',
    rimX: 512, lift: 26,
    walls: [{ x: 228, w: 36 }, { x: 308, w: 30, move: { ax: 18, speed: 1.5, phase: 0 } }],
    blocks: [{ x: 380, w: 72, h: 80 }], fans: [], move: { ay: 16, speed: 1.25 },
    stars: [{ t: 0.20 }, { t: 0.50 }, { t: 0.80 }] },
  { id: '3-4', chapter: 3, chapterName: '自然课', chapterTheme: 'nature', title: '穿堂风',
    hint: '先逆风、后顺风，外加横移篱笆和移动筐；墙往右时再出手',
    challenge: '首发命中 ★★★，收齐 2/2 星',
    rimX: 520, lift: 16,
    walls: [{ x: 224, w: 36 }, { x: 326, w: 38, clear: 16, move: { ax: 32, speed: 1.5, phase: 0.6 } }],
    blocks: [],
    fans: [{ x: 166, w: 54, up: 54, down: 60, ax: -160 }, { x: 388, w: 82, up: 60, down: 68, ax: 140 }],
    move: { ay: 16, speed: 1.25 },
    stars: [{ t: 0.22 }, { t: 0.66 }] },
  { id: '3-5', chapter: 3, chapterName: '自然课', chapterTheme: 'nature', title: '终极作文',
    hint: '风带、横移篱笆、悬空方块、移动篮筐全员到齐：一发集齐三星！',
    challenge: '首发命中 ★★★，收齐 3/3 星',
    rimX: 512, lift: 24,
    walls: [{ x: 220, w: 32 }, { x: 296, w: 36, clear: 12, move: { ax: 18, speed: 1.5, phase: 0 } }],
    blocks: [{ x: 374, w: 78, h: 80 }], fans: [{ x: 196, w: 76, up: 56, down: 60, ax: 120 }],
    move: { ay: 16, speed: 1.25 },
    stars: [{ t: 0.20 }, { t: 0.48 }, { t: 0.80 }] },
];

// 替代解：dth = 相对甜点角 θ0 的角度增量（度）；power = 力度（0~1）
export const ALTS = {
  '2-2': [{ label: '空心解：角度拉陡 +1°，力度 78%', dth: 1, power: 0.78 }],
  '2-3': [{ label: '空心解：角度放平 -1°，力度 78%', dth: -1, power: 0.78 },
          { label: '空心解：角度不变，力度 80%', dth: 0, power: 0.80 }],
};

const HS = [1000, 1067, 1150, 1300, 1334];

function mergeWins(idx, step) {
  if (!idx.length) return [];
  const wins = []; let a = idx[0], prev = idx[0];
  for (let i = 1; i < idx.length; i++) {
    if (idx[i] - prev > 2) { wins.push([a * step, prev * step]); a = idx[i]; }
    prev = idx[i];
  }
  wins.push([a * step, prev * step]);
  return wins.map((w) => [+w[0].toFixed(2), +w[1].toFixed(2)]);
}

function main() {
  let fail = 0;
  console.log('=== 15 关甜点解验证（H=' + HS.join(',') + '） ===');
  for (const L of LEVELS) {
    const row = { id: L.id, title: L.title, perH: [] };
    // 甜点解 ts=0 全视口检查
    for (const H of HS) {
      const g = buildGeometry(L, H);
      const s = sweetShot(L, H);
      const r = simulateShot(L, H, s, 0);
      const ok = r.scored && r.allStars && r.hitWall === 0 && r.hitBlock === 0;
      if (!ok) { fail++; console.log(`FAIL ${L.id} H=${H} ts0: scored=${r.scored} stars=${r.starsGot}/${g.stars.length} wall=${r.hitWall} block=${r.hitBlock}`); }
      row.perH.push({ H, theta: s.theta, V0: g.sweetV0, T0: g.T0, r, g });
    }
    const g1 = row.perH[0].g, g2 = row.perH[3].g, r1 = row.perH[0].r, r2 = row.perH[3].r;
    console.log(`\n[${L.id}] ${L.chapterName}·${L.title}`);
    console.log(`  甜点 ts=0: H1000 θ=${row.perH[0].theta.toFixed(2)}° v0=${row.perH[0].V0.toFixed(1)} T0=${row.perH[0].T0.toFixed(3)}s | H1300 θ=${row.perH[3].theta.toFixed(2)}° v0=${row.perH[3].V0.toFixed(1)} T0=${row.perH[3].T0.toFixed(3)}s`);
    console.log(`  结果 H1000: 进=${r1.scored} 星=${r1.starsGot}/${g1.stars.length} 筐碰=${r1.touchedRim} 板碰=${r1.touchedBoard} 墙碰=${r1.hitWall} 块碰=${r1.hitBlock} t=${r1.tScore ? r1.tScore.toFixed(3) : '-'}`);
    console.log(`  结果 H1300: 进=${r2.scored} 星=${r2.starsGot}/${g2.stars.length} 筐碰=${r2.touchedRim} 板碰=${r2.touchedBoard} 墙碰=${r2.hitWall} 块碰=${r2.hitBlock} t=${r2.tScore ? r2.tScore.toFixed(3) : '-'}`);
    console.log(`  净空 H1000: 墙[${r1.wallGaps.map((x) => x.toFixed(1)).join(', ') || '-'}] 块[${r1.blockGaps.map((x) => x.toFixed(1)).join(', ') || '-'}] | H1300: 墙[${r2.wallGaps.map((x) => x.toFixed(1)).join(', ') || '-'}] 块[${r2.blockGaps.map((x) => x.toFixed(1)).join(', ') || '-'}]`);
    if (L.fans?.length) {
      const ff1 = freeFlight(L, 1000, sweetShot(L, 1000), 0, true), fn1 = freeFlight(L, 1000, sweetShot(L, 1000), 0, false);
      const ff2 = freeFlight(L, 1300, sweetShot(L, 1300), 0, true), fn2 = freeFlight(L, 1300, sweetShot(L, 1300), 0, false);
      console.log(`  风扇横移: H1000 ${(ff1.x - fn1.x).toFixed(1)}px(风区${ff1.fanT.toFixed(2)}s) | H1300 ${(ff2.x - fn2.x).toFixed(1)}px(风区${ff2.fanT.toFixed(2)}s)`);
    }
    // 移动元素：时机扫描 / 共同窗口
    const p = periodOf(L);
    if (p > 0) {
      const step = p > 10 ? 0.025 : 0.02;
      const n = Math.ceil(p / step);
      const okMat = [], swishMat = [];
      let line = `  时机扫描 period=${p.toFixed(3)}s step=${step}s:`;
      for (const H of HS) {
        const g = buildGeometry(L, H), s = sweetShot(L, H);
        const arrOk = [], arrSw = [];
        for (let i = 0; i < n; i++) {
          const r = simulateShot(L, H, s, i * step);
          const clean = r.scored && r.allStars && r.hitWall === 0 && r.hitBlock === 0;
          arrOk.push(clean);
          arrSw.push(clean && r.touchedRim === 0 && r.touchedBoard === 0);
        }
        okMat.push(arrOk); swishMat.push(arrSw);
        if (H === 1000 || H === 1300) {
          line += ` H${H} ok=${(arrOk.filter(Boolean).length / n * 100).toFixed(0)}% swish=${(arrSw.filter(Boolean).length / n * 100).toFixed(0)}%`;
        }
      }
      console.log(line);
      const common = []; for (let i = 0; i < n; i++) common.push(okMat.every((a) => a[i]));
      const cw = mergeWins(common.map((v, i) => v ? i : -1).filter((i) => i >= 0), step);
      const tot = cw.reduce((a, [x, y]) => a + y - x, 0);
      console.log(`  全视口共同安全松手窗口(整周期): ${JSON.stringify(cw)} 共${tot.toFixed(2)}s (${(tot / p * 100).toFixed(0)}%)`);
      for (const hi of [0, 3]) {
        const sw = mergeWins(swishMat[hi].map((v, i) => v ? i : -1).filter((i) => i >= 0), step);
        console.log(`  H${HS[hi]} 空心窗口: ${JSON.stringify(sw)}`);
      }
      // 投影到移动墙周期（用整周期共同安全窗口取模后取补集，避免稀疏分箱噪声）
      const mw = (L.walls || []).find((w) => w.move);
      if (mw) {
        const Tw = 2 * Math.PI / mw.move.speed;
        const segs = [];
        for (const [a, b] of cw) {
          const k0 = Math.floor(a / Tw), k1 = Math.floor(b / Tw);
          for (let k = k0; k <= k1; k++) {
            const lo = Math.max(a, k * Tw) - k * Tw;
            const hi = Math.min(b, (k + 1) * Tw) - k * Tw;
            if (hi - lo > 1e-6) segs.push([lo, hi]);
          }
        }
        segs.sort((p, q) => p[0] - q[0]);
        const merged = [];
        for (const sg of segs) {
          if (!merged.length || sg[0] > merged[merged.length - 1][1] + 0.05) merged.push([...sg]);
          else merged[merged.length - 1][1] = Math.max(merged[merged.length - 1][1], sg[1]);
        }
        // 首尾相接
        if (merged.length > 1 && merged[0][0] <= 0.02 && merged[merged.length - 1][1] >= Tw - 0.02) {
          merged[0][0] = 0; merged[merged.length - 1][1] = Tw;
        }
        // 补集 = 禁手区间
        const safe = merged.map(([a, b]) => [Math.max(0, a), Math.min(Tw, b)]).filter(([a, b]) => b - a > 0.02);
        const forb = [];
        let cur = 0;
        for (const [a, b] of safe) { if (a - cur > 0.03) forb.push([cur, a]); cur = Math.max(cur, b); }
        if (Tw - cur > 0.03) forb.push([cur, Tw]);
        console.log(`  墙周期 Tw=${Tw.toFixed(3)}s 共同安全(t mod Tw): ${JSON.stringify(safe.map(([a, b]) => [+a.toFixed(2), +b.toFixed(2)]))} | 禁手: ${JSON.stringify(forb.map(([a, b]) => [+a.toFixed(2), +b.toFixed(2)]))}`);
      }
    }
    // 替代解
    for (const alt of (ALTS[L.id] || [])) {
      let allOk = true, allSwish = true, detail = [];
      for (const H of HS) {
        const g = buildGeometry(L, H);
        const theta = g.sweetTheta * 180 / Math.PI + alt.dth;
        const r = simulateShot(L, H, { theta, power: alt.power }, 0);
        const ok = r.scored && r.allStars && r.hitWall === 0 && r.hitBlock === 0;
        if (!ok) allOk = false;
        if (r.touchedRim || r.touchedBoard) allSwish = false;
        if (H === 1000 || H === 1300) detail.push(`H${H} θ=${theta.toFixed(2)}° v0=${(g.SF * MAX_PULL * alt.power).toFixed(1)} t=${r.tScore ? r.tScore.toFixed(3) : '-'} 筐${r.touchedRim}/板${r.touchedBoard}`);
      }
      if (!allOk) fail++;
      console.log(`  替代解[${alt.label}]: ${allOk ? 'PASS' : 'FAIL'} swishAllH=${allSwish} | ${detail.join(' | ')}`);
    }
  }
  console.log(`\n=== 汇总: ${fail === 0 ? 'ALL PASS' : fail + ' FAIL'} ===`);
  if (fail) process.exitCode = 1;
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].replace(/\\/g, '/').split('/').pop())) {
  main();
}
