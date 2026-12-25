// ============================================================
// 手绘投篮 · 场景美术升级包 —— SVG 绘制工具库
// 与 index.html 的 Canvas 2D 手绘参数一一对应，仅用于生成规范样例素材。
// 运行：node art/tools/gen-scenes.mjs
// ============================================================

export const INK = '#2B2724';
export const FONT = "'Segoe Print','Ink Free','Comic Sans MS','Microsoft YaHei','PingFang SC','Hiragino Sans GB',cursive";

export const f = n => Math.round(n * 100) / 100;
export const h = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453123; return x - Math.floor(x); };
export const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
let _n = 0;
export function uid(p = 'u') { _n++; return p + _n; }

// ---------------- 三个章节主题调色板（与 ART_GUIDE_SCENE.md 完全一致） ----------------
export const CH = {
  1: {
    idx: 1, key: 'math', name: '数学本', sub: '横线本 · 第一册', roman: '第一章', bannerTitle: '数学本 · 横线本', short: '1+1',
    paper: '#FDFAF1', paperEdge: '#F4EEDD', fiber: '#5F4B2D',
    rule: '#96B4D7', ruleOp: 0.62, ruleGap: 34, ruleLw: 2, ruleStart: 30,
    margin: '#E07878', marginOp: 0.6, marginX: 44, marginLw: 2.2,
    floorBase: '#FDFCF7', floorHatch: '#6084B6', floorHatchOp: 0.72, floorGap: 13, floorLw: 2.6, floorEdge2: '#6084B6', floorEdge2Op: 0.55,
    obstFill: '#FFFDF6', obstHatch: '#6CA05A', obstHatchOp: 0.85, obstGap: 11,
    hoopHatch: '#6084B6', hoopHatchOp: 0.82, hoopGap: 10, rim: '#E0532F',
    accent: '#4A7FC0', accentSoft: '#9CC0E8', highlighter: '#F7D45C', hlOp: 0.55,
    tape: '#F0CF7C', tapeOp: 0.85, tapeStripe: '#FFFFFF', tapeStripeOp: 0.35, tapeStroke: '#BE963C',
    winTitle: '#E0342B', cta: '#F7D45C', ctaEdge: '#D9A92F', lockedFill: '#ECE6D6', stamp: '#D9482F', cardRule: '#96B4D7',
    dots: ['#4A7FC0', '#4A7FC0', '#4A7FC0', '#2F8F86', '#2F8F86', '#2F8F86', '#C9573F', '#C9573F']
  },
  2: {
    idx: 2, key: 'grid', name: '方格本', sub: '几何花园 · 第二册', roman: '第二章', bannerTitle: '方格本 · 几何花园', short: 'πr²',
    paper: '#F5FAF2', paperEdge: '#E6F0E1', fiber: '#3C5A46',
    grid: '#A8D3BB', gridOp: 0.78, gridMajor: '#8FC4A8', gridMajorOp: 0.55, gridGap: 26,
    margin: '#3F9188', marginOp: 0.62, marginX: 44, marginLw: 2.2,
    floorBase: '#FBFDF9', floorHatch: '#3F8A8A', floorHatchOp: 0.72, floorGap: 13, floorLw: 2.6, floorEdge2: '#3F8A8A', floorEdge2Op: 0.5,
    obstFill: '#FFFDF6', obstHatch: '#D99A2E', obstHatchOp: 0.88, obstGap: 11,
    hoopHatch: '#3F8A8A', hoopHatchOp: 0.82, hoopGap: 10, rim: '#E0532F',
    accent: '#2F8F86', accentSoft: '#9FD3B5', highlighter: '#F7D45C', hlOp: 0.58,
    tape: '#9FD3B5', tapeOp: 0.85, tapeStripe: '#FFFFFF', tapeStripeOp: 0.4, tapeStroke: '#4E9E86',
    winTitle: '#E0342B', cta: '#F7D45C', ctaEdge: '#D9A92F', lockedFill: '#E7EFE4', stamp: '#D9482F', cardRule: '#A8D3BB',
    dots: ['#4A7FC0', '#4A7FC0', '#4A7FC0', '#2F8F86', '#2F8F86', '#2F8F86', '#C9573F', '#C9573F']
  },
  3: {
    idx: 3, key: 'essay', name: '作文本', sub: '田字格 · 第三册', roman: '第三章', bannerTitle: '作文本 · 田字格', short: '文',
    paper: '#FDF6E9', paperEdge: '#F3E7D0', fiber: '#7A5028',
    grid: '#E39A8C', gridOp: 0.62, gridCrossOp: 0.36, gridGap: 52,
    margin: '#D96A5A', marginOp: 0.65, marginX: 44, marginLw: 2.2,
    floorBase: '#FEFBF4', floorHatch: '#5A6FA8', floorHatchOp: 0.72, floorGap: 13, floorLw: 2.6, floorEdge2: '#D96A5A', floorEdge2Op: 0.6,
    obstFill: '#FFFDF6', obstHatch: '#5F8A4C', obstHatchOp: 0.88, obstGap: 11,
    hoopHatch: '#5A6FA8', hoopHatchOp: 0.82, hoopGap: 10, rim: '#D9482F',
    accent: '#C9573F', accentSoft: '#F3B4A6', highlighter: '#F7D45C', hlOp: 0.58,
    tape: '#E8907E', tapeOp: 0.85, tapeStripe: '#FFFFFF', tapeStripeOp: 0.32, tapeStroke: '#B95B4A',
    winTitle: '#D9482F', cta: '#F7D45C', ctaEdge: '#D9A92F', lockedFill: '#EDE4D3', stamp: '#D9482F', cardRule: '#E39A8C',
    dots: ['#4A7FC0', '#4A7FC0', '#4A7FC0', '#2F8F86', '#2F8F86', '#2F8F86', '#C9573F', '#C9573F']
  }
};

// ---------------- 基础手绘图元 ----------------
export function text(x, y, str, opt = {}) {
  const { size = 16, weight = 700, fill = INK, anchor = 'start', rot = 0, opacity = 1, ls = 0, family = FONT, stroke = null, sw = 0, strokeOpacity = 1, baseline = 'alphabetic' } = opt;
  const tr = rot ? ` transform="rotate(${f(rot)} ${f(x)} ${f(y)})"` : '';
  const ex = stroke ? ` stroke="${stroke}" stroke-width="${sw}" stroke-opacity="${strokeOpacity}" paint-order="stroke"` : '';
  const bl = baseline !== 'alphabetic' ? ` dominant-baseline="${baseline}"` : '';
  return `<text x="${f(x)}" y="${f(y)}" font-family="${family}" font-size="${f(size)}" font-weight="${weight}" fill="${fill}" fill-opacity="${opacity}" text-anchor="${anchor}" letter-spacing="${ls}"${bl}${tr}${ex}>${esc(str)}</text>`;
}

export function roughLine(x1, y1, x2, y2, seed, opt = {}) {
  const { amp = 1.4, passes = 2, width = 2.4, color = INK, opacity = 1 } = opt;
  const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len, ny = dx / len;
  const segs = Math.max(2, Math.round(len / 26));
  let s = '';
  for (let p = 0; p < passes; p++) {
    const pOff = p === 0 ? 0 : (h(seed * 1.7 + p * 53.3) - 0.5) * 2.6;
    let d = '';
    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const edge = (i === 0 || i === segs) ? 0.3 : 1;
      const w = (h(seed + i * 17.3 + p * 101.9) - 0.5) * 2 * amp * edge;
      const x = x1 + dx * t + nx * (w + pOff);
      const y = y1 + dy * t + ny * (w + pOff);
      d += (i === 0 ? 'M ' : 'L ') + f(x) + ' ' + f(y) + ' ';
    }
    s += `<path d="${d.trim()}" fill="none" stroke="${color}" stroke-width="${f(p === 0 ? width : width * 0.86)}" stroke-linecap="round" stroke-linejoin="round" opacity="${f(opacity * (p === 0 ? 1 : 0.85))}"/>`;
  }
  return s;
}

export function roughPolyline(pts, seed, opt = {}) {
  let s = '';
  for (let i = 0; i < pts.length - 1; i++) {
    s += roughLine(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], seed + i * 7.3, opt);
  }
  return s;
}

export function roughEllipse(cx, cy, rx, ry, seed, opt = {}) {
  const { amp = 1.2, passes = 2, width = 2.4, color = INK, opacity = 1, fill = null, fillOpacity = 1, steps = 22, tail = 0.45 } = opt;
  let s = '';
  if (fill) s += `<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(rx)}" ry="${f(ry)}" fill="${fill}" fill-opacity="${fillOpacity}"/>`;
  const base = Math.max(1, Math.max(rx, ry));
  for (let p = 0; p < passes; p++) {
    const off = p === 0 ? 0 : (h(seed + p * 7.1) - 0.5) * 2.6;
    const start = -0.5 + p * 0.6;
    let d = '';
    for (let i = 0; i <= steps; i++) {
      const a = start + (i / steps) * (Math.PI * 2 + tail);
      const rr = 1 + (h(seed + i * 13.7 + p * 57.3) - 0.5) * 2 * (amp / base);
      const x = cx + Math.cos(a) * (rx + off) * rr;
      const y = cy + Math.sin(a) * (ry + off) * rr;
      d += (i === 0 ? 'M ' : 'L ') + f(x) + ' ' + f(y) + ' ';
    }
    s += `<path d="${d.trim()}" fill="none" stroke="${color}" stroke-width="${f(p === 0 ? width : width * 0.86)}" stroke-linecap="round" stroke-linejoin="round" opacity="${f(opacity * (p === 0 ? 1 : 0.85))}"/>`;
  }
  return s;
}

export function starD(cx, cy, R, r, rot) {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const rr = i % 2 === 0 ? R : r;
    const a = rot + i * Math.PI / 5;
    pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]);
  }
  return pts.map((p, i) => (i === 0 ? 'M ' : 'L ') + f(p[0]) + ' ' + f(p[1])).join(' ') + ' Z';
}

export function star(cx, cy, R, r, rot, opt = {}) {
  const { fill = 'none', fillOpacity = 1, stroke = INK, sw = 2.4, so = 1, glint = false, shadow = false, glow = false } = opt;
  let s = '';
  if (glow) s += `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(R * 1.3)}" fill="#F7C53D" fill-opacity="0.16"/>`;
  if (shadow) s += `<ellipse cx="${f(cx)}" cy="${f(cy + R + 4)}" rx="${f(R * 0.7)}" ry="${f(R * 0.13)}" fill="rgba(43,39,36,0.12)"/>`;
  const d = starD(cx, cy, R, r, rot);
  if (fill !== 'none') s += `<path d="${d}" fill="${fill}" fill-opacity="${fillOpacity}"/>`;
  if (stroke !== 'none') {
    s += `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round" opacity="${so}"/>`;
    s += `<path d="${starD(cx + 0.8, cy - 0.6, R * 0.97, r * 0.97, rot + 0.03)}" fill="none" stroke="${stroke}" stroke-width="${f(sw * 0.55)}" stroke-linejoin="round" stroke-linecap="round" opacity="${f(so * 0.45)}"/>`;
  }
  if (glint) s += `<path d="M ${f(cx - R * 0.42)} ${f(cy - R * 0.16)} Q ${f(cx - R * 0.3)} ${f(cy - R * 0.42)} ${f(cx - R * 0.12)} ${f(cy - R * 0.52)}" fill="none" stroke="#FFFFFF" stroke-width="${f(sw * 0.72)}" stroke-linecap="round" opacity="0.72"/>`;
  return s;
}

// 斜线填充矩形（篱笆墙 / 悬空方块 / 篮架）
export function hatchRect(x, y, w, hh, opt = {}) {
  const { color = '#6CA05A', spacing = 11, seed = 1, lw = 2.4, fill = '#FFFDF6', fillOpacity = 0.94, outline = INK, outlineW = 2.8, outlineOpacity = 1, op = 1 } = opt;
  if (w <= 0 || hh <= 0) return '';
  const H = hh;
  const id = uid('clip');
  let s = `<defs><clipPath id="${id}"><rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(H)}"/></clipPath></defs>`;
  s += `<g clip-path="url(#${id})">`;
  s += `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(H)}" fill="${fill}" fill-opacity="${fillOpacity}"/>`;
  const start = -H + (((seed * 5) % spacing) + spacing) % spacing;
  let d = '';
  for (let dd = start; dd < w; dd += spacing) {
    const x1 = x + dd + (h(seed + dd) - 0.5) * 1.8, y1 = y + H;
    const x2 = x + dd + H + (h(seed + dd + 7) - 0.5) * 1.8, y2 = y;
    d += `M ${f(x1)} ${f(y1)} L ${f(x2)} ${f(y2)} `;
  }
  s += `<path d="${d.trim()}" fill="none" stroke="${color}" stroke-width="${lw}" stroke-linecap="round" opacity="${op}"/>`;
  s += '</g>';
  if (outline) {
    s += roughLine(x, y, x + w, y, seed + 1, { amp: 1.3, passes: 2, width: outlineW, color: outline, opacity: outlineOpacity });
    s += roughLine(x, y + H, x + w, y + H, seed + 2, { amp: 1.3, passes: 2, width: outlineW, color: outline, opacity: outlineOpacity });
    s += roughLine(x, y, x, y + H, seed + 3, { amp: 1.3, passes: 2, width: outlineW, color: outline, opacity: outlineOpacity });
    s += roughLine(x + w, y, x + w, y + H, seed + 4, { amp: 1.3, passes: 2, width: outlineW, color: outline, opacity: outlineOpacity });
  }
  return s;
}

