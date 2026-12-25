// artlib.js — 手绘投篮·笔记本大作战 美术素材公共绘制库
// 所有素材都是矢量 Canvas 2D 绘制，坐标单位为「逻辑 px」（页面 600 宽坐标系）。
// 生成时以 2x 分辨率渲染，导出透明底 PNG。
// 与本目录 ART_GUIDE_CHAR.md 中的调色板 / 线宽层级 / 抖动参数保持一致。

var PI2 = Math.PI * 2;

var PAL = {
  ink: '#2B2724',
  inkSoft: '#6F6862',
  paper: '#FDFAF1',
  paperWarm: '#FFFDF6',
  paperShade: '#F1EADB',
  desk: '#E6DCC6',

  orangeHi: '#FFC078',
  orangeLight: '#F8B25C',
  orange: '#F09A3E',
  orangeMid: '#E58C34',
  orangeShadow: '#CC7222',
  orangeDeep: '#B85F18',
  orangeLine: '#7C3B12',

  red: '#E0532F',
  redDeep: '#C2452A',
  redWarm: '#D94F30',
  redLight: '#F58A66',

  goldHighlight: '#FFF0A6',
  goldLight: '#FFE27A',
  gold: '#F6C33C',
  goldShadow: '#D99A1F',
  goldDeep: '#C9840F',

  silverLight: '#F7FAFD',
  silver: '#DDE3EA',
  silverShadow: '#AAB4C2',
  silverLine: '#6F7B8C',

  green: '#6AA85A',
  greenDeep: '#3F7A46',
  greenLight: '#A9D68F',
  leaf: '#8CC47A',
  leafDeep: '#5E9E52',

  blue: '#4D8FC4',
  blueDeep: '#356FA6',
  blueLight: '#9CC4E6',
  blueLine: '#4A7FC0',

  tape: '#F0CF7C',
  sweat: '#8FC7E8',
  sweatLight: '#D9F0FA',
  sweatDeep: '#63A9D4',
  white: '#FFFFFF'
};

function hash(n) {
  var x = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}
function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
function lerp(a, b, t) { return a + (b - a) * t; }

// 二次贝塞尔采样成折线点列
function qCurve(x1, y1, cx, cy, x2, y2, n) {
  n = n || 10;
  var pts = [];
  for (var i = 0; i <= n; i++) {
    var t = i / n, u = 1 - t;
    pts.push([u * u * x1 + 2 * u * t * cx + t * t * x2, u * u * y1 + 2 * u * t * cy + t * t * y2]);
  }
  return pts;
}
// 三次贝塞尔采样
function cCurve(x1, y1, c1x, c1y, c2x, c2y, x2, y2, n) {
  n = n || 14;
  var pts = [];
  for (var i = 0; i <= n; i++) {
    var t = i / n, u = 1 - t;
    pts.push([
      u * u * u * x1 + 3 * u * u * t * c1x + 3 * u * t * t * c2x + t * t * t * x2,
      u * u * u * y1 + 3 * u * u * t * c1y + 3 * u * t * t * c2y + t * t * t * y2
    ]);
  }
  return pts;
}

// 手绘抖动直线（与游戏内 sketchLine 同款，多两遍描边）
function sketchLine(c, x1, y1, x2, y2, seed, opt) {
  opt = opt || {};
  var amp = opt.amp === undefined ? 1.0 : opt.amp;
  var passes = opt.passes === undefined ? 2 : opt.passes;
  var width = opt.width || 3;
  var color = opt.color || PAL.ink;
  var alpha = opt.alpha === undefined ? 1 : opt.alpha;
  var dx = x2 - x1, dy = y2 - y1;
  var len = Math.hypot(dx, dy) || 1;
  var nx = -dy / len, ny = dx / len;
  var segs = Math.max(2, Math.round(len / 24));
  c.save();
  c.strokeStyle = color; c.lineWidth = width; c.lineCap = opt.cap || 'round'; c.lineJoin = 'round';
  if (alpha < 1) c.globalAlpha *= alpha;
  for (var p = 0; p < passes; p++) {
    c.beginPath();
    var pOff = p === 0 ? 0 : (hash(seed * 1.7 + p * 53.3) - 0.5) * 2.2;
    for (var i = 0; i <= segs; i++) {
      var t = i / segs;
      var edge = (i === 0 || i === segs) ? 0.25 : 1;
      var w = (hash(seed + i * 17.3 + p * 101.9) - 0.5) * 2 * amp * edge;
      var x = x1 + dx * t + nx * (w + pOff);
      var y = y1 + dy * t + ny * (w + pOff);
      if (i === 0) c.moveTo(x, y); else c.lineTo(x, y);
    }
    c.stroke();
  }
  c.restore();
}

// 手绘抖动折线（可闭合）
function sketchPoly(c, pts, seed, opt) {
  opt = opt || {};
  var amp = opt.amp === undefined ? 0.9 : opt.amp;
  var passes = opt.passes === undefined ? 2 : opt.passes;
  var width = opt.width || 3;
  var color = opt.color || PAL.ink;
  var alpha = opt.alpha === undefined ? 1 : opt.alpha;
  var closed = !!opt.closed;
  var sps = opt.stepsPerSeg || 4;
  var n = pts.length;
  c.save();
  c.strokeStyle = color; c.lineWidth = width; c.lineCap = opt.cap || 'round'; c.lineJoin = 'round';
  if (alpha < 1) c.globalAlpha *= alpha;
  for (var p = 0; p < passes; p++) {
    c.beginPath();
    var pOff = p === 0 ? 0 : (hash(seed + p * 3.7) - 0.5) * 2.0;
    var total = closed ? n * sps : (n - 1) * sps;
    for (var i = 0; i <= total; i++) {
      var si = Math.floor(i / sps), st = i / sps - si;
      var a = pts[si % n];
      var b = pts[closed ? (si + 1) % n : Math.min(si + 1, n - 1)];
      var dx = b[0] - a[0], dy = b[1] - a[1];
      var len = Math.hypot(dx, dy) || 1;
      var nx = -dy / len, ny = dx / len;
      var edge = (!closed && (i === 0 || i === total)) ? 0.25 : 1;
      var w = (hash(seed + i * 7.3 + p * 41.7) - 0.5) * 2 * amp * edge + pOff;
      var x = a[0] + dx * st + nx * w;
      var y = a[1] + dy * st + ny * w;
      if (i === 0) c.moveTo(x, y); else c.lineTo(x, y);
    }
    if (closed) c.closePath();
    c.stroke();
  }
  c.restore();
}

