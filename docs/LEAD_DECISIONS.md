# Lead 裁决（G0 规范冻结）· 手绘投篮第二轮迭代

> 适用：开发 A / 开发 B / 美术 / Tester / 后续文档更新。
> 文档冲突时的优先级：**本文档 > docs/LEVELS.md（关卡数值/机制精确规则/文案/提示触发关） > docs/DESIGN.md（机制细节/反馈文案） > docs/PRD.md（UI/流程/存档/debug 接口/验收清单，按本文档修订） > 美术文档（视觉） > README（最后更新）**。

## 1. 裁决清单（对应 PRD §10 / DESIGN §6.2 / LEVELS §7）

| # | 议题 | 裁决 | 说明（对开发/测试的口径） |
|---|---|---|---|
| A1 | 风模型 | **采用 `fans[]` 局部矩形风扇带**（LEVELS.md / DESIGN.md），**放弃** PRD 的「第 3 章全局恒风」 | 第 2 章 2-2 首次引入；7 关含风：2-2、2-3、2-4、3-1、3-2、3-4、3-5。每关 0~2 个风扇带 `{x, w, up, down, ax}`：水平范围 `[x, x+w]`，纵向范围 = `[arcY(xc) − up, arcY(xc) + down]`（`xc = x + w/2`，`arcY` 为甜点弹道中心线；开发在 `buildGeometry` 里把它固化为屏幕矩形 `{x,y,w,h,ax}`）。球心位于矩形内时，物理步进加水平加速度 `vx += ax·h`、`x += vx·h + ½·ax·h²`（等价于 `x(t)` 多一项 `+½a t²`）；出区不再受风；飞行全程（含落地后滚动）有效，瞄准/静止不受风。双风扇可同向或反向叠加。 |
| A1-1 | 甜点解（含风关） | 沿用现有**无风基准闭式**逐关计算 `θ0` 与 `SF`（LEVELS §1.3） | 不做含风闭式。风带关甜点球允许碰筐但必须「进球 + 收齐路星 + 3★」；空心替代解见 LEVELS §3.3（2-2 角度+1°、2-3 角度−1° 或 80% 等），仅作进阶展示，不作为通关门槛。`validateAll` 校验：甜点 78% 出手可进 + 全星 + 净空 ≥8（风带关入射点落在筐口安全区即可）。 |
| A1-2 | 公式卡与风带的联动（修订 PRD 4.5 / PHY-06） | 风带关：公式行显示 `x = x0 + v0·cosθ·t + ½·a风·t²`；无风关不显示风项 | 动态区第二行：风带关拖动/待机时显示本关风带配置（单风带 `a风 = +160`；双风带 `a风 = +180 / −180`），飞行中显示球**当前所在风带**的 `a`（带外 `a风 = 0`）；碰撞瞬间仍优先显示反弹公式。验收：风带内 `Δvx/Δt = ax±5%`、带外 `Δvx≈0`、`y` 向仍 `g=1700±10`、符号正确、公式卡有 `½·a风·t²` 项与当前 `a风` 数值、关闭公式卡风仍生效。 |
| A2 | 移动墙高度 | **采用基准位置净空**（LEVELS.md，带 `clear` 参数） | `topY = max_{x∈[x0−R, x0+w+R]} arcY(x) + R + clear`，移动墙用其 `clear`（10/12/14/16），静态墙默认 10、方块默认 12；**不含巡检幅度**，因此墙滑到最左时可能挡住甜点球 → 形成时机窗口（LEVELS 已验证：共同安全窗口约 64%~87%，`t=0` 起至少 1.45s 安全）。不要求任何相位都安全；`validateAll` 输出安全窗口并校验基准净空 ≥8。Tester 的撞墙用例用 LEVELS §7 R3 给出的精确禁手时刻（如 3-3 `t_s=2.75`）。 |
| A2-1 | 移动墙位置与时钟 | `x(t) = x0 + ax·sin(speed·t + phase)`；`t` 为关卡时钟（=现有 `hoopT`，从 `loadLevel` 0 起） | 仅在 `mode∈{aiming,flying}` 且 `modal===null` 且不在标题/教程/说明卡时推进；弹窗/遮罩打开即冻结；移动筐 `rimY(t)=rimBaseY+ay·sin(speed·t)` 共用同一时钟。切后台 `dt` clamp 0.05s。视觉碰撞盒与物理矩形严格同源。预测虚线与真实飞行使用同一求解器与同一未来时刻的墙/筐位置（按时间步进求交）。 |
| A3 | 机制数量与说明卡触发关（修订 PRD LVL-01 / INT-11） | **以 LEVELS.md 为准** | 15 关（3×5）；路星 40（13/14/13）；评星上限 45★。含移动墙 7 关：2-1、2-4、2-5、3-1、3-3、3-4、3-5；含风扇 7 关：2-2、2-3、2-4、3-1、3-2、3-4、3-5；含移动筐 6 关：1-5、2-5、3-2、3-3、3-4、3-5；含悬空方块 4 关：1-4、2-5、3-3、3-5。说明卡 `tipsSeen` 四键与首次触发关：`block`→**1-4**、`hoopMove`→**1-5**、`wallMove`→**2-1**、`wind`→**2-2**（2-3 及之后不再弹卡，用关卡 `hint` 文案）。测试不要用 PRD 旧计数（3/5/1）断言。 |
| A4 | 章节与主题命名 | 3 章 = **数学课 / 美术课 / 自然课**，主题键 `math / art / nature`，对应笔记本：**数学本 / 美术本 / 自然本** | `LEVELS[i]` 自带 `chapter / chapterName / chapterTheme / title / hint / challenge / id`，全部按 LEVELS.md 附录 A。美术三套主题 token 以美术文档为准（美术若命名「方格本/作文本」需与 LEVELS 章节名统一，最终文案使用：数学本 / 美术本 / 自然本）。 |
| A5 | 三星与路上星星（PRD D2） | **保持基线**：`attempts=1→3★、2→2★、≥3→1★`；路星独立收集、不影响过关与评星 | 路星：本关内未进也保留，重玩/切关/重载清空；`stars[i]=max(旧,新)`、`route[i]=max(旧,新)`；全章收集奖励/完美印章为 P1，不做也不影响 P0 验收。 |
| A6 | 标题页（PRD D3） | **加标题页** | 首次「开始游戏」；有进度「继续 1-2 关卡名」（进 `current`）；次按钮「选关」；「重置进度」（有进度时显示，二次确认，确认后回标题页并清空 v3+v2 后写回空档、保留 `soundOn/showFormula`）。 |
| A7 | 布局断点与手感参数（PRD 4.6 / C1 / C2） | 采用 PRD 4.6：`ratio=cssH/cssW ≥ 1.2` → 竖屏全屏铺满（含 768×1024 平板竖屏）；`<1.2` → 书桌居中竖页 `H=1000`；**取消阈值 `CANCEL_PULL=30` 逻辑像素**；`dpr=min(devicePixelRatio,2)` | 逻辑舞台宽固定 600；安全区 `env(safe-area-inset-top/bottom)` 换算为逻辑像素 `insetT/insetB` 并参与 HUD/公式卡/弹窗/底部布局，提供 `debug.setSafeInsets(topCss,bottomCss)`。 |
| A8 | 存档 v3 与 v2 迁移（PRD D5 / LEVELS S1） | **按 PRD 4.7 原方案** | 键 `handdraw_hoops_v3`；v3 不存在且 v2 存在时迁移旧 stars/route 前 8 项到新 0..7，后 7 项 0，`unlocked=clamp(旧 unlocked,1,15)`、`current=clamp(旧 current,0,unlocked−1)`，写入 v3、**不删 v2**，v3 存在则不再迁移；重置确认后删除 v3 与 v2 再写回空 v3（保留 soundOn/showFormula）。所有读写 try/catch；坏档字段钳制。`current` 在 `loadLevel` 置 i、`finishLevel` 置 `min(i+1,14)`。 |
| A9 | 文档口径回写 | 以本文档 + LEVELS.md + DESIGN.md 为准；PRD 中与本文档冲突的旧条款（3.5 表、4.4.2/4.4.3/4.4.4 风与墙高、4.5 风项、6.x 的 PHY-06/07/08/09/10、LVL-01/08~10、INT-11）**按本裁决理解与执行** | 无需等待 PRD 重写即可开发/测试；Lead 后续统一更新 README。 |