// 纸胶带（锯齿边 + 斜纹 + 可选投影）
export function washi(cx, cy, w, h, rot, opt = {}) {
  const { fill = '#F0CF7C', fillOp = 0.85, stripe = '#FFFFFF', stripeOp = 0.35, gap = 7, stroke = null, strokeOp = 0.5, teeth = 3, shadow = false, dep = 4 } = opt;
  const hw = w / 2, hh = h / 2;
  const pts = [];
  pts.push([-hw + dep, -hh]);
  pts.push([hw - dep, -hh]);
  for (let i = 1; i <= teeth * 2; i++) pts.push([i % 2 ? hw - dep : hw, -hh + i * h / (teeth * 2)]);
  pts.push([-hw + dep, hh]);
  for (let i = teeth * 2 - 1; i >= 1; i--) pts.push([i % 2 ? -hw + dep : -hw, -hh + i * h / (teeth * 2)]);
  const pd = pts.map((p, i) => (i === 0 ? 'M ' : 'L ') + f(p[0]) + ' ' + f(p[1])).join(' ') + ' Z';
  let s = `<g transform="translate(${f(cx)} ${f(cy)}) rotate(${f(rot)})">`;
  if (shadow) s += `<path d="${pd}" transform="translate(2.5 3.5)" fill="rgba(60,45,20,0.16)"/>`;
  s += `<path d="${pd}" fill="${fill}" fill-opacity="${fillOp}"/>`;
  if (stripe) {
    const id = uid('wclip');
    s += `<defs><clipPath id="${id}"><path d="${pd}"/></clipPath></defs>`;
    let d = '';
    for (let d0 = -w; d0 < w; d0 += gap) d += `M ${f(d0)} ${f(hh + 2)} L ${f(d0 + h)} ${f(-hh - 2)} `;
    s += `<path d="${d.trim()}" clip-path="url(#${id})" fill="none" stroke="${stripe}" stroke-width="2.6" stroke-opacity="${stripeOp}" stroke-linecap="round"/>`;
  }
  if (stroke) s += `<path d="${pd}" fill="none" stroke="${stroke}" stroke-width="1.4" stroke-opacity="${strokeOp}" stroke-linejoin="round"/>`;
  s += `<path d="M ${f(-hw + dep + 3)} ${f(-hh + 2.4)} L ${f(hw - dep - 3)} ${f(-hh + 2.4)}" stroke="#FFFFFF" stroke-width="1.6" stroke-opacity="0.45" stroke-linecap="round" fill="none"/>`;
  s += '</g>';
  return s;
}

// 手绘按钮
export function buttonSvg(cx, cy, w, h, label, opt = {}) {
  const { fill = '#FFFEF8', edge = '#E6DCC6', rot = 0, font = 24, shadow = true, glow = false, shine = false } = opt;
  const x = -w / 2, y = -h / 2;
  let s = `<g transform="translate(${f(cx)} ${f(cy)}) rotate(${f(rot)})">`;
  if (glow) s += `<rect x="${f(x - 4)}" y="${f(y - 4)}" width="${f(w + 8)}" height="${f(h + 8)}" rx="5" fill="none" stroke="#F7D45C" stroke-width="2.4" stroke-opacity="0.55"/>`;
  if (shadow) {
    s += `<rect x="${f(x + 2)}" y="${f(y + 4)}" width="${f(w)}" height="${f(h)}" rx="2" fill="rgba(60,45,20,0.16)"/>`;
    s += `<rect x="${f(x)}" y="${f(y + 3)}" width="${f(w)}" height="${f(h)}" rx="2" fill="${edge}"/>`;
  }
  s += `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="1.5" fill="${fill}"/>`;
  s += `<line x1="${f(x + 8)}" y1="${f(y + 5)}" x2="${f(x + w - 8)}" y2="${f(y + 5)}" stroke="#FFFFFF" stroke-opacity="0.62" stroke-width="2" stroke-linecap="round"/>`;
  s += roughLine(x, y, x + w, y, 701, { amp: 1.2, passes: 2, width: 3 });
  s += roughLine(x, y + h, x + w, y + h, 702, { amp: 1.2, passes: 2, width: 3 });
  s += roughLine(x, y, x, y + h, 703, { amp: 1.2, passes: 2, width: 3 });
  s += roughLine(x + w, y, x + w, y + h, 704, { amp: 1.2, passes: 2, width: 3 });
  if (shine) s += `<path d="M ${f(x + w - 26)} ${f(y + 12)} l 9 -6 M ${f(x + w - 20)} ${f(y + 18)} l 9 -6" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" opacity="0.8" fill="none"/>`;
  s += text(0, 1.5, label, { size: font, weight: 700, fill: INK, anchor: 'middle', baseline: 'middle' });
  s += '</g>';
  return s;
}

// 小锁
export function lockSvg(x, y, opt = {}) {
  const { fill = '#2B2724', op = 0.42, paper = '#ECE6D6', scale = 1, rot = 0 } = opt;
  let s = `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${scale})">`;
  s += `<path d="M -10.5 0 L -10.5 -6 A 10.5 10.5 0 0 1 10.5 -6 L 10.5 0" fill="none" stroke="${fill}" stroke-opacity="${op}" stroke-width="3.8" stroke-linecap="round"/>`;
  s += `<rect x="-16" y="-1" width="32" height="23" rx="4" fill="${fill}" fill-opacity="${op}"/>`;
  s += `<circle cx="0" cy="8" r="3.4" fill="${paper}"/>`;
  s += `<rect x="-1.5" y="8" width="3" height="8" fill="${paper}"/>`;
  s += '</g>';
  return s;
}

