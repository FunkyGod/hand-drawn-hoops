# 测试接口文档（docs/TEST_HOOKS.md）· `window.__hoops.debug`

> 适用构建：`index.html`（单文件，内联 `src/core.js` → `window.HOOPS_CORE`）。
> 生产入口：`window.__hoops`（兼容旧调试，等价于游戏状态 `S`，并挂 `S.debug`）；自动化测试请统一使用 **`window.__hoops.debug`**。
> 物理核心（关卡/几何/预测/`validateAll`）由 `HOOPS_CORE` 提供，详见 `docs/work/TEST_HOOKS_CORE.md`。本文档描述 A 侧外壳（流程/UI/存档/debug 包装）。

---

## 1. 自动化环境提示

- 手机视口必须用 CDP `Emulation.setDeviceMetricsOverride({width,height,deviceScaleFactor,mobile})`（不要用 `--window-size`）。
- 1280×720 / 2560×1080 走「书桌模式」：`layout.offX/offY` 为页面左上角在画布中的 **CSS px** 偏移；书桌模式下 `state().layout.offX = 424`（1280×720）、`956`（2560×1080）。
- 坐标换算：**CSS px = 逻辑坐标 × `layout.scale` + (`layout.offX`, `layout.offY`)**；`debug.ui()` / `state()` 内坐标均为逻辑坐标（W=600）。
- 页面只响应 Canvas 上的 `pointerdown/move/up/cancel`；把真实鼠标/触摸事件派发到换算后的 CSS 坐标即可。

---

## 2. 方法一览

| 方法 | 说明 |
|---|---|
| `state()` | 当前状态快照（见 §3） |
| `sweet(levelIndex?)` | 指定关（默认当前关）的甜点解与校验结果（见 §4） |
| `sweetShot(levelIndex?)` | 可选先 `loadLevel(i)`；自动关闭引导/说明卡；以甜点角度 + 78% 拉距调用真实 `launch()`；同步返回 `{vx,vy,theta,v0}`（`theta` 为度）。需处于 `aiming` 且无阻塞弹窗，否则返回 `null` |
| `launchVector(vx, vy)` | 仅 `aiming` 下，把 `(vx,vy)` 换算成等效拖拽长度/方向调用同一 `launch()`；`hypot/SF > 190` 或非 aiming 返回 `false`；成功返回 `true` |
| `predict()` | 当前拖拽的预测折线 `[{x,y,t,end}]`（无拖拽返回 `[]`）；`t` 为从当前时刻起的飞行秒数 |
| `predictVector(vx, vy)` | 指定初速度的预测折线（委托 `HOOPS_CORE.predictPath(geo, layout, vx, vy, hoopT)`） |
| `validateAll()` | 委托 `HOOPS_CORE.validateAll()`：4 个默认视口（360×640、390×844、768×1024、1280×720）逐关校验，返回 15 项（见 §5） |
| `ui()` | 当前可点击区域（见 §6） |
| `setSafeInsets(topCss, bottomCss)` | 模拟安全区（CSS px）并立即重排；`setSafeInsets(0,0)` 恢复真实 `env()` 值 |
| `resetStats()` / `perf()` | 清空 / 读取帧耗时统计（最多 600 帧：avg / p95 / max / fps / heap） |
| `firstFrameMs` | 属性（number）：页面加载到标题首帧的毫秒数 |
| 附加（非 PRD 必选） | `loadLevel(i)`（清阻塞弹窗后载入关卡）、`launch(len, ux, uy)`（直接调用同源出手）、`dismissModal()`（把引导/说明卡按正常路径标记已看并保存，或关闭 levels/reset）、`setHaptics(on)`、`va`（视觉资源表 VA，见 §9） |

> 只读方法（`state/sweet/predict/predictVector/validateAll/ui/perf`）不会修改进度/存档/attempts。`sweetShot/launchVector` 走正常 `launch()`，`attempts` 由 `launch()` +1。

---

## 3. `state()` 返回