## 2. P0 范围（冻结）

PRD §3.1 的 10 条 P0 + 第 6 节 70 条验收项为本轮 Definition of Done，**按本裁决修订后的口径执行**。P1 仅在 G3 全绿后由 Lead 决定是否做（默认不做）；P2（易碎方块/跳板/摆锤等）不做。

关键 P0 清单（速查）：
1. 15 关 / 3 章 / 三套主题；2 个新物理机制（`walls[].move` 移动墙、`fans[]` 风带）+ 保留移动筐/方块/静态墙。
2. 标题页（开始/继续/选关/重置二次确认）→ 1-1 三步新手引导（`tutorialDone`）→ 4 个机制首次说明卡（`tipsSeen`：1-4 block、1-5 hoopMove、2-1 wallMove、2-2 wind）→ 失败原因飘字（按 DESIGN §5.3 优先级取原因，自动回 `aiming`）→ 过关结算（重玩/选关/下一关，章末进下一章，3-5 全通关总结）→ 选关（3 章标签 × 5 卡，章节锁/关卡锁、评星/路星/当前关）+ 返回上下文。
3. HUD 两行式：左上路星 `★ got/total`、标题 `关卡号 关卡名`；右上四圆按钮（选关/fx/声音/重来），视觉半径 26、命中半径 38；大热区（所有控件命中 ≥44 CSS px@360）；字号按 PRD 4.6；公式卡含风项、可折叠（fx）、位置避让玩法区；力度条 78% 甜点刻度与「甜点 78%」标注。
4. 物理：`g=1700`、五类恢复系数、切向 0.86、固定步长 1/240s、风带 ax、移动墙/移动筐按关卡时钟、预测与飞行同源；`validateAll()` 在 4 视口 15/15 通过；15 关甜点自动通关（3★+全路星）。
5. 存档 v3 + v2 迁移 + 重置 + 坏档/不可写兜底 + 偏好/引导/提示持久。
6. `window.__hoops.debug`（PRD 4.8 全部方法，含 `state/sweet/sweetShot/launchVector/predict/predictVector/validateAll/ui/setSafeInsets/resetStats/perf/firstFrameMs`）+ `docs/TEST_HOOKS.md`；`window.__hoops` 保留兼容。
7. 单文件 `index.html` 零外链离线可玩、≤500KB（硬上限 600KB 需 Lead 批准）、首屏 <2s、平均 ≥55fps、console 0 error；6 视口（360×640、390×844、430×932、768×1024、1280×720、2560×1080）布局/安全区/resize 鲁棒。