// ============================================================
// 章节纸张生成
// ============================================================
export function paperBg(ch, H = 1000, opt = {}) {
  const { decor = true, W = 600 } = opt;
  const floorY = H - 78;
  let s = '';
  const sheenId = uid('sheen');
  s += `<defs><linearGradient id="${sheenId}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFFFFF" stop-opacity="0.32"/><stop offset="0.5" stop-color="#FFFFFF" stop-opacity="0"/><stop offset="1" stop-color="#7A5A2A" stop-opacity="0.07"/></linearGradient></defs>`;
  // 纸张底色
  s += `<rect x="0" y="0" width="${W}" height="${H}" fill="${ch.paper}"/>`;
  s += `<rect x="0" y="0" width="${W}" height="${H}" fill="url(#${sheenId})"/>`;
  // 纸纤维 + 斑点（确定性伪随机）
  let fib = '';
  for (let i = 0; i < 70; i++) {
    const x = h(i * 3.13 + 1) * W, y = h(i * 5.71 + 9) * H;
    const a = (h(i * 7.7) - 0.5) * 0.9, len = 4 + h(i * 2.9) * 9;
    fib += `M ${f(x)} ${f(y)} l ${f(Math.cos(a) * len)} ${f(Math.sin(a) * len)} `;
  }
  s += `<path d="${fib.trim()}" fill="none" stroke="${ch.fiber}" stroke-width="1" stroke-linecap="round" opacity="0.06"/>`;
  let specks = '';
  for (let i = 0; i < 420; i++) {
    const x = h(i * 1.37 + 3) * W, y = h(i * 2.11 + 7) * H, r = 0.4 + h(i * 4.3) * 1.3;
    if (i % 2 === 0) specks += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${ch.fiber}" fill-opacity="0.045"/>`;
    else specks += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="#FFFFFF" fill-opacity="0.4"/>`;
  }
  s += specks;

  // ---------- 版式线条 ----------
  if (ch.key === 'math') {
    let d = '';
    for (let y = ch.ruleStart; y < H - 6; y += ch.ruleGap) {
      for (let x = 0; x <= W; x += 100) {
        const yy = y + (h(y * 0.37 + x * 0.11) - 0.5) * 1.6;
        d += (x === 0 ? 'M ' : 'L ') + x + ' ' + f(yy) + ' ';
      }
    }
    s += `<path d="${d.trim()}" fill="none" stroke="${ch.rule}" stroke-width="${ch.ruleLw}" stroke-linecap="round" opacity="${ch.ruleOp}"/>`;
    s += roughLine(ch.marginX, 0, ch.marginX, H, 88, { amp: 1.6, passes: 2, width: ch.marginLw, color: ch.margin, opacity: ch.marginOp });
  } else if (ch.key === 'grid') {
    let dMinor = '', dMajor = '';
    for (let x = 13; x <= W; x += ch.gridGap) {
      const major = Math.round((x - 13) / ch.gridGap) % 4 === 0;
      let dd = '';
      for (let y = 0; y <= H; y += 80) dd += (y === 0 ? 'M ' : 'L ') + f(x + (h(x * 0.31 + y * 0.07) - 0.5) * 1.0) + ' ' + y + ' ';
      if (major) dMajor += dd; else dMinor += dd;
    }
    for (let y = 27; y <= H; y += ch.gridGap) {
      const major = Math.round((y - 27) / ch.gridGap) % 4 === 0;
      let dd = '';
      for (let x = 0; x <= W; x += 80) dd += (x === 0 ? 'M ' : 'L ') + x + ' ' + f(y + (h(y * 0.41 + x * 0.09) - 0.5) * 1.0) + ' ';
      if (major) dMajor += dd; else dMinor += dd;
    }
    s += `<path d="${dMinor.trim()}" fill="none" stroke="${ch.grid}" stroke-width="1.6" opacity="${ch.gridOp}"/>`;
    s += `<path d="${dMajor.trim()}" fill="none" stroke="${ch.gridMajor}" stroke-width="2.2" opacity="${ch.gridMajorOp}"/>`;
    s += roughLine(ch.marginX, 0, ch.marginX, H, 88, { amp: 1.5, passes: 2, width: ch.marginLw, color: ch.margin, opacity: ch.marginOp });
  } else {
    // 田字格：外框实线 + 内部虚线十字 + 双红线
    const gs = ch.gridGap, gx0 = 44, gy0 = 30;
    let dSolid = '', dCrossH = '', dCrossV = '';
    const cols = Math.ceil((W - gx0) / gs) + 1;
    const rows = Math.ceil((floorY - gy0) / gs);
    for (let c = 0; c <= cols; c++) {
      const x = gx0 + c * gs;
      if (x > W + 2) break;
      let dd = '';
      for (let y = gy0; y <= floorY; y += 90) dd += (y === gy0 ? 'M ' : 'L ') + f(x + (h(x * 0.27 + y * 0.05) - 0.5) * 1.0) + ' ' + y + ' ';
      dSolid += dd;
    }
    for (let r = 0; r <= rows; r++) {
      const y = gy0 + r * gs;
      if (y > floorY + 2) break;
      let dd = '';
      for (let x = gx0; x <= W; x += 90) dd += (x === gx0 ? 'M ' : 'L ') + x + ' ' + f(y + (h(y * 0.33 + x * 0.07) - 0.5) * 0.9) + ' ';
      dSolid += dd;
    }
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = gx0 + c * gs, y = gy0 + r * gs;
        if (x + gs > W + 2 || y + gs > floorY + 2) continue;
        dCrossH += `M ${x + 5} ${y + gs / 2} L ${x + gs - 5} ${y + gs / 2} `;
        dCrossV += `M ${x + gs / 2} ${y + 5} L ${x + gs / 2} ${y + gs - 5} `;
      }
    }
    s += `<path d="${dSolid.trim()}" fill="none" stroke="${ch.grid}" stroke-width="1.8" opacity="${ch.gridOp}"/>`;
    s += `<path d="${dCrossH.trim()}" fill="none" stroke="${ch.grid}" stroke-width="1.2" stroke-dasharray="5 5" stroke-linecap="round" opacity="${ch.gridCrossOp}"/>`;
    s += `<path d="${dCrossV.trim()}" fill="none" stroke="${ch.grid}" stroke-width="1.2" stroke-dasharray="5 5" stroke-linecap="round" opacity="${ch.gridCrossOp}"/>`;
    s += roughLine(44, 0, 44, H, 88, { amp: 1.4, passes: 2, width: 2.2, color: ch.margin, opacity: ch.marginOp });
    s += roughLine(50, 0, 50, H, 91, { amp: 1.2, passes: 1, width: 1.4, color: ch.margin, opacity: 0.5 });
  }

  // ---------- 装订 ----------
  if (ch.key === 'math') {
    for (let hy = 64; hy < H - 10; hy += 66) {
      s += `<circle cx="12" cy="${hy}" r="7" fill="#E9E1CF" stroke="rgba(43,39,36,0.25)" stroke-width="1.6"/>`;
      s += `<path d="M 6.5 ${hy - 2} A 7 7 0 0 1 12 ${hy - 7}" fill="none" stroke="rgba(43,39,36,0.12)" stroke-width="1.4" stroke-linecap="round"/>`;
    }
  } else if (ch.key === 'grid') {
    // 双线圈：每 66px 一组双环 + 打孔
    for (let hy = 64; hy < H - 10; hy += 66) {
      s += `<circle cx="24" cy="${hy}" r="4.4" fill="${ch.paperEdge}" stroke="rgba(43,39,36,0.28)" stroke-width="1.4"/>`;
      for (const off of [-4.6, 4.6]) {
        const y = hy + off;
        s += `<rect x="-3" y="${f(y - 5.6)}" width="30" height="11.2" rx="5.6" fill="none" stroke="#8A9994" stroke-width="2.6"/>`;
        s += `<path d="M 0 ${f(y - 2)} L 24 ${f(y - 2)}" fill="none" stroke="#D3DEDA" stroke-width="1.2" stroke-linecap="round" opacity="0.9"/>`;
      }
    }
  } else {
    // 线装书：左侧短针脚 + 两枚装订孔
    let d = '';
    for (let sy = 34; sy < H - 20; sy += 26) {
      const j = (h(sy * 0.7) - 0.5) * 1.2;
      d += `M ${f(4 + j)} ${sy} L ${f(24 + j)} ${sy + (h(sy * 1.3) - 0.5) * 1.2} `;
    }
    s += `<path d="${d.trim()}" fill="none" stroke="#B9826B" stroke-width="2" stroke-linecap="round" opacity="0.62"/>`;
    for (const hy of [Math.round(H * 0.16), Math.round(H * 0.84)]) {
      s += `<circle cx="14" cy="${hy}" r="8" fill="${ch.paperEdge}" stroke="rgba(43,39,36,0.24)" stroke-width="1.6"/>`;
    }
  }

  // ---------- 地板 ----------
  const fh = 78, id = uid('floor');
  s += `<defs><clipPath id="${id}"><rect x="0" y="${floorY}" width="${W}" height="${fh}"/></clipPath></defs>`;
  s += `<g clip-path="url(#${id})">`;
  s += `<rect x="0" y="${floorY}" width="${W}" height="${fh}" fill="${ch.floorBase}"/>`;
  let fd = '';
  for (let fx = -fh; fx < W + fh; fx += ch.floorGap) {
    const x1 = fx + (h(fx * 0.21) - 0.5) * 2.5, y1 = H + 2;
    const x2 = fx + fh + 2 + (h(fx * 0.21 + 5) - 0.5) * 2.5, y2 = floorY - 2;
    fd += `M ${f(x1)} ${f(y1)} L ${f(x2)} ${f(y2)} `;
  }
  s += `<path d="${fd.trim()}" fill="none" stroke="${ch.floorHatch}" stroke-width="${ch.floorLw}" stroke-linecap="round" opacity="${ch.floorHatchOp}"/>`;
  s += '</g>';
  s += roughLine(-6, floorY, W + 6, floorY, 120, { amp: 1.4, passes: 2, width: 3.2 });
  s += roughLine(-6, floorY + 5, W + 6, floorY + 5, 126, { amp: 1.2, passes: 1, width: 1.8, color: ch.floorEdge2, opacity: ch.floorEdge2Op });
  // 地板上沿第二道装饰（章节细节）
  if (ch.key === 'grid') {
    let d = '';
    for (let x = 24; x < W; x += 96) d += `M ${x} ${floorY + 9} L ${x + 44} ${floorY + 9} `;
    s += `<path d="${d.trim()}" fill="none" stroke="${ch.highlighter}" stroke-width="3.2" stroke-linecap="round" opacity="0.6"/>`;
  } else if (ch.key === 'essay') {
    let d = '';
    for (let x = 18; x < W; x += 74) d += `M ${x} ${floorY + 9.5} L ${x + 34} ${floorY + 9.5} `;
    s += `<path d="${d.trim()}" fill="none" stroke="${ch.margin}" stroke-width="2.4" stroke-linecap="round" opacity="0.62"/>`;
  }

  if (decor) s += decorSky(ch, H, floorY);
  return { svg: s, floorY };
}

// ---------------- 页眉涂鸦 / 贴纸（预渲染进背景层） ----------------
export function decorSky(ch, H = 1000, floorY = H - 78) {
  let s = '';
  // --- 标题两侧小贴纸 ---
  if (ch.key === 'math') {
    s += star(210, 22, 6.5, 2.9, -Math.PI / 2, { fill: '#F6C33C', sw: 1.8, so: 0.9 });
    s += star(390, 21, 5.5, 2.5, -Math.PI / 2 + 0.2, { fill: '#F6C33C', sw: 1.6, so: 0.85 });
  } else if (ch.key === 'grid') {
    s += `<g transform="translate(204 16) rotate(-8)" opacity="0.9"><rect x="-9" y="-9" width="7" height="7" fill="none" stroke="${ch.accent}" stroke-width="1.8"/><rect x="2" y="-9" width="7" height="7" fill="none" stroke="${ch.accent}" stroke-width="1.8"/><rect x="-9" y="2" width="7" height="7" fill="none" stroke="${ch.accent}" stroke-width="1.8"/><rect x="2" y="2" width="7" height="7" fill="#F7D45C" stroke="${ch.accent}" stroke-width="1.8"/></g>`;
    s += star(392, 21, 5.5, 2.5, -Math.PI / 2, { fill: '#F7C53D', sw: 1.6, so: 0.85 });
  } else {
    s += `<g transform="translate(203 22) rotate(-6)"><rect x="-11" y="-11" width="22" height="22" fill="none" stroke="${ch.margin}" stroke-width="1.4" opacity="0.75"/><path d="M -11 0 L 11 0 M 0 -11 L 0 11" stroke="${ch.margin}" stroke-width="1" stroke-dasharray="3 3" opacity="0.55"/>${text(0, 5.5, '文', { size: 16, weight: 700, fill: ch.accent, anchor: 'middle', opacity: 0.8 })}</g>`;
    s += `<circle cx="392" cy="21" r="7" fill="none" stroke="${ch.stamp}" stroke-width="1.8" opacity="0.7"/>${text(392, 24.5, '优', { size: 10, weight: 700, fill: ch.stamp, anchor: 'middle', opacity: 0.78 })}`;
  }

  if (ch.key === 'math') {
    // 纸飞机 + 虚线轨迹
    s += `<path d="M 432 176 C 448 158 466 184 458 163 C 452 146 480 148 492 146" fill="none" stroke="${ch.floorHatch}" stroke-width="2" stroke-dasharray="6 6" stroke-linecap="round" opacity="0.55"/>`;
    s += `<g transform="translate(503 146) rotate(-10)"><path d="M 30 0 L -24 -16 L -8 0 Z" fill="#FFFDF6" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/><path d="M 30 0 L -24 16 L -8 0 Z" fill="#FFF8E8" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/><path d="M 30 0 L -8 0 L -16 6 Z" fill="#F4E4C4" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/><path d="M -2 -2 L 12 -1" stroke="${ch.rim}" stroke-width="2.2" stroke-linecap="round" opacity="0.8"/></g>`;
    // 云
    s += `<path d="M 392 124 C 388 110 402 102 414 110 C 418 94 442 92 448 108 C 460 102 474 112 470 124 C 462 131 398 131 392 124 Z" fill="#FFFFFF" fill-opacity="0.55" stroke="${ch.floorHatch}" stroke-width="2.2" stroke-linejoin="round" opacity="0.55"/>`;
    // 算术涂鸦
    s += text(384, 236, '1 + 1 = 2', { size: 15, fill: INK, opacity: 0.34, rot: -4 });
    s += text(472, 268, 'π ≈ 3.14', { size: 15, fill: INK, opacity: 0.32, rot: 3 });
    s += text(548, 222, 'x²', { size: 17, fill: INK, opacity: 0.34, rot: -6 });
    s += text(544, 292, '√2', { size: 15, fill: INK, opacity: 0.3, rot: 5 });
    s += `<path d="M 420 288 q 7 -8 14 0 M 462 226 q 6 -7 12 0" fill="none" stroke="${INK}" stroke-width="1.6" stroke-linecap="round" opacity="0.26"/>`;
  } else if (ch.key === 'grid') {
    // 云
    s += `<path d="M 368 118 C 364 104 378 96 390 104 C 394 88 418 86 424 102 C 436 96 450 106 446 118 C 438 125 374 125 368 118 Z" fill="#FFFFFF" fill-opacity="0.55" stroke="#7FBFA8" stroke-width="2.2" stroke-linejoin="round" opacity="0.6"/>`;
    // 三角尺
    s += `<g transform="translate(396 160) rotate(-8)" opacity="0.85"><path d="M -26 20 L 26 20 L -26 -22 Z" fill="#FFFDF6" fill-opacity="0.7" stroke="${ch.accent}" stroke-width="2.2" stroke-linejoin="round"/><path d="M -14 12 L 8 12 L -14 -8 Z" fill="none" stroke="${ch.accent}" stroke-width="1.4" stroke-linejoin="round" opacity="0.6"/><path d="M -20 16 L -20 10 M -14 16 L -14 10 M -8 16 L -8 10" stroke="${ch.accent}" stroke-width="1.2" opacity="0.6"/></g>`;
    // 直尺
    s += `<g transform="translate(524 150) rotate(-20)" opacity="0.9"><rect x="-64" y="-9" width="128" height="18" rx="2" fill="#FFFDF6" fill-opacity="0.8" stroke="${ch.accent}" stroke-width="2.2"/>`;
    for (let tx = -56; tx <= 56; tx += 8) s += `<path d="M ${tx} -9 L ${tx} ${-9 + (Math.abs(tx) % 32 === 0 ? 9 : 6)}" stroke="${ch.accent}" stroke-width="1.4" opacity="0.75"/>`;
    s += '</g>';
    // 便利贴
    s += `<g transform="translate(482 236) rotate(4)"><rect x="-27" y="-25" width="60" height="60" fill="rgba(60,45,20,0.12)"/><path d="M -30 -30 L 30 -30 L 30 22 L 22 30 L -30 30 Z" fill="#FFF3A8" stroke="${ch.tapeStroke}" stroke-width="1.8" stroke-linejoin="round"/>`;
    s += `<path d="M 30 22 L 22 22 L 22 30 Z" fill="#F0DC7E" stroke="${ch.tapeStroke}" stroke-width="1.4" stroke-linejoin="round"/>`;
    s += washi(0, -31, 34, 10, -2, { fill: ch.tape, fillOp: 0.9, stripe: null, stroke: ch.tapeStroke });
    s += text(0, 8, 'πr²', { size: 20, fill: INK, opacity: 0.74, anchor: 'middle', rot: -2 });
    s += '</g>';
    // 迷你折线图
    s += `<g opacity="0.85"><path d="M 538 292 L 592 292 M 538 292 L 538 236" fill="none" stroke="${ch.accent}" stroke-width="1.6" stroke-linecap="round" opacity="0.6"/>`;
    s += `<path d="M 541 278 L 555 258 L 568 268 L 587 242" fill="none" stroke="#E0532F" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></g>`;
    for (const p of [[541, 278], [555, 258], [568, 268], [587, 242]]) s += `<circle cx="${p[0]}" cy="${p[1]}" r="3" fill="#FFFDF6" stroke="#E0532F" stroke-width="1.8"/>`;
  } else {
    // 红印章「优」
    s += `<g transform="translate(536 136) rotate(-12)" opacity="0.78"><circle cx="0" cy="0" r="24" fill="none" stroke="${ch.stamp}" stroke-width="2.8"/>${roughEllipse(0, 0, 19, 19, 951, { amp: 0.9, passes: 1, width: 1.3, color: ch.stamp, opacity: 0.9 })}${text(0, 8, '优', { size: 24, weight: 700, fill: ch.stamp, anchor: 'middle', rot: 0 })}</g>`;
    // 纸鹤
    s += `<g transform="translate(432 144) rotate(-5)" opacity="0.85"><path d="M -24 9 L 0 -6 L 28 10 L 2 18 Z" fill="#FFFDF6" fill-opacity="0.85" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/><path d="M 0 -6 L 8 -34 L 20 -4 Z" fill="#FFF8EA" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/><path d="M -24 9 L -38 -2 L -31 12 Z" fill="#FFFDF6" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/><path d="M 28 10 L 44 -4 L 36 12 Z" fill="#FFFDF6" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/><path d="M -38 -2 L -44 0" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/></g>`;
    // 竖排小字
    const vs = '今日宜投篮';
    for (let i = 0; i < vs.length; i++) s += text(574, 190 + i * 23, vs[i], { size: 14, fill: INK, anchor: 'middle', opacity: 0.32 });
    // 墨点
    s += `<ellipse cx="470" cy="226" rx="5" ry="3.6" fill="${INK}" opacity="0.16" transform="rotate(-20 470 226)"/>`;
    s += `<circle cx="484" cy="242" r="2.8" fill="${INK}" opacity="0.16"/><circle cx="390" cy="230" r="3.2" fill="${INK}" opacity="0.14"/>`;
    // 叶枝
    s += `<g transform="translate(510 272) rotate(18)" opacity="0.8"><path d="M 0 18 C -2 6 2 -8 6 -20" fill="none" stroke="#5F8A4C" stroke-width="2" stroke-linecap="round"/><path d="M 1 6 C -12 4 -14 -6 -4 -4 C 2 -3 2 2 1 6 Z" fill="#A9C99A" fill-opacity="0.7" stroke="#5F8A4C" stroke-width="1.6"/><path d="M 3 -6 C 14 -8 16 -18 6 -16 C 0 -15 0 -10 3 -6 Z" fill="#A9C99A" fill-opacity="0.7" stroke="#5F8A4C" stroke-width="1.6"/><path d="M 4 -2 C 14 0 20 -6 12 -10 C 6 -11 3 -7 4 -2 Z" fill="#A9C99A" fill-opacity="0.55" stroke="#5F8A4C" stroke-width="1.5"/></g>`;
  }

  // --- 地板角落小涂鸦（避开提示文字与角色） ---
  if (ch.key === 'math') {
    s += `<path d="M 520 ${floorY + 46} q 8 -8 16 0 M 546 ${floorY + 52} q 6 -6 12 0" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" opacity="0.75"/>`;
    s += text(566, floorY + 50, 'x²', { size: 15, fill: '#FFFFFF', opacity: 0.8, anchor: 'middle', rot: 8 });
  } else if (ch.key === 'grid') {
    s += `<path d="M 536 ${floorY + 42} l 12 12 M 548 ${floorY + 42} l -12 12" stroke="${ch.highlighter}" stroke-width="3.4" stroke-linecap="round" opacity="0.85"/>`;
    s += `<circle cx="574" cy="${floorY + 50}" r="6" fill="none" stroke="#FFFFFF" stroke-width="2.4" opacity="0.8"/>`;
  } else {
    let d = '';
    for (let x = 512; x < 588; x += 22) d += `M ${x} ${floorY + 46} l 12 0 `;
    s += `<path d="${d.trim()}" fill="none" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round" opacity="0.72"/>`;
    s += `<circle cx="574" cy="${floorY + 54}" r="4" fill="${ch.margin}" opacity="0.7"/>`;
  }
  return s;
}

// ============================================================
// 场景元素：篮架 / 路障 / 星星 / 角色 / 球 / 公式卡 / HUD
// ============================================================
export function hoopSvg(ch, rimX, rimY, floorY) {
  const rimW = 104, boardH = 132, poleW = 18;
  const rimL = rimX - rimW / 2, rimR = rimX + rimW / 2, bbX = rimR + 4;
  let s = '';
  // 立柱
  s += hatchRect(bbX, rimY + 6, poleW, floorY - (rimY + 6), { color: ch.hoopHatch, spacing: ch.hoopGap, seed: 60, fill: '#FFFDF6', fillOpacity: 0.92, lw: 2.2, outline: null, op: ch.hoopHatchOp });
  s += roughLine(bbX, rimY + 6, bbX, floorY, 300, { amp: 1.2, passes: 2, width: 2.8 });
  s += roughLine(bbX + poleW, rimY + 6, bbX + poleW, floorY, 310, { amp: 1.2, passes: 2, width: 2.8 });
  // 背板
  s += hatchRect(bbX, rimY - boardH, poleW, boardH + 8, { color: ch.hoopHatch, spacing: ch.hoopGap, seed: 70, fill: '#FFFDF6', fillOpacity: 0.92, lw: 2.2, outline: null, op: ch.hoopHatchOp });
  s += roughLine(bbX, rimY - boardH, bbX + poleW, rimY - boardH, 410, { amp: 1.0, passes: 2, width: 2.8 });
  s += roughLine(bbX, rimY - boardH, bbX, rimY + 6, 420, { amp: 1.2, passes: 2, width: 2.8 });
  s += roughLine(bbX + poleW, rimY - boardH, bbX + poleW, rimY + 6, 430, { amp: 1.2, passes: 2, width: 2.8 });
  // 背板瞄准框
  s += `<rect x="${bbX + 4.5}" y="${rimY - 76}" width="9" height="42" fill="none" stroke="#FFFDF6" stroke-width="3.4" opacity="0.95"/>`;
  s += `<rect x="${bbX + 4.5}" y="${rimY - 76}" width="9" height="42" fill="none" stroke="rgba(43,39,36,0.55)" stroke-width="1.4"/>`;
  // 篮网
  const topY = rimY + 3, botY = rimY + 72, nbL = rimX - 22, nbR = rimX + 22, netTopL = rimL + 5, netTopR = rimR - 5;
  s += `<path d="M ${netTopL} ${topY} L ${netTopR} ${topY} L ${nbR} ${botY} L ${nbL} ${botY} Z" fill="#FFFFFF" fill-opacity="0.72"/>`;
  let nd = '';
  const cols = 5;
  const TX = i => netTopL + (netTopR - netTopL) * (i / (cols - 1));
  const BX = i => nbL + (nbR - nbL) * (0.06 + 0.88 * (i / (cols - 1)));
  for (let i = 0; i < cols; i++) {
    const tx = TX(i), bx = BX(i), side = tx < rimX ? -1 : 1, mx = (tx + bx) / 2 + side * 3;
    nd += `M ${f(tx)} ${topY} Q ${f(mx)} ${f(rimY + 72 * 0.55)} ${f(bx)} ${botY} `;
  }
  for (let r = 1; r <= 3; r++) {
    const fr = r / 4, baseY = rimY + 72 * fr;
    for (let k = 0; k < cols; k++) {
      const t2 = TX(k), b2 = BX(k);
      const x = t2 + (b2 - t2) * fr + Math.sin(fr * Math.PI) * ((t2 < rimX ? -1 : 1) * 2);
      const y = baseY + (((k + r) % 2) ? 3.5 : -2.5) * fr * 1.4;
      nd += (k === 0 ? 'M ' : 'L ') + f(x) + ' ' + f(y) + ' ';
    }
  }
  s += `<path d="${nd.trim()}" fill="none" stroke="rgba(43,39,36,0.78)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`;
  // 篮圈
  s += `<line x1="${rimL}" y1="${rimY}" x2="${rimR}" y2="${rimY}" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>`;
  s += `<line x1="${rimL}" y1="${rimY}" x2="${rimR}" y2="${rimY}" stroke="${ch.rim}" stroke-width="6" stroke-linecap="round"/>`;
  s += `<line x1="${rimL + 8}" y1="${rimY - 1.9}" x2="${rimR - 8}" y2="${rimY - 1.9}" stroke="#FFE0BA" stroke-width="1.8" stroke-linecap="round" opacity="0.75"/>`;
  for (const ex of [rimL, rimR]) {
    s += `<ellipse cx="${ex}" cy="${rimY}" rx="6.5" ry="9.5" fill="none" stroke="${INK}" stroke-width="3"/>`;
    s += `<ellipse cx="${ex}" cy="${rimY}" rx="6.5" ry="9.5" fill="none" stroke="${ch.rim}" stroke-width="1.6"/>`;
  }
  s += roughLine(rimR, rimY, bbX, rimY, 470, { amp: 0.8, passes: 2, width: 2.4, color: INK });
  return s;
}