```jsonc
{
  "level": 4,                 // 0..14
  "chapter": 1,               // 1..3（LEVELS[i].chapter）
  "chapterIdx": 0,            // 0..2
  "levelId": "1-5",
  "levelName": "会呼吸的篮筐",
  "theme": "math",            // math | art | nature
  "mode": "aiming",           // title | aiming | flying | won
  "modal": null,              // null | tutorial | tip | win | levels | reset
  "modalT": 0.42,             // 当前弹窗已打开秒数（win 弹窗 150ms 内忽略点击）
  "attempts": 1,              // 本次进入关卡后已发射次数（取消不计）
  "routeGot": 2, "routeTotal": 3,   // 本关本次已收路星 / 总数
  "progress": {               // 存档副本（见 §7）
    "v": 3, "unlocked": 5, "current": 4,
    "stars": [/*15*/], "route": [/*15*/],
    "soundOn": true, "showFormula": true, "tutorialDone": true,
    "tipsSeen": { "hoopMove": true, "wallMove": false, "block": false, "wind": false }
  },
  "lastResult": { "rating": 3, "got": 3, "total": 3, "attempts": 1, "newBest": true, "allClear": false,
                   "chapterCleared": false, "levelIndex": 0, "swish": true },
  "ball": { "x": 120, "y": 1194.46, "vx": 0, "vy": 0, "angle": 0 },
  "hoopY": 674.46,            // 当前时刻篮筐 y（C.hoopY(geo, hoopT)）
  "rimBaseY": 674.46,
  "hoopT": 0.83,              // 关卡时钟（loadLevel 归 0；标题/弹窗/引导/说明卡冻结）
  "wallXs": [232, 300],       // 当前各墙左缘（含移动墙 C.wallX）
  "wind": 0,                  // 飞行中 = 球心所在风带 Σax（S.shot.windA）；非飞行 = 0
  "windCfg": [160],           // 本关各风带 ax 列表（无风 []）
  "formula": { "theta": 73, "v0": 1305, "t": 0, "v": 0, "hitT": 0 },
  "prefs": { "soundOn": true, "showFormula": true, "tutorialDone": true, "haptics": true },
  "layout": {
    "W": 600, "H": 1298.46, "scale": 0.65, "offX": 0, "offY": 0,   // offX/offY 为 CSS px
    "cssW": 390, "cssH": 844, "dpr": 2,
    "safeTop": 0, "safeBottom": 0,       // CSS px（env 或 setSafeInsets 注入值）
    "insetT": 0, "insetB": 0             // 逻辑 px（= safeTop/scale、safeBottom/scale）
  },
  "perf": { "fpsAvg": 60, "fpsP95": 58, "frames": 120 },
  "shotReached": false,       // 本球是否到达过篮筐附近（失败原因「力度不够」判定）
  "floaters": ["★ 星星!"],     // 当前屏幕飘字文本（用于自动化断言失败原因）
  "feel": {                  // 反馈层自动化钩子（PRS/UX 用）
    "ballVisual": { "x": 180, "y": 1194 },
    "pullK": 0.30, "tokens": 0, "hudRouteShown": 0, "aimXPop": 0,
    "shake": { "t": 0.02, "dur": 0.10, "amp": 2.2 },
    "coach": "", "missStreak": 0, "ripples": 0
  }
}
```

- `feel.missStreak` 为连续未进计数（`loadLevel` 归 0；≥3 时下一次拖拽显示 78% 引导），`feel.hudRouteShown` 为已抵达 HUD 的路星计数。
- 可访问性钩子：`#game` 带 `role="application"` 与随页面/关卡/弹窗更新的 `aria-label`；`#sr-live[aria-live="polite"]` 播报进入关卡、未进/教练句、通关、重置与开关 Toast。

- `formula.theta`（度）/`formula.v0`（px/s）：拖拽中为实时值，否则为最近一次出手值；`formula.t`/`v` 仅飞行中非 0。
- 弹窗态：`mode==='won'` 且 `modal==='win'`；`levels` 可从游玩（`mode==='aiming'|'flying'`）或结算打开；引导 `tutorial` 仅 1-1 且 `!tutorialDone`；说明卡 `tip` 键在 `ui().tip.key`（`block`=1-4、`hoopMove`=1-5、`wallMove`=2-1、`wind`=2-2）。
- 弹窗/引导/说明卡/标题页期间 `hoopT` 不推进、物理不步进。

---

## 4. `sweet(levelIndex?)`

```jsonc
{
  "level": 6, "id": "2-2",
  "thetaDeg": 72.33,      // 甜点出手仰角（度）
  "v0": 1416.2,           // 甜点初速度 px/s
  "pullLen": 148.2, "pullPct": 78,
  "T0": 1.057, "SF": 9.556,
  "wind": 160,            // 各风带 ax 之和（仅供展示；双风扇 3-2 可能为 0）
  "fans": [160],          // 本关风带 ax 列表（判断风关用 fans.length 或 windCfg）
  "starCount": 3,
  "ok": true              // 当前视口下 C.validateAll(i, cssW, cssH)[0].ok
}
```