// 手绘椭圆 / 圆弧（fill 可选）
function sketchEllipse(c, cx, cy, rx, ry, seed, opt) {
  opt = opt || {};
  var amp = opt.amp === undefined ? 0.9 : opt.amp;
  var passes = opt.passes === undefined ? 2 : opt.passes;
  var width = opt.width || 3;
  var color = opt.color || PAL.ink;
  var alpha = opt.alpha === undefined ? 1 : opt.alpha;
  var a0 = opt.a0 === undefined ? -0.55 : opt.a0;
  var closed = opt.a1 === undefined;
  var a1 = closed ? a0 + PI2 + (opt.tail === undefined ? 0.4 : opt.tail) : opt.a1;
  var steps = opt.steps || Math.max(8, Math.round(Math.abs(a1 - a0) / PI2 * 26));
  var rot = opt.rot || 0;
  var base = Math.max(1, Math.max(rx, ry));
  c.save();
  if (opt.fill) {
    c.beginPath(); c.ellipse(cx, cy, rx, ry, rot, 0, PI2); c.fillStyle = opt.fill; c.fill();
  }
  c.strokeStyle = color; c.lineWidth = width; c.lineCap = opt.cap || 'round'; c.lineJoin = 'round';
  if (alpha < 1) c.globalAlpha *= alpha;
  if (width > 0) {
    for (var p = 0; p < passes; p++) {
      var off = p === 0 ? 0 : (hash(seed + p * 7.1) - 0.5) * 2.2;
      c.beginPath();
      for (var i = 0; i <= steps; i++) {
        var a = a0 + (i / steps) * (a1 - a0) + rot;
        var k = (i === 0 || i === steps) && !closed ? 0.3 : 1;
        var rr = (hash(seed + i * 13.7 + p * 57.3) - 0.5) * 2 * amp * k / base;
        var x = cx + Math.cos(a) * (rx + off) * (1 + rr);
        var y = cy + Math.sin(a) * (ry + off) * (1 + rr);
        if (i === 0) c.moveTo(x, y); else c.lineTo(x, y);
      }
      c.stroke();
    }
  }
  c.restore();
}

function starPts(cx, cy, R, r, rot, n) {
  var pts = [];
  n = n || 5;
  for (var i = 0; i < 10; i++) {
    var rr = i % 2 === 0 ? R : r;
    var a = rot + i * Math.PI / 5;
    pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]);
  }
  return pts;
}
function starPath(c, cx, cy, R, r, rot) {
  var pts = starPts(cx, cy, R, r, rot);
  c.beginPath();
  for (var i = 0; i < pts.length; i++) {
    if (i === 0) c.moveTo(pts[i][0], pts[i][1]); else c.lineTo(pts[i][0], pts[i][1]);
  }
  c.closePath();
}

// 在任意 pathFn 裁剪区内画排线
function hatchClipped(c, pathFn, lines, color, lw, alpha) {
  c.save();
  pathFn();
  c.clip();
  c.strokeStyle = color; c.lineWidth = lw || 2; c.lineCap = 'round';
  if (alpha !== undefined) c.globalAlpha *= alpha;
  for (var i = 0; i < lines.length; i++) {
    var l = lines[i];
    c.beginPath(); c.moveTo(l[0], l[1]); c.lineTo(l[2], l[3]); c.stroke();
  }
  c.restore();
}

// 高光小线段
function glint(c, x1, y1, x2, y2, lw, alpha) {
  c.save();
  c.strokeStyle = 'rgba(255,250,235,' + (alpha === undefined ? 0.9 : alpha) + ')';
  c.lineWidth = lw || 2.8; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
  c.restore();
}

// 4 角星芒
function sparkle(c, x, y, R, fill, stroke, lw, rot) {
  rot = rot || 0;
  c.save();
  c.translate(x, y); c.rotate(rot);
  c.beginPath();
  for (var i = 0; i < 8; i++) {
    var rr = i % 2 === 0 ? R : R * 0.28;
    var a = i * Math.PI / 4;
    if (i === 0) c.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
    else c.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
  }
  c.closePath();
  if (fill) { c.fillStyle = fill; c.fill(); }
  if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw || 2.2; c.lineJoin = 'round'; c.lineCap = 'round'; c.stroke(); }
  c.restore();
}

// 半透明纸胶带（带撕裂锯齿端）
function tapeStrip(c, cx, cy, w, h, rot, seed) {
  c.save();
  c.translate(cx, cy); c.rotate(rot || 0);
  var hw = w / 2, hh = h / 2, tooth = 3.2;
  function edge(sign) {
    var pts = [];
    var n = 3;
    for (var i = 0; i <= n; i++) {
      var y = -hh + (h * i) / n;
      var x = sign * (hw - (i % 2) * tooth - (hash(seed + i + sign) * 1.2));
      pts.push([x, y]);
    }
    return pts;
  }
  c.beginPath();
  var e1 = edge(1);
  c.moveTo(e1[0][0], e1[0][1]);
  for (var i = 1; i < e1.length; i++) c.lineTo(e1[i][0], e1[i][1]);
  var e2 = edge(-1).reverse();
  for (var j = 0; j < e2.length; j++) c.lineTo(e2[j][0], e2[j][1]);
  c.lineTo(-hw + 1.5, -hh); c.lineTo(hw - 1.5, -hh); c.closePath();
  c.fillStyle = 'rgba(240,207,124,0.86)'; c.fill();
  // 高光斜条
  c.save();
  c.beginPath(); c.rect(-hw + tooth + 1, -hh, w - tooth * 2 - 2, h); c.clip();
  c.strokeStyle = 'rgba(255,255,255,0.32)'; c.lineWidth = 2.4; c.lineCap = 'round';
  for (var k = -hh; k < hw + hh; k += 11) {
    c.beginPath(); c.moveTo(-hw + k, hh); c.lineTo(-hw + k + h, -hh); c.stroke();
  }
  c.restore();
  sketchLine(c, -hw + tooth, -hh, hw - tooth, -hh, seed + 3, {amp: 0.5, passes: 1, width: 1.5, color: 'rgba(176,138,58,0.6)'});
  sketchLine(c, -hw + tooth, hh, hw - tooth, hh, seed + 4, {amp: 0.5, passes: 1, width: 1.5, color: 'rgba(176,138,58,0.6)'});
  c.restore();
}

