// assets-defs.js — 所有导出素材的定义（id -> 逻辑尺寸 + 绘制函数）
// 依赖 artlib.js。生成时 2x 渲染导出透明底 PNG。

// ---------- 贴纸 / 涂鸦 ----------
function stickerPaperplane(c) {
  // 虚线航线（先画，在飞机下面）
  var tr = cCurve(5, 66, 0, 51, 12, 58, 15, 45, 14)
    .concat(cCurve(15, 45, 18, 36, 26, 60, 34, 55, 14).slice(1));
  c.save();
  c.strokeStyle = 'rgba(43,39,36,0.5)'; c.lineWidth = 2.4; c.lineCap = 'round'; c.setLineDash([1.2, 7]);
  c.beginPath(); c.moveTo(tr[0][0], tr[0][1]);
  for (var i = 1; i < tr.length; i++) c.lineTo(tr[i][0], tr[i][1]);
  c.stroke();
  c.restore();
  // 纸飞机（本地坐标，缩到 0.88 留出边距）
  c.save();
  c.translate(34.5, 35); c.rotate(-0.48); c.scale(0.88, 0.88);
  // 下折面
  c.beginPath(); c.moveTo(24, -18); c.lineTo(-2, 7); c.lineTo(-8, 21); c.lineTo(-5, 8); c.closePath();
  c.fillStyle = '#B4CEE4'; c.fill();
  // 主翼
  c.beginPath(); c.moveTo(24, -18); c.lineTo(-22, 2); c.lineTo(-2, 7); c.closePath();
  c.fillStyle = '#FFFDF6'; c.fill();
  // 侧翼
  c.beginPath(); c.moveTo(24, -18); c.lineTo(-2, 7); c.lineTo(-8, 21); c.closePath();
  c.fillStyle = '#D3E3F0'; c.fill();
  // 蓝色排线（侧翼）
  c.save();
  c.beginPath(); c.moveTo(24, -18); c.lineTo(-2, 7); c.lineTo(-8, 21); c.closePath(); c.clip();
  c.strokeStyle = 'rgba(77,143,196,0.6)'; c.lineWidth = 1.8; c.lineCap = 'round';
  for (var k = 0; k < 3; k++) {
    c.beginPath(); c.moveTo(-3 + k * 3.6, 19); c.lineTo(6 + k * 3.6, 4); c.stroke();
  }
  c.restore();
  // 墨线
  sketchPoly(c, [[24, -18], [-22, 2], [-2, 7]], 811, {amp: 0.45, passes: 2, width: 2.8, color: PAL.ink, closed: true, stepsPerSeg: 2});
  sketchPoly(c, [[24, -18], [-2, 7], [-8, 21], [-5, 8]], 812, {amp: 0.45, passes: 2, width: 2.8, color: PAL.ink, closed: true, stepsPerSeg: 2});
  sketchLine(c, 22, -16, -2, 6, 813, {amp: 0.4, passes: 1, width: 1.8, color: 'rgba(43,39,36,0.5)'});
  // 白色高光
  c.strokeStyle = 'rgba(255,255,255,0.88)'; c.lineWidth = 2.2; c.lineCap = 'round';
  c.beginPath(); c.moveTo(16, -12); c.lineTo(-12, -1); c.stroke();
  c.restore();
}

function stickerSweatdrop(c) {
  sweatDrop(c, 21.5, 27.5, 1.5, 821);
  // 旁边一颗小汗珠
  c.save();
  c.fillStyle = 'rgba(143,199,232,0.92)';
  c.beginPath(); c.arc(41, 13, 3.4, 0, PI2); c.fill();
  sketchEllipse(c, 41, 13, 3.4, 3.4, 823, {amp: 0.28, passes: 2, width: 1.9, color: PAL.ink, steps: 14});
  c.fillStyle = 'rgba(255,255,255,0.9)'; c.beginPath(); c.arc(40, 11.8, 1.0, 0, PI2); c.fill();
  c.restore();
}