`validationAll()` 返回项（原样来自 `HOOPS_CORE.validateAll()`，每个 level 含 4 个默认视口）：

```jsonc
{ "level": 0, "id": "1-1", "title": "直线入筐", "chapter": 1, "chapterName": "数学课", "routeTotal": 2,
  "ok": true, "issues": [],
  "sweet": { "thetaDeg": ..., "v0": ..., "SF": ..., "T0": ..., "pullLen": 148.2, "pullPct": 0.78, "vx": ..., "vy": ..., "wind": 0, "fanAx": [], "starCount": 2 },
  "clearance": { "design": {...}, "simulated": {...}, "walls": [...], "blocks": [...], "min": ... },
  "perViewport": [ { "viewport": "360x640", "cssW": 360, "cssH": 640, "H": 1066.67, "mode": "fill", "ok": true, "issues": [], ... }, ... ]
}
```

---

## 5. `ui()` 返回结构（逻辑坐标）

```jsonc
{
  "screen": "play",            // title | play
  "mode": "aiming",
  "modal": null,               // null | tutorial | tip | win | levels | reset
  "hud": [                     // screen==='play' 时存在；r=命中半径 38（视觉半径 vr=26）
    { "id": "levels", "cx": 560, "cy": 46, "r": 38, "vr": 26, "clickable": true },
    { "id": "formula", "cx": 480, "cy": 46, "r": 38, "vr": 26, "clickable": true },
    { "id": "sound", "cx": 400, "cy": 46, "r": 38, "vr": 26, "clickable": true },
    { "id": "restart", "cx": 320, "cy": 46, "r": 38, "vr": 26, "clickable": true }
  ],
  "modalInfo": null,           // 当前弹窗：{type, panel, buttons?}；win 时含 isLast；tutorial/tip/reset 含 buttons
  "levels": null,              // 仅 modal==='levels'
  "title": null,               // 仅 screen==='title' && !modal
  "tutorial": null, "tip": null, "reset": null,
  "safe": { "topCss": 0, "bottomCss": 0, "top": 0, "bottom": 0 }
}
```

- **`title`**：`{ primary:{id:'start',label,x,y,w,h,cx,cy}, secondary:{id:'titleLevels',label:'选关',...}, reset:{id:'titleReset',...}|null, totalStars }`。`primary.label` = `开始游戏` 或 `继续 X-X 关卡名`；`reset` 仅在有进度时非 null。
- **`levels`**：`{ panel, tab(0..2), from('play'|'win'|'title'), tabs[3], cells[5], close }`
  - `tabs[i]`：`{ index, chapter, chapterName, x,y,w,h,cx,cy, locked, active, stars, maxStars }`（164×76）
  - `cells[k]`：`{ level(0..14), id, title, x,y,w,h,cx,cy, unlocked, locked, current, stars, route, routeTotal }`（156×108，仅当前标签页 5 张）
  - `close`：`{ id:'levels:close', label:'返回', x,y,w,h,cx,cy }`（220×76）
- **`win`（`modalInfo`）**：`{ type:'win', panel(520×430), isLast, buttons:[{id:'retry'|'levels'|'next', label, x,y,w,h,cx,cy}] }`；`isLast`（3-5）时仅 `retry`/`levels`；章末（1-5、2-5）`next.label === '下一章 ▶'`。
- **`tutorial`**：`{ panel(500×470), button:{id:'tutorial:ok', x,y,w,h,cx,cy} }`（220×76）。
- **`tip`**：`{ panel(480×320), key, button:{id:'tip:ok',...} }`（200×76）。
- **`reset`**：`{ panel(440×300), buttons:[{id:'reset:cancel'},{id:'reset:confirm'}] }`（各 160×76）。

### 点击路径示例

```js
const s = await eval('__hoops.debug.state()');
const ui = await eval('__hoops.debug.ui()');
const css = (p) => [p.cx * s.layout.scale + s.layout.offX, p.cy * s.layout.scale + s.layout.offY];
const [x, y] = css(ui.title.primary);
await click(x, y);                      // 真实指针事件
```

---

## 6. 存档（localStorage `handdraw_hoops_v3`）

```json
{ "v": 3, "unlocked": 1, "current": 0, "stars": [0×15], "route": [0×15],
  "soundOn": true, "showFormula": true, "tutorialDone": false,
  "tipsSeen": { "hoopMove": false, "wallMove": false, "block": false, "wind": false } }
```