export function starItem(x, y, r = 17) {
  let s = `<circle cx="${f(x)}" cy="${f(y)}" r="27" fill="#F6C33C" fill-opacity="0.16"/>`;
  s += star(x, y, r, r * 0.447, -Math.PI / 2, { fill: '#F6C33C', sw: 2.8 });
  s += `<path d="M ${f(x - 6)} ${f(y - 6)} L ${f(x - 2)} ${f(y - 10)}" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" opacity="0.75"/>`;
  s += `<path d="M ${f(x + 19)} ${f(y - 23)} L ${f(x + 29)} ${f(y - 23)} M ${f(x + 24)} ${f(y - 28)} L ${f(x + 24)} ${f(y - 18)}" fill="none" stroke="#E2A828" stroke-width="2" stroke-linecap="round" opacity="0.7"/>`;
  return s;
}

export function characterSvg(x, baseY) {
  let s = `<g transform="translate(${x} ${baseY})">`;
  s += `<ellipse cx="0" cy="2" rx="22" ry="5" fill="rgba(43,39,36,0.15)"/>`;
  s += roughLine(-7, -9, -9, -1, 940, { amp: 1.0, passes: 2, width: 3.2 });
  s += roughLine(7, -9, 9, -1, 944, { amp: 1.0, passes: 2, width: 3.2 });
  s += roughLine(-16, -34, -27, -23, 948, { amp: 1.0, passes: 2, width: 3.0 });
  s += roughLine(15, -38, 27, -50, 952, { amp: 1.0, passes: 2, width: 3.0 });
  s += `<ellipse cx="0" cy="-30" rx="19" ry="22" fill="#EE9A42"/>`;
  s += `<ellipse cx="-6" cy="-36" rx="12" ry="12" fill="#F8B25C" opacity="0.75"/>`;
  s += roughEllipse(0, -30, 19, 22, 930, { amp: 1.1, passes: 2, width: 2.8 });
  s += `<circle cx="-6.5" cy="-36" r="2.6" fill="${INK}"/><circle cx="5.5" cy="-36" r="2.6" fill="${INK}"/>`;
  s += `<path d="M -5 -29 Q 0 -24.5 5 -29" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>`;
  s += `<circle cx="-12" cy="-31" r="3" fill="#E0532F" opacity="0.35"/><circle cx="11" cy="-31" r="3" fill="#E0532F" opacity="0.35"/>`;
  s += '</g>';
  return s;
}

export function ballSvg(x, y, r = 24, floorY = 922) {
  const id = uid('ballgrad');
  let s = `<defs><radialGradient id="${id}" cx="0.32" cy="0.28" r="0.85"><stop offset="0" stop-color="#F7AA58"/><stop offset="0.55" stop-color="#E8863A"/><stop offset="1" stop-color="#C9671F"/></radialGradient></defs>`;
  s += `<ellipse cx="${x}" cy="${floorY + 4}" rx="28" ry="6" fill="rgba(43,39,36,0.2)"/>`;
  s += `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#${id})"/>`;
  const seam = '#7C3B12';
  for (let i = 0; i < 5; i++) {
    const ang = 0.22 + (i / 4) * 0.95;
    const hx = x + Math.cos(ang) * r * 0.84, hy = y + Math.sin(ang) * r * 0.84;
    s += `<line x1="${f(hx - 7)}" y1="${f(hy - 4)}" x2="${f(hx + 4)}" y2="${f(hy + 8)}" stroke="rgba(120,55,15,0.35)" stroke-width="2.2" stroke-linecap="round"/>`;
  }
  s += roughLine(x, y - r + 1, x, y + r - 1, 510, { amp: 1.0, passes: 1, width: 2.2, color: seam });
  s += roughLine(x - r + 1, y, x + r - 1, y, 520, { amp: 1.0, passes: 1, width: 2.2, color: seam });
  s += `<path d="M ${x - r * 0.72} ${y - r * 0.69} Q ${x - r * 1.22} ${y} ${x - r * 0.72} ${y + r * 0.69}" fill="none" stroke="${seam}" stroke-width="2.2" stroke-linecap="round"/>`;
  s += `<path d="M ${x + r * 0.72} ${y - r * 0.69} Q ${x + r * 1.22} ${y} ${x + r * 0.72} ${y + r * 0.69}" fill="none" stroke="${seam}" stroke-width="2.2" stroke-linecap="round"/>`;
  s += `<path d="M ${x + Math.cos(-2.35) * r * 0.62} ${y + Math.sin(-2.35) * r * 0.62} A ${r * 0.62} ${r * 0.62} 0 0 1 ${x + Math.cos(-1.75) * r * 0.62} ${y + Math.sin(-1.75) * r * 0.62}" fill="none" stroke="#FFF0D2" stroke-width="3.2" stroke-linecap="round" opacity="0.8"/>`;
  s += roughEllipse(x, y, r, r, 500, { amp: 1.2, passes: 2, width: 2.8 });
  return s;
}

export function formulaCardSvg(ch, ox = 14, oy = 96) {
  const w = 286, h = 128;
  let s = `<g transform="rotate(-0.6 ${ox + w / 2} ${oy + h / 2})">`;
  s += `<rect x="${ox + 4}" y="${oy + 5}" width="${w}" height="${h}" fill="rgba(60,45,20,0.13)"/>`;
  s += `<rect x="${ox}" y="${oy}" width="${w}" height="${h}" fill="#FFFDF6" fill-opacity="0.93"/>`;
  s += roughLine(ox, oy, ox + w, oy, 900, { amp: 1.0, passes: 2, width: 2.2, color: INK, opacity: 0.82 });
  s += roughLine(ox, oy + h, ox + w, oy + h, 903, { amp: 1.0, passes: 2, width: 2.2, color: INK, opacity: 0.82 });
  s += roughLine(ox, oy, ox, oy + h, 906, { amp: 0.8, passes: 2, width: 2.2, color: INK, opacity: 0.82 });
  s += roughLine(ox + w, oy, ox + w, oy + h, 909, { amp: 0.8, passes: 2, width: 2.2, color: INK, opacity: 0.82 });
  s += washi(ox + 36, oy + 1, 46, 14, -11, { fill: ch.tape, fillOp: ch.tapeOp, stripe: ch.tapeStripe, stripeOp: ch.tapeStripeOp, gap: 6, teeth: 2, stroke: ch.tapeStroke, shadow: true });
  s += text(ox + 12, oy + 26, '抛体运动 · 实时弹道', { size: 14, fill: INK });
  s += `<path d="M ${ox + 12} ${oy + 30} L ${ox + 150} ${oy + 29.4}" stroke="${ch.highlighter}" stroke-width="5" stroke-linecap="round" opacity="${ch.hlOp}"/>`;
  s += text(ox + 12, oy + 47, 'x = x0 + v0·cosθ · t', { size: 15, fill: INK });
  s += text(ox + 12, oy + 67, 'y = y0 + v0·sinθ · t − ½·g·t²', { size: 15, fill: INK });
  s += roughLine(ox + 10, oy + 77, ox + w - 10, oy + 77, 912, { amp: 0.8, passes: 1, width: 1.5, color: INK, opacity: 0.35 });
  s += text(ox + 12, oy + 95, '按住向后拉，公式实时算弹道', { size: 14, fill: '#3C3630' });
  s += text(ox + 12, oy + 115, 'g = 1700 px/s² · 重力恒定', { size: 13, fill: INK, opacity: 0.62 });
  s += '</g>';
  return s;
}

// HUD 页眉（标题 / 进度点 / 右上四按钮 / 左上星数）
export function hudSvg(ch, opt = {}) {
  const { W = 600, level = 1, starsGot = 0, starsTot = 2, cleared = [1], currentIdx = 0, formulaOn = true, soundOn = true, dy = 0 } = opt;
  let s = `<g transform="translate(0 ${dy})">`;
  // 左上星数
  s += star(34, 46, 12, 5.3, -Math.PI / 2, { fill: '#F6C33C', sw: 2.2 });
  s += text(52, 53, `${starsGot}/${starsTot}`, { size: 22, fill: INK });
  // 高亮笔 + 标题
  s += `<g transform="rotate(-0.8 300 50)"><path d="M 232 50 L 368 49" stroke="${ch.highlighter}" stroke-width="13" stroke-linecap="round" opacity="${ch.hlOp}"/><path d="M 238 52 L 364 51" stroke="${ch.highlighter}" stroke-width="7" stroke-linecap="round" opacity="${ch.hlOp * 0.75}"/></g>`;
  s += text(300, 45, `${ch.name} · ${level}`, { size: 27, fill: INK, anchor: 'middle' });
  s += roughLine(236, 54, 364, 53, 705, { amp: 1.0, passes: 2, width: 2.2, color: INK, opacity: 0.45 });
  // 进度点：3+3+2 分组
  const gaps = [16, 16, 24, 16, 16, 24, 16];
  const total = gaps.reduce((a, b) => a + b, 0);
  let x = 300 - total / 2;
  for (let j = 0; j < 8; j++) {
    const col = ch.dots[j];
    if (j > 0) x += gaps[j - 1];
    if (cleared.indexOf(j) >= 0) {
      s += `<circle cx="${f(x)}" cy="71" r="5.8" fill="${col}" stroke="rgba(43,39,36,0.65)" stroke-width="2"/>`;
      s += `<path d="M ${f(x - 2.4)} 71 l 1.8 2 l 3.2 -4" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" opacity="0.95"/>`;
    } else if (j === currentIdx) {
      s += `<circle cx="${f(x)}" cy="71" r="7" fill="#FFFDF6" stroke="${INK}" stroke-width="2.2"/>`;
      s += `<circle cx="${f(x)}" cy="71" r="3" fill="${col}"/>`;
    } else {
      s += `<circle cx="${f(x)}" cy="71" r="5.4" fill="#FFFDF6" fill-opacity="0.7" stroke="rgba(43,39,36,0.5)" stroke-width="2.2"/>`;
    }
  }
  // 右上四个圆按钮
  const btns = [[W - 32, 'levels'], [W - 76, 'formula'], [W - 120, 'sound'], [W - 164, 'restart']];
  for (const [bx, kind] of btns) {
    s += `<circle cx="${bx}" cy="48.5" r="20" fill="rgba(60,45,20,0.14)"/>`;
    s += `<circle cx="${bx}" cy="46" r="20" fill="#FFFEF9"/>`;
    if (kind === 'formula' && formulaOn) s += `<circle cx="${bx}" cy="46" r="16.5" fill="${ch.highlighter}" fill-opacity="0.5"/>`;
    s += roughEllipse(bx, 46, 20, 20, 730 + bx, { amp: 1.0, passes: 2, width: 2.4, color: INK, opacity: 0.82, steps: 16, tail: 0.3 });
    if (kind === 'levels') {
      for (let r = 0; r < 2; r++) for (let c = 0; c < 2; c++) s += `<rect x="${bx - 8.2 + c * 8.2}" y="${38 + r * 8.2}" width="5.2" height="5.2" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>`;
    } else if (kind === 'formula') {
      s += text(bx, 52, 'fx', { size: 18, fill: formulaOn ? INK : 'rgba(43,39,36,0.4)', anchor: 'middle', family: "Georgia,'Times New Roman',serif", weight: 700 });
    } else if (kind === 'sound') {
      const col = soundOn ? INK : 'rgba(43,39,36,0.42)';
      s += `<path d="M ${bx - 9.5} 42.6 L ${bx - 4.2} 42.6 L ${bx + 1.5} 37.4 L ${bx + 1.5} 54.6 L ${bx - 4.2} 49.4 L ${bx - 9.5} 49.4 Z" fill="${col}"/>`;
      if (soundOn) {
        s += `<path d="M ${bx + 4.5} 40.8 A 6 6 0 0 1 ${bx + 4.5} 51.2" fill="none" stroke="${col}" stroke-width="2.2" stroke-linecap="round"/>`;
        s += `<path d="M ${bx + 8} 37.4 A 10.5 10.5 0 0 1 ${bx + 8} 54.6" fill="none" stroke="${col}" stroke-width="2.2" stroke-linecap="round"/>`;
      } else {
        s += `<path d="M ${bx - 10.5} 36.5 L ${bx + 11.5} 55.5" stroke="${col}" stroke-width="2.2" stroke-linecap="round"/>`;
      }
    } else {
      s += `<path d="M ${bx + 8.4} 43.6 A 8.4 8.4 0 1 0 ${bx + 8} 49.5" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>`;
      s += `<path d="M ${bx + 2.6} 39.2 L ${bx + 9.6} 43.8 L ${bx + 13.4} 38.4" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`;
    }
  }
  s += '</g>';
  return s;
}