// ------------------------------------------------------------
//  橙子小人 公共部件（局部坐标：原点 = 脚底中心，向上为负）
// ------------------------------------------------------------
function orangeBody(c, cx, cy, rx, ry, seed, scaleX, scaleY) {
  scaleX = scaleX || 1; scaleY = scaleY || 1;
  c.save();
  c.translate(cx, cy);
  c.scale(scaleX, scaleY);
  // 1) 橙色渐变底
  var g = c.createRadialGradient(-rx * 0.36, -ry * 0.42, rx * 0.08, 0, 0, rx * 1.42);
  g.addColorStop(0, '#FFD08A');
  g.addColorStop(0.32, '#F8B25C');
  g.addColorStop(0.68, '#EE993F');
  g.addColorStop(1, '#D07A2A');
  c.beginPath(); c.ellipse(0, 0, rx, ry, 0, 0, PI2);
  c.fillStyle = g; c.fill();
  // 2) 右下暗部月牙 + 排线（裁剪在身体内）
  c.save();
  c.beginPath(); c.ellipse(0, 0, rx - 1.5, ry - 1.5, 0, 0, PI2); c.clip();
  c.fillStyle = 'rgba(184,95,24,0.26)';
  c.beginPath(); c.ellipse(rx * 0.48, ry * 0.46, rx * 0.95, ry * 0.95, 0, 0, PI2); c.fill();
  c.strokeStyle = 'rgba(120,55,15,0.42)'; c.lineWidth = 2.0; c.lineCap = 'round';
  for (var i = 0; i < 4; i++) {
    var a = 0.34 + i * 0.24;
    var hx = Math.cos(a) * rx * 0.80, hy = Math.sin(a) * ry * 0.80;
    c.beginPath(); c.moveTo(hx - 5.5, hy - 2.5); c.lineTo(hx + 3, hy + 6); c.stroke();
  }
  c.restore();
  // 3) 左上轮廓高光
  c.strokeStyle = 'rgba(255,236,205,0.82)'; c.lineWidth = 3.2; c.lineCap = 'round';
  c.beginPath(); c.ellipse(0, 0, rx * 0.78, ry * 0.78, 0, -2.72, -1.96); c.stroke();
  // 4) 手绘外轮廓（两遍）
  sketchEllipse(c, 0, 0, rx, ry, seed, {amp: 0.9, passes: 2, width: 3.2, color: PAL.ink, a0: -0.62, tail: 0.42});
  sketchEllipse(c, 0.8, -0.6, rx - 1.4, ry - 1.4, seed + 41, {amp: 0.7, passes: 1, width: 1.1, color: 'rgba(43,39,36,0.35)', a0: 1.4, a1: 4.6});
  c.restore();
}

// 头顶小叶子（rot：0 正常，负值后仰，正值下垂）
function orangeLeaf(c, x, y, rot, seed) {
  c.save();
  c.translate(x, y);
  c.rotate(rot || 0);
  // 茎
  sketchPoly(c, [[0, 2], [0.6, -4], [2.2, -8.5]], seed, {amp: 0.35, passes: 2, width: 2.6, color: PAL.ink, stepsPerSeg: 3});
  // 右叶
  c.save();
  c.translate(9.5, -10); c.rotate(-0.52);
  c.beginPath(); c.ellipse(0, 0, 8.6, 4.2, 0, 0, PI2);
  var gr = c.createLinearGradient(-8, -4, 8, 4);
  gr.addColorStop(0, '#B6DD9C'); gr.addColorStop(0.55, '#8CC47A'); gr.addColorStop(1, '#5E9E52');
  c.fillStyle = gr; c.fill();
  sketchEllipse(c, 0, 0, 8.6, 4.2, seed + 5, {amp: 0.4, passes: 2, width: 2.2, color: PAL.ink, steps: 14});
  c.strokeStyle = 'rgba(63,122,70,0.85)'; c.lineWidth = 1.6; c.lineCap = 'round';
  c.beginPath(); c.moveTo(-5.5, 0.4); c.quadraticCurveTo(0, -1.6, 5.5, 0.2); c.stroke();
  c.restore();
  // 左小叶
  c.save();
  c.translate(-5.5, -6.5); c.rotate(0.86);
  c.beginPath(); c.ellipse(0, 0, 5.6, 2.9, 0, 0, PI2);
  c.fillStyle = '#9ACD86'; c.fill();
  sketchEllipse(c, 0, 0, 5.6, 2.9, seed + 9, {amp: 0.35, passes: 2, width: 2.0, color: PAL.ink, steps: 12});
  c.restore();
  c.restore();
}

