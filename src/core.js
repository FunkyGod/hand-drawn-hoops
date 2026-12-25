/* ============================================================
 * 手绘投篮 · 笔记本大作战 — 物理 / 关卡 / 预测 / 校验核心模块
 * 纯逻辑，无 DOM / Canvas 依赖；普通脚本（无 import/export），IIFE 包装：
 *   浏览器：globalThis.HOOPS_CORE = C
 *   Node  ：module.exports = C
 * 数据口径：docs/LEAD_DECISIONS.md（G0 冻结） > docs/LEVELS.md > docs/DESIGN.md
 * 物理与 docs/verify_levels.mjs 完全同源（同一公式、同一 clear 语义、同一风带判定）。
 * ============================================================ */
(function (root) {
  'use strict';

  // ---------------- 常量（不得私改） ----------------
  var G = 1700;              // 重力加速度 px/s²
  var BALL_R = 24;           // 篮球半径
  var WIRE_R = 5;            // 篮筐钢管半径
  var RIM_W = 104;           // 篮筐宽度（筐心 ±52）
  var BOARD_H = 132;         // 背板高度
  var POLE_W = 18;           // 背板 / 立柱宽度
  var NET_LEN = 72;          // 篮网长度
  var MAX_PULL = 190;        // 最大拉伸长度
  var FLOOR_H = 78;          // 底部地板高度
  var E_RIM = 0.62;          // 篮筐恢复系数
  var E_BOARD = 0.55;        // 背板恢复系数
  var E_BLOCK = 0.42;        // 篱笆墙 / 方块恢复系数
  var E_GROUND = 0.5;        // 地面恢复系数
  var TAN_FRICTION = 0.86;   // 碰撞切向保留系数
  var STAGE_W = 600;         // 逻辑舞台宽度
  var CANCEL_PULL = 30;      // 取消出手阈值（逻辑像素）
  var FIXED = 1 / 240;       // 固定物理步长
  var SWEET_PULL_PCT = 0.78; // 甜点力度比例
  var SWEET_PULL_LEN = MAX_PULL * SWEET_PULL_PCT; // 148.2
  var STAR_R = BALL_R + 15;  // 星星拾取半径 = 39
  var LAYOUT_RATIO = 1.2;    // 竖屏铺满 / 书桌居中 断点

  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }

  // ---------------- 15 关数据（严格照抄 docs/LEVELS.md 附录 A） ----------------
  var LEVELS = [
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
      stars: [{ t: 0.20 }, { t: 0.48 }, { t: 0.80 }] }
  ];

  // ---------------- 说明卡（DESIGN §5.2；触发关按 LEAD_DECISIONS A3） ----------------
  var TIPS = {
    block: {
      key: 'block', triggerId: '1-4', title: '头顶有方块',
      text: '方块挂在弧线最高点上方，别把弧线拉得太高',
      icon: 'drop-block'
    },
    hoopMove: {
      key: 'hoopMove', triggerId: '1-5', title: '篮筐会呼吸',
      text: '篮筐在上下轻轻浮动；等它回到中间再出手更空心',
      icon: 'hoop-move'
    },
    wallMove: {
      key: 'wallMove', triggerId: '2-1', title: '篱笆会横移',
      text: '篱笆会左右滑动：虚线出现 × 就等它滑开再松手',
      icon: 'wall-move'
    },
    wind: {
      key: 'wind', triggerId: '2-2', title: '风带来了',
      text: '风扇带会把球往右推，公式里多了一项 ½·a风·t²',
      icon: 'wind'
    }
  };
  var TIP_TRIGGER = { '1-4': 'block', '1-5': 'hoopMove', '2-1': 'wallMove', '2-2': 'wind' };

  // ---------------- 派生关卡元数据 ----------------
  // 每关：routeTotal（落星总数）、tipKey、tip（{key,title,text,icon} 或 null）
  (function deriveLevelMeta() {
    for (var i = 0; i < LEVELS.length; i++) {
      var L = LEVELS[i];
      L.routeTotal = (L.stars || []).length;
      L.tipKey = TIP_TRIGGER[L.id] || null;
      L.tip = L.tipKey ? TIPS[L.tipKey] : null;
      if (L.fans === undefined) L.fans = [];
      if (L.walls === undefined) L.walls = [];
      if (L.blocks === undefined) L.blocks = [];
      if (L.move === undefined) L.move = null;
    }
  })();

  // ---------------- 章节列表（3 章 × 5 关；路星 13 / 14 / 13） ----------------
  var CHAPTERS = (function buildChapters() {
    var defs = [
      { chapter: 1, name: '数学课', theme: 'math', notebook: '数学本' },
      { chapter: 2, name: '美术课', theme: 'art', notebook: '美术本' },
      { chapter: 3, name: '自然课', theme: 'nature', notebook: '自然本' }
    ];
    var out = [];
    for (var d = 0; d < defs.length; d++) {
      var def = defs[d];
      var levels = [];
      var routeTotal = 0;
      var first = -1, last = -1;
      for (var i = 0; i < LEVELS.length; i++) {
        if (LEVELS[i].chapter === def.chapter) {
          if (first < 0) first = i;
          last = i;
          levels.push(i);
          routeTotal += LEVELS[i].routeTotal;
        }
      }
      out.push({
        chapter: def.chapter,
        name: def.name,
        theme: def.theme,
        notebook: def.notebook,
        from: first,
        to: last,
        firstId: first >= 0 ? LEVELS[first].id : '',
        lastId: last >= 0 ? LEVELS[last].id : '',
        levelIndices: levels,
        routeTotal: routeTotal,
        starsMax: levels.length * 3
      });
    }
    return out;
  })();

  // ---------------- 布局 ----------------
  // ratio = cssH / cssW；≥1.2 竖屏铺满（W=600），<1.2 书桌居中竖页（H=1000）
  function makeLayout(cssW, cssH) {
    cssW = Math.max(1, Number(cssW) || 360);
    cssH = Math.max(1, Number(cssH) || 640);
    var ratio = cssH / cssW;
    var W = STAGE_W, H, scale, offX = 0, offY = 0, mode;
    if (ratio >= LAYOUT_RATIO) {
      scale = cssW / W;
      H = cssH / scale;
      mode = 'fill';
    } else {
      H = 1000;
      scale = Math.min(cssW / W, cssH / H);
      offX = (cssW / scale - W) / 2;
      offY = (cssH / scale - H) / 2;
      mode = 'desk';
    }
    var floorY = H - FLOOR_H;
    return {
      W: W, H: H, scale: scale, offX: offX, offY: offY,
      floorY: floorY, ballX: 120, ballY: floorY - 26,
      ratio: ratio, mode: mode, cssW: cssW, cssH: cssH
    };
  }

  function layoutFromHeight(H) {
    H = Number(H) || 1000;
    var floorY = H - FLOOR_H;
    return {
      W: STAGE_W, H: H, scale: 1, offX: 0, offY: 0,
      floorY: floorY, ballX: 120, ballY: floorY - 26,
      ratio: H / STAGE_W, mode: 'height', cssW: STAGE_W, cssH: H
    };
  }

  function normalizeLayout(layout) {
    if (typeof layout === 'number') return layoutFromHeight(layout);
    if (!layout || typeof layout !== 'object') return layoutFromHeight(1000);
    if (typeof layout.H !== 'number') return layoutFromHeight(1000);
    var floorY = typeof layout.floorY === 'number' ? layout.floorY : layout.H - FLOOR_H;
    var ballX = typeof layout.ballX === 'number' ? layout.ballX : 120;
    var ballY = typeof layout.ballY === 'number' ? layout.ballY : floorY - 26;
    return {
      W: typeof layout.W === 'number' ? layout.W : STAGE_W,
      H: layout.H,
      scale: layout.scale === undefined ? 1 : layout.scale,
      offX: layout.offX || 0,
      offY: layout.offY || 0,
      floorY: floorY,
      ballX: ballX,
      ballY: ballY,
      ratio: layout.ratio === undefined ? layout.H / (layout.W || STAGE_W) : layout.ratio,
      mode: layout.mode || 'custom',
      cssW: layout.cssW, cssH: layout.cssH
    };
  }

  // ---------------- 几何构建 ----------------
  // buildGeometry(levelIndex, layout)
  // 甜点解为无风基准闭式（LEAD A1-1）；墙高按基准位置计算（A2）；风带矩形按甜点弹道反算
  function buildGeometry(levelIndex, layout) {
    var lay = normalizeLayout(layout);
    var idx = clamp(levelIndex | 0, 0, LEVELS.length - 1);
    var L = LEVELS[idx];
    var H = lay.H, floorY = lay.floorY, ballX = lay.ballX, ballY = lay.ballY;
    var rimH = clamp(H * 0.42, 360, 520) + (L.lift || 0);
    var rimX = L.rimX;
    var rimBaseY = floorY - rimH;
    var dx = rimX - ballX;
    var dy = ballY - rimBaseY; // 向上为正

    // θ0 = clamp(atan(2·dy/dx + 1.15), 0.95, 1.31)
    var th = clamp(Math.atan(2 * dy / dx + 1.15), 0.95, 1.31);
    var cs = Math.cos(th);
    var k = dx * Math.tan(th) - dy;
    var V0 = k > 1 ? Math.sqrt((G * dx * dx) / (2 * cs * cs * k)) : 1400;
    var SF = V0 / (MAX_PULL * SWEET_PULL_PCT);
    var T0 = dx / (V0 * cs);
    var vx0 = V0 * cs;
    var vy0 = -V0 * Math.sin(th);

    function arcYAtX(x) {
      var t = (x - ballX) / vx0;
      return ballY + vy0 * t + 0.5 * G * t * t;
    }
    function arcMaxY(x1, x2) {
      var m = -Infinity;
      for (var i = 0; i <= 4; i++) {
        var y = arcYAtX(x1 + (x2 - x1) * i / 4);
        if (y > m) m = y;
      }
      return m;
    }
    function arcMinY(x1, x2) {
      var m = Infinity;
      for (var i = 0; i <= 4; i++) {
        var y = arcYAtX(x1 + (x2 - x1) * i / 4);
        if (y < m) m = y;
      }
      return m;
    }

    // 墙：topY 用基准位置 [x−R, x+w+R]；不含巡检幅度（A2）
    var walls = (L.walls || []).map(function (w, wi) {
      var gap = w.clear === undefined ? 10 : w.clear;
      var topY = arcMaxY(w.x - BALL_R, w.x + w.w + BALL_R) + BALL_R + gap;
      var mv = w.move || null;
      var amp = mv ? (mv.ax || 0) : 0;
      var speed = mv ? (mv.speed || 1) : 0;
      var phase = mv ? (mv.phase || 0) : 0;
      return {
        index: wi,
        x: w.x, y: topY, w: w.w, h: floorY - topY,
        baseX: w.x, amp: amp, speed: speed, phase: phase,
        moving: !!mv, clear: gap,
        move: mv ? { ax: amp, speed: speed, phase: phase } : null
      };
    });

    // 悬空方块：bottomY = min arcY(x) − R − clear（默认 12）
    var blocks = (L.blocks || []).map(function (b, bi) {
      var gap = b.clear === undefined ? 12 : b.clear;
      var bottomY = arcMinY(b.x - BALL_R, b.x + b.w + BALL_R) - BALL_R - gap;
      return {
        index: bi,
        x: b.x, y: bottomY - b.h, w: b.w, h: b.h,
        bottomY: bottomY, clear: gap
      };
    });

    // 风带：xc=x+w/2, yc=arcY(xc); rect={x, y:yc−up, w, h:up+down}
    var fans = (L.fans || []).map(function (f, fi) {
      var xc = f.x + f.w / 2;
      var yc = arcYAtX(xc) + (f.dy || 0);
      return {
        index: fi,
        x: f.x, y: yc - f.up, w: f.w, h: f.up + f.down,
        ax: f.ax, xc: xc, yc: yc, up: f.up, down: f.down
      };
    });

    // 星星：甜点弹道 t·T0 处 + (dx,dy)
    var stars = (L.stars || []).map(function (s, si) {
      var tt = s.t * T0;
      return {
        x: ballX + vx0 * tt + (s.dx || 0),
        y: ballY + vy0 * tt + 0.5 * G * tt * tt + (s.dy || 0),
        t: s.t, dx: s.dx || 0, dy: s.dy || 0,
        idx: si, got: false, phase: si * 1.7
      };
    });

    var move = L.move ? { ay: L.move.ay || 0, speed: L.move.speed || 1 } : { ay: 0, speed: 1 };

    // 窄缝护盖（cap）：当两墙之间的最小水平间距 < 球直径 2R 时，移动墙会把落入缝中的球
    // 挤向另一面墙（几何上无可行位置，必然嵌入）。在两墙较低的墙顶高度加一条动态横盖，
    // 阻止球从上方进入该窄缝；盖板右端随移动墙左缘同步伸缩，与墙侧面无缝衔接。
    // 球若停在盖上，移动墙横扫时会把球沿盖面平滑推向较矮墙一侧的墙顶并滑出，不会夹挤。
    var caps = [];
    for (var wi = 0; wi < walls.length; wi++) {
      for (var wj = wi + 1; wj < walls.length; wj++) {
        var wa = walls[wi], wb = walls[wj];
        // 按基准左缘排序：left 在左、right 在右（关卡数据均满足 wa 在 wb 左侧）
        var left = wa.baseX <= wb.baseX ? wa : wb;
        var right = wa.baseX <= wb.baseX ? wb : wa;
        var leftMaxRight = left.baseX + left.w + (left.amp || 0);
        var rightMinLeft = right.baseX - (right.amp || 0);
        var gapMin = rightMinLeft - leftMaxRight;
        if (gapMin >= BALL_R * 2) continue; // 球可正常通过，无需护盖
        var lidY = Math.max(left.y, right.y);
        if (!left.amp && right.amp) {
          caps.push({ type: 'left', x: left.baseX + left.w, wallIndex: right.index, y: lidY, h: 6 });
        } else if (left.amp && !right.amp) {
          caps.push({ type: 'right', x: right.baseX, wallIndex: left.index, y: lidY, h: 6 });
        } else if (!left.amp && !right.amp) {
          caps.push({ type: 'static', x: left.baseX + left.w, x2: right.baseX, y: lidY, h: 6 });
        }
      }
    }

    var sweet = {
      theta: th,
      thetaDeg: th * 180 / Math.PI,
      v0: V0,
      SF: SF,
      T0: T0,
      vx: vx0,
      vy: vy0,
      pullLen: SWEET_PULL_LEN,
      pullPct: SWEET_PULL_PCT,
      v0AtPull: SF * SWEET_PULL_LEN,
      wind: 0
    };
    for (var fi2 = 0; fi2 < fans.length; fi2++) sweet.wind += fans[fi2].ax;

    return {
      level: idx,
      id: L.id,
      W: lay.W, H: H, floorY: floorY, ballX: ballX, ballY: ballY,
      rimX: rimX, rimBaseY: rimBaseY, rimH: rimH,
      walls: walls, blocks: blocks, fans: fans, stars: stars, move: move, caps: caps,
      bbX: rimX + RIM_W / 2 + 4,
      // 与现有 index.html 同名的甜点字段（便于 A 直接替换）
      sweetTheta: th, sweetV0: V0, SF: SF, T0: T0, sweetVx: vx0, sweetVy: vy0,
      sweet: sweet,
      arcYAtX: arcYAtX
    };
  }

  // 篮筐中心 y（t 为关卡时钟 hoopT，从 0 起）
  function hoopY(geo, t) {
    if (!geo.move.ay) return geo.rimBaseY;
    return geo.rimBaseY + Math.sin(t * geo.move.speed) * geo.move.ay;
  }
  // 移动墙左缘 x（t 为关卡时钟 hoopT）
  function wallX(wall, t) {
    if (!wall.amp) return wall.baseX !== undefined ? wall.baseX : wall.x;
    return (wall.baseX !== undefined ? wall.baseX : wall.x) + wall.amp * Math.sin(t * wall.speed + wall.phase);
  }

  // 窄缝护盖在时刻 t 与圆（球心 x,y、半径 BALL_R）的碰撞（不分配对象）
  function collideCapAt(b, geo, cap, t, e) {
    var cx, cy = cap.y, cw, ch = cap.h;
    if (cap.type === 'static') {
      cx = cap.x; cw = cap.x2 - cap.x;
    } else if (cap.type === 'left') {
      var wl = geo.walls[cap.wallIndex];
      cx = cap.x; cw = wallX(wl, t) - cap.x;
    } else {
      var wm = geo.walls[cap.wallIndex];
      cx = wallX(wm, t) + wm.w; cw = cap.x - cx;
    }
    if (!(cw > 0)) return false;
    return collideRectAt(b, cx, cy, cw, ch, e);
  }
  function capHitsCircle(x, y, geo, cap, t) {
    var cx, cy = cap.y, cw, ch = cap.h;
    if (cap.type === 'static') {
      cx = cap.x; cw = cap.x2 - cap.x;
    } else if (cap.type === 'left') {
      var wl = geo.walls[cap.wallIndex];
      cx = cap.x; cw = wallX(wl, t) - cap.x;
    } else {
      var wm = geo.walls[cap.wallIndex];
      cx = wallX(wm, t) + wm.w; cw = cap.x - cx;
    }
    if (!(cw > 0)) return false;
    return circleRectAt(x, y, BALL_R, cx, cy, cw, ch);
  }

  function sweetDuration(geo) {
    return geo ? geo.T0 : 0;
  }

  // ---------------- 碰撞工具 ----------------
  function circleRect(cx, cy, r, rc) {
    var nx = clamp(cx, rc.x, rc.x + rc.w);
    var ny = clamp(cy, rc.y, rc.y + rc.h);
    var dx = cx - nx, dy = cy - ny;
    return dx * dx + dy * dy < r * r;
  }
  function circleRectAt(cx, cy, r, rx, ry, rw, rh) {
    var nx = clamp(cx, rx, rx + rw);
    var ny = clamp(cy, ry, ry + rh);
    var dx = cx - nx, dy = cy - ny;
    return dx * dx + dy * dy < r * r;
  }

  // 圆 vs 矩形：位置修正 + 冲量反射 v′ = v − (1+e)(v·n)n（切向 × TAN_FRICTION）
  // 返回 true 表示本步实际发生冲量（vn<0）；重叠时无论是否反弹都先修正位置。
  function collideRectAt(b, rx, ry, rw, rh, e) {
    var nx = clamp(b.x, rx, rx + rw);
    var ny = clamp(b.y, ry, ry + rh);
    var dx = b.x - nx, dy = b.y - ny;
    var d2 = dx * dx + dy * dy;
    if (d2 >= BALL_R * BALL_R) return false;
    var ux, uy, pen;
    if (d2 > 0.0001) {
      var d = Math.sqrt(d2);
      ux = dx / d; uy = dy / d;
      pen = BALL_R - d;
    } else {
      var left = b.x - rx, right = rx + rw - b.x;
      var top = b.y - ry, bottom = ry + rh - b.y;
      var m = Math.min(left, right, top, bottom);
      if (m === left) { ux = -1; uy = 0; pen = left + BALL_R; }
      else if (m === right) { ux = 1; uy = 0; pen = right + BALL_R; }
      else if (m === top) { ux = 0; uy = -1; pen = top + BALL_R; }
      else { ux = 0; uy = 1; pen = bottom + BALL_R; }
    }
    b.x += ux * pen;
    b.y += uy * pen;
    var vn = b.vx * ux + b.vy * uy;
    if (vn < 0) {
      var tx = -uy, ty = ux;
      var vt = b.vx * tx + b.vy * ty;
      var vnNew = -vn * e;
      vt *= TAN_FRICTION;
      b.vx = ux * vnNew + tx * vt;
      b.vy = uy * vnNew + ty * vt;
      if (typeof b.rot === 'number') b.rot *= 0.8;
      return true;
    }
    return false;
  }

  // 兼容基线签名 collideRect(ball, rect, e)
  function collideRect(b, rc, e) {
    return collideRectAt(b, rc.x, rc.y, rc.w, rc.h, e);
  }

  function distPointRect(cx, cy, rx, ry, rw, rh) {
    var nx = clamp(cx, rx, rx + rw);
    var ny = clamp(cy, ry, ry + rh);
    var dx = cx - nx, dy = cy - ny;
    return Math.sqrt(dx * dx + dy * dy);
  }

  // ---------------- 实体工厂 ----------------
  function createBall(layout) {
    var lay = normalizeLayout(layout);
    return {
      x: lay.ballX, y: lay.ballY, vx: 0, vy: 0,
      angle: 0, rot: 0, trail: []
    };
  }

  function createShotState() {
    return {
      scored: false,
      touchedRim: false,
      touchedBoard: false,
      hitWall: false,
      hitBlock: false,
      // 计数（verify 的「碰筐 n 次」口径：仅实际冲量反弹计数）
      rimCount: 0, boardCount: 0, wallCount: 0, blockCount: 0,
      fanTime: 0,
      groundTime: 0,
      flightT: 0,
      windA: 0,
      tScore: null,
      lastHit: null,
      events: [] // 复用数组：每步 step() 开头清空，写入本步事件类型字符串
    };
  }

  // ---------------- 单步物理（固定 1/240s） ----------------
  // levelTime：本步开始时的关卡时钟（秒，= hoopT，从 0 起）。
  // 篮筐与移动墙用本步开始时刻的 levelTime 求位置（与 docs/verify_levels.mjs 一致）。
  // 事件写入 shot.events（'rim'|'board'|'wall'|'block'|'ground'|'score'），返回该数组。
  function step(geo, layout, ball, shot, h, levelTime) {
    h = h || FIXED;
    levelTime = levelTime || 0;
    var b = ball, sh = shot, lay = layout;
    var events = sh.events;
    events.length = 0;

    var rimY = hoopY(geo, levelTime);
    var rimL = geo.rimX - RIM_W / 2, rimR = geo.rimX + RIM_W / 2;
    var prevY = b.y;

    // 1) 风带：球心位于矩形内（含边界）累加 ax；多带叠加
    var ax = 0, inFan = false;
    for (var fi = 0; fi < geo.fans.length; fi++) {
      var f = geo.fans[fi];
      if (b.x >= f.x && b.x <= f.x + f.w && b.y >= f.y && b.y <= f.y + f.h) {
        ax += f.ax;
        inFan = true;
      }
    }
    if (inFan) sh.fanTime += h;
    sh.windA = ax;

    // 2) 积分：水平 + ½ax h²，竖直 + ½G h²
    b.x += b.vx * h + 0.5 * ax * h * h;
    b.vx += ax * h;
    b.y += b.vy * h + 0.5 * G * h * h;
    b.vy += G * h;
    if (typeof b.angle === 'number') b.angle += (b.rot || 0) * h;
    sh.flightT += h;

    // 3) 篮筐两端（圆-圆，e=0.62）
    var minD = BALL_R + WIRE_R;
    for (var e = 0; e < 2; e++) {
      var ex = e === 0 ? rimL : rimR;
      var dx = b.x - ex, dy = b.y - rimY;
      var d = Math.sqrt(dx * dx + dy * dy) || 0.0001;
      if (d < minD) {
        var nx = dx / d, ny = dy / d;
        var pen = minD - d;
        b.x += nx * pen; b.y += ny * pen;
        var vn = b.vx * nx + b.vy * ny;
        if (vn < 0) {
          var tx = -ny, ty = nx;
          var vt = b.vx * tx + b.vy * ty;
          var vnNew = -vn * E_RIM;
          vt *= TAN_FRICTION;
          b.vx = nx * vnNew + tx * vt;
          b.vy = ny * vnNew + ty * vt;
          if (typeof b.rot === 'number') b.rot *= 0.7;
          sh.touchedRim = true;
          sh.rimCount++;
          sh.lastHit = 'rim';
          events.push('rim');
        }
      }
    }

    // 4) 背板 / 立柱（e=0.55）——随当前 rimY 移动
    if (collideRectAt(b, geo.bbX, rimY - BOARD_H, POLE_W, BOARD_H + 8, E_BOARD)) {
      sh.touchedBoard = true;
      sh.boardCount++;
      sh.lastHit = 'board';
      events.push('board');
    }

    // 5) 篱笆墙（含移动墙，按 levelTime 取左缘）与悬空方块（e=0.42）——进球后不再计障碍碰撞
    if (!sh.scored) {
      for (var w = 0; w < geo.walls.length; w++) {
        var wl = geo.walls[w];
        var wx = wallX(wl, levelTime);
        if (collideRectAt(b, wx, wl.y, wl.w, wl.h, E_BLOCK)) {
          sh.hitWall = true;
          sh.wallCount++;
          sh.lastHit = 'wall';
          events.push('wall');
        }
      }
      for (var k = 0; k < geo.blocks.length; k++) {
        var bl = geo.blocks[k];
        if (collideRectAt(b, bl.x, bl.y, bl.w, bl.h, E_BLOCK)) {
          sh.hitBlock = true;
          sh.blockCount++;
          sh.lastHit = 'block';
          events.push('block');
        }
      }
      // 窄缝护盖（与篱笆同 e=0.42，计入 hitWall/wall 事件）
      if (geo.caps) {
        for (var ci = 0; ci < geo.caps.length; ci++) {
          if (collideCapAt(b, geo, geo.caps[ci], levelTime, E_BLOCK)) {
            sh.hitWall = true;
            sh.wallCount++;
            sh.lastHit = 'wall';
            events.push('wall');
          }
        }
      }
    }

    // 6) 进球判定：向下穿越当前篮筐平面，x ∈ (rimL+10, rimR−10)
    if (!sh.scored && b.vy > 0 && prevY <= rimY && b.y > rimY) {
      if (b.x > rimL + 10 && b.x < rimR - 10) {
        sh.scored = true;
        sh.tScore = sh.flightT;
        events.push('score');
      }
    }

    // 7) 地面（e=0.5，vx×0.88，|vy|<55 置 0）
    if (b.y + BALL_R > lay.floorY) {
      b.y = lay.floorY - BALL_R;
      if (b.vy > 0) {
        b.vy = -b.vy * E_GROUND;
        b.vx *= 0.88;
        if (typeof b.rot === 'number') b.rot = b.vx / BALL_R;
        if (Math.abs(b.vy) < 55) b.vy = 0;
        sh.groundTime = sh.flightT;
        events.push('ground');
      }
    }

    // 8) 左右边界
    if (b.x - BALL_R < 0) { b.x = BALL_R; b.vx = -b.vx * 0.6; }
    if (b.x + BALL_R > lay.W) { b.x = lay.W - BALL_R; b.vx = -b.vx * 0.6; }

    return events;
  }

  // ---------------- 星星收集 ----------------
  // 返回本步新撞到的星星索引数组（球心距 < BALL_R+15=39；仅 !got 的星）。
  // 调用后由调用方（A）把 geo.stars[idx].got 置 true，避免下一步重复返回。
  function collectStars(geo, ball) {
    var hits = [];
    var r2 = STAR_R * STAR_R;
    for (var i = 0; i < geo.stars.length; i++) {
      var st = geo.stars[i];
      if (st.got) continue;
      var dx = ball.x - st.x, dy = ball.y - st.y;
      if (dx * dx + dy * dy < r2) hits.push(i);
    }
    return hits;
  }

  // ---------------- 轨迹预测（与真实飞行同一 1/240 步进 / 同一公式） ----------------
  // 返回 [{x, y, t, end}]；t 为从当前时刻起的飞行时间；首次碰撞（筐端/背板/墙/方块/地面）处 end:true。
  // opts: {maxSteps=600, sample=0.05, h=FIXED}
  function predictPath(geo, layout, vx, vy, levelTime, opts) {
    opts = opts || {};
    var lay = normalizeLayout(layout);
    var h = opts.h || FIXED;
    var maxSteps = opts.maxSteps || 600;
    var sample = opts.sample || 0.05;
    levelTime = levelTime || 0;
    var x = lay.ballX, y = lay.ballY, rvx = vx, rvy = vy;
    var t = 0, nextDot = sample;
    var pts = [];
    var rimL = geo.rimX - RIM_W / 2, rimR = geo.rimX + RIM_W / 2;
    for (var i = 0; i < maxSteps; i++) {
      var tAbs = levelTime + t;
      var rimY = hoopY(geo, tAbs);
      var ax = 0;
      for (var fi = 0; fi < geo.fans.length; fi++) {
        var f = geo.fans[fi];
        if (x >= f.x && x <= f.x + f.w && y >= f.y && y <= f.y + f.h) ax += f.ax;
      }
      x += rvx * h + 0.5 * ax * h * h;
      rvx += ax * h;
      y += rvy * h + 0.5 * G * h * h;
      rvy += G * h;
      t += h;

      var stop = false;
      if (Math.hypot(x - rimL, y - rimY) < BALL_R + WIRE_R) stop = true;
      if (Math.hypot(x - rimR, y - rimY) < BALL_R + WIRE_R) stop = true;
      if (!stop && circleRectAt(x, y, BALL_R, geo.bbX, rimY - BOARD_H, POLE_W, BOARD_H + 8)) stop = true;
      for (var w = 0; w < geo.walls.length && !stop; w++) {
        var wl = geo.walls[w];
        if (circleRectAt(x, y, BALL_R, wallX(wl, tAbs), wl.y, wl.w, wl.h)) stop = true;
      }
      for (var k = 0; k < geo.blocks.length && !stop; k++) {
        var bl = geo.blocks[k];
        if (circleRectAt(x, y, BALL_R, bl.x, bl.y, bl.w, bl.h)) stop = true;
      }
      for (var cpi = 0; cpi < (geo.caps ? geo.caps.length : 0) && !stop; cpi++) {
        if (capHitsCircle(x, y, geo, geo.caps[cpi], tAbs)) stop = true;
      }
      if (!stop && y + BALL_R > lay.floorY) stop = true;
      // 左右边界同样是真实物理里的碰撞（step 会反弹），预测在此终止，避免虚线出页/与真实首次碰撞不一致
      if (!stop && (x - BALL_R < 0 || x + BALL_R > lay.W)) stop = true;

      if (stop) { pts.push({ x: x, y: y, t: t, end: true }); break; }
      if (t >= nextDot - 1e-9) {
        pts.push({ x: x, y: y, t: t, end: false });
        nextDot += sample;
      }
      if (x > lay.W + 60 || x < -60 || y < -900) break;
    }
    return pts;
  }

  // ---------------- 模拟一次投篮（validateAll / 测试用；与 verify_levels 同口径） ----------------
  // startTime：松手时刻的关卡时钟 t_s；vx/vy：松手初速度（逻辑 px/s）
  // opts: {maxTime=6, h=FIXED, stopAfterScore=0.05, path=false}
  function simulateShot(geo, layout, vx, vy, startTime, opts) {
    opts = opts || {};
    var lay = normalizeLayout(layout);
    var h = opts.h || FIXED;
    var maxTime = opts.maxTime || 6;
    var maxSteps = Math.ceil(maxTime / h);
    var stopDelay = opts.stopAfterScore === undefined ? 0.05 : opts.stopAfterScore;
    startTime = startTime || 0;

    var b = createBall(lay);
    b.vx = vx; b.vy = vy;
    var sh = createShotState();
    var starFlags = [];
    var wallGaps = [], blockGaps = [];
    var i;
    for (i = 0; i < geo.stars.length; i++) { starFlags.push(false); geo.stars[i].got = false; }
    for (i = 0; i < geo.walls.length; i++) wallGaps.push(Infinity);
    for (i = 0; i < geo.blocks.length; i++) blockGaps.push(Infinity);
    var events = [];
    var path = opts.path ? [] : null;
    var starsGot = 0;
    var rest = false;
    var stepN;
    for (stepN = 0; stepN < maxSteps; stepN++) {
      var tLevel = startTime + sh.flightT;
      step(geo, lay, b, sh, h, tLevel);
      var evs = sh.events;
      for (var ei = 0; ei < evs.length; ei++) {
        events.push({ type: evs[ei], t: sh.flightT, levelT: tLevel + h, x: b.x, y: b.y });
      }
      // 净空统计（进球前；球心到障碍矩形距离 − 球半径）
      if (!sh.scored) {
        for (i = 0; i < geo.walls.length; i++) {
          var wl = geo.walls[i];
          var gapW = distPointRect(b.x, b.y, wallX(wl, tLevel), wl.y, wl.w, wl.h) - BALL_R;
          if (gapW < wallGaps[i]) wallGaps[i] = gapW;
        }
        for (i = 0; i < geo.blocks.length; i++) {
          var bl = geo.blocks[i];
          var gapB = distPointRect(b.x, b.y, bl.x, bl.y, bl.w, bl.h) - BALL_R;
          if (gapB < blockGaps[i]) blockGaps[i] = gapB;
        }
      }
      // 星星
      var hits = collectStars(geo, b);
      for (var hi = 0; hi < hits.length; hi++) {
        var idx = hits[hi];
        if (!starFlags[idx]) {
          starFlags[idx] = true;
          geo.stars[idx].got = true;
          starsGot++;
        }
      }
      if (path) path.push({ x: b.x, y: b.y, t: sh.flightT, end: false });
      if (sh.scored && sh.tScore !== null && sh.flightT - sh.tScore > stopDelay) break;
      if (b.y + BALL_R >= lay.floorY - 1.5 && Math.abs(b.vy) < 40 && Math.abs(b.vx) < 46) {
        rest = true;
        if (sh.flightT > 0.8) break;
      }
    }
    return {
      scored: sh.scored,
      tScore: sh.tScore,
      flightT: sh.flightT,
      stars: starFlags,
      starsGot: starsGot,
      totalStars: geo.stars.length,
      allStars: starsGot === geo.stars.length,
      touchedRim: sh.rimCount,
      touchedBoard: sh.boardCount,
      hitWall: sh.wallCount,
      hitBlock: sh.blockCount,
      flags: {
        touchedRim: sh.touchedRim, touchedBoard: sh.touchedBoard,
        hitWall: sh.hitWall, hitBlock: sh.hitBlock
      },
      fanTime: sh.fanTime,
      windA: sh.windA,
      groundTime: sh.groundTime,
      wallGaps: wallGaps,
      blockGaps: blockGaps,
      events: events,
      path: path,
      finalX: b.x, finalY: b.y,
      rest: rest,
      ball: b,
      shot: sh,
      clean: sh.scored && starsGot === geo.stars.length && sh.wallCount === 0 && sh.blockCount === 0
    };
  }

  // 用「甜点 78% + θ0」构造初速度（即 SF × 148.2 = V0，方向 θ0）
  function sweetVelocity(geo) {
    return { vx: geo.sweetVx !== undefined ? geo.sweetVx : geo.sweet.vx, vy: geo.sweetVy !== undefined ? geo.sweetVy : geo.sweet.vy };
  }

  // ---------------- 重叠度量（诊断/回归用） ----------------
  // 返回球当前与墙/方块/板/筐端/地面/护盖的最大重叠量（逻辑 px；0 表示无重叠）
  function measurePenetrations(geo, layout, ball, levelTime, opts) {
    opts = opts || {};
    var lay = normalizeLayout(layout);
    var bx = ball.x, by = ball.y;
    var res = { walls: [], blocks: [], caps: [], board: 0, rim: 0, ground: 0, max: 0, type: '' };
    var i, p, d;
    function upd(v, type) { if (v > res.max) { res.max = v; res.type = type; } }
    for (i = 0; i < geo.walls.length; i++) {
      var w = geo.walls[i];
      d = distPointRect(bx, by, wallX(w, levelTime), w.y, w.w, w.h);
      p = d < BALL_R ? BALL_R - d : 0;
      res.walls.push(p);
      upd(p, 'wall' + i);
    }
    for (i = 0; i < geo.blocks.length; i++) {
      var bl = geo.blocks[i];
      d = distPointRect(bx, by, bl.x, bl.y, bl.w, bl.h);
      p = d < BALL_R ? BALL_R - d : 0;
      res.blocks.push(p);
      upd(p, 'block' + i);
    }
    if (geo.caps) {
      for (i = 0; i < geo.caps.length; i++) {
        var cap = geo.caps[i], cx, cw, cy = cap.y, ch = cap.h;
        if (cap.type === 'static') { cx = cap.x; cw = cap.x2 - cap.x; }
        else if (cap.type === 'left') { cx = cap.x; cw = wallX(geo.walls[cap.wallIndex], levelTime) - cap.x; }
        else { cx = wallX(geo.walls[cap.wallIndex], levelTime) + geo.walls[cap.wallIndex].w; cw = cap.x - cx; }
        if (cw > 0) {
          d = distPointRect(bx, by, cx, cy, cw, ch);
          p = d < BALL_R ? BALL_R - d : 0;
        } else p = 0;
        res.caps.push(p);
        upd(p, 'cap' + i);
      }
    }
    var rimY = hoopY(geo, levelTime);
    var rimL = geo.rimX - RIM_W / 2, rimR = geo.rimX + RIM_W / 2;
    var dBoard = distPointRect(bx, by, geo.bbX, rimY - BOARD_H, POLE_W, BOARD_H + 8);
    res.board = dBoard < BALL_R ? BALL_R - dBoard : 0;
    upd(res.board, 'board');
    var dL = Math.hypot(bx - rimL, by - rimY), dR = Math.hypot(bx - rimR, by - rimY);
    var rimD = Math.min(dL, dR);
    res.rim = rimD < BALL_R + WIRE_R ? BALL_R + WIRE_R - rimD : 0;
    upd(res.rim, 'rim');
    res.ground = by + BALL_R > lay.floorY ? by + BALL_R - lay.floorY : 0;
    upd(res.ground, 'ground');
    return res;
  }

  // 逐步重放诊断：replayShot(geoOrLevelIndex, layout, vx, vy, startTime, opts)
  // 返回每一步的球状态/事件/重叠量，以及按 frameDt（默认 1/60s）聚合的帧采样（与 PHY-11 Tester 口径一致）。
  function replayShot(geoOrIdx, layout, vx, vy, startTime, opts) {
    opts = opts || {};
    var lay = normalizeLayout(layout);
    var geo = (typeof geoOrIdx === 'number') ? buildGeometry(geoOrIdx, lay) : geoOrIdx;
    startTime = startTime || 0;
    var h = opts.h || FIXED;
    var maxTime = opts.maxTime || 6;
    var maxSteps = Math.ceil(maxTime / h);
    var frameDt = opts.frameDt === undefined ? 1 / 60 : opts.frameDt;
    var stopDelay = opts.stopAfterScore === undefined ? 0.05 : opts.stopAfterScore;

    var b = createBall(lay);
    b.vx = vx; b.vy = vy;
    var sh = createShotState();
    var i;
    for (i = 0; i < geo.stars.length; i++) geo.stars[i].got = false;
    var starsGot = 0;
    var steps = [];
    var frames = [];
    var events = [];
    var maxPenPre = 0, maxPenPreAt = null;
    var maxPenAll = 0, maxPenAllAt = null;
    var maxFramePen = 0, maxFramePenAt = null;
    var rest = false;
    var accFrame = 0;
    var stepN;
    for (stepN = 0; stepN < maxSteps; stepN++) {
      var tLevel = startTime + sh.flightT;
      step(geo, lay, b, sh, h, tLevel);
      var tAfter = tLevel + h;
      var evs = sh.events.length ? sh.events.slice() : [];
      for (i = 0; i < evs.length; i++) {
        events.push({ k: stepN, type: evs[i], t: sh.flightT, levelT: tAfter, x: b.x, y: b.y, scored: sh.scored });
      }
      var hits = collectStars(geo, b);
      for (i = 0; i < hits.length; i++) {
        if (!geo.stars[hits[i]].got) { geo.stars[hits[i]].got = true; starsGot++; }
      }
      // 位置修正后（本步结束）：分别用本步时刻 tLevel 与下一步时钟 tAfter 度量（Tester 读 S.hoopT 为 tAfter）
      var penStep = measurePenetrations(geo, lay, b, tLevel, {});
      var penNext = measurePenetrations(geo, lay, b, tAfter, {});
      if (penStep.max > maxPenAll) { maxPenAll = penStep.max; maxPenAllAt = { k: stepN, t: tAfter, type: penStep.type, x: b.x, y: b.y }; }
      if (!sh.scored && penNext.max > maxPenPre) { maxPenPre = penNext.max; maxPenPreAt = { k: stepN, t: tAfter, type: penNext.type, x: b.x, y: b.y }; }
      steps.push({
        k: stepN, t: tAfter, x: b.x, y: b.y, vx: b.vx, vy: b.vy,
        wallXs: geo.walls.map(function (w) { return wallX(w, tLevel); }),
        hoopY: hoopY(geo, tLevel),
        events: evs,
        penAtStep: +penStep.max.toFixed(4), penAtStepType: penStep.type,
        penAtNext: +penNext.max.toFixed(4), penAtNextType: penNext.type,
        scored: sh.scored
      });
      // 帧聚合（默认 4 个物理步 = 1/60s）
      accFrame += h;
      var isLast = stepN === maxSteps - 1;
      if (accFrame + 1e-9 >= frameDt || isLast) {
        accFrame = 0;
        var fPen = measurePenetrations(geo, lay, b, tAfter, {});
        if (!sh.scored && fPen.max > maxFramePen) { maxFramePen = fPen.max; maxFramePenAt = { k: stepN, t: tAfter, type: fPen.type, x: b.x, y: b.y }; }
        frames.push({ t: sh.flightT, x: b.x, y: b.y, vx: b.vx, vy: b.vy, scored: sh.scored, pen: +fPen.max.toFixed(4), penType: fPen.type });
      }
      if (sh.scored && sh.tScore !== null && sh.flightT - sh.tScore > stopDelay) break;
      if (b.y + BALL_R >= lay.floorY - 1.5 && Math.abs(b.vy) < 40 && Math.abs(b.vx) < 46) {
        rest = true;
        if (sh.flightT > 0.8) break;
      }
    }
    // 帧间位移/速度比（Tester PHY-11 jumpRatio 口径）
    var maxJumpRatio = 0, maxJumpAt = null;
    for (i = 1; i < frames.length; i++) {
      var fa = frames[i - 1], fb = frames[i];
      var dtF = fb.t - fa.t;
      if (dtF <= 0) continue;
      var d = Math.hypot(fb.x - fa.x, fb.y - fa.y);
      var vmax = Math.max(Math.hypot(fa.vx, fa.vy), Math.hypot(fb.vx, fb.vy));
      var ratio = d / Math.max(1, vmax * dtF);
      if (ratio > maxJumpRatio) { maxJumpRatio = ratio; maxJumpAt = { from: i - 1, to: i, t: fb.t, d: d }; }
    }
    return {
      geo: geo, layout: lay, startTime: startTime,
      steps: steps, frames: frames, events: events,
      maxPenAll: maxPenAll, maxPenAllAt: maxPenAllAt,
      maxPenBeforeScore: maxPenPre, maxPenBeforeScoreAt: maxPenPreAt,
      maxFramePen: maxFramePen, maxFramePenAt: maxFramePenAt,
      maxJumpRatio: maxJumpRatio, maxJumpAt: maxJumpAt,
      scored: sh.scored, tScore: sh.tScore, flightT: sh.flightT,
      starsGot: starsGot, totalStars: geo.stars.length, allStars: starsGot === geo.stars.length,
      touchedRim: sh.rimCount, touchedBoard: sh.boardCount, hitWall: sh.wallCount, hitBlock: sh.blockCount,
      finalX: b.x, finalY: b.y, rest: rest, ball: b, shot: sh
    };
  }

  // ---------------- 周期 / 时机扫描辅助 ----------------
  function lcmApprox(a, b) {
    var best = a * b;
    for (var k = 1; k <= 24; k++) {
      for (var l = 1; l <= 24; l++) {
        var ka = k * a, lb = l * b;
        if (Math.abs(ka - lb) < 0.03 && ka < best) best = Math.max(ka, lb);
      }
    }
    return best === a * b ? a * b : best;
  }

  function periodOf(level) {
    if (typeof level === 'number') level = LEVELS[clamp(level | 0, 0, LEVELS.length - 1)];
    var periods = [];
    if (level.move && level.move.speed) periods.push(2 * Math.PI / level.move.speed);
    var ws = level.walls || [];
    for (var i = 0; i < ws.length; i++) {
      if (ws[i].move && ws[i].move.speed) periods.push(2 * Math.PI / ws[i].move.speed);
    }
    if (!periods.length) return 0;
    var p = periods[0];
    for (var j = 1; j < periods.length; j++) p = lcmApprox(p, periods[j]);
    return p;
  }

  // 扫描松手时刻 ts ∈ [0, period)，统计 ok（进+全星+未撞墙/块）与 swish（ok 且未碰筐/板）
  // opts: {step, maxTime, startLayout}
  function scanTiming(levelIndex, layout, opts) {
    opts = opts || {};
    var idx = clamp(levelIndex | 0, 0, LEVELS.length - 1);
    var L = LEVELS[idx];
    var lay = normalizeLayout(layout);
    var period = periodOf(L) || 1;
    var stepT = opts.step || (period > 10 ? 0.025 : 0.02);
    var n = Math.ceil(period / stepT);
    var geo = buildGeometry(idx, lay);
    var sv = sweetVelocity(geo);
    var samples = [];
    var okCount = 0, swishCount = 0;
    for (var i = 0; i < n; i++) {
      var ts = i * stepT;
      var r = simulateShot(geo, lay, sv.vx, sv.vy, ts, { maxTime: opts.maxTime || 6 });
      var ok = r.scored && r.allStars && r.hitWall === 0 && r.hitBlock === 0;
      var sw = ok && r.touchedRim === 0 && r.touchedBoard === 0;
      if (ok) okCount++;
      if (sw) swishCount++;
      samples.push({
        ts: ts, ok: ok, swish: sw, scored: r.scored,
        allStars: r.allStars, starsGot: r.starsGot,
        hitWall: r.hitWall, hitBlock: r.hitBlock,
        touchedRim: r.touchedRim, touchedBoard: r.touchedBoard
      });
    }
    return {
      level: idx, id: L.id, period: period, step: stepT, count: n,
      samples: samples,
      okFrac: n ? okCount / n : 0,
      swishFrac: n ? swishCount / n : 0
    };
  }

  // 把布尔采样序列合并成窗口 [[a,b],...]（按 step 网格）
  function flagWindows(flags, stepT, period) {
    var wins = [];
    var start = -1;
    for (var i = 0; i < flags.length; i++) {
      if (flags[i] && start < 0) start = i;
      if (!flags[i] && start >= 0) {
        wins.push([+(start * stepT).toFixed(3), +((i - 1) * stepT).toFixed(3)]);
        start = -1;
      }
    }
    if (start >= 0) wins.push([+(start * stepT).toFixed(3), +((flags.length - 1) * stepT).toFixed(3)]);
    if (wins.length > 1 && wins[0][0] <= 0.021 && wins[wins.length - 1][1] >= period - stepT * 2) {
      wins[0] = [wins[wins.length - 1][0], wins[0][1]];
      wins.pop();
    }
    return wins;
  }

  // ---------------- 校验 ----------------
  var DEFAULT_VIEWPORTS = [[360, 640], [390, 844], [768, 1024], [1280, 720]];
  var EXPECTED_ROUTE_TOTALS = [13, 14, 13];
  var EXPECTED_CHAPTER_IDS = [
    ['1-1', '1-2', '1-3', '1-4', '1-5'],
    ['2-1', '2-2', '2-3', '2-4', '2-5'],
    ['3-1', '3-2', '3-3', '3-4', '3-5']
  ];

  function validateLevelData(i, L) {
    var issues = [];
    var idm = /^([1-3])-([1-5])$/.exec(L.id || '');
    if (!idm) issues.push('id format invalid: ' + L.id);
    else {
      if (Number(idm[1]) !== L.chapter) issues.push('id chapter mismatch: ' + L.id);
      var seq = Number(idm[2]);
      var expId = EXPECTED_CHAPTER_IDS[L.chapter - 1] && EXPECTED_CHAPTER_IDS[L.chapter - 1][seq - 1];
      if (expId !== L.id) issues.push('id not in expected order: ' + L.id);
      if (i !== (L.chapter - 1) * 5 + (seq - 1)) issues.push('array order mismatch for ' + L.id);
    }
    if (!L.chapterName || !L.chapterTheme || !L.title || !L.hint || !L.challenge) {
      issues.push('missing metadata (chapterName/chapterTheme/title/hint/challenge)');
    }
    if (L.chapter === 1 && (L.chapterName !== '数学课' || L.chapterTheme !== 'math')) issues.push('chapter 1 meta mismatch');
    if (L.chapter === 2 && (L.chapterName !== '美术课' || L.chapterTheme !== 'art')) issues.push('chapter 2 meta mismatch');
    if (L.chapter === 3 && (L.chapterName !== '自然课' || L.chapterTheme !== 'nature')) issues.push('chapter 3 meta mismatch');

    if (!(L.rimX >= 495 && L.rimX <= 520)) issues.push('rimX out of [495,520]: ' + L.rimX);
    if (!(L.lift >= 0 && L.lift <= 26)) issues.push('lift out of [0,26]: ' + L.lift);
    if (L.move) {
      if (!(L.move.ay >= 10 && L.move.ay <= 16)) issues.push('move.ay out of [10,16]: ' + L.move.ay);
      if (!(L.move.speed >= 1.0 && L.move.speed <= 1.5)) issues.push('move.speed out of [1.0,1.5]: ' + L.move.speed);
    }
    var walls = L.walls || [], blocks = L.blocks || [], fans = L.fans || [], stars = L.stars || [];
    if (walls.length > 2) issues.push('too many walls: ' + walls.length);
    if (blocks.length > 1) issues.push('too many blocks: ' + blocks.length);
    if (fans.length > 2) issues.push('too many fans: ' + fans.length);
    if (stars.length < 2 || stars.length > 3) issues.push('stars count out of [2,3]: ' + stars.length);

    for (var wi = 0; wi < walls.length; wi++) {
      var w = walls[wi];
      if (!(w.x >= 220 && w.x <= 420)) issues.push('wall' + wi + ' base x out of [220,420]: ' + w.x);
      if (!(w.w > 0)) issues.push('wall' + wi + ' width invalid');
      if (w.x - BALL_R < 190 - BALL_R) issues.push('wall' + wi + ' patrol left < 190');
      var gapW = w.clear === undefined ? 10 : w.clear;
      if (gapW < 8) issues.push('wall' + wi + ' clear < 8: ' + gapW);
      var amp = 0;
      if (w.move) {
        amp = w.move.ax || 0;
        if (!(amp > 0)) issues.push('wall' + wi + ' move.ax must be > 0');
        if (!(w.move.speed >= 1.0 && w.move.speed <= 1.5)) issues.push('wall' + wi + ' move.speed out of [1.0,1.5]: ' + w.move.speed);
        if (!(Math.abs(w.move.speed - 1.5) < 1e-9)) issues.push('wall' + wi + ' move.speed should be 1.5 per table: ' + w.move.speed);
        var ph = w.move.phase || 0;
        if (!(ph >= -1e-9 && ph < Math.PI * 2)) issues.push('wall' + wi + ' phase out of [0,2π): ' + ph);
      }
      if (w.x - amp < 190) issues.push('wall' + wi + ' patrol left < 190: ' + (w.x - amp));
      if (w.x + amp + w.w > L.rimX - 60) issues.push('wall' + wi + ' patrol right > rimX-60: ' + (w.x + amp + w.w));
    }
    for (var bi = 0; bi < blocks.length; bi++) {
      var b = blocks[bi];
      if (!(b.w > 0 && b.h > 0)) issues.push('block' + bi + ' size invalid');
      if (!(b.x >= 190)) issues.push('block' + bi + ' x < 190: ' + b.x);
      if (b.x + b.w > L.rimX - 60) issues.push('block' + bi + ' right edge > rimX-60: ' + (b.x + b.w));
      var gapB = b.clear === undefined ? 12 : b.clear;
      if (gapB < 8) issues.push('block' + bi + ' clear < 8: ' + gapB);
    }
    for (var fi = 0; fi < fans.length; fi++) {
      var f = fans[fi];
      if (!(f.w > 0)) issues.push('fan' + fi + ' width invalid');
      if (!(f.x > 0 && f.x + f.w <= L.rimX - 40)) issues.push('fan' + fi + ' x range invalid or > rimX-40: ' + f.x + '..' + (f.x + f.w));
      if (!(f.ax !== 0 && Math.abs(f.ax) >= 80 && Math.abs(f.ax) <= 220)) issues.push('fan' + fi + ' ax out of [80,220]: ' + f.ax);
      if (!(f.up > 0 && f.down > 0)) issues.push('fan' + fi + ' up/down invalid');
    }
    for (var si = 0; si < stars.length; si++) {
      var s = stars[si];
      if (!(s.t >= 0.20 && s.t <= 0.84)) issues.push('star' + si + ' t out of [0.20,0.84]: ' + s.t);
      if (!((s.dx || 0) >= -6 && (s.dx || 0) <= 6)) issues.push('star' + si + ' dx out of [-6,6]');
      if (!((s.dy || 0) >= -6 && (s.dy || 0) <= 6)) issues.push('star' + si + ' dy out of [-6,6]');
    }
    // 说明卡触发关检查
    var expTip = TIP_TRIGGER[L.id] || null;
    if ((L.tipKey || null) !== expTip) issues.push('tipKey mismatch: ' + L.tipKey);
    if (expTip && (!L.tip || L.tip.title !== TIPS[expTip].title || L.tip.text !== TIPS[expTip].text)) issues.push('tip content mismatch');
    if (L.routeTotal !== stars.length) issues.push('routeTotal mismatch');
    return issues;
  }

  function rectDist(ax, ay, aw, ah, bx, by, bw, bh) {
    var dx = Math.max(0, Math.max(bx - (ax + aw), ax - (bx + bw)));
    var dy = Math.max(0, Math.max(by - (ay + ah), ay - (by + bh)));
    return Math.sqrt(dx * dx + dy * dy);
  }

  function validateLevelGeometry(i, L, geo, layout) {
    var issues = [];
    var W = layout.W, floorY = layout.floorY;
    var arcYAtX = geo.arcYAtX;
    var wi, bi, si, fi;

    // 墙顶 / 方块顶不得压 HUD，且都在页面内
    for (wi = 0; wi < geo.walls.length; wi++) {
      var w = geo.walls[wi];
      if (!(w.h > 0 && w.y < floorY)) issues.push('wall' + wi + ' height invalid');
      if (w.y < 116) issues.push('wall' + wi + ' topY too high (HUD): ' + w.y.toFixed(1));
    }
    for (bi = 0; bi < geo.blocks.length; bi++) {
      var b = geo.blocks[bi];
      if (b.y < 116) issues.push('block' + bi + ' top too high (HUD): ' + b.y.toFixed(1));
      if (b.y + b.h > floorY) issues.push('block' + bi + ' below floor');
      if (b.bottomY > geo.rimBaseY + 1) issues.push('block' + bi + ' bottom not above rim: ' + b.bottomY.toFixed(1));
    }
    for (si = 0; si < geo.stars.length; si++) {
      var st = geo.stars[si];
      var tt = st.t * geo.T0;
      var ax = geo.ballX + geo.sweet.vx * tt;
      var ay = geo.ballY + geo.sweet.vy * tt + 0.5 * G * tt * tt;
      var off = Math.hypot(st.x - ax, st.y - ay);
      if (off > 6.05) issues.push('star' + si + ' off sweet arc by ' + off.toFixed(2));
      if (!(st.x > 24 && st.x < W - 24)) issues.push('star' + si + ' x out of page: ' + st.x.toFixed(1));
      if (!(st.x < geo.rimX + 6)) issues.push('star' + si + ' x beyond rim: ' + st.x.toFixed(1));
      if (!(st.y > 116 && st.y < floorY - 24)) issues.push('star' + si + ' y out of play area: ' + st.y.toFixed(1));
    }
    for (fi = 0; fi < geo.fans.length; fi++) {
      var f = geo.fans[fi];
      if (f.y < 116) issues.push('fan' + fi + ' top too high (HUD): ' + f.y.toFixed(1));
      if (f.y + f.h > floorY - 4) issues.push('fan' + fi + ' overlaps floor: bottom ' + (f.y + f.h).toFixed(1));
      if (!(f.x >= 0 && f.x + f.w <= W)) issues.push('fan' + fi + ' x out of page');
    }

    // 间距（含移动元素全周期采样）：墙-墙、墙-方块 ≥24；墙/方块-篮架不相交且 ≥8；球起点-墙/方块 ≥24
    var period = 0;
    var wallPeriods = [];
    for (wi = 0; wi < geo.walls.length; wi++) {
      if (geo.walls[wi].amp) wallPeriods.push(2 * Math.PI / geo.walls[wi].speed);
    }
    if (wallPeriods.length) period = wallPeriods[0];
    if (geo.move.ay) {
      var hp = 2 * Math.PI / geo.move.speed;
      period = period ? lcmApprox(period, hp) : hp;
    }
    var samples = period > 0 ? 24 : 1;
    var minWallWall = Infinity, minWallBlock = Infinity, minWallHoop = Infinity, minBlockHoop = Infinity;
    var minStartWall = Infinity, minStartBlock = Infinity;
    for (var si2 = 0; si2 < samples; si2++) {
      var t = period > 0 ? period * si2 / samples : 0;
      var rimY = hoopY(geo, t);
      var board = { x: geo.bbX, y: rimY - BOARD_H, w: POLE_W, h: BOARD_H + 8 };
      var rimL = geo.rimX - RIM_W / 2, rimR = geo.rimX + RIM_W / 2;
      var rects = [];
      for (wi = 0; wi < geo.walls.length; wi++) {
        var wl = geo.walls[wi];
        rects.push({ x: wallX(wl, t), y: wl.y, w: wl.w, h: wl.h });
      }
      for (wi = 0; wi < rects.length; wi++) {
        var r1 = rects[wi];
        for (var wj = wi + 1; wj < rects.length; wj++) {
          var r2 = rects[wj];
          var dd = rectDist(r1.x, r1.y, r1.w, r1.h, r2.x, r2.y, r2.w, r2.h);
          if (dd < minWallWall) minWallWall = dd;
        }
        for (bi = 0; bi < geo.blocks.length; bi++) {
          var bl = geo.blocks[bi];
          var db = rectDist(r1.x, r1.y, r1.w, r1.h, bl.x, bl.y, bl.w, bl.h);
          if (db < minWallBlock) minWallBlock = db;
          var ds = distPointRect(layout.ballX, layout.ballY, bl.x, bl.y, bl.w, bl.h) - BALL_R;
          if (ds < minStartBlock) minStartBlock = ds;
        }
        var dh = rectDist(r1.x, r1.y, r1.w, r1.h, board.x, board.y, board.w, board.h);
        var dRimL = distPointRect(rimL, rimY, r1.x, r1.y, r1.w, r1.h) - WIRE_R;
        var dRimR = distPointRect(rimR, rimY, r1.x, r1.y, r1.w, r1.h) - WIRE_R;
        var dhAll = Math.min(dh, dRimL, dRimR);
        if (dhAll < minWallHoop) minWallHoop = dhAll;
        var dsw = distPointRect(layout.ballX, layout.ballY, r1.x, r1.y, r1.w, r1.h) - BALL_R;
        if (dsw < minStartWall) minStartWall = dsw;
      }
      for (bi = 0; bi < geo.blocks.length; bi++) {
        var bl2 = geo.blocks[bi];
        var bh = Math.min(
          rectDist(bl2.x, bl2.y, bl2.w, bl2.h, board.x, board.y, board.w, board.h),
          distPointRect(rimL, rimY, bl2.x, bl2.y, bl2.w, bl2.h) - WIRE_R,
          distPointRect(rimR, rimY, bl2.x, bl2.y, bl2.w, bl2.h) - WIRE_R
        );
        if (bh < minBlockHoop) minBlockHoop = bh;
      }
    }
    if (minWallWall < 24 - 0.01) issues.push('wall-wall spacing < 24: ' + minWallWall.toFixed(1));
    if (minWallBlock < 24 - 0.01) issues.push('wall-block spacing < 24: ' + minWallBlock.toFixed(1));
    if (minWallHoop < 8 - 0.01) issues.push('wall-hoop spacing < 8: ' + minWallHoop.toFixed(1));
    if (minBlockHoop < 8 - 0.01) issues.push('block-hoop spacing < 8: ' + minBlockHoop.toFixed(1));
    if (minStartWall < 24 - 0.01) issues.push('ball-start-wall spacing < 24: ' + minStartWall.toFixed(1));
    if (minStartBlock < 24 - 0.01) issues.push('ball-start-block spacing < 24: ' + minStartBlock.toFixed(1));
    // 球起点不与篮架/风带冲突：球静止时不受风（风带 y 范围不应盖住球起点）
    for (fi = 0; fi < geo.fans.length; fi++) {
      var ff = geo.fans[fi];
      if (layout.ballX >= ff.x && layout.ballX <= ff.x + ff.w &&
          layout.ballY >= ff.y && layout.ballY <= ff.y + ff.h) {
        issues.push('fan' + fi + ' covers ball start point');
      }
    }
    return {
      issues: issues,
      spacing: {
        wallWall: minWallWall, wallBlock: minWallBlock, wallHoop: minWallHoop,
        blockHoop: minBlockHoop, startWall: minStartWall, startBlock: minStartBlock
      }
    };
  }

  // validateAll(levelIndex?, cssW?, cssH?, opts?)
  // - levelIndex: undefined/null → 全部 15 关；数字 → 单关；数组 → 子集
  // - cssW/cssH 都给出 → 只校验该视口；否则 4 个默认视口（360×640 / 390×844 / 768×1024 / 1280×720）
  // - opts: {viewports:[[w,h],...] 覆盖默认, withSafeWindow:false, safeWindowStep}
  function validateAll(levelIndex, cssW, cssH, opts) {
    opts = opts || {};
    var indices = [];
    if (Array.isArray(levelIndex)) {
      for (var a = 0; a < levelIndex.length; a++) indices.push(clamp(levelIndex[a] | 0, 0, LEVELS.length - 1));
    } else if (typeof levelIndex === 'number') {
      indices.push(clamp(levelIndex | 0, 0, LEVELS.length - 1));
    } else {
      for (var i0 = 0; i0 < LEVELS.length; i0++) indices.push(i0);
    }
    var vps;
    if (opts.viewports && opts.viewports.length) {
      vps = opts.viewports;
    } else if (typeof cssW === 'number' && typeof cssH === 'number') {
      vps = [[cssW, cssH]];
    } else {
      vps = DEFAULT_VIEWPORTS;
    }

    var entries = [];
    for (var k = 0; k < indices.length; k++) {
      var idx = indices[k];
      var L = LEVELS[idx];
      var issues = [];
      var dataIssues = validateLevelData(idx, L);
      for (var di = 0; di < dataIssues.length; di++) issues.push(dataIssues[di]);

      // 全局结构统计（只在第一关挂载，避免 15 份重复）
      if (idx === 0 && indices.length > 1) {
        var totalStars = 0;
        for (var gi = 0; gi < LEVELS.length; gi++) totalStars += LEVELS[gi].routeTotal;
        if (LEVELS.length !== 15) issues.push('LEVELS length !== 15: ' + LEVELS.length);
        if (totalStars !== 40) issues.push('total route stars !== 40: ' + totalStars);
        for (var ch = 0; ch < CHAPTERS.length; ch++) {
          if (CHAPTERS[ch].routeTotal !== EXPECTED_ROUTE_TOTALS[ch]) {
            issues.push('chapter ' + (ch + 1) + ' route total !== ' + EXPECTED_ROUTE_TOTALS[ch] + ': ' + CHAPTERS[ch].routeTotal);
          }
          if (CHAPTERS[ch].levelIndices.length !== 5) issues.push('chapter ' + (ch + 1) + ' level count !== 5');
        }
      }

      var perViewport = [];
      var primary = null;
      for (var v = 0; v < vps.length; v++) {
        var cw = vps[v][0], chh = vps[v][1];
        var label = cw + 'x' + chh;
        var layout = makeLayout(cw, chh);
        var geo = buildGeometry(idx, layout);
        var vIssues = [];
        var gv = validateLevelGeometry(idx, L, geo, layout);
        for (var vi = 0; vi < gv.issues.length; vi++) vIssues.push(gv.issues[vi]);

        var sv = sweetVelocity(geo);
        var res = simulateShot(geo, layout, sv.vx, sv.vy, 0, { maxTime: 6 });
        if (!res.scored) vIssues.push('sweet shot did not score (tScore=' + res.tScore + ')');
        if (!res.allStars) vIssues.push('sweet shot stars ' + res.starsGot + '/' + res.totalStars);
        if (res.hitWall > 0) vIssues.push('sweet shot hit wall x' + res.hitWall);
        if (res.hitBlock > 0) vIssues.push('sweet shot hit block x' + res.hitBlock);

        // 设计净空与实测净空
        var designWalls = [], designBlocks = [];
        for (var dw = 0; dw < L.walls.length; dw++) designWalls.push(L.walls[dw].clear === undefined ? 10 : L.walls[dw].clear);
        for (var db = 0; db < L.blocks.length; db++) designBlocks.push(L.blocks[db].clear === undefined ? 12 : L.blocks[db].clear);
        for (var gw = 0; gw < res.wallGaps.length; gw++) {
          if (res.wallGaps[gw] < 8 - 0.05) vIssues.push('wall' + gw + ' simulated clearance < 8: ' + res.wallGaps[gw].toFixed(2));
        }
        for (var gb = 0; gb < res.blockGaps.length; gb++) {
          if (res.blockGaps[gb] < 8 - 0.05) vIssues.push('block' + gb + ' simulated clearance < 8: ' + res.blockGaps[gb].toFixed(2));
        }

        var sweetInfo = {
          theta: geo.sweetTheta,
          thetaDeg: geo.sweetTheta * 180 / Math.PI,
          v0: geo.sweetV0,
          SF: geo.SF,
          T0: geo.T0,
          pullLen: SWEET_PULL_LEN,
          pullPct: SWEET_PULL_PCT,
          vx: geo.sweetVx,
          vy: geo.sweetVy,
          wind: geo.sweet.wind,
          fanAx: geo.fans.map(function (f) { return f.ax; }),
          starCount: L.stars.length
        };
        var clearance = {
          design: { walls: designWalls, blocks: designBlocks },
          simulated: { walls: res.wallGaps.slice(), blocks: res.blockGaps.slice() },
          walls: res.wallGaps.slice(),
          blocks: res.blockGaps.slice(),
          min: Math.min.apply(null, [Infinity].concat(res.wallGaps, res.blockGaps))
        };
        var summary = {
          scored: res.scored, tScore: res.tScore, starsGot: res.starsGot, totalStars: res.totalStars,
          allStars: res.allStars, touchedRim: res.touchedRim, touchedBoard: res.touchedBoard,
          hitWall: res.hitWall, hitBlock: res.hitBlock, fanTime: res.fanTime, flightT: res.flightT
        };
        for (var iv = 0; iv < vIssues.length; iv++) issues.push('[' + label + '] ' + vIssues[iv]);
        var vpEntry = {
          viewport: label, cssW: cw, cssH: chh, H: layout.H, mode: layout.mode,
          ok: vIssues.length === 0,
          issues: vIssues,
          sweet: sweetInfo,
          clearance: clearance,
          spacing: gv.spacing,
          result: summary
        };
        perViewport.push(vpEntry);
        if (!primary) primary = vpEntry;
      }

      var entry = {
        level: idx,
        id: L.id,
        title: L.title,
        chapter: L.chapter,
        chapterName: L.chapterName,
        routeTotal: L.routeTotal,
        ok: issues.length === 0,
        issues: issues,
        sweet: primary.sweet,
        clearance: primary.clearance,
        perViewport: perViewport
      };
      if (opts.withSafeWindow && periodOf(L) > 0) {
        // 按当前（第一个）视口 H=1000 口径统计（debug 慎用，较慢）
        var swLayout = layoutFromHeight(1000);
        var scan = scanTiming(idx, swLayout, { step: opts.safeWindowStep });
        entry.safeWindow = {
          period: scan.period, step: scan.step,
          okFrac: scan.okFrac, swishFrac: scan.swishFrac,
          okWindows: flagWindows(scan.samples.map(function (s) { return s.ok; }), scan.step, scan.period),
          swishWindows: flagWindows(scan.samples.map(function (s) { return s.swish; }), scan.step, scan.period),
          H: 1000
        };
      }
      entries.push(entry);
    }
    return entries;
  }

  // ---------------- 导出 ----------------
  var C = {
    // 常量
    G: G, BALL_R: BALL_R, WIRE_R: WIRE_R, RIM_W: RIM_W, BOARD_H: BOARD_H, POLE_W: POLE_W,
    NET_LEN: NET_LEN, MAX_PULL: MAX_PULL, FLOOR_H: FLOOR_H,
    E_RIM: E_RIM, E_BOARD: E_BOARD, E_BLOCK: E_BLOCK, E_GROUND: E_GROUND,
    TAN_FRICTION: TAN_FRICTION, STAGE_W: STAGE_W, CANCEL_PULL: CANCEL_PULL, FIXED: FIXED,
    SWEET_PULL_PCT: SWEET_PULL_PCT, SWEET_PULL_LEN: SWEET_PULL_LEN, STAR_R: STAR_R,
    LAYOUT_RATIO: LAYOUT_RATIO, DEFAULT_VIEWPORTS: DEFAULT_VIEWPORTS,
    // 数据与派生元数据
    LEVELS: LEVELS, CHAPTERS: CHAPTERS, TIPS: TIPS, TIP_TRIGGER: TIP_TRIGGER,
    // 工具
    clamp: clamp, makeLayout: makeLayout, layoutFromHeight: layoutFromHeight,
    buildGeometry: buildGeometry, hoopY: hoopY, wallX: wallX,
    sweetDuration: sweetDuration, sweetVelocity: sweetVelocity,
    predictPath: predictPath, createBall: createBall, createShotState: createShotState,
    step: step, collectStars: collectStars, simulateShot: simulateShot,
    measurePenetrations: measurePenetrations, replayShot: replayShot,
    collideCapAt: collideCapAt, capHitsCircle: capHitsCircle,
    collideRect: collideRect, collideRectAt: collideRectAt, circleRect: circleRect,
    distPointRect: distPointRect, rectDist: rectDist,
    periodOf: periodOf, lcmApprox: lcmApprox, scanTiming: scanTiming, flagWindows: flagWindows,
    validateAll: validateAll
  };

  root.HOOPS_CORE = C;
  if (typeof module !== 'undefined' && module.exports) module.exports = C;
})(typeof globalThis !== 'undefined' ? globalThis : this);