// ============================================================
// 完整场景 mock（供评审与开发对照）
// ============================================================
export function sceneSvg(ch, H = 1000) {
  const floorY = H - 78;
  const W = 600;
  const rimX = 512, rimY = floorY - 420;
  let s = `<rect width="${W}" height="${H}" fill="${ch.paper}"/>`;
  s += paperBg(ch, H, { decor: true }).svg;
  // 篮架
  s += hoopSvg(ch, rimX, rimY, floorY);
  // 篱笆墙
  s += hatchRect(258, floorY - 104, 44, 104, { color: ch.obstHatch, spacing: ch.obstGap, seed: 200, fill: ch.obstFill, fillOpacity: 0.94, lw: 2.4, outlineW: 2.8, op: ch.obstHatchOp });
  s += hatchRect(366, floorY - 72, 36, 72, { color: ch.obstHatch, spacing: ch.obstGap, seed: 217, fill: ch.obstFill, fillOpacity: 0.94, lw: 2.4, outlineW: 2.8, op: ch.obstHatchOp });
  // 悬空方块
  const bl = { x: 334, y: 556, w: 88, h: 62 };
  s += hatchRect(bl.x, bl.y, bl.w, bl.h, { color: ch.obstHatch, spacing: ch.obstGap, seed: 230, fill: ch.obstFill, fillOpacity: 0.94, lw: 2.4, outlineW: 2.8, op: ch.obstHatchOp });
  // 障碍的文具小装饰（P1，不改变碰撞盒）
  if (ch.key === 'math') {
    s += `<g transform="translate(${bl.x + bl.w - 18} ${bl.y - 1}) rotate(6)"><rect x="-13" y="-7" width="26" height="13" rx="2.5" fill="#F29B9B" stroke="${INK}" stroke-width="2"/><line x1="-4" y1="-7" x2="-4" y2="6" stroke="${INK}" stroke-width="1.4" opacity="0.45"/></g>`;
  } else if (ch.key === 'grid') {
    let d = '';
    for (let tx = bl.x + 8; tx < bl.x + bl.w - 4; tx += 10) d += `M ${tx} ${bl.y + 1} L ${tx} ${bl.y + (Math.round((tx - bl.x) / 10) % 2 ? 8 : 6)} `;
    s += `<path d="${d.trim()}" fill="none" stroke="${INK}" stroke-width="1.4" stroke-linecap="round" opacity="0.4"/>`;
    s += `<g transform="translate(${bl.x + bl.w / 2} ${bl.y + bl.h - 1})"><rect x="-22" y="-6" width="44" height="12" fill="#E77E7E" stroke="${INK}" stroke-width="2"/><line x1="-6" y1="-6" x2="-6" y2="6" stroke="${INK}" stroke-width="1.4" opacity="0.4"/></g>`;
  } else {
    s += `<g transform="translate(${bl.x + 14} ${bl.y + bl.h - 12}) rotate(-18)" opacity="0.8"><path d="M 0 8 C -2 2 2 -4 5 -10" fill="none" stroke="#5F8A4C" stroke-width="1.8" stroke-linecap="round"/><path d="M 1 3 C -8 2 -9 -4 -2 -3 C 2 -2 2 0 1 3 Z" fill="#A9C99A" stroke="#5F8A4C" stroke-width="1.4"/><path d="M 3 -3 C 10 -4 11 -10 5 -9 C 1 -8 1 -6 3 -3 Z" fill="#A9C99A" stroke="#5F8A4C" stroke-width="1.4"/></g>`;
  }
  // 篮架底下的绿色小地垫
  const bbX = rimX + 52 + 4;
  s += hatchRect(bbX - 14, floorY - 13, 18 + 34, 13, { color: ch.obstHatch, spacing: 9, seed: 255, fill: ch.obstFill, fillOpacity: 0.94, lw: 2.2, outlineW: 2.6, op: ch.obstHatchOp });
  // 星星
  s += starItem(214, 712);
  s += starItem(352, 676);
  // 角色与球（占位：沿用现有造型，待角色美术升级后替换）
  s += characterSvg(64, floorY);
  s += ballSvg(120, floorY - 26, 24, floorY);
  // 底部操作提示：纸标签底（P1，避免压在篱笆墙上读不清；drawHUD 绘制）
  s += `<rect x="160" y="${floorY - 27}" width="280" height="24" rx="7" fill="#FFFDF6" fill-opacity="0.9" stroke="rgba(43,39,36,0.32)" stroke-width="1.8"/>`;
  s += text(300, floorY - 10, '按住并向后拖动 · 松手投篮', { size: 18, fill: INK, opacity: 0.78, anchor: 'middle' });
  // 公式卡
  s += formulaCardSvg(ch, 14, 96);
  // HUD
  s += hudSvg(ch, { level: ch.idx === 1 ? 2 : (ch.idx === 2 ? 4 : 8), starsGot: ch.idx === 3 ? 2 : 1, starsTot: ch.idx === 2 ? 3 : 2, cleared: ch.idx === 1 ? [0] : (ch.idx === 2 ? [0, 1, 2] : [0, 1, 2, 3, 4, 5]), currentIdx: ch.idx === 1 ? 1 : (ch.idx === 2 ? 3 : 7) });
  return s;
}

// ============================================================
// 过关纸卡（升级版）
// ============================================================
export function winCardSvg(ch, opt = {}) {
  const { rating = 2, got = 1, total = 2, isLast = false, title = null } = opt;
  const OX = 16, OY = 16, PW = 412, PH = 376;
  const X = OX, Y = OY, R = OX + PW, B = OY + PH;
  const cx = OX + PW / 2;
  const dog = 20;
  const cardPath = `M ${X} ${Y} L ${R} ${Y} L ${R} ${B - dog} L ${R - dog} ${B} L ${X} ${B} Z`;
  const clipId = uid('wincard');
  let s = svgDefs();
  s += `<defs><clipPath id="${clipId}"><path d="${cardPath}"/></clipPath></defs>`;
  // 投影（三层）
  s += `<rect x="${X + 10}" y="${Y + 13}" width="${PW}" height="${PH}" fill="rgba(60,45,20,0.10)"/>`;
  s += `<rect x="${X + 6}" y="${Y + 8}" width="${PW}" height="${PH}" fill="rgba(60,45,20,0.12)"/>`;
  s += `<rect x="${X + 3}" y="${Y + 4}" width="${PW}" height="${PH}" fill="rgba(60,45,20,0.14)"/>`;
  // 纸 + 内纹
  s += `<g clip-path="url(#${clipId})">`;
  s += `<rect x="${X}" y="${Y}" width="${PW}" height="${PH}" fill="#FFFDF6"/>`;
  // 章节版式线
  if (ch.key === 'math') {
    let d = '';
    for (let y = Y + 30; y < B; y += 32) d += `M ${X + 6} ${y} L ${R - 6} ${y} `;
    s += `<path d="${d.trim()}" fill="none" stroke="${ch.cardRule}" stroke-width="2" opacity="0.42"/>`;
  } else if (ch.key === 'grid') {
    let d = '';
    for (let y = Y + 26; y < B; y += 26) d += `M ${X + 4} ${y} L ${R - 4} ${y} `;
    for (let x = X + 26; x < R; x += 26) d += `M ${x} ${Y + 4} L ${x} ${B - 4} `;
    s += `<path d="${d.trim()}" fill="none" stroke="${ch.cardRule}" stroke-width="1.4" opacity="0.28"/>`;
  } else {
    const gs = 52, gx0 = X + 34;
    let dSolid = '', dCross = '';
    for (let x = gx0; x < R; x += gs) dSolid += `M ${x} ${Y + 22} L ${x} ${B} `;
    for (let y = Y + 22; y < B; y += gs) dSolid += `M ${X} ${y} L ${R} ${y} `;
    for (let x = gx0; x + gs < R; x += gs) for (let y = Y + 22; y + gs < B; y += gs) dCross += `M ${x + 5} ${y + gs / 2} L ${x + gs - 5} ${y + gs / 2} M ${x + gs / 2} ${y + 5} L ${x + gs / 2} ${y + gs - 5} `;
    s += `<path d="${dSolid.trim()}" fill="none" stroke="${ch.cardRule}" stroke-width="1.4" opacity="0.3"/>`;
    s += `<path d="${dCross.trim()}" fill="none" stroke="${ch.cardRule}" stroke-width="1.1" stroke-dasharray="4 4" opacity="0.26"/>`;
  }
  // 装订线
  s += `<line x1="${X + 34}" y1="${Y}" x2="${X + 34}" y2="${B}" stroke="${ch.key === 'essay' ? ch.margin : (ch.key === 'grid' ? ch.margin : ch.margin)}" stroke-width="2" opacity="${ch.key === 'essay' ? 0.45 : 0.36}"/>`;
  if (ch.key === 'essay') s += `<line x1="${X + 39}" y1="${Y}" x2="${X + 39}" y2="${B}" stroke="${ch.margin}" stroke-width="1.2" opacity="0.32"/>`;
  // 纸纤维 + 细斑
  let fib = '';
  for (let i = 0; i < 60; i++) {
    const px = X + h(i * 3.7 + 2) * PW, py = Y + h(i * 6.1 + 5) * PH;
    const a = (h(i * 5.3) - 0.5) * 0.9, len = 4 + h(i * 2.3) * 9;
    fib += `M ${f(px)} ${f(py)} l ${f(Math.cos(a) * len)} ${f(Math.sin(a) * len)} `;
  }
  s += `<path d="${fib.trim()}" fill="none" stroke="${ch.fiber}" stroke-width="1" stroke-linecap="round" opacity="0.055"/>`;
  for (let i = 0; i < 46; i++) {
    const px = X + h(i * 1.9 + 1) * PW, py = Y + h(i * 3.1 + 4) * PH;
    s += `<circle cx="${f(px)}" cy="${f(py)}" r="${f(0.5 + h(i * 4.1) * 1.1)}" fill="${i % 2 ? '#FFFFFF' : ch.fiber}" fill-opacity="${i % 2 ? 0.45 : 0.05}"/>`;
  }
  s += `<rect x="${X}" y="${Y}" width="${PW}" height="${PH}" fill="url(#${sheenIdSafe(ch)})"/>`;
  s += '</g>';
  // 狗耳折角
  s += `<path d="M ${R - dog} ${B - dog} L ${R} ${B - dog} L ${R - dog} ${B} Z" fill="rgba(60,45,20,0.10)"/>`;
  s += `<path d="M ${R - dog} ${B - dog} L ${R - dog} ${B} L ${R} ${B - dog} Z" fill="#F2EAD7" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`;
  // 外框 + 内细线
  s += roughLine(X, Y, R, Y, 301, { amp: 1.6, passes: 2, width: 3.6 });
  s += roughLine(X, B, R - dog, B, 302, { amp: 1.6, passes: 2, width: 3.6 });
  s += roughLine(X, Y, X, B, 303, { amp: 1.6, passes: 2, width: 3.6 });
  s += roughLine(R, Y, R, B - dog, 304, { amp: 1.6, passes: 2, width: 3.6 });
  s += roughLine(R, B - dog, R - dog, B, 305, { amp: 0.8, passes: 2, width: 3.2 });
  s += `<path d="M ${X + 6} ${Y + 6} L ${R - 6} ${Y + 6} L ${R - 6} ${B - dog - 3}" fill="none" stroke="${INK}" stroke-width="1.1" opacity="0.16"/>`;
  // 顶部纸胶带（章节皮肤）
  s += washi(cx, Y + 3, 104, 24, -2, { fill: ch.tape, fillOp: ch.tapeOp, stripe: ch.tapeStripe, stripeOp: ch.tapeStripeOp, gap: 7, teeth: 3, stroke: ch.tapeStroke, shadow: true });
  // 标题
  const titleTxt = title || (isLast ? '全部通关!' : '进啦!');
  const ty = Y + 86;
  s += `<g transform="rotate(-2.6 ${cx} ${ty})">`;
  s += text(cx + 2.2, ty + 2.6, titleTxt, { size: isLast ? 44 : 54, fill: '#7A1A12', opacity: 0.22, anchor: 'middle', stroke: '#7A1A12', sw: 7, strokeOpacity: 0.16 });
  s += text(cx, ty, titleTxt, { size: isLast ? 44 : 54, fill: ch.winTitle, anchor: 'middle', stroke: ch.winTitle, sw: 2.4, strokeOpacity: 0.9 });
  // 标题小射线
  s += `<path d="M ${cx + 64} ${ty - 34} l 10 -9 M ${cx + 70} ${ty - 20} l 11 -3 M ${cx + 56} ${ty - 44} l 5 -11" fill="none" stroke="${ch.winTitle}" stroke-width="3" stroke-linecap="round" opacity="0.75"/>`;
  s += '</g>';
  s += roughLine(cx - 52, Y + 99, cx + 52, Y + 97, 321, { amp: 1.5, passes: 2, width: 2.8, color: ch.winTitle, opacity: 0.75 });
  s += roughLine(cx - 38, Y + 103, cx + 46, Y + 102, 322, { amp: 1.2, passes: 1, width: 1.6, color: ch.winTitle, opacity: 0.45 });
  // 三颗星
  const goldId = uid('gold');
  s += `<defs><linearGradient id="${goldId}" x1="0" y1="0" x2="0.8" y2="1"><stop offset="0" stop-color="#FBE07A"/><stop offset="0.5" stop-color="#F7C53D"/><stop offset="1" stop-color="#E9A922"/></linearGradient></defs>`;
  for (let i = 0; i < 3; i++) {
    const earned = i < rating;
    const sc = i === 1 ? 1 : 0.9;
    const sx = cx + (i - 1) * 70, sy = Y + 152 + (i === 1 ? -3 : 2);
    const rot = i === 0 ? -8 : (i === 2 ? 8 : 0);
    s += `<g transform="translate(${sx} ${sy}) rotate(${rot}) scale(${sc})">`;
    if (earned) {
      s += `<circle cx="0" cy="0" r="42" fill="#F7C53D" fill-opacity="0.15"/>`;
      s += `<ellipse cx="0" cy="36" rx="20" ry="4" fill="rgba(43,39,36,0.10)"/>`;
      s += star(0, 0, 30, 12.9, -Math.PI / 2, { fill: `url(#${goldId})`, sw: 3.2, glint: true });
      s += `<path d="M 20 -24 l 7 -5 M 25 -16 l 9 -2 M 14 -31 l 3 -8" fill="none" stroke="#E9A922" stroke-width="2.6" stroke-linecap="round" opacity="0.85"/>`;
    } else {
      s += `<ellipse cx="0" cy="34" rx="17" ry="3.5" fill="rgba(43,39,36,0.07)"/>`;
      s += star(0, 0, 30, 12.9, -Math.PI / 2, { fill: '#F4F1E8', fillOpacity: 0.95, stroke: INK, sw: 2.4, so: 0.32 });
    }
    s += '</g>';
  }
  // 评分说明
  s += text(cx, Y + 200, '一发入魂 ★★★ · 两球 ★★ · 更多 ★', { size: 13, fill: INK, opacity: 0.55, anchor: 'middle' });
  // 路上的星星
  const roadTxt = `路上的星星 ${got}/${total}`;
  const rstarX = cx - 90;
  s += star(rstarX, Y + 226, 11, 4.8, -Math.PI / 2, { fill: '#F6C33C', sw: 2.2 });
  s += text(cx + 14, Y + 234, roadTxt, { size: 21, fill: INK, anchor: 'middle' });
  // 按钮
  const bw1 = 104, bw2 = 104, bw3 = 128, gap = 16, bh = 52;
  const totalW = bw1 + bw2 + bw3 + gap * 2;
  const bx0 = X + (PW - totalW) / 2;
  const by = Y + PH - 106 + bh / 2;
  s += buttonSvg(bx0 + bw1 / 2, by, bw1, bh, '重玩', { fill: '#FFFEF8', edge: '#E3D8C0', rot: -0.7 });
  s += buttonSvg(bx0 + bw1 + gap + bw2 / 2, by, bw2, bh, '选关', { fill: '#FFFEF8', edge: '#E3D8C0', rot: 0.7 });
  s += buttonSvg(bx0 + bw1 + bw2 + gap * 2 + bw3 / 2, by, bw3, bh, isLast ? '完成' : '下一关', { fill: ch.cta, edge: ch.ctaEdge, rot: -0.6, shine: true });
  return s;
}

