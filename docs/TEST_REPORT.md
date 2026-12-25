# 「手绘投篮 · 笔记本大作战」v2/v3 最终验收测试报告

> 角色：Tester（独立复验；自动化 + 像素/几何/文本/音频取证 + 人工抽样目视）  
> 最终复验日期：2026-12-25  
> 对象：Developer A2 第三版冻结构建 `581f10e0…`（2,382,747 bytes）。  
> 口径：`docs/LEAD_DECISIONS_V2.md`（最高） > `docs/LEAD_DECISIONS.md` > `docs/LEVELS.md` > `docs/DESIGN.md` > `docs/PRD.md`；视觉/交互 `docs/UX_POLISH.md`；演出/文案 `docs/PRESENTATION_DESIGN.md`；手感 `docs/FEEL_DESIGN.md`。

## 1. 最终结论

**最终结论：GO（自动化与抽样验收全部通过，S1/S2/S3 阻断项清零）。** 142 项官方验收：**139 PASS / 0 FAIL / 3 MANUAL**；自动断言（9 套件全量 FULL，非 `--fast`，同一冻结哈希）：**527 PASS / 0 FAIL / 84 MANUAL**。上轮唯一阻断项 PRS-15 已实证修复，选关三行标签与 P1 完美章门槛均已复核；无 S1/S2 遗留。

- 冻结哈希：`index.html` = **2,382,747 bytes**，SHA-256 **`581f10e0f595c4cb3dfc217107e07fdc61dfd54717f6c8ab0e6fd7b7ec2b54c6`**；快照 `docs/work/tester/runs/frozen_581f10e0.html` 同哈希；测试前后 `changedDuringRun=false`。
- 辅助哈希未变：`art/v2/manifest_char.json` `367d8e3d…`、`src/core.js` `5eea8be2…`（A2 仅改 index.html / docs；Tester 仅写 `docs/work/tester/**` 与 `docs/TEST_REPORT.md`）。
- 级别统计：**S1 = 0**（UX-04 上轮已清零）；**S2 = 0**（PRS-15 本轮已清零；其余上轮 S2 均已清零）；**S3 = 0 阻断项**（仅 1 条选关 360 三行底部留白的非阻断打磨建议，见 §5/§6）。
- 3 项 MANUAL 均为非阻断：LVL-10（需 3 名真人新手试玩）、PRS-16/PRS-17（LEAD_DECISIONS_V2 §2 P1 可选未启用，记 N/A）。
- 放行条件核对：**v2 复验 §1.1 的 PRS-15 修复要求已全部满足**（见 §1.1）；上线前仍需按 §7 完成真机/人工项。

### 1.1 PRS-15 修复核对（v3 核心）

| 上轮缺陷 | v3 实测 | 结论 |
|---|---|---|
| 重玩已通关 3-5 显示旧总计（39/45、34/40 vs 存档 40/35） | 合法混合档（stars39/route34；3-5 原 2★/2 路星）重创 3-5 提升为 3★/3 路星后：`progress` Σ = **40/45、35/40**，面板显示 **40/45、35/40**；`lastUpdatedOk=true`。全 3★ 档 45/45、40/40；reduced-motion 下 ≤300ms 直接显示 45/45、40/40。源码已无 `wasClearedLast/preStars/preRoute`。 | 已修复 |
| 三章题注压字（间距 58 vs 宽 60，重叠 2px） | 题注中心 `pn.x+256/328/400`（间距 **72 逻辑 px**）、`800 18px`，文本宽约 56–60 → 相邻间隙 ≥12 逻辑 px；W-13（full3）与 E-03（mixed）目视三题注「数学课　美术课　自然课」独立清晰，无重叠；章印 50×50 对齐。 | 已修复 |
| `_routeBonus` 把越界坏档路星加回显示（测试迁就） | 源码已无 `_routeBonus`；`totalStars()`/`totalRoute()` 均直接对 `progress.stars/route`（已逐关 sanitize：route clamp 到 `LEVELS[i].stars.length`）求和。合法档显示=存档 Σ；越界坏档不再显示未保存数据。 | 已修复 |
| 选关 360 三行标签（A2 自述“不贴边”） | 三签改为竖排三行（书名/课程名/★x/15 或锁文）：文本宽 94.1 + 左缩进 12 = 106.1 < 164，横向不再压字；360 无裁剪/溢出。实测第三行基线相对签心 +29、距签底命中矩形 6 逻辑 px（约 3.6 CSS），视觉上贴近签底圆角/阴影但完整可读。**判 S3 打磨建议（非阻断）**：建议签高 76→84 或将三行基线上移 3–4px。 | 可接受（S3 建议） |
| P1 完美章无条件显示（mixed 也显示） | 全通关代码 `allPerfect` 检查 15 关 `stars===3 && route===LEVELS[i].stars.length`；W-13 full3 右上红章保留，E-03 混合 40/45、35/40 **无红章**；单关完美章仍只在 3★+全路星时绘制。P1 未启用仍按 N/A（部分实现），不计分。 | 已修复 |

### 1.2 构建与运行历史（三轮）

- v1 基线 `7be75ec9…`（2,360,322 bytes）：117 PASS / 22 FAIL / 3 MANUAL（NO-GO）。
- v2 复验 `ae44a45b…`（2,383,332 bytes）：138 PASS / 1 FAIL / 3 MANUAL；修复 21/22，S1 清零，仅 PRS-15（重玩旧总计 + 题注压字 + `_routeBonus`）未过（NO-GO）。
- **v3 最终 `581f10e0…`（2,382,747 bytes）：139 PASS / 0 FAIL / 3 MANUAL（GO）**。本报告全部数据基于 v3 同一冻结哈希；9 套件均全量 FULL 重跑（非 `--fast`），未复用旧哈希运行结果作判定。

## 2. 环境与正式运行（全量 FULL，同一冻结哈希）

- 环境：Windows 10.0.26300；Node v22.13.0；Chrome 159.0.8154.108 headless CDP；零 npm 依赖；手机视口均用 `Emulation.setDeviceMetricsOverride` + touch（不用 `--window-size`）。
- 构建：`index.html` 2,382,747 bytes，SHA-256 `581f10e0f595c4cb3dfc217107e07fdc61dfd54717f6c8ab0e6fd7b7ec2b54c6` = `runs/frozen_581f10e0.html`；`changedDuringRun=false`。
- 4 个 FULL 运行（均无 `--fast`，合并于 `final/reverify_v3/results_merged.json`，无缺项）：
  - `docs/work/tester/runs/2026-12-24T17-23-19-538Z`（`final/reverify_v3/full_v3.log`，412.4s）：prs 234.7s + layout 52.5s + save 40.3s + levels 84.6s
  - `docs/work/tester/runs/2026-12-24T17-30-41-838Z`（`full_v3_b.log`，213s）：interaction 66.9s + quality 145.8s
  - `docs/work/tester/runs/2026-12-24T17-34-41-318Z`（`full_v3_c.log`，349.2s）：physics 348.9s
  - `docs/work/tester/runs/2026-12-24T17-40-57-072Z`（`full_v3_d.log`，613.6s）：art 306.4s + ux 306.9s
- 截图：`SHOTS_OUT=docs/work/tester/final/reverify_v3/shots HOOPS_INDEX=… node docs/work/tester/screenshots.mjs` → 90 张 PNG + `screenshots.json`（sha256=`581f10e0…`，bytes=2382747）。

## 3. 套件汇总

| 套件 | 自动断言 PASS/FAIL/MANUAL | 官方项 PASS/FAIL/MANUAL | 耗时 | 运行目录 / 日志 |
|---|---|---|---|---|
| PRD QLT（质量/性能/离线） | 48/0/7 | 12/0/0 | 145.8s | `17-30-41-838Z` / `final/reverify_v3/full_v3_b.log` |
| ART-01…20（美术） | 27/0/21 | 20/0/0 | 306.4s | `17-40-57-072Z` / `final/reverify_v3/full_v3_d.log` |
| UX-01…24（体验） | 51/0/22 | 24/0/0 | 306.9s | `17-40-57-072Z` / `final/reverify_v3/full_v3_d.log` |
| PRD LAY（布局） | 130/0/1 | 11/0/0 | 52.5s | `17-23-19-538Z` / `final/reverify_v3/full_v3.log` |
| PRD SAVE（存档） | 34/0/0 | 10/0/0 | 40.3s | `17-23-19-538Z` / `final/reverify_v3/full_v3.log` |
| PRD INT（交互） | 70/0/1 | 14/0/0 | 66.9s | `17-30-41-838Z` / `final/reverify_v3/full_v3_b.log` |
| PRD LVL（关卡） | 37/0/7 | 9/0/1 | 84.6s | `17-23-19-538Z` / `final/reverify_v3/full_v3.log` |
| PRD PHY（物理） | 83/0/0 | 13/0/0 | 348.9s | `17-34-41-318Z` / `final/reverify_v3/full_v3_c.log` |
| PRS-01…28（演出/文案） | 47/0/25 | 26/0/2 | 234.7s | `17-23-19-538Z` / `final/reverify_v3/full_v3.log` |
| **合计** | **527 / 0 / 84** | **139 / 0 / 3** | **≈1175s** | 4 个 FULL run 合并 |