function stickerPencilShavings(c) {
  // 尺寸 80 x 60：卷笔刀削下的铅笔屑 + 一小截铅笔头 + 碎屑
  var seed = 840;
  function curl(cx, cy, r, a0, a1, wOut, wIn, colOuter, colInner) {
    c.save();
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.strokeStyle = PAL.ink; c.lineWidth = wOut + 4.6;
    c.beginPath(); c.arc(cx, cy, r, a0, a1); c.stroke();
    c.strokeStyle = colOuter; c.lineWidth = wOut;
    c.beginPath(); c.arc(cx, cy, r, a0, a1); c.stroke();
    c.strokeStyle = colInner; c.lineWidth = wIn;
    c.beginPath(); c.arc(cx, cy, r + (wOut - wIn) * 0.22, a0 + 0.08, a1 - 0.06); c.stroke();
    c.restore();
  }
  // 三瓣卷曲木屑（外黄漆、内浅木色）
  curl(23, 36, 13.5, -2.75, -0.55, 7.6, 2.2, PAL.gold, '#EBCB9C');
  curl(27, 34, 9.0, -1.15, 1.65, 7.0, 2.0, '#F2C64B', '#EBCB9C');
  curl(25, 38, 4.6, 0.35, 3.35, 5.8, 1.8, PAL.gold, '#EBCB9C');
  // 内部木纹短线
  c.strokeStyle = 'rgba(138,90,43,0.55)'; c.lineWidth = 1.6; c.lineCap = 'round';
  c.beginPath(); c.arc(26, 34, 6.2, -0.8, 1.1); c.stroke();
  // 铅笔头
  c.save();
  c.translate(56, 19); c.rotate(-0.22);
  // 笔杆（六边形黄）
  c.beginPath(); c.moveTo(-14, -5); c.lineTo(10, -5); c.lineTo(10, 5); c.lineTo(-14, 5); c.closePath();
  c.fillStyle = '#F2C64B'; c.fill();
  c.fillStyle = 'rgba(255,240,190,0.75)'; c.fillRect(-14, -3.4, 24, 2.2);
  c.fillStyle = 'rgba(184,120,20,0.35)'; c.fillRect(-14, 2.6, 24, 2.2);
  // 削出的木头锥
  c.beginPath(); c.moveTo(10, -5); c.lineTo(22, 0); c.lineTo(10, 5); c.closePath();
  c.fillStyle = '#EBCB9C'; c.fill();
  // 笔芯尖
  c.beginPath(); c.moveTo(17.5, -2.1); c.lineTo(22, 0); c.lineTo(17.5, 2.1); c.closePath();
  c.fillStyle = PAL.ink; c.fill();
  sketchPoly(c, [[-14, -5], [10, -5], [10, 5], [-14, 5]], seed + 1, {amp: 0.45, passes: 2, width: 2.4, color: PAL.ink, closed: true, stepsPerSeg: 2});
  sketchPoly(c, [[10, -5], [22, 0], [10, 5]], seed + 2, {amp: 0.4, passes: 2, width: 2.3, color: PAL.ink, closed: true, stepsPerSeg: 2});
  c.restore();
  // 碎屑点
  c.fillStyle = '#D99A1F';
  c.beginPath(); c.arc(47, 46, 2.6, 0, PI2); c.arc(61, 37, 2.0, 0, PI2); c.fill();
  c.fillStyle = PAL.red;
  c.beginPath(); c.arc(66, 47, 2.4, 0, PI2); c.fill();
  c.fillStyle = 'rgba(43,39,36,0.6)';
  c.beginPath(); c.arc(38, 51, 1.8, 0, PI2); c.arc(56, 53, 1.4, 0, PI2); c.fill();
}

function stickerTape(c) {
  tapeStrip(c, 50, 17, 86, 22, -0.03, 861);
}

function stickerSparkle(c) {
  sparkle(c, 23, 31, 16, PAL.goldLight, PAL.ink, 2.4, 0.12);
  c.save();
  c.fillStyle = 'rgba(255,255,255,0.9)';
  c.beginPath(); c.arc(19, 26, 2.0, 0, PI2); c.fill();
  c.restore();
  sparkle(c, 44, 14, 6.8, PAL.gold, PAL.ink, 1.9, -0.12);
  c.save();
  c.strokeStyle = PAL.goldShadow; c.lineWidth = 2.2; c.lineCap = 'round';
  c.beginPath(); c.moveTo(8, 47); c.lineTo(14, 47); c.moveTo(11, 44); c.lineTo(11, 50); c.stroke();
  c.restore();
}