// 纸面高光渐变（每个 SVG 独立 defs）
function sheenIdSafe(ch, keyName = 'cardSheen') {
  return keyName;
}
export function svgDefs() {
  return `<defs><linearGradient id="cardSheen" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFFFFF" stop-opacity="0.30"/><stop offset="0.5" stop-color="#FFFFFF" stop-opacity="0"/><stop offset="1" stop-color="#7A5A2A" stop-opacity="0.07"/></linearGradient></defs>`;
}

// ============================================================
// 选关卡片（升级版）
// ============================================================
export const LEVEL_META = [
  { ch: 1, num: 1, stars: 3 },
  { ch: 1, num: 2, stars: 2 },
  { ch: 1, num: 3, stars: 3 },
  { ch: 2, num: 4, stars: 1, current: true },
  { ch: 2, num: 5, stars: 0, locked: true },
  { ch: 2, num: 6, stars: 0, locked: true },
  { ch: 3, num: 7, stars: 0, locked: true },
  { ch: 3, num: 8, stars: 0, locked: true },
  { ch: 3, num: 9, stars: 0, ghost: true }
];

export function levelCellSvg(ch, meta, x, y, w = 134, h = 96, opt = {}) {
  const { stamp = false, flag = false } = opt;
  const cx = x + w / 2, cy = y + h / 2;
  let s = `<g transform="translate(${f(cx)} ${f(cy)}) rotate(${((meta.num % 3) - 1) * 1.0} 0 0)">`;
  const lx = -w / 2, ly = -h / 2;
  if (meta.ghost) {
    s += `<rect x="${lx + 2}" y="${ly + 2}" width="${w}" height="${h}" rx="3" fill="none" stroke="rgba(43,39,36,0.26)" stroke-width="2" stroke-dasharray="7 6"/>`;
    s += star(0, -8, 12, 5.2, -Math.PI / 2, { stroke: 'rgba(43,39,36,0.28)', sw: 2 });
    s += text(0, 24, '待续 · 新本子', { size: 12, fill: INK, opacity: 0.4, anchor: 'middle' });
    s += '</g>';
    return s;
  }
  if (meta.locked) {
    const id = uid('lcell');
    s += `<defs><clipPath id="${id}"><rect x="${lx}" y="${ly}" width="${w}" height="${h}"/></clipPath></defs>`;
    s += `<rect x="${lx + 3}" y="${ly + 4}" width="${w}" height="${h}" fill="rgba(60,45,20,0.08)"/>`;
    s += `<g clip-path="url(#${id})"><rect x="${lx}" y="${ly}" width="${w}" height="${h}" fill="${ch.lockedFill}"/>`;
    let d = '';
    for (let dd = -h; dd < w; dd += 9) d += `M ${lx + dd} ${y + h} L ${lx + dd + h} ${y} `;
    s += `<path d="${d.trim()}" fill="none" stroke="${INK}" stroke-width="2" opacity="0.045"/></g>`;
    s += roughLine(lx, ly, lx + w, ly, 400 + meta.num * 11, { amp: 1.1, passes: 2, width: 2.4, color: INK, opacity: 0.42 });
    s += roughLine(lx, ly + h, lx + w, ly + h, 401 + meta.num * 11, { amp: 1.1, passes: 2, width: 2.4, color: INK, opacity: 0.42 });
    s += roughLine(lx, ly, lx, ly + h, 402 + meta.num * 11, { amp: 1.1, passes: 2, width: 2.4, color: INK, opacity: 0.42 });
    s += roughLine(lx + w, ly, lx + w, ly + h, 403 + meta.num * 11, { amp: 1.1, passes: 2, width: 2.4, color: INK, opacity: 0.42 });
    s += lockSvg(0, -9, { fill: INK, op: 0.42, paper: ch.lockedFill, rot: -4 });
    s += text(0, 37, '未解锁', { size: 13, fill: INK, opacity: 0.5, anchor: 'middle' });
    s += '</g>';
    return s;
  }
  // 已解锁
  const isCur = !!meta.current;
  s += `<rect x="${lx + 3}" y="${ly + 5}" width="${w}" height="${h}" fill="${isCur ? 'rgba(60,45,20,0.16)' : 'rgba(60,45,20,0.11)'}"/>`;
  if (isCur) s += `<rect x="${lx - 3}" y="${ly - 3}" width="${w + 6}" height="${h + 6}" rx="4" fill="none" stroke="${ch.highlighter}" stroke-width="3.4" opacity="0.55"/>`;
  s += `<rect x="${lx}" y="${ly}" width="${w}" height="${h}" fill="#FFFEF9"/>`;
  // 顶部章节胶带
  s += washi(0, ly + 1, 50, 11, isCur ? -2 : 1.2, { fill: ch.tape, fillOp: ch.tapeOp, stripe: ch.tapeStripe, stripeOp: ch.tapeStripeOp, gap: 6, teeth: 2, stroke: ch.tapeStroke });
  s += roughLine(lx, ly, lx + w, ly, 420 + meta.num * 11, { amp: 1.1, passes: 2, width: isCur ? 3.2 : 2.6 });
  s += roughLine(lx, ly + h, lx + w, ly + h, 421 + meta.num * 11, { amp: 1.1, passes: 2, width: isCur ? 3.2 : 2.6 });
  s += roughLine(lx, ly, lx, ly + h, 422 + meta.num * 11, { amp: 1.1, passes: 2, width: isCur ? 3.2 : 2.6 });
  s += roughLine(lx + w, ly, lx + w, ly + h, 423 + meta.num * 11, { amp: 1.1, passes: 2, width: isCur ? 3.2 : 2.6 });
  if (isCur) {
    s += `<rect x="${lx + 5.5}" y="${ly + 5.5}" width="${w - 11}" height="${h - 11}" fill="none" stroke="${ch.accent}" stroke-width="2.6"/>`;
  }
  s += text(0, -8, String(meta.num), { size: 38, fill: INK, anchor: 'middle' });
  for (let k = 0; k < 3; k++) {
    const sx = -25 + k * 25, sy = 23;
    if (k < meta.stars) s += star(sx, sy, 10, 4.4, -Math.PI / 2, { fill: '#F7C53D', sw: 2 });
    else s += star(sx, sy, 10, 4.4, -Math.PI / 2, { stroke: 'rgba(43,39,36,0.3)', sw: 2 });
  }
  if (stamp && meta.stars === 3) {
    s += `<g transform="translate(${w / 2 - 16} ${-h / 2 + 19}) rotate(14)" opacity="0.8"><circle cx="0" cy="0" r="11" fill="#FFFEF9" fill-opacity="0.7" stroke="${ch.stamp}" stroke-width="1.8"/><circle cx="0" cy="0" r="8" fill="none" stroke="${ch.stamp}" stroke-width="1" opacity="0.7"/>${text(0, 3.8, '优', { size: 11, fill: ch.stamp, anchor: 'middle' })}</g>`;
  }
  if (flag) {
    s += washi(lx + w - 27, ly - 2, 40, 15, 6, { fill: ch.cta, fillOp: 0.95, stripe: null, teeth: 2, stroke: ch.ctaEdge, shadow: true });
    s += text(lx + w - 27, ly + 1.5, '继续', { size: 10, fill: INK, anchor: 'middle', rot: 6 });
  }
  s += '</g>';
  return s;
}

export function levelsCardSvg(opt = {}) {
  const OXC = 17, OYC = 16, PW = 486, PH = 512;
  const X = OXC, Y = OYC, R = X + PW, B = Y + PH;
  const cx = X + PW / 2;
  const dog = 18;
  const cardPath = `M ${X} ${Y} L ${R} ${Y} L ${R} ${B - dog} L ${R - dog} ${B} L ${X} ${B} Z`;
  const clipId = uid('lvcard');
  let s = svgDefs();
  s += `<defs><clipPath id="${clipId}"><path d="${cardPath}"/></clipPath></defs>`;
  s += `<rect x="${X + 10}" y="${Y + 13}" width="${PW}" height="${PH}" fill="rgba(60,45,20,0.10)"/>`;
  s += `<rect x="${X + 6}" y="${Y + 8}" width="${PW}" height="${PH}" fill="rgba(60,45,20,0.12)"/>`;
  s += `<rect x="${X + 3}" y="${Y + 4}" width="${PW}" height="${PH}" fill="rgba(60,45,20,0.14)"/>`;
  s += `<g clip-path="url(#${clipId})">`;
  s += `<rect x="${X}" y="${Y}" width="${PW}" height="${PH}" fill="#FFFDF6"/>`;
  // 极淡横线（选关卡统一用数学本蓝线，保持“笔记本”识别；三章都一样）
  let d = '';
  for (let y = Y + 30; y < B; y += 32) d += `M ${X + 6} ${y} L ${R - 6} ${y} `;
  s += `<path d="${d.trim()}" fill="none" stroke="#96B4D7" stroke-width="2" opacity="0.26"/>`;
  s += `<line x1="${X + 34}" y1="${Y}" x2="${X + 34}" y2="${B}" stroke="#E07878" stroke-width="2" opacity="0.26"/>`;
  let fib = '';
  for (let i = 0; i < 70; i++) {
    const px = X + h(i * 3.7 + 12) * PW, py = Y + h(i * 6.1 + 15) * PH;
    const a = (h(i * 5.3) - 0.5) * 0.9, len = 4 + h(i * 2.3) * 9;
    fib += `M ${f(px)} ${f(py)} l ${f(Math.cos(a) * len)} ${f(Math.sin(a) * len)} `;
  }
  s += `<path d="${fib.trim()}" fill="none" stroke="#5F4B2D" stroke-width="1" stroke-linecap="round" opacity="0.05"/>`;
  s += `<rect x="${X}" y="${Y}" width="${PW}" height="${PH}" fill="url(#cardSheen)"/>`;
  s += '</g>';
  // 折角
  s += `<path d="M ${R - dog} ${B - dog} L ${R} ${B - dog} L ${R - dog} ${B} Z" fill="rgba(60,45,20,0.10)"/>`;
  s += `<path d="M ${R - dog} ${B - dog} L ${R - dog} ${B} L ${R} ${B - dog} Z" fill="#F2EAD7" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`;
  // 外框
  s += roughLine(X, Y, R, Y, 501, { amp: 1.6, passes: 2, width: 3.6 });
  s += roughLine(X, B, R - dog, B, 502, { amp: 1.6, passes: 2, width: 3.6 });
  s += roughLine(X, Y, X, B, 503, { amp: 1.6, passes: 2, width: 3.6 });
  s += roughLine(R, Y, R, B - dog, 504, { amp: 1.6, passes: 2, width: 3.6 });
  s += roughLine(R, B - dog, R - dog, B, 505, { amp: 0.8, passes: 2, width: 3.2 });
  s += `<path d="M ${X + 6} ${Y + 6} L ${R - 6} ${Y + 6} L ${R - 6} ${B - dog - 3}" fill="none" stroke="${INK}" stroke-width="1.1" opacity="0.16"/>`;
  // 图钉（P1：与过关卡胶带形成两种固定方式）
  const pinX = cx, pinY = Y + 15;
  s += `<ellipse cx="${pinX + 3}" cy="${pinY + 9}" rx="5.5" ry="2.6" fill="rgba(43,39,36,0.16)"/>`;
  s += `<path d="M ${pinX} ${pinY + 4} L ${pinX + 3} ${pinY + 12}" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>`;
  s += `<circle cx="${pinX}" cy="${pinY}" r="8" fill="#E0532F" stroke="${INK}" stroke-width="2.2"/>`;
  s += `<path d="M ${pinX - 4.2} ${pinY - 2.2} A 4.6 4.6 0 0 1 ${pinX + 1.6} ${pinY - 4.6}" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity="0.65"/>`;
  // 标题
  const ty = Y + 62;
  s += `<path d="M ${cx - 76} ${ty - 3} L ${cx + 76} ${ty - 4}" stroke="#F7D45C" stroke-width="13" stroke-linecap="round" opacity="0.55"/>`;
  s += text(cx, ty, '选择笔记本', { size: 28, fill: INK, anchor: 'middle' });
  s += roughLine(cx - 86, ty + 8, cx + 86, ty + 7, 611, { amp: 1.0, passes: 2, width: 2.2, color: INK, opacity: 0.42 });
  // 总星数（纸签）
  s += `<g transform="translate(${R - 62} ${Y + 44}) rotate(2)"><rect x="-46" y="-13" width="92" height="26" rx="4" fill="#FFF3C4" stroke="${INK}" stroke-width="1.8" stroke-opacity="0.55"/>${text(0, 5, '★ 17/24', { size: 15, fill: INK, anchor: 'middle', opacity: 0.78 })}</g>`;
  // 网格
  const cols = 3, cw = 134, ch = 92, gapx = 12, gapy = 24;
  const gx = X + (PW - (cols * cw + (cols - 1) * gapx)) / 2;
  const gy = Y + 108;
  const rowTitles = ['第一章 · 数学本', '第二章 · 方格本', '第三章 · 作文本'];
  const rowColors = [CH[1].accent, CH[2].accent, CH[3].accent];
  for (let r = 0; r < 3; r++) {
    const ry = gy + r * (ch + gapy);
    const label = rowTitles[r];
    const accent = rowColors[r];
    const cn = (label.match(/[\u4e00-\u9fa5]/g) || []).length;
    const bgW = 14 + cn * 12.2 + (label.length - cn) * 4.6;
    s += `<rect x="${gx}" y="${ry - 20}" width="${f(bgW)}" height="15" rx="3" fill="${accent}" fill-opacity="0.16"/>`;
    s += text(gx + 5, ry - 8.5, label, { size: 12, fill: accent, weight: 700 });
  }
  for (let i = 0; i < LEVEL_META.length; i++) {
    const m = LEVEL_META[i];
    const r = Math.floor(i / cols), c = i % cols;
    const x = gx + c * (cw + gapx), y = gy + r * (ch + gapy);
    const chTheme = CH[m.ch];
    s += levelCellSvg(chTheme, m, x, y, cw, ch, { stamp: true, flag: !!m.current });
  }
  // 返回按钮
  s += buttonSvg(cx, Y + PH - 62 + 23, 164, 46, '返回', { fill: '#FFFEF8', edge: '#E3D8C0', rot: -0.5, font: 22 });
  return s;
}