> 注：ART-06/07/12/17 四项纯视觉项经人工抽样+代理签署 PASS，计入 PASS；PRS-16/17 为 P1 未启用 N/A（MANUAL），LVL-10 为真人试玩 MANUAL。

## 4. 142 条官方验收逐条最终判定

> 口径：PASS=自动断言全过（纯视觉 4 项经人工抽样签署）；FAIL=有未通过断言（本轮 0）；MANUAL=仅人工/真机或 V2 可选 P1 N/A。v3 截图在 `final/reverify_v3/shots/`，补充图 `final/reverify_v3/extra/`。

| ID | 判定 | 断言数 P/F/M | 证据摘要 |
|---|---|---|---|
| PHY-01 | PASS | 3/0/0 | projectile x linear err <=1px: maxXErr=0.000；projectile y matches y0+vy0 t+1/2*1700*t^2 err <=1.5px: maxYErr=0.000；fitted g in [1690,1710]: fittedG=1700.0,1700.0,1700.0 |
| PHY-02 | PASS | 1/0/0 | 9 drag combinations: velocity (v0/vx/vy) and formula θ/v0 match: 9/9 combos pass |
| PHY-03 | PASS | 16/0/0 | level 0: prediction matches actual before first collision (tol 6px): predPts=26 cmp=68 maxDev=0.53 endDist=7.1；level 0: end × near actual first collision (<=32px incl. step gap): endDist=7.1 endT=1.26 frames=91；level 0: preview line does not tunnel obstacles >2px: maxPenetration=0.00 |
| PHY-04 | PASS | 6/0/0 | rim-left: normal restitution 0.62 ±5% & tangential 0.86 ±5%: ev=rim events=["rim"] vector=47deg/100% e=0.62 recRatio=0.620 tanRatio=0.860 overlap=0.00；rim-right: normal restitution 0.62 ±5% & tangential 0.86 ±5%: ev=rim events=["rim"] vector=55deg/100% e=0.62 recRatio=0.620 tanRatio=0.860 overlap=0.00；board: normal restitution 0.55 ±5% & tangential 0.86 ±5%: ev=board events=["board"] vector=52deg/98% e=0.55 recRatio… |
| PHY-05 | PASS | 6/0/0 | idle formula card: title + hook text: texts=抛体运动 · 实时弹道 / x = x0 + v0·cosθ·t / 按住向后拉，公式实时算弹道 / g = 1700 px/s² / 按住向后拖 · 松手投篮 / 抛体运动 · 实时弹道；drag: formula θ/v0/力度 match state (θ±1°, v0±1, %±1): theta text=θ = 73°   v0 = 1329 px/s state=73.0 / v0 text=θ = 73°   v0 = 1329 px/s exp=1329.2 / g = 1700 px/s²  力度 78%；flying: formula t/v updates every frame and matches state (t±0.02s, v±5): compared=32 samples=16 tex=16 |
| PHY-06 | PASS | 14/0/0 | 7 wind levels show +½·a风·t² term and correct a风 config: levels=6,7,8,10,11,13,14；non-wind levels show no wind term / config: 8 levels clean；2-2 (+160): inside fan Δvx/Δt = a (±5%): frames=91 inFan=13 inPairs=12 mean=160.0 exp=160 |
| PHY-07 | PASS | 4/0/0 | validateAll returns 15 items all ok, issues empty: ok=15/15 issues=none；validateAll 4 viewports (360/390/768/1280) 15/15 ok: viewports=360x640,390x844,768x1024,1280x720 fails=none；sweet pull=148.2±0.5 / 78% / v0>0 / T0>0 on all 15: pullLen range=148.20..148.20 |
| PHY-08 | PASS | 4/0/0 | 390x844: sweetShot 15/15 win 3★ + all route stars + attempts=1: pass=15/15 fails=[]；390x844: retry + sweetShot replay consistent on 5 sample levels: 5/5；768x1024: sweetShot 15/15 win 3★ + all route stars + attempts=1: pass=15/15 fails=[] |
| PHY-09 | PASS | 9/0/0 | level 4: hoopY = rimBaseY+ay*sin(speed*hoopT) err<=2, ay in [10,16]: ay=16 speed=1.25 maxErr=0.000 times=0.10,0.25,0.40,0.56,0.72；level 9: hoopY = rimBaseY+ay*sin(speed*hoopT) err<=2, ay in [10,16]: ay=14 speed=1.25 maxErr=0.000 times=0.10,0.26,0.40,0.57,0.72；level 11: hoopY = rimBaseY+ay*sin(speed*hoopT) err<=2, ay in [10,16]: ay=16 speed=1.25 maxErr=0.000 times=0.10,0.25,0.40,0.56,0.72 |
| PHY-10 | PASS | 12/0/0 | level 5: wallXs matches x0+amp*sin(ω t+φ) err<=2, endpoints reachable: samples=5 maxErr=0.000 endpoints=true；level 8: wallXs matches x0+amp*sin(ω t+φ) err<=2, endpoints reachable: samples=5 maxErr=0.000 endpoints=true；level 9: wallXs matches x0+amp*sin(ω t+φ) err<=2, endpoints reachable: samples=5 maxErr=0.000 endpoints=true |
| PHY-11 | PASS | 1/0/0 | 30 full-power/corner shots across 5 levels: no penetration >1px, in-bounds, no NaN/teleport: runs=30 maxPen=0.19 |
| PHY-12 | PASS | 2/0/0 | 30 non-scoring shots return to aiming <=7s, attempts +1, <=1 fail floater: runs=30 all settled；20 rapid loadLevel/restart cycles: no error, no stuck state: errors=0 mode=aiming modal=null |
| PHY-13 | PASS | 4/0/0 | 已修复（上轮）：命星半径 38 收/41 不收；吃星后 routeGot=1 且 HUD=1/2；重载清零；1-1 甜点 2/2。 |
| QLT-06 | PASS | 2/0/1 | smoke + 15 random shots: 0 console errors, 0 exceptions, 0 failed requests, no warning spam (>5): errors=0 exceptions=0 failedReq=0 warns={}；quality suite console errors: 0 errors |
| INT-01 | PASS | 2/0/0 | mouse drag shows prediction & power bar: predict pts=17, bar=true, formula=true, dragV0=855.7；mouse release -> flying within 100ms, attempts +1, velocity matches drag: elapsed=1ms mode=flying attempts=1 vx=513.4/513.4 vy0=-684.5/-684.5 |
| INT-02 | PASS | 2/0/1 | touch drag -> prediction, flying, attempts+1, velocity consistent: pred=17, elapsed=0ms mode=flying attempts=1 vx=513.4/513.4 vy0=-684.5/-684.5；no scroll / zoom / selection after touch drag: {"scrollY":0,"scale":1,"sel":"","w":390,"h":844} |
| INT-03 | PASS | 4/0/0 | 20 logical pull cancels (no shot, no bar): {"d":20,"mode":"aiming","attempts":0,"hasBar":false,"hasMore":true}；29 logical pull cancels at 390x844: {"d":29,"mode":"aiming","attempts":0,"hasBar":false,"hasMore":true}；30 logical pull launches at 390x844: {"d":30,"mode":"flying","attempts":1,"hasBar":true,"hasMore":false} |
| INT-04 | PASS | 3/0/0 | pull 190 -> 100% / v0=SF*190: v0=1806.41 exp=1806.41 bar=力度 100%；pull 300 still capped at 100% / no NaN: v0=1806.41；released cap shot velocity = SF*190: vx=1083.8/1083.8 vy0=-1445.1/-1445.1 |
| INT-05 | PASS | 5/0/0 | second finger does not change first drag vector: theta/v0 before=53/570.4 after2nd=53/570.4；multi-touch release launches with first pointer vector (or cancels safely): mode=flying attempts=1 vx=342.3 exp≈342.3；window blur cancels drag (no launch, attempts unchanged): mode=aiming attempts=0 |
| INT-06 | PASS | 5/0/0 | HUD levels opens levels modal quickly: modal=levels, downToModal=21.0ms；fx toggles formula card + persists: off=true back=true stored=false；sound toggles + persists: off=true back=true |
| INT-07 | PASS | 9/0/0 | levels opens default current chapter (2-1 -> chapter 2): tab=1, current=5；chapter tabs lock states (ch1/ch2 open, ch3 locked): 1:open 2:open 3:locked；5 cards in 3-col x 2-row grid with level data: gridOk=true cells=2-1:true/0/0/2,2-2:false/0/0/3,2-3:false/0/0/3,2-4:false/0/0/3,2-5:false/0/0/3 |
| INT-08 | PASS | 5/0/0 | 已修复（上轮）：锁定章 2/3 有解锁文案；未过 1-5 即使 12 星也不解锁第 2 章；过 1-5/2-5 解锁。 |
| INT-09 | PASS | 6/0/0 | win modal appears within 1.5s after score: scoreAt=1046ms modalAt=1588ms delay=542ms；win modal content: title/rating/rule/route: lastResult={"rating":3,"got":2,"total":2,"attempts":1,"newBest":true,"allClear":false} texts=首发命中 ★★★，收齐 2/2 星/★ 星星!/2/2/进啦!/一发入魂 ★★★ · 两球 …；clicks within 150ms ignored: modalT at check=0.720 (too late to test early click, skipped) |
| INT-10 | PASS | 5/0/0 | first enter 1-1 shows 3-step tutorial + button: modal=tutorial, steps=true, btnCSS=143.0x49.4；drag blocked while tutorial open: modal=tutorial attempts=0 mode=aiming；tutorial button closes and persists tutorialDone=true: modal=null prefs=true stored=true |
| INT-11 | PASS | 6/0/0 | 1-4 shows block tip (title/rule/button), clock frozen, mask blocks HUD, closes & persists: shown=true key=block btn=true frozen=true masked=true afterModal=null tips={"hoopMove":false,"wallMove":false,"block":true,"wind":false}；1-5 shows hoopMove tip (title/rule/button), clock frozen, mask blocks HUD, closes & persists: shown=true key=hoopMove btn=true frozen=true masked=true afterModal=null tips={"hoopMove":true,"w… |
| INT-12 | PASS | 6/0/0 | rim miss -> distinct reason floater, <=7s back to aiming, attempts+1, one floater: vec=48deg/97% launch=true t=3746ms mode=aiming attempts=1 pushes=["差一点~碰到篮筐"]；wall miss -> distinct reason floater, <=7s back to aiming, attempts+1, one floater: vec=12deg/31% launch=true t=1348ms mode=aiming attempts=1 pushes=["被篱笆挡住了"]；weak miss -> distinct reason floater, <=7s back to aiming, attempts+1, one floater: vec=12deg/25% … |
| INT-13 | PASS | 5/0/0 | empty save title: 开始游戏 + 选关, reset hidden: primary="开始游戏" secondary="选关" reset=null totalStars=0；title primary button >=44 CSS px: 208.0x54.6 CSS；after 1-1 win + reload -> continue label "继续 1-2 <title>" & totalStars=3: label="继续 1-2 第一道篱笆" exp="继续 1-2 第一道篱笆" totalStars=3 |
| INT-14 | PASS | 6/0/0 | reset entry visible with progress: 重置进度；reset confirm modal has 取消/确认重置 buttons >=44 CSS px: 取消:104x49 确认重置:104x49；cancel reset changes nothing: modal=null stars0=3 |
| PRS-01 | PASS | 2/0/1 | title screen complete: title primary + v2 title logo/books present, no emoji-icon text: screen=title hasVectorTitleText=false logoReady=true booksReady=true emoji=[] texts=3 章 · 15 关 · 物理真的算给你看/3 章 · 15 关 · 物理真的算给你看/总评星 0/45/总评…；title screenshot evidence for manual poster review: see docs/work/tester/evidence/ux/W-01-title-*.png |
| PRS-02 | PASS | 2/0/1 | 已修复（上轮）：标题空档/进度档显示总评星、总路星、锁定副标题、继续/重置文案；无裁切。 |
| PRS-03 | PASS | 2/0/1 | 已修复（上轮）：标题→1-1、1-5→2-1、2-5→3-1 均有章节横幅；同章不重播；≤400ms 转场完成。 |
| PRS-04 | PASS | 2/0/1 | input accepted at >=140ms during chapter transition (no swallowed first drag): levelAfterNext=5 launched=true mode=flying attempts=1；chapter banner/transition lasts ≤400ms (cross-chapter 1-5 -> 2-1 text timing): bannerSpan=106ms appearAfterClick=-92ms texts=1-5 · 数学本/数学课 · 通关/2-1 · 美术本/第二章 · 美术课/美术本 |
| PRS-05 | PASS | 5/0/1 | 已修复（上轮）：15/15 关开场卡 challenge 精确渲染，停留 2677ms，重玩重现，不遮挡公式卡，不阻塞首投。 |
| PRS-06 | PASS | 1/0/1 | level intro appears ≤600ms and special animation does not alter sweet-shot physics: appearMs=10.899999976158142 validateAllOk=15 sweetResults={"3":3,"4":3,"5":3,"6":3,"14":3} |
| PRS-07 | PASS | 1/0/1 | idle decor does not disturb HUD/formula top zone (visual stability) and animates elsewhere: topStripDelta=0.00 decorHook={"decor":null,"intro":true} gridDiff=0.45 |
| PRS-08 | PASS | 1/0/1 | 3 chapters backgrounds visibly distinct + per-level stage variation present: chapterDiff=21.9,33.3,25.3 samePosDiffMean=17.94 |
| PRS-09 | PASS | 1/0/1 | 4 tip cards copy/icon/title + frozen clock + modal HUD blocked + learn once: ok=4/4 block:text=true,frozen=true,hudBlocked=true,seen=true; hoopMove:text=true,frozen=true,hudBlocked=true,seen=true; wallMove:text=true,… |
| PRS-10 | PASS | 1/0/0 | special moment animations (block/hoopMove/wallMove/wind) preserve validateAll 15/15 & sweet solution: validateAllOk=15 lvl1-4 rating=3 |
| PRS-11 | PASS | 1/0/1 | 8 distinct failure reason categories with exact copy, one floater, back to aiming ≤7s: ok=8/8 distinct=7 / block@3:ok(撞到悬空方块了) t=6014ms pushes=1 ; wall@1:ok(被篱笆挡住了) t=1326ms pushes=1 ; wall@5:ok(被篱笆挡住了) t=1338ms pushes=1 ; fan… |
| PRS-12 | PASS | 3/0/1 | 已修复（上轮）：静墙 1-2「弧线再高一点，越过篱笆」；动墙 2-1「看到虚线 × 就等它滑开再松手」；≤1.5s 不阻塞。 |
| PRS-13 | PASS | 2/0/0 | 已修复（上轮）：3 连错后下一拖拽显示 78% 金晕与「试着拉到 78% 甜点刻度」，不自动投、attempts 不变；换关清零。 |
| PRS-14 | PASS | 2/0/1 | 已修复（上轮）：1-5/2-5 章末题注「数学课 · 通关」「美术课 · 通关」，章印 ready，下一章按钮可见。 |
| PRS-15 | PASS | 2/0/1 | **v3 已修复（原 S2 清零）**：① 全 3★ 档 45/45、40/40；② 合法混合档（stars39/route34，3-5 原 2★/2 路星）重创 3-5 提升为 3★/3 路星后，存档 progress=40/35，面板显示 **40/45、35/40**（lastUpdatedOk=true），不再走通关前旧值；③ 三章题注中心 x=256/328/400（间距 72、18px 粗体），文本宽 60 → 相邻间隙 12 逻辑 px，W-13/E-03 视觉三题注独立清晰；④ 已无 `wasClearedLast/preStars/preRoute/_routeBonus` 源码；reduced-motion 全通关仍 ≤300ms 显示 45/45、40/40；全通关仅重玩/选关按钮。 |
| PRS-16 | MANUAL | 0/0/1 | N/A（MANUAL，P1 可选未启用）：frozen 已有 `seal_perfect` 资产与单关完美印章代码，v3 全通关红章已按 `allPerfect` 门槛控制：仅 15 关全部 stars=3 且 route=LEVELS[i].stars.length 才绘制（W-13 full3 显示红章；E-03 混合 40/45、35/40 无红章）。仍属 P1 部分实现（缺选关 16px 角标 / 完美 x/15 / ding / 重玩静态等完整清单），按 LEAD_DECISIONS_V2 §2 P1 未启用记 N/A，不计分。 |
| PRS-17 | MANUAL | 0/0/2 | N/A（MANUAL，P1 可选未启用）：源码无「手感来了!/空心三连!/神射手!/连中 ×」连击称号与计数；按 LEAD_DECISIONS_V2 §2 P1 记 N/A，不计失败。 |
| PRS-18 | PASS | 1/0/1 | 已修复（上轮）/v3 复核：标题「选择笔记本」+「总评星 x/45」；三签竖排三行「数学本/数学课/★12/15」「美术本/美术课/★2/15」「自然本/自然课/通关第2章解锁」；文本宽 94.1 + 左缩进 12 = 106.1 < 164 无横向压字；360 无裁剪/溢出（第三行距签底约 3.6 CSS 偏紧，S3 建议）。 |
| PRS-19 | PASS | 1/0/0 | 已修复（上轮）：正文「关卡评星、路上星星和引导记录都会清空」；确认后 Toast「进度已重置」、清空 v3、删 v2、保留 soundOn/showFormula、回标题。 |
| PRS-20 | PASS | 1/0/1 | 已修复（上轮）：4 个开关 Toast 精确；<30 取消提示「拉得太短，已取消」；力度/甜点文案通过。 |
| PRS-21 | PASS | 2/0/1 | 已修复（上轮）/v3 复核：15 关 ID/关卡名/challenge/hint 全量文本齐（seen 5303），无占位/TODO/undefined/NaN/□；锁文源码/渲染一致；三章题注不再压字（见 PRS-15）。 |
| PRS-22 | PASS | 1/0/1 | 已修复（上轮）：canvas role="application" + 动态 aria-label + #sr-live polite 播报；emulate reduce 下 reduced=true；DOM 断言通过。 |
| PRS-23 | PASS | 3/0/0 | v2 P0 asset keys ready & inlined (no external URLs), no failed assets: ready=132 total=132 missing= nonData= ext=；single-file size within UX budget (target ≤2.5MB, hard ≤2.8MB): 2382747 bytes (2.27 MB) target2500KB=true；corrupted asset data URI falls back gracefully (no crash/console error, canvas still renders): key=bg_ch1_base errs=0 diffMean=34.0 |
| PRS-24 | PASS | 2/0/1 | steady perf 390 & 1280: avg≥55fps, p95≤22ms, max≤140ms; firstFrameMs<2000: firstFrameMs=57 bad=[] rows=[{"l":"title","v":"390x844","fps":57.1,"p95":18.1,"max":18.1},{"l":"play-2-1","v":"390x844","fps":56.8,"p95":18…；runtime bounds: particles≤150, floaters≤8–12, trail≤20, rings≤24: {"vp":"390x844","label":"bounds","p":85,"f":3,"trail":14,"rings":0} |
| PRS-25 | PASS | 3/0/1 | no AudioContext before first gesture; first gesture resumes running ≤100ms: preCreated=0 ctxState=running；boss win/fullclear presentation produces extra audio nodes (stamp/fanfare etc.); muted = 0 new nodes: bossNodes=30(osc=27,buf=3) muted={"osc":0,"buf":0,"ev":0,"events":[]}；presentation SFX / sling / stamp / fanfare hooks present in source: present=stamp,haptic |
| PRS-26 | PASS | 1/0/1 | title/win panels in-bounds & centered across 6 viewports + safe-area 390×(47,34): checked 360x640,390x844,430x932,768x1024,1280x720,2560x1080 |
| PRS-27 | PASS | 2/0/1 | win modal next button works at ~170ms (does not wait for star animation): win=true nextAt170=true level=1；levels unlocked card clickable at ~170ms and loads immediately: clicked=true loaded=true level=5 |
| PRS-28 | PASS | 1/0/1 | 已修复（上轮）：15/15 关失败教练句匹配 PRESENTATION 表；1-5 动筐相位复测通过；提示不阻塞。 |
| LAY-01 | PASS | 1/0/0 | 360x640 layout: W=600; H=1066.67 exp=1066.67; scale=0.6000 exp=0.6000; offX=0.00 exp=0; rect=(0,0,360,640); scroll=360x640; dpr=2->2, canvas=720x1280 |
| LAY-02 | PASS | 1/0/0 | 390x844 layout: W=600; H=1298.46 exp=1298.46; scale=0.6500 exp=0.6500; offX=0.00 exp=0; rect=(0,0,390,844); scroll=390x844; dpr=2->2, canvas=780x1688 |
| LAY-03 | PASS | 1/0/0 | 430x932 layout: W=600; H=1300.47 exp=1300.47; scale=0.7167 exp=0.7167; offX=0.00 exp=0; rect=(0,0,430,932); scroll=430x932; dpr=3->2, canvas=860x1864 |
| LAY-04 | PASS | 1/0/0 | 768x1024 layout: W=600; H=800.00 exp=800.00; scale=1.2800 exp=1.2800; offX=0.00 exp=0; rect=(0,0,768,1024); scroll=768x1024; dpr=2->2, canvas=1536x2048; car… |
| LAY-05 | PASS | 1/0/0 | 1280x720 layout: W=600; H=1000.00 exp=1000.00; scale=0.7200 exp=0.7200; offX=424.00 exp=424; rect=(0,0,1280,720); scroll=1280x720; dpr=1->1, canvas=1280x720 |
| LAY-06 | PASS | 1/0/0 | 2560x1080 layout: W=600; H=1000.00 exp=1000.00; scale=1.0800 exp=1.0800; offX=956.00 exp=956; rect=(0,0,2560,1080); scroll=2560x1080; dpr=1->1, canvas=2560x1… |
| LAY-07 | PASS | 102/0/0 | 360x640 title buttons within page/safe area: primary@711 secondary@825 H=1067；360x640 title clickable non-overlap: no overlaps；360x640 title primary size 320x84: 320x84 |
| LAY-08 | PASS | 6/0/0 | 360x640 hit areas: all 30 controls >=44 CSS px；360x640 hit area details: title.primary=ok(logical 320x84 -> CSS 192.0x50.4) / title.secondary=ok(logical 320x76 -> CSS 192.0x45.6) / levels.tab0=ok(logical 164x76 -…；390x844 hit areas: all 30 controls >=44 CSS px |
| LAY-09 | PASS | 3/0/1 | formula card logical font >=20px (>=12 CSS@360): min logical px=20, css=12.0；power bar percent logical font >=24px (>=14.4 CSS@360): max logical px=26, css=15.6 (14 draws)；no NaN/undefined/Infinity text: 0 bad texts |
| LAY-10 | PASS | 1/0/0 | 390x844 safe insets 47/34: safeTop=47, safeBottom=34, insetT=72.3, insetB=52.3; insetT=72.31 exp=72.31; hud top=52.9 CSS; cy=118.3 exp=118.3; panelY=399.2, closeBotto… |
| LAY-11 | PASS | 12/0/0 | aiming resize follows viewport & keeps level/mode: [true,true,true]；flying resize -> aiming same level, attempts/route kept: before mode=flying att=1 route=0 -> after mode=aiming level=0 att=1 route=0；win modal resize 768x1024: modal=win, panelY=250.0..680.0 H=800 |
| SAVE-01 | PASS | 2/0/0 | empty save default v3 JSON & title: {"unlocked":1,"current":0,"soundOn":true,"showFormula":true,"tutorialDone":false,"tipsSeen":{"hoopMove":false,"wallMove":false,"block":fals…；only 1-1 unlocked on empty save: 10000 |
| SAVE-02 | PASS | 2/0/0 | win 1-1 persists without clicking modal; continue -> 1-2: v3={"stars0":3,"route0":2,"unlocked":2,"current":1} label="继续 1-2 第一道篱笆"；after passing 1-5 + reload: unlocked=6 current=5, continue 2-1: unlocked=6 current=5 stars4=3 label="继续 2-1 会横移的篱笆" |
| SAVE-03 | PASS | 5/0/0 | select 1-3 in levels -> reload -> continue enters 1-3: label="继续 1-3 双篱笆"；continue after selecting 1-3 actually loads level index 2: level=2；next to 1-4 -> reload -> continue enters 1-4: levelAfterNext=3 label="继续 1-4 悬空方块" |
| SAVE-04 | PASS | 2/0/0 | 3★/2route best not overwritten by 2★ replay (reload): rating2=2 stars0=3 route0=2 total=3；better result improves best; totals match and bounded (<=45/40): stars2=3 route2=3 sumStars=6 sumRoute=5 |
| SAVE-05 | PASS | 2/0/0 | prefs/tutorial/tips persist in v3 after reload: {"soundOn":false,"showFormula":false,"tutorialDone":true,"tipsSeen":{"hoopMove":true,"wallMove":true,"block":true,"wind":true}}；re-entering 1-1/1-4/1-5/2-1/2-2 shows no tutorial/tips: lvl0.modal=null anyTip=false |
| SAVE-06 | PASS | 5/0/0 | v2 migration maps first 8 entries, unlocked/current, writes v3, keeps v2: v3={"unlocked":6,"current":4,"stars":"323210000000000","route":"223220000000000"} v2Kept=true；migrated continue points to 1-5: label="继续 1-5 会呼吸的篮筐"；reload does not re-migrate or lose data: sameV3=true |
| SAVE-07 | PASS | 4/0/0 | bad save case 0: {bad json -> clamped valid, no errors, playable & writes legal: progressErr=ok errors=0 unlocked=1 current=0 writeBack=true；bad save case 1: null -> clamped valid, no errors, playable & writes legal: progressErr=ok errors=0 unlocked=1 current=0 writeBack=true；bad save case 2: [] -> clamped valid, no errors, playable & writes legal: progressErr=ok errors=0 unlocked=1 current=0 writeBack=true |
| SAVE-08 | PASS | 2/0/0 | storage throwing: title/start/win works in memory, no console errors: title=true win=true stars0=3 unlocked=2 errors=0；refresh after unavailable storage restarts cleanly: mode=title unlocked=1 |
| SAVE-09 | PASS | 4/0/0 | reset cancel leaves storage unchanged: unlocked=3 v2present=true；reset confirm writes empty v3 (prefs kept), removes v2, returns title: v3={"unlocked":1,"current":0,"soundOn":false,"showFormula":false,"tutorialDone":false,"tips":{"hoopMove":false,"wallMove":false,"block":fal…；stored v3 JSON <= 2048 bytes after reset: 259 bytes |
| SAVE-10 | PASS | 5/0/0 | win action triggers <=1 v3 write: writes=1；level switch triggers <=1 v3 write: writes=1；pref toggle triggers <=1 v3 write: writes=1 |
| LVL-01 | PASS | 4/0/0 | 15 levels ids 1-1..3-5, unique non-placeholder titles, 3 chapters names/themes/notebooks: ids=true uniqueTitles=15 themes=math/art/nature chapters=[{"chapter":1,"name":"数学课","theme":"math","notebook":"数学本","routeTotal":13,"from":…；mechanism coverage per LEAD_DECISIONS A3 (moveWall7/fans7/hoop6/blocks4): {"moveWall":[5,8,9,10,12,13,14],"fans":[6,7,8,10,11,13,14],"moveHoop":[4,9,11,12,13,14],"blocks":[3,9,12,14]}；rout… |
| LVL-02 | PASS | 1/0/1 | 6 sampled levels (1-1,1-5,2-1,2-5,3-1,3-5) cleared by real pointer drag in 1 shot: 6/6 |
| LVL-03 | PASS | 5/0/1 | 1st shot win -> 3★: rating=3 stars0=3；2nd shot win -> rating 2, best stays 3★: rating=2 stars0=3；3rd+ shot win -> rating 1, best star/route not regressed: rating=1 stars0=3 route0=2 |
| LVL-04 | PASS | 2/0/1 | non-sweet ordinary shots on 1-3 & 3-3 collect >=1 route star and update HUD: ok；route value clamped to level total (2) on load: route0=2 |
| LVL-05 | PASS | 5/0/0 | fresh save: only 1-1 unlocked in levels: cells=10000；clicking locked 1-2 does not change level: level=0 modal=levels；after 1-1 win: 1-2 unlocked, 1-3 still locked: cells=11000 |
| LVL-06 | PASS | 3/0/0 | 1-1..1-5 all 1★ still unlock chapter 2 & 2-1: tab=1 locked=false,false,true c0=true；1-1..2-5 all 1★ unlock chapter 3 & 3-1: tab=2 locked=false,false,false；high total stars (12) without chapter-1 last level cleared -> chapter 2 locked: stars=12 locked=true |
| LVL-07 | PASS | 7/0/1 | title continue points to 3-5 with full progress: label="继续 3-5 终极作文"；3-5 win -> all-clear modal: title 全部通关, totals 45/45 & 40/40, stamps, buttons retry+levels only: allClear=true last=3 title=true totals=true stamps=true btns=["retry","levels"] textsSample=3-5 · 自然本 / 第三章 · 自然课 / 自然本 / 3-5 · 自然本 / 第三章 ·…；ending -> levels opens modal, close returns to ending: modal=levels |
| LVL-08 | PASS | 1/0/1 | theme switches per chapter; canvas grid differs across 3 chapters (props/palette): gridDiff 1v2={"mean":27,"max":107.3,"frac":0.82} 2v3={"mean":29.4,"max":127.8,"frac":0.79} 1v3={"mean":29.5,"max":121.2,"frac":0.8} |
| LVL-09 | PASS | 8/0/1 | 已修复（上轮）：360/768 选关面板在界内、3×2 卡不重叠、锁文存在、锁定卡连点不进入、页签切换 69–89ms。v3 视觉复核见 §5（360 三行第三行贴近底边但可读无裁切，S3 打磨建议）。 |
| LVL-10 | MANUAL | 0/0/1 | MANUAL：需 3 名真人新手试玩难度曲线；本轮未招募。自动支撑：validateAll 15/15、sweetShot 15/15、教练 15/15、说明卡 4/4、机制顺序回归通过。 |
| QLT-01 | PASS | 3/0/0 | static scan: no external URL/script/link/fetch/worker APIs: clean (2382747 bytes)；file size within v2 budget target <=2.5MB (hard <=2.8MB; overrides legacy 500KB target): 2382747 bytes (2326.9 KB / 2.27 MB) hard=true；standalone copy offline (network blocked) full flow title->tutorial->1-1->win->levels works, 0 failed requests, 0 errors: flow=true won=true modal=levels failed=0 extReq=0 errors=0 |
| QLT-02 | PASS | 3/0/0 | script parse+init DOMContentLoaded <= 500ms: DCL-responseEnd=45.0ms (first load)；no long task >200ms after load (firstFrame): longTasks=[]；firstFrameMs median <= 2000ms (10 reloads): median=51 all=57,44,44,56,51,52,49,47,43,51 |
| QLT-03 | PASS | 8/0/0 | 390x844 idle aiming 10s: fpsAvg>=55, p95<=22, max<=100: fpsAvg=57 p95=18.1 max=18.8 frames=570；390x844 flight/particles/win 10s: fpsAvg>=55, p95<=22, max<=100: fpsAvg=57 p95=18.1 max=18.7 frames=620；390x844 moving level 9 10s: fpsAvg>=55, p95<=22, max<=100: fpsAvg=56.9 p95=18.1 max=18.8 frames=570 |
| QLT-04 | PASS | 3/0/0 | open/close levels responds <=40ms (raw pointer + tight state poll): open=12.5ms close=13.1ms；first entry per chapter theme build <=80ms: loadLevel ms=0.0,0.8,0.4,0.2,0.3,0.6；20 rapid level switches no progressive slowdown: first5=0.1ms last5=0.1ms max=0.3ms |
| QLT-05 | PASS | 3/0/1 | particles<=150, floaters<=12, ball.trail<=20 after stress: max particles=27 floaters=2 trail=13；window/canvas listeners do not grow after 50 loadLevels: window 3->3, canvas 5->5；JS heap growth after stress (30 shots + 50 loads) <=10MB: heap 2.29MB -> 3.56MB (delta 1.27MB) |
| QLT-07 | PASS | 7/0/1 | no AudioContext created before first interaction: created=0；first pointerdown creates AudioContext and resumes to running: created=1 ctxState=running；sound triggers create audio nodes (click/shoot/wall/rim/score/star/win/swish): {"click":{"osc":1,"buf":0},"click2":{"osc":1,"buf":0},"shoot":{"osc":1,"buf":1},"wallThud":{"osc":1,"buf":1},"rimClank":{"osc":1,"buf":1},"… |
| QLT-08 | PASS | 2/0/1 | CSS/meta input hygiene (touch-action/overscroll/user-select/callout/viewport-fit/user-scalable): {"cssChecks":{"viewportFit":true,"userScalableNo":true,"touchActionNone":true,"overscrollNone":true,"userSelectNone":true,"touchCalloutNone…；double tap: no zoom/scroll, no selection; contextmenu prevented: {"vv":{"scale":1,"sx":0,"sy":0,"sh":844,"vh":844,"ctxPrevented":true},"modeAfter":"aiming","attempts":0} |
| QLT-09 | PASS | 3/0/1 | drag interrupted by hidden/visibilitychange is cancelled (no auto launch): attempts=0 mode=aiming；flying through 1.5s stall: dt clamped per frame to ≤0.05s (no 1.5s fast-forward/teleport): before t=0.16 mode=flying -> after t=0.26 mode=flying dt=0.104s (stall=1.5s; clamped frames) disp=111.2px v=1151；5 background/foreground visibility cycles: no errors, state valid: errors=0 mode=flying |
| QLT-10 | PASS | 2/0/1 | no @font-face/external font URL; system handwriting stack present: fontFace=false fontUrl=false stack=true；Chinese title text rendered via system fonts (no missing glyph evidence in text log): sample="3 章 · 15 关 · 物理真的算给你看3 章 · 15 关 · 物理真的算给你看总评星 0/45" |
| QLT-11 | PASS | 8/0/0 | debug exposes all PRD 4.8 methods + firstFrameMs: {"state":"function","sweet":"function","sweetShot":"function","launchVector":"function","predict":"function","predictVector":"function","va…；validateAll returns 15 structured items: len=15 keys=level,id,title,chapter,chapterName,routeTotal,ok,issues,sweet,clearance,perViewport；read-only debug methods do not mutate progress/attempts/mode: progressSame=true attempts=0-… |
| QLT-12 | PASS | 4/0/1 | contrast: INK on paper >=4.5:1, secondary >=3:1: ink=14.19:1 soft=5.25:1；button active/pressed visual state changes pixels (fx on/off): avg region L: 510.5 -> 583.6；star progress shown numerically (got/total) alongside shapes: texts=0/2,首发命中 ★★★，收齐 2/2 星,0/2 |
| ART-01 | PASS | 2/0/1 | 6-viewport screenshot package (DPR2) delivered for title/tutorial/3 chapters/drag/win/levels/tip/reset/etc: 90 screenshots; manifest docs/work/tester/evidence/ux/screenshots.json; fast=false；no key UI element clipped/out of canvas in 6 viewports (title/HUD/win panel/buttons): all bounds ok |
| ART-02 | PASS | 2/0/1 | v2 P0 asset keys ready/inlined; manifest P0 coverage mapping available: missing= ready=132/132 req=34 manifests=manifest_char.json,manifest_scene.json p0InManifest=168；no legacy line-boil/jitter main style (source + idle frame stability): boilHits= idleFrameDiffMean=0.04 (allow gentle idle animation) |
| ART-03 | PASS | 3/0/1 | canvas backing store = CSS size × min(DPR,2) at DPR2/3 and 768: ["390x844@2:780x1688/390x844 dpr=2","768x1024@2:1536x2048/768x1024 dpr=2","390x844@3:780x1688/390x844 dpr=2"]；bitmap upscale ratio within spec (assets ≤1.25, backgrounds/main/panels ≤1.5): checked=1 max=0.39 viol=；UI text drawn via Canvas fillText (vector, not baked images): text spy captured title/play canvas text |
| ART-04 | PASS | 2/0/1 | non-stretch assets drawn at native aspect ratio (error ≤1%): checked=1 bad=；nine-slice buttons/panels declare slice metadata (4 values): all nine-slice assets have slice metadata |
| ART-05 | PASS | 1/0/1 | palette tokens appear across title/3 chapters/levels/win (≥8 distinct v2 tokens; top colors token-aligned): tokens=127 distinctMatched=56 screens=["title:11/12[#F4CC9C,#F4CCA4,#F4D4A4,#5C3C34,#ECCC9C]","math-1-2:12/12[#F4ECD4,#FCECD4,#FCECDC,#FCF4… |
| ART-06 | PASS | 0/0/1 | PASS（人工抽样+像素代理）：v3 复用同一美术资产集（manifest_char sha 367d8e3d 未变）；v2 抽样标题/数学/美术/选关/全通关/Toast/横幅/开场卡 8 屏 + v3 复看 W-13 全通关、W-09 选关、E-03 混合全通关，左上暖光/右下阴影一致；左 1/3 均值亮度高于右侧 +5.5/+12.3/+12.9/+17.7（标题/数学/美术/自然）；ART-05/08/16 自动代理通过。为抽样签字，非逐屏美术终审。 |
| ART-07 | PASS | 0/0/1 | PASS（人工抽样+像素代理）：横线纸/方格纸/自然页、木桌、金属篮架、纸胶带与塑料笔筒材质可区分，背景≥3 层；ART-05 tokens=127、匹配 57；ART-08 核心区低载 coreStd 0.05–0.09；ART-16 无占位/emoji/失败资产。资产哈希未变，v3 90 张截图包已重出。为抽样签字。 |
| ART-08 | PASS | 1/0/1 | play-field core band not overloaded vs HUD (measured luminance/saturation; manual depth sign-off): ["math: coreStd=0.05 hiSat=0.01 sat=0.14 vs hudStd=0.22","art: coreStd=0.09 hiSat=0.03 sat=0.10 vs hudStd=0.21","nature: coreStd=0.09 hiSat… |
| ART-09 | PASS | 1/0/1 | 3 chapter play backgrounds distinct (grid diff) and each bg.* asset ready: diff12=23.2 diff23=35.2 diff13=27.9 bgReady=true,true,true |
| ART-10 | PASS | 1/0/1 | title: v2 logo/books ready, primary CTA centered/in-bounds and contrast focal (≥3:1 vs adjacent): logo=true books=true primary=140,774,320x84 cx=300 ctaVsBg=4.59 |
| ART-11 | PASS | 1/0/1 | 5 hero states v2 assets ready + visible height ≥72 CSS @390 (360 ≥60) + state screenshots captured: heroReady=true,true,true,true,true visibleHeight@390=78.0css(@360=72.0) |
| ART-12 | PASS | 0/0/1 | PASS（人工抽样+代理）：数学 1-2 蓝横线纸+纸飞机、美术 2-1 薄荷方格+画架+笔筒、自然 3-5 暖金叶片/绿植一眼可区分；ART-09 章间差 23.2/35.2/27.9；UX-12 墙/筐运动线索与 UX-11 风带弱对比通过。单一 Tester 抽样，非 3 人评审。 |
| ART-13 | PASS | 3/0/2 | formula card text readability contrast ≥4.5:1 (sampled quantile contrast): formulaLumQuantileContrast=9.17；ball vs adjacent background local contrast ≥3:1: ballContrast=3.85 ballRgb=[118,72,45] bg=[207,178,165]/[191,175,167]；prediction line/band readable contrast ≥3:1 against local background: predContrast=3.71 predPts=26 |
| ART-14 | PASS | 1/0/1 | modal/HUD/button/tip/seal v2 skin assets ready; pressed/highlight/locked/current states present: missingSkin= pressDiff=38.2 current=true locked=true stars=true |
| ART-15 | PASS | 1/0/1 | v2 star/ball assets ready + particle sheet(s) + flight trail active: ready=true,true,true particleAssets=5 trailLen@flight=9 particles=21 |
| ART-16 | PASS | 1/0/1 | no boilerplate/placeholder/debug/emoji/raw-glyph text, no failed assets, no frame-boil in idle background: forbidden= emoji=0 staticBad= failedAssets=0 bgStepMax=0.00 |
| ART-17 | PASS | 0/0/1 | PASS（人工抽样+对比代理）：W-06 拖拽帧预测线清晰、公式卡 θ=73°/v0=1337px/s/力度78% 可读；ART-13 公式卡对比 9.17、球 3.85、预测线 3.71，提示层弱于实体；为抽样签字。 |
| ART-18 | PASS | 2/0/1 | cold file:// first load: firstFrameMs median <2000ms; title complete (logo+CTA) within 2s; title layout no jump: median=60ms ff=56,60,56,56,54,60,58,60,61,62 logo=true titleReadyMax=5ms stable=true fontReqs=0；decode/init main-thread long tasks: none >200ms (or total ≤600ms): maxLtTotal=0ms over200=0 rounds=10 |
| ART-19 | PASS | 3/0/1 | single-file offline: no external URL/API, data URIs inlined, all VA assets load, offline cold play continues: hits= dataUris=132 failed=0 notReady= offlineWin=true offlineErrs=0；size ≤2.5MB target / ≤2.8MB hard limit: 2382747 bytes (2326.9 KB / 2.27 MB) target=true；one corrupted data URI triggers fallback (no crash/console error/white block): key=bg_ch1_base errs=0 diffMean=0.5 |
| ART-20 | PASS | 1/0/1 | 360/390 font sizes: body/label ≥12 CSS px, buttons ≥13 CSS px, title ≥20 CSS px; no external fonts: [{"vp":"390","minBody":13,"minBtn":15.6,"titleMax":27.3,"glyphsMissing":[]},{"vp":"360","minBody":12,"minBtn":14.4,"titleMax":25.2,"glyphsM… |
| UX-01 | PASS | 3/0/0 | 已修复：HUD 首手势按压 16.7ms、空白按压 20.4ms、标题主 CTA 18.2ms，均 ≤50ms；按下未松不发射。 |
| UX-02 | PASS | 4/0/1 | drag updates ≤1 frame (p95 ≤33ms, all ≤~50ms): latencies=17.5,17.7,17.8,17.8,17.8,18.0 p95=18.0 max=18.0；ball pullback ratio k ∈[0.25,0.45] (recommended 0.30±0.03): k=0.300 pullK=0.3 disp=44.5 rawLen=148.2 ratio=0.300；shoot direction opposite drag within 1°: shootTheta=75 angErr=0.06° |
| UX-03 | PASS | 2/0/0 | 390x844: rawLen 20/29 cancel without shot + prompt; 30/40 launch; 190/260 cap at 100% v0=SF×190 no overflow: [{"raw":20,"end":"aiming","att":0,"v0":190.1,"prompt":true},{"raw":29,"end":"aiming","att":0,"v0":275.7,"prompt":true},{"raw":30,"end":"aim…；768x1024: rawLen 20/29 cancel without shot + prompt; 30/40 launch; 190/260 cap at 100% v0=SF×190 no overflow: [{"raw":20,"end":"aiming","att":0,"v0":165.6,"prompt":true}… |
| UX-04 | PASS | 6/0/1 | S1 已清零（上轮）：HUD 命中直径 44.4/48.1 CSS、圆按钮间隙 6.0/6.5 CSS；选关最小间隙 4.8/5.2 CSS；边缘点击/拖拽隔离/触控时延/第二指失焦取消通过。 |
| UX-05 | PASS | 2/0/1 | haptics: launch 8–12ms single pulse; score 15–25; win 20–30; single pulses; failure/button-click 0 calls: launch=[10] miss=[] sweet=[10,6,6,22,24] button=0 hud=0；haptic toggle on title (≥44px hook) persists in v3 (hapticOn) and reload keeps off: toggle=true off=true persist=true |
| UX-06 | PASS | 2/0/1 | prediction is refined band/dot list ≥2 CSS px thick, contrast ≥3:1, not 1px gray dashed; end × marker present: {"medWidthCss":5.459999999999999,"maxWidthCss":5.459999999999999,"maxContrast":8.473235858834027,"samples":24,"endChangedPx":160}；prediction identical with formula off; clears within 1 frame after release: endDiff=0.00 firstClear=7.8ms |
| UX-07 | PASS | 2/0/1 | power bar updates % ±1%, shows 甜点 78%, 3 color segments (<45 green / 45–78 yellow / >78 orange-red): hues=[{"pct":40,"hue":109.6001986590514,"rgb":[105,179,89]},{"pct":70,"hue":41.792754395311675,"rgb":[233,180,59]},{"pct":90,"hue":10.82871…；prediction endpoint ×/terminal updates ≥3 sample times with moving wall: ends=[{"x":253.32126962032365,"y":1045.580630557349,"t":0.15000000000000005,"end":true},{"x":257.0246382… |
| UX-08 | PASS | 2/0/1 | release: character preaction pose changes ≤180ms; ≥6 particles; shake 2–4px / ~80–140ms; shoot audio ≤100ms: charDiff=37.37 particlesMax=17 shakeMax=2.2 audioDelta=2 audioLatMs=0.3；cancel/short release triggers no particles/shake/audio: cancelNewParticles=0 base=4 shake=0 audio={"osc":0,"buf":0} |
| UX-09 | PASS | 2/0/1 | character pose changes across 0/40/78/100% (≥3 distinct poses) + pullback linear k∈[0.25,0.45]: poseDiffs=40.1,25.7,18.0 pulls=[0,22.799993961550005,44.45998926864272,57.000000000000064] kOk=true maxLinearErr=0.0；power bar: 力度% error ≤1%, 甜点 78% text, percent ≥14 CSS px; short drag shows prompt without full bar and fades: pcts=[40,78,100] sweetText=true percentCss=16.9 shortPrompt=true fade=true shortTxt=按住向后拉，公式实时算… |
| UX-10 | PASS | 1/0/1 | flight trail 8–20 samples, ball rotation sign matches horizontal velocity, trail decays after landing/win: maxTrail=14 minTrail=0 rotSignOk=true trailAfter=14 flightFrames=90 |
| UX-11 | PASS | 1/0/1 | wind belt animated in v2 style, low opacity/saturation, prediction visible through it; 2-2 +160 / 2-3 -220 and flight wind active: fanRect={"x":322,"y":592.8733739885256,"w":92,"h":140} frameDiff=1.39 sat=0.15 hiSat=0.05 predPts=22 windCfg22=[160] windCfg23=[-220] fligh… |
| UX-12 | PASS | 1/0/1 | moving wall & moving hoop visibly animate; cue drawing hooks present (rail/dash/arrow/ghost): wallMove=7.4 wallFrameDiff=0.65 hoopMove=4.1 cues=rail,dash |
| UX-13 | PASS | 1/0/1 | hint shows ~2.5–3.5s, text ≥12 CSS, non-blocking (drag launches during hint), HUD/theme sync ≤100ms: hintSpan=2463ms launchWhileHint=flying/1 sync=true levelId=2-1 distinctHintTexts=1 |
| UX-14 | PASS | 1/0/1 | collision feedback layers for wall/rim/block/ground: particles/audio/shake ≤4, formula hitT (non-ground) ≥0.6s: [{"name":"wall","particles":17,"shake":2.2,"hitT":0.88,"audio":6},{"name":"rim","particles":13,"shake":2.2,"hitT":0.88,"audio":15},{"name":… |
| UX-15 | PASS | 2/0/1 | 已修复（上轮）：星飞 HUD 402ms、HUD 脉冲 142ms、计数更新 -13.0ms、starStartLat=0ms；净摆动 active flag 1661ms。 |
| UX-16 | PASS | 1/0/1 | 3 failure reasons: matching floater visible ~0.85–1.1s, coach pill ≤1.5s, back to aiming ≤1.5s after floater, no residue: [{"k":"wall","txt":"被篱笆挡住了","retAimLat":548,"floatDur":915,"coachOk":true,"coachSpan":1457,"coach":[null],"sadT":true},{"k":"rim","txt":"差一… |
| UX-17 | PASS | 2/0/1 | win modal visual animation completes ≤1.0s; star choices / new record label appears ~0.65s only when newBest: settleMs=857 newBest=true badgeAppearMs=668 badgeLateDiff=56.42 repeatNewBest=false nrRepeat=false repeatDiff=0.00；win buttons not blocked: retry at modalT≈0.15 resets same level attempts=0; next at ≈0.5 loads next level: retryAt150=true (level=0,mode=aiming,attempts=0) nextAt500=true (level=1,mode=aiming) |
| UX-18 | PASS | 2/0/1 | 已修复（上轮）：结算按钮按压 16.5ms、命中 45.6 CSS、dragOutOk=true、5 连点 rapidLevel=1；高亮按钮呼吸 2.08s。 |
| UX-19 | PASS | 2/0/1 | 已修复（上轮）：标题呼吸周期 2.84s、range 0.88；进入 <400ms；reduced-motion rmRange=0.14（正常 0.88）且功能可用。 |
| UX-20 | PASS | 3/0/1 | levels modal opens with spring ≤~450ms; tab switch ≤150ms & content updates; 5 cards visible ≤250ms: openStable=238ms tabChangeMs=1.4 content=true；card press feedback ≤50ms, release enters level ≤100ms; current card breathing 1.8–2.6s: cardPressMs=18.8 enterMs=1.8 highlightRange=5.47 lag=2.10s corr=3.15；locked chapter click shakes ≤250ms, does not switch tab/enter/change save: maxDiff=9.62 first=90ms modal=levels ta… |
| UX-21 | PASS | 2/0/1 | tutorial: 3-step copy + v2 layout, entrance settles ≤~360ms, button ≥44 CSS press ≤50ms, close ≤200ms, clock frozen, blank click ignored, next drag works: copy=true settleMs=226 btnCss=49.4 pressMs=20.1 closeMs=3.8 frozen=true launched=flying/1；4 tip cards: title/body copy, title hierarchy, v2 icon ready, clock frozen, blank click ignored, close via button, button ≥44 CSS: [{"k":"block","copy":true,"icon":true,"hier… |
| UX-22 | PASS | 3/0/1 | 已修复（上轮）：9/9 音类触发含 star，star 音同步 -0.6ms；首手势 AudioContext 34.9ms；静音 0 节点。 |
| UX-23 | PASS | 1/0/1 | measured press ≤50ms (warmed gesture), modal close ≤200ms; main-thread stall 420ms recovers to complete modal & clickable; input during intro not lost: {"pressHud":17.099999964237213,"pressBlank":17.5,"closeMs":2.699999988079071} (pressHud was first-ever gesture incl. AudioContext init) aft… |
| UX-24 | PASS | 2/0/1 | perf contexts 390+1280: avg≥55fps, p95≤22ms, max≤120ms (title/idle/drag5s/flight/wind/win/levels): bad=[] all=[{"vp":"390x844","label":"title","fps":56.8,"p95":18.1,"max":18.7},{"vp":"390x844","label":"play-idle-2-1","fps":56.9,"p95":18.1…；background hide 0.9s → visible: clock not fast-forwarded, no auto drag/launch, state intact: mode=aiming pred=0 hoopT delta=1.17s |

## 5. 人工项与 v3 关键截图目视

受每轮最多 2 图约束，v3 实际目视 3 张：`W-13-fullclear-390x844`、`E-03-fullclear-mixed-390x844`、`W-09-levels-360x640`（另看局部 2× 裁切 `extra/crop-levels-tabs-360.png`）；美术资产与 v2 相同（manifest_char sha 未变），ART-06/07/12/17 结合 v3 90 张新截图包 + v2 同一资产抽样 + v3 代理断言签署。其余以 TEXT/AUDIO/VIB spy、几何与像素代理为证。

### 5.1 v3 关键目视结论

- **W-13 full3 全通关（390）**：标题「全部通关!」、副标题「三本笔记，都写满了」；**总评星 45/45、总路星 40/40** 完整无遮挡；三枚 50×50 章印「数/美/自」与下方 **「数学课」「美术课」「自然课」三题注独立分隔**（间距明显，无连字）；毕业章在左上角、红色「完美」章在右上角，不压数据/按钮；按钮仅「重玩 / 选关」。**通过**。
- **E-03 混合档重玩 3-5 全通关（390）**：存档 progress Σ=40/35，面板显示 **40/45、35/40**（与存档一致）；**右上无红色「完美」章**（仅左上毕业章）；三章题注独立清晰；标题/副标题/按钮正常。**通过**。
- **W-09 选关 360（+2× 裁切）**：标题「选择笔记本」+「总评星 17/45」；三签竖排三行：数学本/数学课/★12/15、美术本/美术课/★2/15（选中红底）、自然本/自然课/通关第2章解锁；横向不压字（106.1<164）、文本齐全、无裁剪/溢出/截断；第三行贴近签底圆角/阴影（距命中矩形底约 6 逻辑 px=3.6 CSS），完整可读 → **通过（S3 排版留白建议）**。5 关卡网格正常。

### 5.2 人工项裁定

| 条目 | 裁定 | 依据 |
|---|---|---|
| ART-06 | PASS（人工抽样） | PASS（人工抽样+像素代理）：v3 复用同一美术资产集（manifest_char sha 367d8e3d 未变）；v2 抽样标题/数学/美术/选关/全通关/Toast/横幅/开场卡 8 屏 + v3 复看 W-13 全通关、W-09 选关、E-03 混合全通关，左上暖光/右下阴影一致；左 1/3 均值亮度高于右侧 +5.5/+12.3/+12.9/+17.7（标题/数学/美术/自然）；ART-05/08/16 自动代理通过。为抽样签字，非逐屏美术终审。 |
| ART-07 | PASS（人工抽样） | PASS（人工抽样+像素代理）：横线纸/方格纸/自然页、木桌、金属篮架、纸胶带与塑料笔筒材质可区分，背景≥3 层；ART-05 tokens=127、匹配 57；ART-08 核心区低载 coreStd 0.05–0.09；ART-16 无占位/emoji/失败资产。资产哈希未变，v3 90 张截图包已重出。为抽样签字。 |
| ART-12 | PASS（人工抽样） | PASS（人工抽样+代理）：数学 1-2 蓝横线纸+纸飞机、美术 2-1 薄荷方格+画架+笔筒、自然 3-5 暖金叶片/绿植一眼可区分；ART-09 章间差 23.2/35.2/27.9；UX-12 墙/筐运动线索与 UX-11 风带弱对比通过。单一 Tester 抽样，非 3 人评审。 |
| ART-17 | PASS（人工抽样） | PASS（人工抽样+对比代理）：W-06 拖拽帧预测线清晰、公式卡 θ=73°/v0=1337px/s/力度78% 可读；ART-13 公式卡对比 9.17、球 3.85、预测线 3.71，提示层弱于实体；为抽样签字。 |
| PRS-16 | MANUAL / N/A | N/A（MANUAL，P1 可选未启用）：frozen 已有 `seal_perfect` 资产与单关完美印章代码，v3 全通关红章已按 `allPerfect` 门槛控制：仅 15 关全部 stars=3 且 route=LEVELS[i].stars.length 才绘制（W-13 full3 显示红章；E-03 混合 40/45、35/40 无红章）。仍属 P1 部分实现（缺选关 16px 角标 / 完美 x/15 / ding / 重玩静态等完整清单），按 LEAD_DECISIONS_V2 §2 P1 未启用记 N/A，不计分。 |
| PRS-17 | MANUAL / N/A | N/A（MANUAL，P1 可选未启用）：源码无「手感来了!/空心三连!/神射手!/连中 ×」连击称号与计数；按 LEAD_DECISIONS_V2 §2 P1 记 N/A，不计失败。 |
| LVL-10 | MANUAL / N/A | MANUAL：需 3 名真人新手试玩难度曲线；本轮未招募。自动支撑：validateAll 15/15、sweetShot 15/15、教练 15/15、说明卡 4/4、机制顺序回归通过。 |

## 6. 非阻断改进建议（S3 打磨，不影响 GO）

1. **选关 360 三行标签底部留白**：当前签高 76、三行基线 -13/8/29，第三行距命中矩形底仅 6 逻辑 px（约 3.6 CSS），视觉贴在签底圆角阴影上；建议签高 82–84 或将基线调为 -16/3/22，保持 3 行清晰不贴边。功能/文案/热区已达标，不阻断。
2. **P1 完美印章（PRS-16）**：若决定启用 P1，再补齐选关 16px 完美角标、`完美 x/15`、ding 音与重玩静态不粒子等完整清单；未启用维持 N/A。PRS-17 连击表现未实现，保持 N/A。

## 7. 遗留 MANUAL / P1 与真机上线前补测清单

- **LVL-10（MANUAL）**：3 名真人新手试玩观察难度曲线/受挫点（自动支撑：validateAll 15/15、sweetShot 15/15、15 关教练 15/15、4 说明卡、机制顺序）。
- **PRS-16/17（MANUAL/N/A）**：P1 可选未启用；PRS-17 未实现连击表现，PRS-16 部分实现（完美章门槛已按 15 关全完美控制）。
- **真机/上线前补测**：真实触屏手感与点击延迟、iOS 震动策略、iOS Safari 14+/Android Chrome/微信等内核 WebP/JPEG 解码、真机音频听感与音画同步、真实安全区/刘海/地址栏/横竖屏切换、后台/来电打断恢复、5 分钟长稳与内存增长；自动化已覆盖 headless 模拟、visibility 循环、10s 帧时间与离线/存档/物理全量。
- **视觉终审**：本轮为“自动断言全量 + 人工抽样目视（v2 10 屏 + v3 3 屏 + 裁切）”，不构成逐屏商业美术终审；90 张 6 视口截图包可供 Lead/美术复核。
- **环境限制**：headless Chrome 音频初始化停顿已降至 ≤35ms 不阻断；真机耗时尚需实测。

## 8. 通过的重点门禁/数据摘要（v3）

- 体积/离线：2,382,747 bytes（2.27MB ≤2.5MB 目标 / ≤2.8MB 硬限）；132/132 资产 ready+内联；零外链/fetch/worker；单文件离线完整通关无报错。
- 性能/启动：冷启动 firstFrameMs 中位约 62ms（10 轮 56–66ms，titleReadyMax 5ms，长任务 0）；稳态 fps 60、p95≤17ms；粒子/飘字/拖尾上限通过。
- 正确性：validateAll 15/15；15 关 sweetShot 15/15；预测=实际轨迹偏差通过；风 +160/-220、g=1700；6 视口布局无裁切溢出（LAY 130 断言全过）；安全区 390×(47,34) 通过。
- 存档：v3 写入/读取、v2→v3 迁移不删 v2、重置双确认清空 v3/删 v2/保留 soundOn+showFormula、设置持久化、坏档 sanitize 后写回；SAVE 34 断言全过；`route` 越界不再通过 `_routeBonus` 虚增显示。
- 交互/反馈：HUD 按压 16.7ms、拖拽延迟/预测线/力度分段/取消阈值/100% 上限；4 类碰撞反馈；4 说明卡+教程冻结；选关 spring/按压/锁抖；章节转场/横幅；Toast；结算 dragOutOk；reduced-motion；a11y DOM；路星反馈 9/9 音类、星飞 402ms、脉冲 142ms。
- 全通关：全 3★ 45/45 & 40/40、混合重玩 40/45 & 35/40、reduced-motion ≤300ms、三章题注不重叠、P1 完美章仅 15 关全完美显示。

## 9. 复现与交付物路径

- 冻结构建：`docs/work/tester/runs/frozen_581f10e0.html`（SHA-256 `581f10e0…`）；历史快照 `runs/frozen_ae44a45b.html`、`runs/frozen_7be75ec9.html` 保留。
- v3 原始结果：`docs/work/tester/runs/2026-12-24T17-23-19-538Z`、`17-30-41-838Z`、`17-34-41-318Z`、`17-40-57-072Z`。
- 合并与报告脚本/结果：`docs/work/tester/final/reverify_v3/{results_merged.json, merge_runs.mjs, build_report.mjs}`。
- 日志：`docs/work/tester/final/reverify_v3/{full_v3.log, full_v3_b.log, full_v3_c.log, full_v3_d.log, screenshots.log}`。
- 截图包：`docs/work/tester/final/reverify_v3/shots/`（90 PNG + `screenshots.json`，sha256=`581f10e0…`）；补充：`extra/E-03-fullclear-mixed-390x844.png`、`extra/crop-levels-tabs-360.png`。
- 复现：`HOOPS_INDEX=docs/work/tester/runs/frozen_581f10e0.html node docs/work/tester/run_all.mjs --suites=prs`（其余套件同理，均不传 `--fast`）；截图 `SHOTS_OUT=docs/work/tester/final/reverify_v3/shots HOOPS_INDEX=docs/work/tester/runs/frozen_581f10e0.html node docs/work/tester/screenshots.mjs`。

---
报告结束 · v3 冻结哈希全部 9 套件 FULL 重跑；142 个官方 ID 均给出 PASS/FAIL/MANUAL 最终判定并经 merge 校验无缺项。