// 肢体（墨线 + 圆头）
function limb(c, pts, seed, lw) {
  sketchPoly(c, pts, seed, {amp: 0.55, passes: 2, width: lw || 3.6, color: PAL.ink, stepsPerSeg: 4});
}
// 手（橙色小圆 + 墨线）
function hand(c, x, y, seed, r) {
  r = r || 4.6;
  c.save();
  c.beginPath(); c.arc(x, y, r, 0, PI2);
  var g = c.createRadialGradient(x - r * 0.4, y - r * 0.4, r * 0.15, x, y, r * 1.1);
  g.addColorStop(0, '#FFD08A'); g.addColorStop(0.6, '#F8B25C'); g.addColorStop(1, '#E08A36');
  c.fillStyle = g; c.fill();
  sketchEllipse(c, x, y, r, r, seed, {amp: 0.35, passes: 2, width: 2.6, color: PAL.ink, steps: 12});
  c.restore();
}
// 腮红
function blush(c, x, y, rx, ry, a) {
  c.save();
  c.fillStyle = 'rgba(224,83,47,' + (a === undefined ? 0.34 : a) + ')';
  c.beginPath(); c.ellipse(x, y, rx || 4.2, ry || 2.8, 0, 0, PI2); c.fill();
  c.restore();
}
// 圆点眼（带高光）
function dotEye(c, x, y, r) {
  c.save();
  c.fillStyle = PAL.ink;
  c.beginPath(); c.arc(x, y, r || 3.0, 0, PI2); c.fill();
  c.fillStyle = 'rgba(255,255,255,0.92)';
  c.beginPath(); c.arc(x - (r || 3.0) * 0.34, y - (r || 3.0) * 0.38, (r || 3.0) * 0.34, 0, PI2); c.fill();
  c.restore();
}
// 水滴轮廓点列（s=1 时：尖顶 (0,-12)，圆腹圆心 (0,2.6)、半径 6.2）
function dropPts() {
  var pts = [[0, -12]];
  pts = pts.concat(qCurve(0, -12, 2.4, -6.4, 6.2, -0.8, 6).slice(1));
  var cx = 0, cy = 2.6, r = 6.2;
  pts.push([r, cy]);
  for (var i = 1; i <= 10; i++) {
    var a = (i / 10) * Math.PI;
    pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
  }
  pts = pts.concat(qCurve(-r, cy, -6.2, -0.8, 0, -12, 6).slice(1));
  return pts;
}
// 汗滴（局部）
function sweatDrop(c, x, y, s, seed) {
  s = s || 1;
  c.save();
  c.translate(x, y); c.scale(s, s);
  var pts = dropPts();
  c.beginPath();
  c.moveTo(pts[0][0], pts[0][1]);
  for (var i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
  c.closePath();
  var g = c.createLinearGradient(-4, -8, 4, 8);
  g.addColorStop(0, '#E4F5FD'); g.addColorStop(0.45, '#9BD0EC'); g.addColorStop(1, '#63A9D4');
  c.fillStyle = g; c.fill();
  // 右下暗部
  c.save();
  c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
  for (var k = 1; k < pts.length; k++) c.lineTo(pts[k][0], pts[k][1]);
  c.closePath(); c.clip();
  c.fillStyle = 'rgba(53,111,166,0.30)';
  c.beginPath(); c.ellipse(4.2, 5.0, 6.0, 5.4, 0, 0, PI2); c.fill();
  c.restore();
  sketchPoly(c, pts, seed || 3, {amp: 0.28, passes: 2, width: 2.2, color: PAL.ink, closed: true, stepsPerSeg: 1});
  c.strokeStyle = 'rgba(255,255,255,0.92)'; c.lineWidth = 2.0; c.lineCap = 'round';
  c.beginPath(); c.arc(0, 2.6, 3.6, 2.15, 2.95); c.stroke();
  c.fillStyle = 'rgba(255,255,255,0.85)';
  c.beginPath(); c.arc(-2.6, -2.6, 1.0, 0, PI2); c.fill();
  c.restore();
}

// ------------------------------------------------------------
//  四个小人状态
// ------------------------------------------------------------
function charIdle(c) {
  var seed = 100;
  c.save();
  c.translate(60, 110);
  // 腿
  limb(c, [[-9, -15], [-11, -8], [-10, -1.5]], seed + 1, 3.8);
  limb(c, [[7, -15], [10, -8], [10, -1.5]], seed + 2, 3.8);
  // 左手叉腰
  limb(c, [[-17, -44], [-29, -35], [-23, -24]], seed + 3, 3.4);
  hand(c, -23, -24, seed + 4, 4.4);
  // 右手挥手
  limb(c, [[17, -47], [28, -55], [34, -64]], seed + 5, 3.4);
  hand(c, 34, -64, seed + 6, 4.4);
  // 身体
  orangeBody(c, 0, -41, 24, 27.5, seed + 10);
  orangeLeaf(c, 1, -66, -0.04, seed + 12);
  // 脸
  dotEye(c, -8.5, -47, 3.0);
  dotEye(c, 6.5, -47, 3.0);
  // 小挑眉
  sketchPoly(c, [[-13.5, -53], [-9, -54.4], [-4.5, -53.2]], seed + 20, {amp: 0.3, passes: 1, width: 2.0, color: PAL.ink, stepsPerSeg: 2});
  sketchPoly(c, [[1.8, -53.2], [6.2, -54.4], [10.6, -53]], seed + 21, {amp: 0.3, passes: 1, width: 2.0, color: PAL.ink, stepsPerSeg: 2});
  // 微笑
  sketchPoly(c, qCurve(-5.6, -39.6, -0.2, -34.2, 5.6, -39.6, 8), seed + 22, {amp: 0.35, passes: 2, width: 2.8, color: PAL.ink, stepsPerSeg: 1});
  // 嘴角小点
  c.fillStyle = PAL.ink;
  c.beginPath(); c.arc(-5.8, -39.2, 1.1, 0, PI2); c.arc(5.8, -39.2, 1.1, 0, PI2); c.fill();
  blush(c, -16.2, -41.5, 4.2, 2.8, 0.32);
  blush(c, 14.6, -41.5, 4.2, 2.8, 0.32);
  c.restore();
}

function charDraw(c) {
  var seed = 200;
  c.save();
  c.translate(60, 110);
  c.save();
  c.rotate(-0.24);          // 后仰 13.8°
  c.scale(1.05, 0.95);      // 蓄力下压
  // 后仰速度线（身体后方）
  sketchLine(c, -30, -57, -38, -61, seed + 1, {amp: 0.4, passes: 2, width: 2.6, color: 'rgba(217,79,48,0.8)'});
  sketchLine(c, -32, -48, -42, -49, seed + 2, {amp: 0.4, passes: 2, width: 2.6, color: 'rgba(217,79,48,0.8)'});
  // 弯曲的腿（蹬地）
  limb(c, [[-9, -14], [-17, -8], [-11, -1.5]], seed + 3, 3.8);
  limb(c, [[6, -14], [15, -7], [11, -1.5]], seed + 4, 3.8);
  // 远侧手
  limb(c, [[4, -41], [26, -38], [41, -40]], seed + 5, 3.3);
  hand(c, 42, -40, seed + 6, 4.3);
  // 身体
  orangeBody(c, 0, -41, 24, 27.5, seed + 10);
  orangeLeaf(c, 1, -66, -0.34, seed + 12);
  // 脸：认真（眉毛内压、眼睛盯向右上）
  dotEye(c, -6.2, -45.4, 2.7);
  dotEye(c, 7.6, -45.4, 2.7);
  sketchPoly(c, [[-14.2, -53.4], [-9.4, -51.6], [-4.2, -48.6]], seed + 20, {amp: 0.3, passes: 2, width: 2.8, color: PAL.ink, stepsPerSeg: 2});
  sketchPoly(c, [[12.6, -53.4], [7.8, -51.6], [2.6, -48.6]], seed + 21, {amp: 0.3, passes: 2, width: 2.8, color: PAL.ink, stepsPerSeg: 2});
  // 咬紧牙关（圆角小横条 + 牙缝）
  c.save();
  c.fillStyle = '#FFFDF6';
  c.strokeStyle = PAL.ink; c.lineWidth = 2.4; c.lineCap = 'round'; c.lineJoin = 'round';
  c.beginPath();
  var mx0 = -6.2, mx1 = 6.2, my = -37.6;
  c.moveTo(mx0, my - 2.6); c.lineTo(mx1, my - 2.6);
  c.quadraticCurveTo(mx1 + 2.2, my - 2.6, mx1 + 2.0, my);
  c.quadraticCurveTo(mx1 + 1.4, my + 3.2, mx0 + 3, my + 3.0);
  c.quadraticCurveTo(mx0 - 1.2, my + 2.8, mx0 - 1.4, my);
  c.quadraticCurveTo(mx0 - 1.6, my - 2.6, mx0, my - 2.6);
  c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(-1.9, my - 2.4); c.lineTo(-1.9, my + 2.8); c.moveTo(2.4, my - 2.4); c.lineTo(2.4, my + 2.8); c.stroke();
  c.restore();
  blush(c, -16.6, -40.5, 4.2, 2.8, 0.42);
  blush(c, 15.6, -40.5, 4.2, 2.8, 0.42);
  // 近侧手（更靠前，遮住部分身体边）
  limb(c, [[14, -50], [34, -53], [46, -53]], seed + 7, 3.5);
  hand(c, 47, -53, seed + 8, 4.5);
  // 后脑勺飞出的汗滴（后仰方向，不挡叶子）
  sweatDrop(c, -25.5, -60, 0.92, seed + 30);
  c.restore();
  c.restore();
}

function charCelebrate(c) {
  var seed = 300;
  c.save();
  c.translate(60, 108);
  // 脚下弹跳弧线
  c.save();
  c.strokeStyle = 'rgba(43,39,36,0.5)'; c.lineWidth = 2.6; c.lineCap = 'round';
  c.beginPath(); c.arc(-16, 2, 10, 0.25 * Math.PI, 0.78 * Math.PI); c.stroke();
  c.beginPath(); c.arc(16, 2, 10, 0.22 * Math.PI, 0.75 * Math.PI); c.stroke();
  c.restore();
  // 腿（收起）
  limb(c, [[-9, -14], [-18, -8], [-13, -3]], seed + 1, 3.8);
  limb(c, [[7, -14], [17, -8], [12, -3]], seed + 2, 3.8);
  // 张开的双臂（在身体后面一层，肩部会被身体盖住）
  limb(c, [[-17, -46], [-30, -59], [-36, -72]], seed + 3, 3.6);
  hand(c, -36, -73, seed + 4, 4.6);
  limb(c, [[17, -46], [30, -59], [35, -72]], seed + 5, 3.6);
  hand(c, 35, -73, seed + 6, 4.6);
  // 身体（微微拉伸）
  orangeBody(c, 0, -43, 24, 28, seed + 10);
  orangeLeaf(c, 1, -70, -0.14, seed + 12);
  // 脸：开心弯眼
  c.save();
  c.strokeStyle = PAL.ink; c.lineWidth = 3.0; c.lineCap = 'round';
  c.beginPath(); c.arc(-8.4, -46.6, 4.8, 0.14 * Math.PI, 0.86 * Math.PI); c.stroke();
  c.beginPath(); c.arc(7.0, -46.6, 4.8, 0.14 * Math.PI, 0.86 * Math.PI); c.stroke();
  c.restore();
  // 大笑的嘴（D 形 + 舌头）
  c.save();
  c.beginPath();
  c.moveTo(-7.2, -39.4);
  c.quadraticCurveTo(0, -36.2, 7.2, -39.4);
  c.quadraticCurveTo(6.4, -29.6, 0, -29.2);
  c.quadraticCurveTo(-6.4, -29.6, -7.2, -39.4);
  c.closePath();
  c.fillStyle = '#7C2E1C'; c.fill();
  c.save(); c.clip();
  c.fillStyle = '#F58A66';
  c.beginPath(); c.ellipse(0, -29.6, 5.4, 3.6, 0, 0, PI2); c.fill();
  c.restore();
  sketchPoly(c, [[-7.2, -39.4], [-3.6, -37.8], [0, -37.2], [3.6, -37.8], [7.2, -39.4]], seed + 22, {amp: 0.25, passes: 2, width: 2.6, color: PAL.ink, stepsPerSeg: 2});
  c.restore();
  blush(c, -17.0, -40.4, 4.4, 3.0, 0.4);
  blush(c, 15.6, -40.4, 4.4, 3.0, 0.4);
  // 星芒
  sparkle(c, -46, -78, 7.5, PAL.goldLight, PAL.ink, 2.0, 0.15);
  sparkle(c, 46, -66, 6.0, PAL.goldLight, PAL.ink, 2.0, -0.1);
  sparkle(c, 22, -88, 4.2, PAL.gold, PAL.ink, 1.8, 0.3);
  c.restore();
}

function charSad(c) {
  var seed = 400;
  c.save();
  c.translate(60, 112);
  // 腿（内八）
  limb(c, [[-8, -13], [-7, -8], [-5.5, -1.5]], seed + 1, 3.6);
  limb(c, [[7, -13], [7.5, -8], [6.5, -1.5]], seed + 2, 3.6);
  // 垂下的双手
  limb(c, [[-16, -36], [-25, -24], [-26, -13]], seed + 3, 3.3);
  hand(c, -26, -12.5, seed + 4, 4.3);
  limb(c, [[15, -35], [23, -23], [23, -12]], seed + 5, 3.3);
  hand(c, 23, -11.5, seed + 6, 4.3);
  // 身体（垂头丧气，微微压扁）
  orangeBody(c, 0, -39, 25, 26.5, seed + 10);
  orangeLeaf(c, 1, -63.5, 0.72, seed + 12);
  // 脸：八字眉 + 垂眼 + 波浪嘴
  dotEye(c, -7.6, -43.8, 2.6);
  dotEye(c, 6.2, -43.8, 2.6);
  sketchPoly(c, [[-14.2, -48.8], [-9.6, -50.8], [-4.6, -51.8]], seed + 20, {amp: 0.3, passes: 2, width: 2.4, color: PAL.ink, stepsPerSeg: 2});
  sketchPoly(c, [[12.6, -48.8], [8.0, -50.8], [3.0, -51.8]], seed + 21, {amp: 0.3, passes: 2, width: 2.4, color: PAL.ink, stepsPerSeg: 2});
  // 下垂的眼下纹
  c.strokeStyle = 'rgba(43,39,36,0.45)'; c.lineWidth = 1.8; c.lineCap = 'round';
  c.beginPath(); c.moveTo(-10.6, -39.8); c.lineTo(-8.2, -40.6); c.moveTo(9.2, -39.8); c.lineTo(6.8, -40.6); c.stroke();
  // 波浪嘴（瘪嘴）
  sketchPoly(c, qCurve(-6.4, -32.4, -3.2, -36.0, 0, -33.2, 5).concat(qCurve(0, -33.2, 3.2, -30.2, 6.4, -32.6, 5).slice(1)),
    seed + 22, {amp: 0.3, passes: 2, width: 2.7, color: PAL.ink, stepsPerSeg: 1});
  blush(c, -16.4, -39.4, 4.0, 2.6, 0.22);
  blush(c, 14.6, -39.4, 4.0, 2.6, 0.22);
  // 额角汗滴 + 下滑小线
  sweatDrop(c, -21.5, -57, 0.95, seed + 30);
  c.save();
  c.strokeStyle = 'rgba(63,122,70,0.0)'; c.restore();
  // 脚边小灰尘（低低的一排，不挡脚）
  c.save();
  c.fillStyle = 'rgba(43,39,36,0.20)';
  c.beginPath(); c.arc(25, -1.5, 2.6, 0, PI2); c.arc(32, -3.5, 1.9, 0, PI2); c.arc(-29, -1.5, 2.2, 0, PI2); c.arc(-35, -3, 1.6, 0, PI2); c.fill();
  c.restore();
  c.restore();
}

// ------------------------------------------------------------
//  篮球
// ------------------------------------------------------------
function ballSprite(c, cx, cy, R, seed) {
  c.save();
  // 底：径向渐变
  var g = c.createRadialGradient(cx - R * 0.36, cy - R * 0.42, R * 0.08, cx, cy, R * 1.12);
  g.addColorStop(0, '#FFC680');
  g.addColorStop(0.36, '#F7AA54');
  g.addColorStop(0.72, '#E98F38');
  g.addColorStop(1, '#C96B1F');
  c.beginPath(); c.arc(cx, cy, R, 0, PI2); c.fillStyle = g; c.fill();
  // 右下暗部 + 排线（裁剪）
  c.save();
  c.beginPath(); c.arc(cx, cy, R - 1.4, 0, PI2); c.clip();
  c.fillStyle = 'rgba(160,80,20,0.28)';
  c.beginPath(); c.ellipse(cx + R * 0.45, cy + R * 0.45, R * 0.98, R * 0.98, 0, 0, PI2); c.fill();
  c.strokeStyle = 'rgba(110,50,14,0.44)'; c.lineWidth = 2.0; c.lineCap = 'round';
  for (var i = 0; i < 5; i++) {
    var ang = 0.26 + i * 0.24;
    var hx = cx + Math.cos(ang) * R * 0.82, hy = cy + Math.sin(ang) * R * 0.82;
    c.beginPath(); c.moveTo(hx - 6.2, hy - 3.4); c.lineTo(hx + 3.4, hy + 6.6); c.stroke();
  }
  c.restore();
  // 球缝
  var seam = '#7C3B12';
  sketchLine(c, cx, cy - R + 1.6, cx, cy + R - 1.6, seed + 11, {amp: 0.65, passes: 1, width: 2.5, color: seam});
  sketchLine(c, cx - R + 1.6, cy, cx + R - 1.6, cy, seed + 12, {amp: 0.65, passes: 1, width: 2.5, color: seam});
  sketchPoly(c, qCurve(cx - R * 0.72, cy - R * 0.69, cx - R * 1.26, cy, cx - R * 0.72, cy + R * 0.69, 10), seed + 13,
    {amp: 0.55, passes: 1, width: 2.5, color: seam, stepsPerSeg: 1});
  sketchPoly(c, qCurve(cx + R * 0.72, cy - R * 0.69, cx + R * 1.26, cy, cx + R * 0.72, cy + R * 0.69, 10), seed + 14,
    {amp: 0.55, passes: 1, width: 2.5, color: seam, stepsPerSeg: 1});
  // 缝线交点小墨点
  c.fillStyle = seam;
  c.beginPath(); c.arc(cx, cy, 1.7, 0, PI2); c.fill();
  // 高光
  c.save();
  c.strokeStyle = 'rgba(255,240,210,0.9)'; c.lineWidth = 3.4; c.lineCap = 'round';
  c.beginPath(); c.arc(cx, cy, R * 0.61, -2.44, -1.86); c.stroke();
  c.fillStyle = 'rgba(255,240,210,0.9)';
  c.beginPath(); c.arc(cx - R * 0.52, cy - R * 0.30, 1.7, 0, PI2); c.fill();
  c.restore();
  // 手绘外轮廓
  sketchEllipse(c, cx, cy, R, R, seed, {amp: 0.9, passes: 2, width: 3.2, color: PAL.ink, steps: 26, a0: -0.62, tail: 0.42});
  c.restore();
}

// ------------------------------------------------------------
//  星星（金 / 银 / 空心）
// ------------------------------------------------------------
function starSprite(c, cx, cy, R, r, style, seed, glow) {
  var rot = -Math.PI / 2;
  if (style === 'gold' && glow !== false) {
    var gg = c.createRadialGradient(cx, cy, R * 0.45, cx, cy, R * 1.68);
    gg.addColorStop(0, 'rgba(255,216,74,0.36)');
    gg.addColorStop(0.55, 'rgba(255,216,74,0.15)');
    gg.addColorStop(1, 'rgba(255,216,74,0)');
    c.fillStyle = gg;
    c.beginPath(); c.arc(cx, cy, R * 1.68, 0, PI2); c.fill();
  }
  function spy() { starPath(c, cx, cy, R, r, rot); }
  var g = c.createLinearGradient(cx - R * 0.72, cy - R * 0.82, cx + R * 0.62, cy + R * 0.88);
  if (style === 'gold') {
    g.addColorStop(0, '#FFF3AC'); g.addColorStop(0.36, '#FBD455'); g.addColorStop(0.74, '#F3B72F'); g.addColorStop(1, '#DD981C');
  } else if (style === 'silver') {
    g.addColorStop(0, '#FFFFFF'); g.addColorStop(0.38, '#E8EEF5'); g.addColorStop(0.76, '#C4CEDB'); g.addColorStop(1, '#9DABBC');
  } else {
    g.addColorStop(0, '#FFFEFB'); g.addColorStop(1, '#F3EEE0');
  }
  spy(); c.fillStyle = g; c.fill();
  // 裁剪内：右下排线 + 左上柔光
  c.save(); spy(); c.clip();
  var hc = style === 'gold' ? 'rgba(201,132,15,0.52)' : (style === 'silver' ? 'rgba(111,123,140,0.5)' : 'rgba(43,39,36,0.17)');
  c.strokeStyle = hc; c.lineWidth = 1.8; c.lineCap = 'round';
  for (var i = 0; i < 4; i++) {
    var yy = cy + R * 0.16 + i * R * 0.17;
    c.beginPath(); c.moveTo(cx + R * 0.14 + i * 1.6, yy + 4.2); c.lineTo(cx + R * 0.38 + i * 1.6, yy - 4.2); c.stroke();
  }
  if (style !== 'hollow') {
    c.fillStyle = style === 'gold' ? 'rgba(255,246,200,0.34)' : 'rgba(255,255,255,0.5)';
    c.beginPath(); c.ellipse(cx - R * 0.30, cy - R * 0.38, R * 0.44, R * 0.32, -0.6, 0, PI2); c.fill();
  }
  c.restore();
  // 高光
  if (style !== 'hollow') {
    c.save();
    c.strokeStyle = style === 'gold' ? 'rgba(255,252,232,0.94)' : 'rgba(255,255,255,0.96)';
    c.lineWidth = 2.8; c.lineCap = 'round';
    c.beginPath(); c.moveTo(cx - R * 0.36, cy - R * 0.30); c.lineTo(cx - R * 0.10, cy - R * 0.54); c.stroke();
    c.fillStyle = 'rgba(255,255,255,0.92)';
    c.beginPath(); c.arc(cx - R * 0.50, cy - R * 0.02, 1.5, 0, PI2); c.fill();
    c.restore();
  }
  // 外轮廓
  var sc = style === 'gold' ? PAL.ink : (style === 'silver' ? '#3A4048' : 'rgba(43,39,36,0.42)');
  sketchPoly(c, starPts(cx, cy, R, r, rot), seed, {amp: 0.7, passes: 2, width: style === 'hollow' ? 2.6 : 3.0, color: sc, closed: true, stepsPerSeg: 3});
  if (style === 'hollow') {
    sketchPoly(c, starPts(cx, cy, R * 0.84, r * 0.84, rot), seed + 7, {amp: 0.55, passes: 1, width: 1.2, color: 'rgba(43,39,36,0.22)', closed: true, stepsPerSeg: 3});
  }
}

// ------------------------------------------------------------
//  HUD 圆形按钮底座 + 图标
// ------------------------------------------------------------
function hudBase(c, seed, opt) {
  opt = opt || {};
  var cx = 30, cy = 30, r = 21;
  c.save();
  // 纸片投影
  c.fillStyle = 'rgba(60,45,20,0.16)';
  c.beginPath(); c.ellipse(cx + 1.3, cy + 2.2, r, r, 0, 0, PI2); c.fill();
  // 纸底
  c.fillStyle = opt.fill || PAL.paper;
  c.beginPath(); c.arc(cx, cy, r, 0, PI2); c.fill();
  // 内圈淡淡高光弧 + 纸色暗边
  c.strokeStyle = 'rgba(255,255,255,0.9)'; c.lineWidth = 2.2; c.lineCap = 'round';
  c.beginPath(); c.arc(cx, cy, r - 3.2, -2.55, -1.35); c.stroke();
  c.strokeStyle = 'rgba(214,200,172,0.55)'; c.lineWidth = 1.6; c.lineCap = 'round';
  c.beginPath(); c.arc(cx, cy, r - 2.6, 0.25, 1.35); c.stroke();
  // 墨线圆环（两遍 + 错位淡线；步数加密让圆在小尺寸也顺滑）
  sketchEllipse(c, cx, cy, r, r, seed, {amp: 0.5, passes: 2, width: 2.8, color: PAL.ink, steps: 30, a0: -0.72, tail: 0.3});
  sketchEllipse(c, cx + 0.4, cy - 0.4, r - 1.3, r - 1.2, seed + 50, {amp: 0.45, passes: 1, width: 1.15, color: 'rgba(43,39,36,0.32)', steps: 26, a0: 0.5, tail: 0.2});
  c.restore();
}

function iconRestart(c, x, y, col, lw) {
  col = col || PAL.ink; lw = lw || 3.0;
  var r = 8.8, sa = 0.78, ea = 5.52;
  c.save();
  c.strokeStyle = col; c.lineCap = 'round'; c.lineJoin = 'round';
  // 主弧（两遍，第二遍略淡错位）
  c.lineWidth = lw;
  c.beginPath(); c.arc(x, y, r, sa, ea); c.stroke();
  c.globalAlpha = 0.4; c.lineWidth = lw * 0.55;
  c.beginPath(); c.arc(x + 0.5, y - 0.4, r - 0.9, sa + 0.15, ea - 0.1); c.stroke();
  c.globalAlpha = 1;
  // 箭头
  c.lineWidth = lw;
  var ex = x + Math.cos(ea) * r, ey = y + Math.sin(ea) * r;
  var ta = ea + Math.PI / 2;     // 顺时针前进方向的切线角
  var hx1 = ex - Math.cos(ta - 0.7) * 8.2, hy1 = ey - Math.sin(ta - 0.7) * 8.2;
  var hx2 = ex - Math.cos(ta + 0.7) * 8.2, hy2 = ey - Math.sin(ta + 0.7) * 8.2;
  c.beginPath(); c.moveTo(hx1, hy1); c.lineTo(ex, ey); c.lineTo(hx2, hy2); c.stroke();
  c.restore();
}

function iconSound(c, x, y, on) {
  var col = on ? PAL.ink : PAL.inkSoft;
  c.save();
  // 小喇叭
  c.fillStyle = col;
  c.beginPath();
  c.moveTo(x - 10, y - 3.4);
  c.lineTo(x - 4.6, y - 3.4);
  c.lineTo(x + 1.4, y - 9.0);
  c.lineTo(x + 1.4, y + 9.0);
  c.lineTo(x - 4.6, y + 3.4);
  c.lineTo(x - 10, y + 3.4);
  c.closePath(); c.fill();
  c.strokeStyle = col; c.lineWidth = 2.6; c.lineJoin = 'round'; c.lineCap = 'round';
  c.stroke();
  var ax = x + 3.4;
  if (on) {
    c.lineWidth = 2.8;
    c.beginPath(); c.arc(ax - 1.0, y, 5.4, -0.88, 0.88); c.stroke();
    c.beginPath(); c.arc(ax - 1.0, y, 9.8, -0.88, 0.88); c.stroke();
  } else {
    // 变灰的声波（弱）
    c.strokeStyle = 'rgba(111,104,98,0.55)'; c.lineWidth = 2.2;
    c.beginPath(); c.arc(ax - 1.0, y, 5.4, -0.88, 0.88); c.stroke();
    // 红色斜杠（带纸色描边隔断）
    c.strokeStyle = PAL.paper; c.lineWidth = 7.0;
    c.beginPath(); c.moveTo(x - 11.5, y - 10.5); c.lineTo(x + 12.5, y + 10.5); c.stroke();
    c.strokeStyle = PAL.red; c.lineWidth = 3.4;
    c.beginPath(); c.moveTo(x - 11.5, y - 10.5); c.lineTo(x + 12.5, y + 10.5); c.stroke();
  }
  c.restore();
}

function iconFormula(c, x, y, active) {
  c.save();
  c.fillStyle = active ? PAL.ink : '#7A7168';
  c.font = 'italic 700 23px Georgia, "Times New Roman", serif';
  c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillText('fx', x - 1.5, y - 1);
  // 手绘重影
  c.globalAlpha = 0.3;
  c.fillText('fx', x - 0.2, y - 0.2);
  c.globalAlpha = 1;
  if (active) {
    sketchPoly(c, qCurve(x - 10.5, y + 9.6, x - 1, y + 7.4, x + 10.5, y + 9.0, 8), 31, {amp: 0.35, passes: 2, width: 2.8, color: PAL.blueLine, stepsPerSeg: 1});
  }
  c.restore();
}

function iconLevels(c, x, y) {
  c.save();
  var s = 9.0, gp = 3.1;
  var x0 = x - (s * 2 + gp) / 2, y0 = y - (s * 2 + gp) / 2;
  var cells = [
    [0, 0, false, -0.03], [1, 0, true, 0.025],
    [0, 1, false, 0.02], [1, 1, false, -0.025]
  ];
  for (var i = 0; i < 4; i++) {
    var cx0 = x0 + cells[i][0] * (s + gp) + s / 2;
    var cy0 = y0 + cells[i][1] * (s + gp) + s / 2;
    c.save();
    c.translate(cx0, cy0); c.rotate(cells[i][3]);
    var hw = s / 2;
    if (cells[i][2]) {
      c.fillStyle = PAL.gold;
      c.beginPath(); c.rect(-hw + 0.6, -hw + 0.6, s - 1.2, s - 1.2); c.fill();
      c.strokeStyle = 'rgba(255,255,255,0.75)'; c.lineWidth = 1.6; c.lineCap = 'round';
      c.beginPath(); c.moveTo(-hw + 2.4, -hw + 2.8); c.lineTo(hw - 2.8, -hw + 2.2); c.stroke();
    }
    var pts = [[-hw, -hw], [hw, -hw], [hw, hw], [-hw, hw]];
    sketchPoly(c, pts, 510 + i * 7, {amp: 0.5, passes: 2, width: 2.7, color: PAL.ink, closed: true, stepsPerSeg: 2});
    c.restore();
  }
  c.restore();
}

// ------------------------------------------------------------
//  Logo（手写体标题）
// ------------------------------------------------------------
var LOGO_FONT = '"Microsoft YaHei", "PingFang SC", "Hiragino Sans GB", "Heiti SC", sans-serif';

function handChar(c, ch, x, y, size, fill, seed, rot, jitterY, weight) {
  c.save();
  c.translate(x, y + jitterY);
  c.rotate(rot || 0);
  c.font = (weight || 700) + ' ' + size + 'px ' + LOGO_FONT;
  c.textAlign = 'center'; c.textBaseline = 'alphabetic';
  // 手绘重影（错位淡墨）
  c.fillStyle = 'rgba(43,39,36,0.26)';
  c.fillText(ch, 1.3 * ((hash(seed) - 0.5) * 2), 1.0);
  c.fillStyle = fill;
  c.fillText(ch, 0, 0);
  c.restore();
}

function logoTitle(c) {
  // 380 x 170 逻辑画布
  var X = 190;
  // 背后大块淡黄荧光笔（压在「投篮」下面）
  c.save();
  c.translate(X + 52, 86); c.rotate(-0.025);
  c.fillStyle = 'rgba(246,195,60,0.46)';
  c.beginPath();
  var w = 158, h = 34;
  c.moveTo(-w / 2 + 6, -h / 2);
  c.quadraticCurveTo(0, -h / 2 - 3, w / 2 - 4, -h / 2 + 1);
  c.quadraticCurveTo(w / 2 + 5, 0, w / 2, h / 2 - 1);
  c.quadraticCurveTo(0, h / 2 + 3, -w / 2 + 4, h / 2);
  c.quadraticCurveTo(-w / 2 - 4, 0, -w / 2 + 6, -h / 2);
  c.closePath(); c.fill();
  // 荧光笔拉丝
  c.strokeStyle = 'rgba(255,232,150,0.55)'; c.lineWidth = 2.0; c.lineCap = 'round';
  for (var i = 0; i < 3; i++) {
    c.beginPath(); c.moveTo(-w / 2 + 14, -8 + i * 8); c.lineTo(w / 2 - 16 - i * 6, -9 + i * 8); c.stroke();
  }
  c.restore();

  // 主标题：手绘投篮
  var chars = ['手', '绘', '投', '篮'];
  var fs = 68, xs = [66, 138, 210, 282], ys = [94, 96, 92, 95];
  var rots = [-0.035, 0.02, -0.022, 0.03];
  for (var a = 0; a < 4; a++) handChar(c, chars[a], xs[a], ys[a], fs, PAL.ink, 710 + a * 13, rots[a], 0, 700);

  // 小篮球（右侧，充当装饰）
  ballSprite(c, 344, 62, 16.5, 730);

  // 副标题：笔记本大作战（红色）
  var sub = ['笔', '记', '本', '大', '作', '战'];
  var sfs = 33, sx0 = 30, sgap = 38.5, sy = 140;
  for (var b = 0; b < sub.length; b++) {
    handChar(c, sub[b], sx0 + b * sgap + 6, sy + (hash(b * 3.7) - 0.5) * 2.4, sfs, PAL.redWarm, 760 + b * 7, ((hash(b * 5.1) - 0.5) * 0.09), 0, 700);
  }
  // 副标题两侧小装饰
  sparkle(c, 16, 126, 6.6, PAL.goldLight, PAL.ink, 1.9, 0.2);
  sparkle(c, 286, 124, 5.6, PAL.gold, PAL.ink, 1.8, -0.15);
  sparkle(c, 300, 140, 3.6, PAL.goldLight, PAL.ink, 1.5, 0.1);

  // 副标题下方红色波浪线
  var wv = [];
  for (var q = 0; q <= 28; q++) {
    var tx = 36 + (q / 28) * 222;
    var ty = 151 + Math.sin(q * 0.9) * 2.2 + (q / 28) * 1.2;
    wv.push([tx, ty]);
  }
  sketchPoly(c, wv, 780, {amp: 0.4, passes: 2, width: 2.8, color: 'rgba(217,79,48,0.85)', stepsPerSeg: 1});

  // 纸胶带（左上、右下）
  tapeStrip(c, 88, 22, 64, 19, -0.26, 111);
  tapeStrip(c, 298, 162, 54, 16, -0.12, 113);
}