// ============================================================
// 其它素材：四种关卡格状态 / 章节横幅 / 标题 Logo / 贴纸页 / HUD 三章对照 / 转场分镜
// ============================================================
export function cellStatesSvg() {
  const ch = CH[1];
  const items = [
    { meta: { ch: 1, num: 1, stars: 3 }, label: '已通关 ★★★ ·「优」章', stamp: true },
    { meta: { ch: 1, num: 2, stars: 2 }, label: '已通关 ★★' },
    { meta: { ch: 1, num: 4, stars: 1, current: true }, label: '当前关 · 章色内框 + 旗', flag: true },
    { meta: { ch: 1, num: 5, stars: 0, locked: true }, label: '未解锁 · 灰纸 + 锁' }
  ];
  let s = '';
  items.forEach((it, i) => {
    const x = 10 + i * (134 + 18), y = 10;
    s += levelCellSvg(ch, it.meta, x, y, 134, 92, { stamp: it.stamp, flag: it.flag });
    s += text(x + 67, y + 92 + 28, it.label, { size: 12, fill: INK, opacity: 0.72, anchor: 'middle' });
  });
  return s;
}

export function bannerSvg(ch) {
  const W = 380, H = 120, cx = W / 2, cy = H / 2;
  let s = '';
  s += `<ellipse cx="${cx + 2}" cy="${cy + 30}" rx="150" ry="12" fill="rgba(60,45,20,0.12)"/>`;
  // 底层大纸胶带
  s += washi(cx, cy, 336, 76, -2, { fill: ch.highlighter, fillOp: 0.82, stripe: '#FFFFFF', stripeOp: 0.3, gap: 9, teeth: 4, shadow: true });
  // 上层纸签
  s += `<g transform="translate(${cx} ${cy}) rotate(1.2)">`;
  s += `<rect x="-141" y="-31" width="288" height="68" fill="rgba(60,45,20,0.16)"/>`;
  s += `<rect x="-143" y="-34" width="286" height="66" fill="#FFFDF6"/>`;
  s += roughLine(-143, -34, 143, -34, 801, { amp: 1.4, passes: 2, width: 2.8 });
  s += roughLine(-143, 32, 143, 32, 802, { amp: 1.4, passes: 2, width: 2.8 });
  s += roughLine(-143, -34, -143, 32, 803, { amp: 1.2, passes: 2, width: 2.8 });
  s += roughLine(143, -34, 143, 32, 804, { amp: 1.2, passes: 2, width: 2.8 });
  s += `<path d="M 143 -34 L 131 -34 L 143 -22 Z" fill="${ch.paperEdge}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`;
  s += text(0, -7, `${ch.roman} · 新章节`, { size: 13, fill: ch.accent, anchor: 'middle', ls: 2 });
  s += text(0, 22, ch.bannerTitle, { size: 26, fill: INK, anchor: 'middle' });
  s += star(-152, -15, 7, 3.1, -Math.PI / 2, { fill: '#FFFDF6', sw: 2 });
  s += star(152, -17, 7, 3.1, -Math.PI / 2 + 0.2, { fill: '#FFFDF6', sw: 2 });
  s += '</g>';
  return s;
}

export function titleLogoSvg() {
  const ch = CH[1];
  let s = svgDefs();
  // 高亮笔（垫在标题下半部）
  s += `<g transform="rotate(-2 320 148)"><path d="M 142 152 L 498 142" stroke="#F7D45C" stroke-width="40" stroke-linecap="round" opacity="0.62"/><path d="M 160 158 L 482 150" stroke="#F7D45C" stroke-width="18" stroke-linecap="round" opacity="0.5"/></g>`;
  // 标题
  s += `<g transform="rotate(-1.6 320 140)">`;
  s += text(324, 148, '手绘投篮', { size: 84, fill: '#E0532F', anchor: 'middle', opacity: 0.92 });
  s += text(320, 144, '手绘投篮', { size: 84, fill: INK, anchor: 'middle' });
  s += `<path d="M 172 176 C 224 184 292 182 330 172 C 360 166 402 172 454 178" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round" opacity="0.85"/>`;
  s += `<path d="M 196 186 C 248 192 312 190 372 182" fill="none" stroke="${ch.rim}" stroke-width="3" stroke-linecap="round" opacity="0.75"/>`;
  s += '</g>';
  // 篮球涂鸦（左侧）
  s += `<g transform="translate(96 98) rotate(-12)">`;
  const id = uid('logoball');
  s += `<defs><radialGradient id="${id}" cx="0.32" cy="0.28" r="0.85"><stop offset="0" stop-color="#F7AA58"/><stop offset="0.55" stop-color="#E8863A"/><stop offset="1" stop-color="#C9671F"/></radialGradient></defs>`;
  s += `<circle cx="0" cy="0" r="32" fill="url(#${id})"/>`;
  s += `<path d="M -31 0 L 31 0 M 0 -31 L 0 31 M -22 -22 Q -39 0 -22 22 M 22 -22 Q 39 0 22 22" fill="none" stroke="#7C3B12" stroke-width="3" stroke-linecap="round"/>`;
  s += roughEllipse(0, 0, 32, 32, 610, { amp: 1.4, passes: 2, width: 3.4 });
  s += `<path d="M -42 96 l -16 -3 M -46 110 l -20 2 M -40 82 l -13 -8" fill="none" stroke="${INK}" stroke-width="3.4" stroke-linecap="round" opacity="0.75"/>`;
  s += '</g>';
  // 纸飞机（右上）
  s += `<path d="M 498 94 C 518 78 530 102 528 86 C 526 72 542 66 556 66" fill="none" stroke="#6084B6" stroke-width="2.4" stroke-dasharray="6 6" stroke-linecap="round" opacity="0.65"/>`;
  s += `<g transform="translate(572 62) rotate(-8)"><path d="M 26 0 L -22 -14 L -8 0 Z" fill="#FFFDF6" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/><path d="M 26 0 L -22 14 L -8 0 Z" fill="#FFF8E8" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/><path d="M 26 0 L -8 0 L -14 5 Z" fill="#F4E4C4" stroke="${INK}" stroke-width="1.8"/></g>`;
  // 副标题胶带
  s += washi(320, 226, 300, 42, 1.2, { fill: ch.tape, fillOp: 0.92, stripe: '#FFFFFF', stripeOp: 0.35, gap: 8, teeth: 4, stroke: ch.tapeStroke, shadow: true });
  s += text(320, 235, '笔记本大作战', { size: 28, fill: INK, anchor: 'middle', ls: 2, rot: 1.2 });
  // 小装饰
  s += star(150, 226, 12, 5.3, -Math.PI / 2, { fill: '#F7C53D', sw: 2.2 });
  s += star(506, 204, 9, 4, -Math.PI / 2 + 0.25, { fill: '#F7C53D', sw: 2 });
  s += `<path d="M 74 212 C 70 200 80 194 88 200 C 92 188 110 188 114 200 C 124 196 132 204 128 212 C 120 218 80 218 74 212 Z" fill="#FFFFFF" fill-opacity="0.8" stroke="#6084B6" stroke-width="2.2" opacity="0.55"/>`;
  return s;
}

// 贴纸合辑（3 章各一张 520×320）
export function stickerSheetSvg(chIdx) {
  const ch = CH[chIdx];
  let s = '';
  if (chIdx === 1) {
    // 纸飞机
    s += `<path d="M 28 96 C 48 76 66 106 58 84 C 52 66 80 66 96 70" fill="none" stroke="${ch.floorHatch}" stroke-width="2.4" stroke-dasharray="6 6" stroke-linecap="round" opacity="0.6"/>`;
    s += `<g transform="translate(170 82) rotate(-12) scale(1.5)"><path d="M 30 0 L -24 -16 L -8 0 Z" fill="#FFFDF6" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/><path d="M 30 0 L -24 16 L -8 0 Z" fill="#FFF8E8" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/><path d="M 30 0 L -8 0 L -16 6 Z" fill="#F4E4C4" stroke="${INK}" stroke-width="1.8"/></g>`;
    // 云
    s += `<g transform="translate(268 78) scale(1.25)"><path d="M -40 12 C -46 -6 -26 -16 -14 -6 C -10 -26 16 -28 22 -10 C 36 -18 50 -6 44 10 C 36 18 -34 18 -40 12 Z" fill="#FFFFFF" stroke="${ch.floorHatch}" stroke-width="2" stroke-linejoin="round" opacity="0.7"/></g>`;
    // 星星组合
    s += star(400, 62, 26, 11.4, -Math.PI / 2, { fill: '#F6C33C', sw: 3, glint: true });
    s += star(448, 98, 15, 6.6, -Math.PI / 2 + 0.2, { fill: '#F7D45C', sw: 2.4 });
    s += star(356, 108, 11, 4.8, -Math.PI / 2 - 0.2, { fill: '#FFF3A8', sw: 2 });
    // 涂鸦算式
    s += text(52, 212, '1 + 1 = 2', { size: 24, fill: INK, opacity: 0.6, rot: -5 });
    s += text(54, 254, 'π ≈ 3.14', { size: 22, fill: INK, opacity: 0.55, rot: 3 });
    s += text(58, 294, 'x² + y² = r²', { size: 18, fill: INK, opacity: 0.5, rot: -2 });
    // 纸胶带
    s += washi(280, 214, 140, 32, -8, { fill: ch.tape, fillOp: 0.9, stripe: ch.tapeStripe, stripeOp: 0.4, gap: 8, teeth: 4, stroke: ch.tapeStroke, shadow: true });
    s += washi(432, 250, 120, 28, 7, { fill: ch.accentSoft, fillOp: 0.75, stripe: '#FFFFFF', stripeOp: 0.35, gap: 7, teeth: 3, stroke: ch.accent, shadow: true });
    // 折角
    s += `<g transform="translate(420 186)"><rect x="-36" y="-30" width="72" height="60" fill="#FFFDF6" stroke="${INK}" stroke-width="2.4"/><path d="M 18 -30 L 36 -30 L 36 -12 Z" fill="#F2EAD7" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/><path d="M 18 -30 L 18 -12 L 36 -12" fill="none" stroke="${INK}" stroke-width="1.4" opacity="0.5"/></g>`;
  } else if (chIdx === 2) {
    // 直尺
    s += `<g transform="translate(108 72) rotate(-16)"><rect x="-76" y="-12" width="152" height="24" rx="2" fill="#FFFDF6" stroke="${ch.accent}" stroke-width="2.6"/>`;
    for (let tx = -64; tx <= 64; tx += 9) s += `<line x1="${tx}" y1="-12" x2="${tx}" y2="${-12 + (Math.abs(tx) % 36 === 0 ? 10 : 6)}" stroke="${ch.accent}" stroke-width="1.8" stroke-linecap="round"/>`;
    s += `</g>`;
    // 三角尺
    s += `<g transform="translate(260 78) rotate(6)"><path d="M -38 28 L 38 28 L -38 -34 Z" fill="#FFFDF6" stroke="${ch.accent}" stroke-width="2.8" stroke-linejoin="round"/><path d="M -20 16 L 10 16 L -20 -14 Z" fill="none" stroke="${ch.accent}" stroke-width="1.8" opacity="0.65"/></g>`;
    // 云
    s += `<g transform="translate(408 72) scale(1.2)"><path d="M -40 12 C -46 -6 -26 -16 -14 -6 C -10 -26 16 -28 22 -10 C 36 -18 50 -6 44 10 C 36 18 -34 18 -40 12 Z" fill="#FFFFFF" stroke="#7FBFA8" stroke-width="2" stroke-linejoin="round" opacity="0.8"/></g>`;
    // 便利贴
    s += `<g transform="translate(96 216) rotate(-4)"><rect x="-38" y="-34" width="84" height="84" fill="rgba(60,45,20,0.13)"/><path d="M -42 -42 L 42 -42 L 42 32 L 32 42 L -42 42 Z" fill="#FFF3A8" stroke="${ch.tapeStroke}" stroke-width="2.2" stroke-linejoin="round"/><path d="M 42 32 L 32 32 L 32 42 Z" fill="#F0DC7E" stroke="${ch.tapeStroke}" stroke-width="1.8"/></g>`;
    s += washi(96, 172, 46, 12, -3, { fill: ch.tape, fillOp: 0.9, stripe: null, stroke: ch.tapeStroke, teeth: 2 });
    s += text(94, 226, 'πr²', { size: 28, fill: INK, opacity: 0.78, anchor: 'middle', rot: -4 });
    // 折线图
    s += `<g transform="translate(252 196)"><path d="M 0 70 L 0 0 M 0 70 L 92 70" fill="none" stroke="${ch.accent}" stroke-width="2" opacity="0.65"/><path d="M 8 56 L 32 26 L 56 42 L 84 10" fill="none" stroke="#E0532F" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g>`;
    for (const p of [[260, 252], [284, 222], [308, 238], [336, 206]]) s += `<circle cx="${p[0]}" cy="${p[1]}" r="4.4" fill="#FFFDF6" stroke="#E0532F" stroke-width="2.4"/>`;
    // 纸胶带 + 小芽
    s += washi(424, 200, 130, 30, -6, { fill: ch.tape, fillOp: 0.9, stripe: ch.tapeStripe, stripeOp: 0.4, gap: 8, teeth: 4, stroke: ch.tapeStroke, shadow: true });
    s += `<g transform="translate(430 274)"><path d="M 0 26 C -2 12 2 0 4 -12" fill="none" stroke="#4F8A4F" stroke-width="3" stroke-linecap="round"/><path d="M 2 6 C -18 4 -22 -12 -6 -8 C 4 -6 4 0 2 6 Z" fill="#A9C99A" stroke="#4F8A4F" stroke-width="2.2"/><path d="M 4 -4 C 24 -6 26 -22 10 -18 C 2 -16 2 -10 4 -4 Z" fill="#A9C99A" stroke="#4F8A4F" stroke-width="2.2"/></g>`;
    s += star(330, 292, 12, 5.3, -Math.PI / 2, { fill: '#F7C53D', sw: 2.2 });
  } else {
    // 印章「优」
    s += `<g transform="translate(94 78) rotate(-14)"><circle cx="0" cy="0" r="36" fill="none" stroke="${ch.stamp}" stroke-width="4"/>${roughEllipse(0, 0, 28, 28, 951, { amp: 1.4, passes: 2, width: 1.8, color: ch.stamp, opacity: 0.9 })}${text(0, 12, '优', { size: 38, fill: ch.stamp, anchor: 'middle' })}</g>`;
    // 纸鹤
    s += `<g transform="translate(252 84) rotate(-4) scale(1.5)"><path d="M -24 9 L 0 -6 L 28 10 L 2 18 Z" fill="#FFFDF6" stroke="${INK}" stroke-width="2.0" stroke-linejoin="round"/><path d="M 0 -6 L 8 -34 L 20 -4 Z" fill="#FFF8EA" stroke="${INK}" stroke-width="2.0" stroke-linejoin="round"/><path d="M -24 9 L -38 -2 L -31 12 Z" fill="#FFFDF6" stroke="${INK}" stroke-width="2.0" stroke-linejoin="round"/><path d="M 28 10 L 44 -4 L 36 12 Z" fill="#FFFDF6" stroke="${INK}" stroke-width="2.0" stroke-linejoin="round"/></g>`;
    // 竖排字
    const vs = '今日宜投篮';
    for (let i = 0; i < vs.length; i++) s += text(420, 40 + i * 23, vs[i], { size: 15, fill: INK, anchor: 'middle', opacity: 0.5 });
    // 墨点
    s += `<ellipse cx="64" cy="196" rx="13" ry="9" fill="${INK}" opacity="0.18" transform="rotate(-20 64 196)"/><circle cx="88" cy="210" r="5" fill="${INK}" opacity="0.16"/><circle cx="52" cy="218" r="3.4" fill="${INK}" opacity="0.15"/><circle cx="104" cy="188" r="2.8" fill="${INK}" opacity="0.15"/>`;
    // 叶枝（大）
    s += `<g transform="translate(190 246) rotate(-14) scale(1.5)"><path d="M 0 18 C -2 6 2 -8 6 -20" fill="none" stroke="#5F8A4C" stroke-width="2" stroke-linecap="round"/><path d="M 1 6 C -12 4 -14 -6 -4 -4 C 2 -3 2 2 1 6 Z" fill="#A9C99A" fill-opacity="0.8" stroke="#5F8A4C" stroke-width="1.6"/><path d="M 3 -6 C 14 -8 16 -18 6 -16 C 0 -15 0 -10 3 -6 Z" fill="#A9C99A" fill-opacity="0.8" stroke="#5F8A4C" stroke-width="1.6"/><path d="M 4 -2 C 14 0 20 -6 12 -10 C 6 -11 3 -7 4 -2 Z" fill="#A9C99A" fill-opacity="0.6" stroke="#5F8A4C" stroke-width="1.5"/></g>`;
    // 红色格纹胶带
    s += washi(424, 214, 136, 32, 5, { fill: ch.tape, fillOp: 0.9, stripe: '#FFFFFF', stripeOp: 0.42, gap: 8, teeth: 4, stroke: ch.tapeStroke, shadow: true });
    // 田字格「文」贴纸
    s += `<g transform="translate(424 280) rotate(-4)"><rect x="-22" y="-22" width="44" height="44" fill="#FFFDF6" stroke="${ch.margin}" stroke-width="2.2"/><path d="M -22 0 L 22 0 M 0 -22 L 0 22" stroke="${ch.margin}" stroke-width="1.4" stroke-dasharray="4 4" opacity="0.65"/>${text(0, 10, '文', { size: 30, fill: INK, anchor: 'middle' })}</g>`;
  }
  return s;
}