- 读取校验/钳制：`unlocked∈[1,15]`、`current∈[0,unlocked-1]`、`stars[i]∈[0,3]`、`route[i]∈[0,该关路星数]`；非法/缺失回默认；坏 JSON 不抛错；加载后会写回一份合法 v3。
- 迁移：仅当 v3 **不存在** 且 `handdraw_hoops_v2` 存在时迁移（`stars/route` 前 8 项 → 0..7，其余 0；`unlocked=clamp(旧,1,15)`；`current=clamp(旧,0,unlocked-1)`；偏好/引导默认）；立即写 v3，**不删 v2**；v3 存在后不再迁移。
- 写入时机（每次用户动作至多 1 次）：`loadLevel`（`current=i`）、`finishLevel`（`current=min(i+1,14)`、`unlocked=max(旧,i+2)`、`stars/route` 取 max）、偏好切换（声音/公式）、引导关闭/首次成功出手（`tutorialDone`）、说明卡关闭（`tipsSeen[key]`）、重置。
- 重置：删除 v3 与 v2 → 写回空 v3（保留当前 `soundOn/showFormula`，`tutorialDone=false`、tips 全 false）→ 回标题页。
- 所有 `localStorage` 访问 `try/catch`；存储不可用时本局进度在内存生效，不抛异常。
- 仅使用 `handdraw_hoops_v3`（读写）与读取 `handdraw_hoops_v2`（仅迁移）；重置时删除两者。没有其它自有键。

---

## 7. 自测脚本（`docs/work/devA/`）

| 脚本 | 内容 | 运行 |
|---|---|---|
| `cdp.mjs` | 极简 CDP 客户端（Node 22 内置 WebSocket/fetch，无第三方依赖） | — |
| `test2.mjs` | 4 视口 `validateAll` 15/15；`sweet(0..14).ok`；真实 UI 流程 15 关 `sweetShot`（3★+全路星+win；章末/全通关；说明卡 4 个） | `node docs/work/devA/test2.mjs` |
| `test3.mjs` | 标题/继续/选关（3 章 5 卡/锁/当前/返回上下文）/偏好持久/重置（取消+确认+清 v2）/v2 迁移/坏档 | `node docs/work/devA/test3.mjs` |
| `test4.mjs` | 6 视口截图 + 布局/热区/面板审计；`setSafeInsets(47,34)`；resize 鲁棒性（标题/瞄准/飞行/结算/选关 × 多视口） | `node docs/work/devA/test4.mjs` |
| `test5.mjs` | 6 类失败原因飘字；2 球/4 球评星与最佳记录；重玩/HUD 重开；公式/声音切换；多点触摸/pointercancel/blur；29/30 阈值；190 封顶 | `node docs/work/devA/test5.mjs` |
| `test6.mjs` | 存储不可用兜底（SAVE-08）；`perf()` 帧率采样 | `node docs/work/devA/test6.mjs` |
| `test7.mjs` | VA 视觉资源表位图覆盖 / `bindManifest` + `alias` 合成数据验证 | `node docs/work/devA/test7.mjs` |

截图输出在 `docs/work/devA/shots/`（`<viewport>-title/play/levels/win.png`、`390-tip-*.png` 等）。

示例（Node ESM）：

```js
import { launchChrome, sleep } from './docs/work/devA/cdp.mjs';
import path from 'node:path';
const url = 'file:///' + path.resolve('index.html').replace(/\\/g, '/');
const b = await launchChrome(9333);
await b.viewport(390, 844, 2, true);
await b.goto(url);
await b.evaluate('localStorage.clear()'); await b.reload();
console.log(await b.evaluate('__hoops.debug.validateAll().filter(x=>x.ok).length')); // 15
await b.evaluate('__hoops.debug.sweetShot(0)');
for (let i = 0; i < 100 && (await b.evaluate('__hoops.debug.state().modal')) !== 'win'; i++) await sleep(50);
console.log(await b.evaluate('JSON.stringify(__hoops.debug.state().lastResult)'));
await b.close();
```

---

## 8. 物理/机制观测要点（与 HOOPS_CORE 对接）

