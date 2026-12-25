# Lead 裁决 V2（美术与交互质量升级 · 用户新要求）

> 触发：用户明确否定旧「手绘抖动线条/涂鸦」观感，要求「高质量的美术和交互」。本文件为 G0 之后的**最高优先级增量裁决**，与 `docs/LEAD_DECISIONS.md` 并用；冲突时以本文件为准。

## 1. 方向
- 视觉彻底重做：v2「精致治愈系校园插画」（见 `art/v2/ART_DIRECTION_CHAR.md`、`art/v2/ART_DIRECTION_SCENE.md`、`art/v2/manifest_*.json`）。旧 v1 抖动线条/boil/粗糙涂鸦**不得**再作为可见主风格。
- 交互按 `docs/UX_POLISH.md`（ART-01…ART-20 + UX-01…UX-24）+ `docs/FEEL_DESIGN.md` + `docs/PRESENTATION_DESIGN.md` 落地；参数冲突取更严格者，不得低于 `UX_POLISH.md` 底线。
- 功能/物理/关卡/存档/验收口径沿用 `docs/LEAD_DECISIONS.md` + `docs/LEVELS.md` + `docs/PRD.md`（按前两者修订）。

## 2. 对 UX_POLISH §7 待拍的裁决
| # | 裁决 |
|---|---|
| P1 | **A**：ART-01…20 + UX-01…24 共 44 条全部作为附加 P0 门禁；其中 P1 可选项（完美印章、连击表现、轻震动）不做硬性要求（若已实现则按其条目验收，未实现记 N/A）。 |
| P2 | **B**：轻震动 `navigator.vibrate` 为可选 P1（若实现必须可关并持久化；不做不扣分）。 |
| P3 | **A**：全面禁止逐帧抖动/boil 线稿与粗糙涂鸦作为可见主风格；v2 精致插画 + 稳定纸质肌理。 |
| P4 | **A**：v2 资产内联形态按 manifest 混合（背景/主视觉 WebP/JPEG base64；角色/UI/图标透明 PNG/WebP 或 Canvas 矢量）；`index.html` 目标 ≤2.5MB、硬上限 ≤2.8MB；须保证 iOS Safari 14+/Android Chrome/微信内核可解码，否则降级 PNG/JPEG。 |
| P5 | **A**：本机 Chrome 清缓存 `file://` 冷启动 10 次中位数 `firstFrameMs < 2000ms` 为 P0 硬线；4× CPU 节流 <2.5s 为 P1 目标。 |
| P6 | **A**：LAY/INT/UX-04（热区、字号、安全区、公式卡避让）为不可退让底线；纯装饰构图/材质以 v2 为准；v2 资产须适配既有面板/安全区或微调版式并回归 LAY-07/08。 |
| P7 | **A**：动效时序以 CDP 帧序列/时间戳 + 截图为主证据，真机目视作补充；报告注明环境。 |

## 3. 分工补充（v2 阶段）
- 美术 A（worker）：`art/v2/ART_DIRECTION_CHAR.md`、`art/v2/assets_char/**`、`art/v2/manifest_char.json`、`art/v2/preview-char-v2.html`、`art/v2/_review/**`。
- 美术 B（worker-2）：`art/v2/ART_DIRECTION_SCENE.md`、`art/v2/assets_scene/**`、`art/v2/manifest_scene.json`、`art/v2/preview-scene-v2.html`、`art/v2/_review_scene/**`。
- 产品经理（worker-5）：`docs/UX_POLISH.md`（已完成）。
- 游戏策划（worker-3）：`docs/FEEL_DESIGN.md`（手感/反馈参数）。
- 游戏策划（worker-4）：`docs/PRESENTATION_DESIGN.md`（关卡演出/文案）。
- 开发 A（developer，`index.html` 唯一写入者）：先把功能 P0 收尾（含 `HOOPS_CORE` 接入），把视觉层做成可替换资源表（VA），随后接入全部 v2 P0 素材与高质量交互动效/音效；不再精修旧涂鸦线条。
- 开发 B（developer-2）：`src/core.js` 已冻结（物理/关卡不得因美术改动而回退；validateAll 15/15 必须保持）。
- Tester：在既有 70 条基础上加入 ART-xx / UX-xx / PRS-xx 验收；需要等开发 A 交付「v2 视觉+交互」构建后做正式全量验收并输出 `docs/TEST_REPORT.md`。

## 4. 验收门禁（G2′）
- 美术：v2 preview 通过 Lead 审图（390×844 手机合成图 + 三章/弹窗/标题），不接受粗糙涂鸦/线框/低清拉伸。
- 开发：4 视口 `debug.validateAll()` 15/15、`debug.sweetShot` 15/15、ART/UX 检查点自测通过、console 0 error、单文件离线 ≤2.5MB（硬限 2.8MB）、首屏 <2s。
- Tester：正式验收 `docs/TEST_REPORT.md`，S1/S2 清零后由 Lead 终审交付。
