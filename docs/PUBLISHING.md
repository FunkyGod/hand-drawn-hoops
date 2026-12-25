# 发布记录与平台可行性 · 手绘投篮 · 笔记本大作战 v2

> 成品 `index.html` 2,382,747 字节，SHA-256 `581f10e0f595c4cb3dfc217107e07fdc61dfd54717f6c8ab0e6fd7b7ec2b54c6`；验收 GO（142 项 139 PASS / 0 FAIL / 3 MANUAL）。

## 已发布 / 已上线

| 平台 | 状态 | 链接 | 说明 |
| --- | --- | --- | --- |
| TapTap Play（社区版） | ✅ 已上线 | https://play.taptap.com/p/7zpez5-hand-drawn-hoops | 快照 `2eeddf5392ea62d4ba0a`，check passed；链接发布，`game.json` 设 `ai:false`（无自动 demo，仅影响推荐位申请）；注入 `tap-host-bridge.js` 对接安全区、存档与心跳 |
| Cloudflare Pages | ✅ 已部署 | https://hoops.funkygod.vip | 项目 `hand-drawn-hoops`，连接 GitHub `main` 自动构建（`node tools/build-pages.mjs` → `dist/`） |
| GitHub | ✅ 已开源 | https://github.com/FunkyGod/hand-drawn-hoops | MIT；已去除本机路径；排除 docs/work 等过程产物，保留精选截图 docs/screenshots/ |

## 平台可行性评估与所需材料

### 1. TapTap 开发者平台（taptap-cli）
- **可行性**：可行，与 TapTap Play 是两套通道。需要去开发者平台建游戏、传 H5 包、补资质并提审。
- **已有**：历史上已用开发者 `588792`（猫咪不吃愚的taptap工作室）为其他 H5 游戏提审，需先核对当前登录态与可用 app 位。
- **所需**：
  - H5 包体 zip（单目录入口，如 `game/index.html`，体积上限以内）；
  - 图标 512×512、16:9 与 1:1 宣传图、5 张真实游戏截图（可从 docs/screenshots/ 与验收截图中挑选/排版，宣传图需带完整游戏标题）；
  - 游戏简介、首页推荐语、适龄分级（建议 8+/12+）、隐私声明（本作仅本地存档，不处理个人信息）、AI 接入声明（如无 AIGC 服务则声明 false）；
  - 整版提交审核；平台审核中不能撤回，需按驳回理由修改。
- **当前阻塞**：未执行；需确认账号登录与资质声明。

### 2. 小红书小工具（redapp）
- **可行性**：技术上可行，但需按小工具容器规范重新打包。当前 redapp CLI 已登录（`whoami` 返回 loggedIn=true）。
- **所需**：
  - 小工具 zip：根目录 `index.html`，所有资源本地打包、禁外链、无被禁 Web API；按 Chrome 61 / WebView 61 基线转译 JS（如 esbuild）并处理 CSS 回退、安全区与容器存储；
  - 通过 `check_release`/小工具审计（禁 API、包体与性能预算、首屏）；
  - 上传 pkg、icon、封面 → 生成手机预览二维码 → **作者本人扫码确认预览** → `submit --confirm` 送审；
  - 名称（如「手绘投篮笔记本大作战」）、简介、类目需与容器审核规则一致。
- **当前阻塞**：尚未生成合规小工具 zip；需用户扫码预览与送审确认。

### 3. 抖音小游戏 / 抖音小站
- **可行性**：当前不可直接发布。
  - 抖音小游戏要求 `project.config.json` / `game.json` / `game.js` 形态；
  - 抖音小站官方 CLI 要求 Canvas 工程（`game.js`），本作是 DOM/CSS + 单文件 H5，需要移植 UI/HUD 到 Canvas 工程骨架。
- **账号**：tmg 未检测到登录会话；抖音小站 CLI 未登录。
- **所需**：完成平台工程移植 + 官方 `check` / `pack` 通过 + 登录/扫码授权 + 9:16 竖版封面；方言/隐私与审核资料。

### 4. B站 Toy（bilibili-toy-publisher）
- **可行性**：形态合适（HTML 互动作品/游戏），但需处理入口体积限制。
- **当前阻塞**：
  - 插件当前未登录 B站 Toy，需要用户走 OAuth 登录；
  - 官方预检要求入口 `index.html` ≤1MB，当前单文件 2.38MB 超限；需把内联 JS/CSS/美术资源拆分为同包静态文件（或做构建拆分）后重新预检。
- **所需**：拆分后的 zip 目录（入口 index.html 相对路径引用）、4:3 封面 1200×900、1:1 图标（≤512KB、≤1024px）、slug、分类 GAME、先 `toy_preview` 生成预览 → 检查后 `toy_submit` 提审。

### 5. 通用物料清单（已具备 / 待制作）
- 图标：需从标题/角色主视觉导出 512×512 图标（可先由 `docs/screenshots/title.png` 或 Art 资产裁切）；
- 封面：4:3 / 600×800 / 9:16 等按平台规格生成；
- 截图：docs/screenshots/ 已有 6 张 390×844 实机图，验收目录有 6 视口 90 张；
- 文案：名称「手绘投篮 · 笔记本大作战」，简介与 howto 已写入 `platforms/taptap-play/locales/` 与 README；
- 资质/隐私：本作零联网、零广告、零内购、仅本地 `localStorage` 存档，无个人信息收集，可作为隐私与 AI 声明依据。