## 3. 分工与文件所有权（防冲突）

| 角色 | 负责人 | 可写文件 | 任务 |
|---|---|---|---|
| 开发 A（**集成负责人**） | developer `tav57ie4gpv27y1kjy4rlbnl` | **`index.html`（唯一写入者）**、`src/ui.js` 等自用草稿、`build.mjs`（可选）、`README.md` 最终更新 | 全流程/UI/布局安全区/标题/引导/提示卡/HUD/力度条/公式卡/选关/结算/全通关/存档 v3/迁移/重置/`debug.ui/setSafeInsets`；把 B 的 `src/core.js` 内联进 `index.html` 并跑回归；按美术规范落地三章主题与视觉细节 |
| 开发 B（物理/关卡/主题核心） | developer-2 `uetgiqcejl4px4hqvxvxxy4g` | `src/core.js`（新建，全局 `window.HOOPS_CORE`）、`docs/work/core-test.mjs`、`docs/TEST_HOOKS.md`（物理/debug 部分可写入，或写 `docs/work/TEST_HOOKS_CORE.md`） | 15 关 `LEVELS`（LEVELS.md 附录 A 原样）、`buildGeometry`（含移动墙基准 clear、风带矩形、方块、移动筐）、甜点解 `sweet`、`stepPhysics`（风/移动墙/移动筐/碰撞/失败原因标志 flags）、`predictPath`（同步移动元素与风）、`validateAll()`（15/15）、网格/扫掠/安全窗口校验；**不改 `index.html` / `README.md` / 文档**；交付时给 A 的接入说明（API、调用点、与现有 `S` 状态如何对接） |
| 美术 | worker（角色）`xji61h7qych05hfq78zwq6ye`、worker-2（场景）`xtf46hepv4n5k8exdvum7bw2` | `art/**` | 规范 + 素材 + 预览页（已完成/收尾中） |
| Tester | tester `jfza0f2d1o14bpmoargj80em` | `docs/TEST_REPORT.md`、`docs/work/tester/**`（测试脚本/截图/证据） | 按 PRD 第 6 节 70 条（按本裁决修订）+ 冒烟/回归执行验收；缺陷单格式见 PRD 8.4；S1 立即通知 Lead |

**集成协议**：`index.html` 只有开发 A 能写；开发 B 的代码全部通过 `src/core.js` 交付，A 内联合入后 `index.html` 仍是单文件。B 完成后由 Lead 通知 A 接入；A 每完成一版自测 4 视口 `debug.validateAll()` 15/15 + `debug.sweetShot` 通关 + 冒烟关键步。文档/G3 通过前不提交 git commit，不新增外链/依赖。

## 4. 美术输入（现有产出）

- `art/ART_GUIDE_CHAR.md`（角色/篮球/星星/粒子/篮架/图标/弹窗量子化规范）→ 开发 A 负责落地。
- `art/ART_GUIDE_SCENE.md`（三章主题 token / 弹窗 / 选关 / 章节视觉，worker-2 产出中）→ 开发 A/B 落地；三章主题 = 数学本(math) / 美术本(art) / 自然本(nature)。
- 素材 `art/assets/`、`art/assets/scenes/`、预览页 `art/preview-char.html` / `art/preview-scene.html`；最终页面**只允许内联 Canvas 绘制或内联 data URI**，不引用外部文件；实现优先级：程序化 Canvas 复刻规范为主，位图素材可选内联；`index.html` ≤500KB。