// HUD 三章对照（600×300，每行 100）
export function hudThemesSvg() {
  let s = svgDefs();
  const rows = [
    { ch: CH[1], level: 2, starsGot: 1, starsTot: 2, cleared: [0], currentIdx: 1, formulaOn: true },
    { ch: CH[2], level: 4, starsGot: 2, starsTot: 3, cleared: [0, 1, 2], currentIdx: 3, formulaOn: true },
    { ch: CH[3], level: 7, starsGot: 0, starsTot: 2, cleared: [0, 1, 2, 3, 4, 5], currentIdx: 6, formulaOn: false }
  ];
  rows.forEach((r, i) => {
    const oy = i * 100, ch = r.ch;
    const cid = uid('hudrow');
    s += `<defs><clipPath id="${cid}"><rect x="0" y="${oy}" width="600" height="100"/></clipPath></defs>`;
    s += `<g clip-path="url(#${cid})">`;
    s += `<rect x="0" y="${oy}" width="600" height="100" fill="${ch.paper}"/>`;
    if (ch.key === 'math') {
      let d = '';
      for (let y = oy + 30; y < oy + 100; y += 34) d += `M 0 ${y} L 600 ${y} `;
      s += `<path d="${d.trim()}" fill="none" stroke="${ch.rule}" stroke-width="2" opacity="0.45"/>`;
      s += `<line x1="44" y1="${oy}" x2="44" y2="${oy + 100}" stroke="${ch.margin}" stroke-width="2.2" opacity="0.45"/>`;
    } else if (ch.key === 'grid') {
      let d = '';
      for (let y = oy + 27; y < oy + 100; y += 26) d += `M 0 ${y} L 600 ${y} `;
      for (let x = 13; x < 600; x += 26) d += `M ${x} ${oy} L ${x} ${oy + 100} `;
      s += `<path d="${d.trim()}" fill="none" stroke="${ch.grid}" stroke-width="1.5" opacity="0.45"/>`;
      s += `<line x1="44" y1="${oy}" x2="44" y2="${oy + 100}" stroke="${ch.margin}" stroke-width="2.2" opacity="0.5"/>`;
    } else {
      let d = '';
      for (let y = oy + 30; y < oy + 100; y += 52) d += `M 44 ${y} L 600 ${y} `;
      for (let x = 44; x < 600; x += 52) d += `M ${x} ${oy} L ${x} ${oy + 100} `;
      s += `<path d="${d.trim()}" fill="none" stroke="${ch.grid}" stroke-width="1.8" opacity="0.45"/>`;
      s += `<line x1="44" y1="${oy}" x2="44" y2="${oy + 100}" stroke="${ch.margin}" stroke-width="2.2" opacity="0.5"/><line x1="50" y1="${oy}" x2="50" y2="${oy + 100}" stroke="${ch.margin}" stroke-width="1.3" opacity="0.4"/>`;
    }
    s += hudSvg(ch, { ...r, dy: oy });
    s += '</g>';
    s += `<line x1="0" y1="${oy + 100}" x2="600" y2="${oy + 100}" stroke="rgba(43,39,36,0.18)" stroke-width="1.5"/>`;
  });
  return s;
}

// 章节转场分镜（840×470）：三帧 240×400（600×1000 页面 ×0.4）
export function transitionSvg() {
  let s = svgDefs();
  const pw = 240, ph = 400, cy = 62;
  const caps = [
    ['① 0 – 0.26s', '旧页向左卷起，露出新章纸面'],
    ['② 0.18 – 0.50s', '章节贴纸弹出 + 彩纸屑'],
    ['③ 0.50 – 0.82s', '贴纸收起，恢复可操作']
  ];
  const xs = [30, 300, 570];
  xs.forEach((px, fi) => {
    const cid = uid('frame');
    s += `<rect x="${px + 5}" y="${cy + 6}" width="${pw}" height="${ph}" fill="rgba(60,45,20,0.14)"/>`;
    s += `<defs><clipPath id="${cid}"><rect x="${px}" y="${cy}" width="${pw}" height="${ph}"/></clipPath></defs>`;
    s += `<g clip-path="url(#${cid})">`;
    // 新章底
    s += `<g transform="translate(${px} ${cy}) scale(0.4)">`;
    s += paperBg(CH[2], 1000, { decor: true }).svg;
    s += '</g>';
    if (fi === 0) {
      // 左侧旧页 + 卷边
      const foldX = px + 74;
      s += `<g transform="translate(${px} ${cy}) scale(0.4)">`;
      s += paperBg(CH[1], 1000, { decor: true }).svg;
      s += '</g>';
      s += `<path d="M ${px} ${cy} L ${foldX + 10} ${cy} L ${foldX - 12} ${cy + ph} L ${px} ${cy + ph} Z" fill="${CH[1].paper}"/>`;
      // 再画一次被裁的旧页（用 clip 实现）
      const oldId = uid('old');
      s += `<defs><clipPath id="${oldId}"><path d="M ${px} ${cy} L ${foldX + 10} ${cy} L ${foldX - 12} ${cy + ph} L ${px} ${cy + ph} Z"/></clipPath></defs>`;
      s += `<g clip-path="url(#${oldId})"><g transform="translate(${px} ${cy}) scale(0.4)">${paperBg(CH[1], 1000, { decor: true }).svg}</g>`;
      // 卷起阴影
      s += `<rect x="${foldX - 16}" y="${cy}" width="22" height="${ph}" fill="rgba(60,45,20,0.20)" transform="skewX(-3)"/>`;
      s += `<rect x="${foldX - 22}" y="${cy}" width="10" height="${ph}" fill="rgba(255,255,255,0.6)" transform="skewX(-3)"/>`;
      s += '</g>';
      s += `<path d="M ${foldX + 10} ${cy} L ${foldX + 16} ${cy} L ${foldX - 6} ${cy + ph} L ${foldX - 12} ${cy + ph} Z" fill="#FFFDF6" stroke="${INK}" stroke-width="1.6"/>`;
      // 露出的新章页眉
      s += `<g transform="translate(${px} ${cy}) scale(0.4)">${hudSvg(CH[2], { level: 4, starsGot: 0, starsTot: 3, cleared: [0, 1, 2], currentIdx: 3 })}</g>`;
    } else {
      // 新章 HUD
      s += `<g transform="translate(${px} ${cy}) scale(0.4)">${hudSvg(CH[2], { level: 4, starsGot: 0, starsTot: 3, cleared: [0, 1, 2], currentIdx: 3, dy: fi === 1 ? 0 : 0 })}</g>`;
      // 彩纸屑
      const dots = [[-74, -40, '#F7D45C', 4.5], [-56, 34, '#E0532F', 3.6], [70, -30, '#2F8F86', 4.5], [80, 26, '#F7D45C', 3.6], [-86, 6, '#9FD3B5', 3.6], [50, 46, '#E0532F', 3.2], [-34, -52, '#2F8F86', 3.2], [90, -2, '#F7C53D', 2.8]];
      const bcx = px + pw / 2, bcy = cy + 185;
      if (fi === 1) {
        for (const dd of dots) s += `<rect x="${bcx + dd[0]}" y="${bcy + dd[1]}" width="${dd[3] * 2}" height="${dd[3] * 1.3}" fill="${dd[2]}" transform="rotate(${dd[0] * 1.7} ${bcx + dd[0]} ${bcy + dd[1]})" opacity="0.9"/>`;
        // 贴纸弹出（按真实比例：横幅宽约页宽的 66%）
        const bx = bcx, by = cy + 178, bw = 162, bh = 54;
        s += `<g transform="translate(${bx} ${by}) rotate(-2.5) scale(1.04)">`;
        s += `<rect x="${-bw / 2 + 4}" y="${-bh / 2 + 6}" width="${bw}" height="${bh}" fill="rgba(60,45,20,0.16)"/>`;
        s += washi(0, 0, bw + 24, bh - 4, 0, { fill: CH[2].highlighter, fillOp: 0.88, stripe: '#FFFFFF', stripeOp: 0.3, gap: 6, teeth: 4, shadow: false });
        s += `<rect x="${-bw / 2 + 3}" y="${-bh / 2 + 3}" width="${bw - 6}" height="${bh - 6}" fill="#FFFDF6" stroke="${INK}" stroke-width="1.8"/>`;
        s += text(0, -6, '第二章 · 新章节', { size: 7.5, fill: CH[2].accent, anchor: 'middle', ls: 1 });
        s += text(0, 13, CH[2].bannerTitle, { size: 14.5, fill: INK, anchor: 'middle' });
        s += '</g>';
      } else {
        // 贴纸收起：上移 + 半透明
        const bx = bcx, by = cy + 116, bw = 150, bh = 50;
        s += `<g transform="translate(${bx} ${by}) rotate(2) scale(0.94)" opacity="0.42">`;
        s += washi(0, 0, bw + 22, bh - 4, 0, { fill: CH[2].highlighter, fillOp: 0.85, stripe: null, teeth: 4 });
        s += `<rect x="${-bw / 2 + 3}" y="${-bh / 2 + 3}" width="${bw - 6}" height="${bh - 6}" fill="#FFFDF6" stroke="${INK}" stroke-width="1.8"/>`;
        s += text(0, -5, '第二章 · 新章节', { size: 7, fill: CH[2].accent, anchor: 'middle', ls: 1 });
        s += text(0, 12, CH[2].bannerTitle, { size: 13.5, fill: INK, anchor: 'middle' });
        s += '</g>';
        // 可操作提示
        s += `<g transform="translate(${px + 120} ${cy + 326})"><rect x="-62" y="-14" width="124" height="26" rx="13" fill="#FFFDF6" stroke="${INK}" stroke-width="1.8" opacity="0.92"/>${text(0, 4, '松手即可继续拉弓', { size: 11, fill: INK, anchor: 'middle', opacity: 0.85 })}</g>`;
      }
    }
    s += '</g>';
    // 外框
    s += `<rect x="${px}" y="${cy}" width="${pw}" height="${ph}" fill="none" stroke="${INK}" stroke-width="2.6" opacity="0.85"/>`;
    // 说明
    s += text(px + pw / 2, cy + ph + 26, caps[fi][0], { size: 16, fill: INK, anchor: 'middle' });
    s += text(px + pw / 2, cy + ph + 46, caps[fi][1], { size: 12, fill: INK, anchor: 'middle', opacity: 0.62 });
  });
  return s;
}
