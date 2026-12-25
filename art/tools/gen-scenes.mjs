// ============================================================
// 生成 art/assets/scenes/*.svg 以及 asset-manifest.json
// 运行：node art/tools/gen-scenes.mjs
// 再运行：node art/tools/rasterize.mjs  （SVG → 2x PNG）
// ============================================================
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as K from './scene-kit.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.resolve(__dirname, '../assets/scenes');
fs.mkdirSync(OUT, { recursive: true });

const manifest = [];
function svgWrap(w, h, body, bg = null) {
  return `<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">\n${bg ? `<rect width="${w}" height="${h}" fill="${bg}"/>\n` : ''}${body}\n</svg>\n`;
}
function emit(name, w, h, body, meta = {}) {
  fs.writeFileSync(path.join(OUT, name + '.svg'), svgWrap(w, h, body, meta.bg || null));
  manifest.push({ name, w, h, png: meta.png !== false, bg: meta.bg || null, use: meta.use || '', inline: meta.inline || '参考（程序化重画）' });
  console.log('svg ', name + '.svg', `${w}x${h}`);
}

// ---------- 1. 三套纸样背景（600×1000 页，含地板与页眉涂鸦） ----------
for (const i of [1, 2, 3]) {
  const ch = K.CH[i];
  emit(`bg-ch${i}-${ch.key}`, 600, 1000, K.paperBg(ch, 1000, { decor: true }).svg, {
    use: `${ch.roman}「${ch.name}」整页纸样预览（纸底/版式线/装订/地板/页眉贴纸）`,
    inline: '仅参考 / 或整张 PNG 作静态背景预览；游戏内必须按规范程序化绘制并随屏幕高度 H 自适应'
  });
}

// ---------- 2. 三套场景 mock（600×1000，含篮架、障碍、星星、HUD、公式卡） ----------
for (const i of [1, 2, 3]) {
  const ch = K.CH[i];
  emit(`scene-ch${i}-${ch.key}`, 600, 1000, K.sceneSvg(ch, 1000), {
    use: `${ch.roman}「${ch.name}」整屏场景样张（含占位角色/球、篮架、障碍、HUD 页眉、公式卡）`,
    inline: '仅评审参考；角色与球为现有造型占位，待角色美术阶段替换'
  });
}

// ---------- 3. 过关弹窗纸卡（三章皮肤） ----------
for (const i of [1, 2, 3]) {
  const ch = K.CH[i];
  const rating = i === 2 ? 3 : 2, total = i === 2 ? 3 : 2, got = i === 2 ? 3 : 1;
  emit(`card-win-ch${i}`, 444, 408, K.winCardSvg(ch, { rating, got, total }), {
    use: `${ch.roman}「${ch.name}」过关弹窗「进啦!」纸卡（412×376 卡片 + 16px 透明留白给投影/胶带）`,
    inline: '仅参考：按 ART_GUIDE_SCENE.md §3 参数在 drawPaperCard / drawWinCard 中程序化实现'
  });
}

// ---------- 4. 选关卡（三章共用一张；按行分组 3+3+2 + 待续占位） ----------
emit('card-levels', 520, 548, K.levelsCardSvg({}), {
  use: '选关弹窗「选择笔记本」纸卡（486×512 卡片 + 17/16px 透明留白；9 格：3 章按行分组，第 9 格为「待续」占位）',
  inline: '仅参考：按 ART_GUIDE_SCENE.md §4 参数在 levelsModalLayout / drawLevelsCard 中程序化实现'
});

// ---------- 5. 关卡格四态（用于选关卡片开发对照） ----------
emit('level-cells', 606, 150, K.cellStatesSvg(), {
  use: '选关卡片 4 种状态对照：已通关★★★（+优章）/ 已通关★★ / 当前关（章色内框+继续旗）/ 未解锁',
  inline: '仅参考：状态参数见 §4.3，绘制入口 drawLevelsCard 的 cell 循环'
});

// ---------- 6. 章节横幅（进入新章贴纸） ----------
for (const i of [1, 2, 3]) {
  const ch = K.CH[i];
  emit(`banner-ch${i}`, 380, 120, K.bannerSvg(ch), {
    use: `${ch.roman}「${ch.name}」新章节贴纸横幅（380×120，用于章节切换动画居中弹出）`,
    inline: '仅参考：按 §6 参数在 drawChapterTurn 中程序化绘制（文字与底色取自 CHAPTERS）'
  });
}

// ---------- 7. 标题 Logo ----------
emit('title-logo', 640, 280, K.titleLogoSvg(), {
  use: '标题 Logo「手绘投篮 · 笔记本大作战」（640×280，透明底）',
  inline: '推荐内联 SVG（<img> 或 data URI）：用作分享封面 / 加载页 / README 头图；游戏内无标题页，可不加'
});

// ---------- 8. 三章贴纸 / 装饰合辑 ----------
for (const i of [1, 2, 3]) {
  const ch = K.CH[i];
  const uses = {
    1: '数学本贴纸合辑：纸飞机、云、星星贴纸、算式涂鸦、纸胶带、折角',
    2: '方格本贴纸合辑：直尺、三角尺、云、便利贴 πr²、折线图、纸胶带、小芽',
    3: '作文本贴纸合辑：红印章「优」、纸鹤、竖排字、墨点、叶枝、格纹胶带、田字格「文」'
  };
  emit(`stickers-ch${i}`, 520, 320, K.stickerSheetSvg(i), {
    use: uses[i] + '（520×320 合辑，可整体参考或按坐标裁切单个贴纸）',
    inline: '仅参考：页眉装饰按 §2.6 坐标预渲染进 bgCanvas；不逐帧绘制'
  });
}

// ---------- 9. HUD 三章页眉对照 ----------
emit('hud-header', 600, 300, K.hudThemesSvg(), {
  use: 'HUD 页眉三章对照（每行 100px：数学本 · 2 / 方格本 · 4 / 作文本 · 7），含标题高亮、8 点进度、四圆按钮',
  inline: '仅参考：按 §5 参数在 drawHudIcon / drawHUD 中实现'
});

// ---------- 10. 公式卡升级样例 ----------
emit('formula-card', 520, 180, K.formulaCardSvg(K.CH[1], 117, 26), {
  use: '公式草稿卡升级样例（286×128 卡片；章节胶带 + 标题高亮 + 空行补 g 常量小字）',
  inline: '仅参考：按 §5.4 参数改 drawFormula'
});

// ---------- 11. 章节转场分镜 ----------
emit('chapter-transition', 840, 470, K.transitionSvg(), {
  use: '章节切换分镜（翻页卷起 → 贴纸弹出 → 贴纸收起），3 帧 240×400 缩略页',
  inline: '仅参考：动画实现要点见 §6，状态字段 S.chapterTurn'
});

fs.writeFileSync(path.join(__dirname, 'asset-manifest.json'), JSON.stringify(manifest, null, 2));
console.log(`\n生成 SVG ${manifest.length} 个 → ${OUT}`);