- 时钟：`hoopT` 仅在 `screen==='play' && !modal && (mode==='aiming'||mode==='flying')` 推进；飞行时**逐物理子步** `C.step(..., FIXED, hoopT); hoopT += FIXED`（与 `simulateShot` 一致）；瞄准时 `hoopT += dt`；弹窗/引导/说明卡/标题冻结。
- 移动筐：`state().hoopY = C.hoopY(geo, hoopT)`；移动墙：`state().wallXs = geo.walls.map(w => C.wallX(w, hoopT))`（`geo.walls[i].x` 是基准左缘）。
- 风：`state().wind` 飞行中 = `S.shot.windA`（球心所在风带 Σax，带外 0）；命中判定为球心在 `geo.fans[i]` 矩形内（含边界）。
- 星星：`C.collectStars(geo, ball)` 返回本步新撞到的索引，A 置 `geo.stars[idx].got = true`。
- 失败原因判定（取 `state().floaters` / `lastResult`；优先级按 DESIGN §5.3）：
  1. `hitBlock` → `撞到悬空方块了`
  2. `hitWall` → `被篱笆挡住了`
  3. `fanTime > 0.05` → `风把球吹偏了`
  4. `touchedBoard` → `打到篮板了`
  5. `touchedRim` → `差一点~碰到篮筐`
  6. 未到篮筐高度（`!shotReached`）→ `力度不够，没飞到`
  7. 其它/超时 → `差一点~`
  - 飘字后 0.5s 自动 `nextShot()`；飞行硬上限 6s 强制结算；已收路星保留。
- 进球后 0.9s 弹出结算（`modal==='win'`）；弹窗打开后 150ms 内忽略点击。

---

## 9. 视觉资源表 `VA`（v2 美术接入预留，`debug.va`）

`VA` 是统一的视觉资源注册/绘制表：每个视觉元素按 key 查表，**有内联位图（data URI）则绘制位图，否则用程序化兜底**；`VA.override.<name>` 可整段替换绘制函数。当前 `index.html` 未内嵌任何位图（全部为程序化兜底），v2 资产到齐后按 `docs/work/devA/VA_INTEGRATION.md` 注册即可生效，无需改流程/物理/存档/debug。

```js
const VA = window.__hoops.debug.va;
VA.register('hud.levels', 'data:image/png;base64,...', { w:60, h:60 });
VA.bindManifest(manifest, { 'scene/title_bg.webp': 'bg.title', ... }); // manifest: {assets:[{key,src,...}]} 或 {key:dataURI}
VA.alias('external/key', 'internal.key');
VA.refresh();      // 清空背景缓存并重建（bg.* 注册后自动置脏，下一帧也会重建）
VA.haptic([12]);   // navigator.vibrate 钩子（默认开；仅在用户手势激活时调用）
VA.hapticsOn = false;  // 或 debug.setHaptics(false)
```

位图绘制约定（尺寸为逻辑 px）：`bg.title` / `bg.<theme>`（600×H，cover 裁剪）、`bg.<theme>.far/.mid/.near`（视差层，`meta.parallax` 逻辑 px）、`title.logo`（380×170）、`title.books`（420×124）、`hero.idle|draw|release|celebrate|sad`（120×120，脚底锚点 60,110，可选 sprite 帧 `frames/cols/rows`）、`ball`（72×72）或 `ball.spin` 帧表、`star.gold`（64×64）、`star.progress`（44×44）、`hud.levels|formula|formula_on|sound|sound_off|restart`（60×60）、`btn.yellow|btn.paper`（九宫格 `slice:[l,t,r,b]`）、`panel.win|levels|tutorial|tip|reset|paper`（九宫格）、`tip.block|hoopMove|wallMove|wind`（60×60）、`seal.math|art|nature`（60×60）、`particle.<star|dash|dot>.sheet`（帧表）、`obstacles.<theme>`（可选整层替换）。

---

## 10. 已知限制 / 备注

- `debug.sweetShot(i)` 会自动关闭该关的引导/说明卡（按正常路径写入 `tutorialDone/tipsSeen` 并保存），以保证自动化可直接出手；这是有意的测试便利，与真实玩家关闭弹窗后的存档一致。
- 失败飘字的 `sub` 提示行不进入 `state().floaters`（只记录主文案）。
- `state().formula` 在 `won`/弹窗态保留最近一次出手的 `theta/v0`，`t/v` 为 0。
- 预渲染背景按 `主题|画布尺寸|dpr|H|offset` 缓存（最多 4 张）；静态障碍/风机/遮挡动态绘制。
- 触觉反馈 `navigator.vibrate` 仅在 `navigator.userActivation.isActive` 时调用（避免浏览器以 console error 拦截）；当前未写入 v3 存档（仅内存 `VA.hapticsOn`，可用 `debug.setHaptics` 切换）。