// ---------- 彩带粒子图集（4 列 x 2 行，每格 28x28 逻辑 px） ----------
function confettiSheet(c) {
  function ribbonRed(c, x, y, seed) {
    var pts = cCurve(x + 5, y + 9, x + 8, y + 1, x + 12, y + 18, x + 16, y + 11, 8)
      .concat(cCurve(x + 16, y + 11, x + 19, y + 5, x + 21, y + 13, x + 24, y + 8, 6).slice(1));
    sketchPoly(c, pts, seed, {amp: 0.35, passes: 2, width: 6.8, color: PAL.ink, stepsPerSeg: 1});
    sketchPoly(c, pts, seed, {amp: 0.35, passes: 1, width: 3.8, color: PAL.red, stepsPerSeg: 1});
    c.save();
    c.strokeStyle = 'rgba(255,220,200,0.8)'; c.lineWidth = 1.4; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x + 7, y + 6); c.lineTo(x + 12, y + 9); c.stroke();
    c.restore();
  }
  function scrapYellow(c, x, y, seed) {
    c.save(); c.translate(x + 14, y + 14.5); c.rotate(-0.42);
    c.fillStyle = PAL.gold; c.fillRect(-7, -4, 14, 8);
    c.strokeStyle = 'rgba(255,246,200,0.9)'; c.lineWidth = 2; c.lineCap = 'round';
    c.beginPath(); c.moveTo(-5, -2.2); c.lineTo(3, -2.2); c.stroke();
    sketchPoly(c, [[-7, -4], [7, -4], [7, 4], [-7, 4]], seed, {amp: 0.45, passes: 2, width: 2.4, color: PAL.ink, closed: true, stepsPerSeg: 2});
    c.restore();
  }
  function dashGreen(c, x, y, seed) {
    c.save(); c.translate(x + 14, y + 14.5); c.rotate(-0.42);
    c.strokeStyle = PAL.ink; c.lineWidth = 7.8; c.lineCap = 'round';
    c.beginPath(); c.moveTo(-6.6, 0); c.lineTo(6.6, 0); c.stroke();
    c.strokeStyle = PAL.green; c.lineWidth = 4.2;
    c.beginPath(); c.moveTo(-6.6, 0); c.lineTo(6.6, 0); c.stroke();
    c.strokeStyle = 'rgba(255,255,255,0.55)'; c.lineWidth = 1.4;
    c.beginPath(); c.moveTo(-4.6, -1.4); c.lineTo(3, -1.4); c.stroke();
    c.restore();
  }
  function curlBlue(c, x, y, seed) {
    var pts = [];
    for (var i = 0; i <= 20; i++) {
      var t = i / 20, a = -1.3 + t * 8.2, r = 2.6 + 7.4 * Math.min(1, t * 1.55);
      pts.push([x + 14 + Math.cos(a) * r * 1.02, y + 14 + Math.sin(a) * r * 0.86]);
    }
    sketchPoly(c, pts, seed, {amp: 0.3, passes: 2, width: 5.8, color: PAL.ink, stepsPerSeg: 1});
    sketchPoly(c, pts, seed, {amp: 0.3, passes: 1, width: 2.9, color: PAL.blue, stepsPerSeg: 1});
  }
  function dotOrange(c, x, y, seed) {
    c.save(); c.translate(x + 14, y + 14);
    c.beginPath(); c.arc(0, 0, 5.6, 0, PI2);
    var g = c.createRadialGradient(-2, -2, 0.5, 0, 0, 6.2);
    g.addColorStop(0, '#FFC680'); g.addColorStop(0.6, '#F09A3E'); g.addColorStop(1, '#D07A2A');
    c.fillStyle = g; c.fill();
    sketchEllipse(c, 0, 0, 5.6, 5.6, seed, {amp: 0.4, passes: 2, width: 2.4, color: PAL.ink, steps: 12});
    c.strokeStyle = 'rgba(255,255,255,0.88)'; c.lineWidth = 1.8; c.lineCap = 'round';
    c.beginPath(); c.arc(0, 0, 3.0, 3.35, 4.1); c.stroke();
    c.restore();
  }
  function starRed(c, x, y, seed) {
    c.save(); c.translate(x + 14, y + 14.5); c.rotate(-0.25);
    starPath(c, 0, 0, 8.4, 3.7, -Math.PI / 2);
    var g = c.createLinearGradient(-6, -8, 6, 8);
    g.addColorStop(0, '#F58A66'); g.addColorStop(1, PAL.red);
    c.fillStyle = g; c.fill();
    sketchPoly(c, starPts(0, 0, 8.4, 3.7, -Math.PI / 2), seed, {amp: 0.4, passes: 2, width: 2.2, color: PAL.ink, closed: true, stepsPerSeg: 2});
    c.strokeStyle = 'rgba(255,240,225,0.9)'; c.lineWidth = 1.6; c.lineCap = 'round';
    c.beginPath(); c.moveTo(-2.6, -2.4); c.lineTo(-0.6, -4.4); c.stroke();
    c.restore();
  }
  function scrapPaper(c, x, y, seed) {
    c.save(); c.translate(x + 14, y + 14.5); c.rotate(0.32);
    c.fillStyle = PAL.paperWarm; c.fillRect(-7.5, -5.5, 15, 11);
    c.strokeStyle = 'rgba(150,180,215,0.85)'; c.lineWidth = 1.5; c.lineCap = 'round';
    c.beginPath(); c.moveTo(-5.4, -1.8); c.lineTo(5.4, -1.8); c.moveTo(-5.4, 1.8); c.lineTo(3.6, 1.8); c.stroke();
    sketchPoly(c, [[-7.5, -5.5], [7.5, -5.5], [7.5, 5.5], [-7.5, 5.5]], seed, {amp: 0.4, passes: 2, width: 2.2, color: PAL.ink, closed: true, stepsPerSeg: 2});
    c.restore();
  }
  function sparkleGold(c, x, y, seed) {
    sparkle(c, x + 14, y + 14, 9.8, PAL.goldLight, PAL.ink, 2.2, 0.18);
    c.save();
    c.fillStyle = 'rgba(255,255,255,0.92)';
    c.beginPath(); c.arc(x + 12, y + 11.4, 1.5, 0, PI2); c.fill();
    c.restore();
  }
  var fns = [ribbonRed, scrapYellow, dashGreen, curlBlue, dotOrange, starRed, scrapPaper, sparkleGold];
  for (var i = 0; i < 8; i++) {
    var col = i % 4, row = Math.floor(i / 4);
    fns[i](c, col * 28, row * 28, 900 + i * 13);
  }
}

// ---------- 素材表 ----------
var ASSETS = {
  char_idle: { w: 120, h: 120, draw: function (c) { c.save(); charIdle(c); c.restore(); } },
  char_draw: { w: 120, h: 120, draw: function (c) { c.save(); charDraw(c); c.restore(); } },
  char_celebrate: { w: 120, h: 120, draw: function (c) { c.save(); charCelebrate(c); c.restore(); } },
  char_sad: { w: 120, h: 120, draw: function (c) { c.save(); charSad(c); c.restore(); } },

  ball: { w: 72, h: 72, draw: function (c) { ballSprite(c, 36, 36, 24, 500); } },

  star_gold: { w: 64, h: 64, draw: function (c) { starSprite(c, 32, 32, 19.5, 8.4, 'gold', 601); } },
  star_silver: { w: 64, h: 64, draw: function (c) { starSprite(c, 32, 32, 19.5, 8.4, 'silver', 621); } },
  star_hollow: { w: 64, h: 64, draw: function (c) { starSprite(c, 32, 32, 19.5, 8.4, 'hollow', 641); } },

  confetti_sheet: { w: 112, h: 56, draw: function (c) { confettiSheet(c); } },

  hud_restart: { w: 60, h: 60, draw: function (c) { hudBase(c, 601); iconRestart(c, 30, 30.5, PAL.ink, 3.0); } },
  hud_sound: { w: 60, h: 60, draw: function (c) { hudBase(c, 611); iconSound(c, 28.5, 30, true); } },
  hud_sound_off: { w: 60, h: 60, draw: function (c) { hudBase(c, 621); iconSound(c, 28.5, 30, false); } },
  hud_formula: { w: 60, h: 60, draw: function (c) { hudBase(c, 631); iconFormula(c, 30, 30, false); } },
  hud_formula_on: { w: 60, h: 60, draw: function (c) { hudBase(c, 641); iconFormula(c, 30, 30, true); } },
  hud_levels: { w: 60, h: 60, draw: function (c) { hudBase(c, 651); iconLevels(c, 30, 30); } },

  star_progress: { w: 44, h: 44, draw: function (c) { starSprite(c, 22, 22, 13.4, 5.8, 'gold', 671); } },

  logo_title: { w: 380, h: 170, draw: function (c) { logoTitle(c); } },

  sticker_paperplane: { w: 72, h: 72, draw: function (c) { stickerPaperplane(c); } },
  sticker_sweatdrop: { w: 48, h: 48, draw: function (c) { stickerSweatdrop(c); } },
  sticker_pencilshavings: { w: 80, h: 60, draw: function (c) { stickerPencilShavings(c); } },
  sticker_tape: { w: 100, h: 34, draw: function (c) { stickerTape(c); } },
  sticker_sparkle: { w: 56, h: 56, draw: function (c) { stickerSparkle(c); } }
};
