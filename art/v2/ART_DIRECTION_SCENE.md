# v2 美术方向 · 场景 / UI / 三章主题（ART_DIRECTION_SCENE）

> 适用范围：`art/v2/assets_scene/**`、`art/v2/manifest_scene.json`、`art/v2/preview-scene-v2.html`、`art/v2/_src/scene/**`、`art/v2/_review_scene/**`。
> 风格：**精致治愈系校园插画**（彻底替代 v1 手绘抖动/涂鸦）。所有可见画面必须是完成品：干净圆润造型 + 多层渐变 + 左上暖光 + 冷调环境影 + 材质纹理（纸/木/金属/布/塑料）+ 前后景深 + 高级 UI 质感。
> 逻辑画布：W=600，H 动态（约 800–1400）；背景/地板/证书按 1.5x 导出（900×1500 等，DPR2 背景放大倍率 R=1.33≤1.5）；UI / 篮架 / 方块 / 墙按 2x 导出（DPR2 R≤1.25）。

---

## 1. 统一设计语言

| 项 | 规范 |
|---|---|
| 主光 | **左上暖光**（方向约 -35°），高光 `#FFF3C2` / `#FFFFFF`；三章色温略变（数学=清晨暖阳；美术=午后蜜桃/薄荷；自然=黄昏琥珀），方向不变 |
| 环境影 | 右下冷调梅子紫 `#4A3B63` / `#2C2340` / 深棕 `#5A3016`；不用纯黑硬阴影 |
| 阴影 | 贴地物体：接触阴影（实、短、偏冷棕）；悬空物体（方块/球）：外扩软影、虚；面板/纸卡：同向柔影 + 底部厚度 |
| 材质 | 纸（纤维/纸纹/胶带/页边/卷角）、木（木纹/受光边/倒角）、金属（黄铜套环/高光/暗边）、塑料/陶（笔筒/风扇/球）、布/网（篮网/丝带） |
| 造型 | 大圆角（按钮 r≈62/640、面板 r≈58/720、卡片 r≈26）；同色系深色描边（≤5px）；拒绝 1px 线框、默认控件感、emoji 图标 |
| 装饰母题 | 纸胶带（4 色）、星星贴纸、彩旗、便签、植物、书本、文具、调色盘、标本瓶、风铃、叶片 |
| 文字 | 全部 Canvas 矢量绘制，不烘焙进位图；SVG 中仅印章/横幅保留极少量字形（印章「数/美/自」、地板书名贴）；字体栈沿用 `Noto Sans SC / MiSans / Microsoft YaHei / PingFang SC` |

---

## 2. 色板（唯一来源；主色精确 hex）

### 2.1 全局基础 token

| Token | HEX | 用途 |
|---|---|---|
| `ink` | `#2A2F45` | 主文字/图标描边/深色结构 |
| `inkLight` | `#3D4566` | 次级文字/公式 |
| `inkDeep` | `#1B2033` | 深描边/底影 |
| `paper` | `#FBF3E2` | 纸面主色 |
| `paperLight` | `#FFF9EC` | 纸面高光/卡片亮部 |
| `paperDeep` | `#EADCC0` | 纸面暗部 |
| `paperDark` | `#D5BF97` | 纸页厚度/旧纸边 |
| `sun` | `#FFC83D` | 主按钮/星星/暖阳高光 |
| `sunLight` | `#FFE08A` | 皮肤/高光过渡 |
| `sunHi` | `#FFF3C2` | 最亮高光/光带 |
| `sunDeep` | `#E8962E` | 暖阳暗部/描边 |
| `coral` | `#FF6B4A` | 强调/篮圈/主按钮边/错误警示 |
| `coralLight` | `#FF9A7A` | 珊瑚过渡/丝带亮部 |
| `coralDeep` | `#E0502F` | 珊瑚暗部/文字描影 |
| `coralDark` | `#B8381F` | 深描边/按压暗部 |
| `sky` | `#6FA8E8` | 数学/辅助蓝 |
| `skyLight` | `#A9D2F5` | 数学亮部 |
| `skyDeep` | `#3D77BE` | 数学深部 |
| `leaf` | `#6DBE6A` | 自然叶绿 |
| `leafLight` | `#B7E59A` | 叶亮部 |
| `leafDeep` | `#3C8A52` | 叶暗部 |
| `mint` | `#63C7B2` | 美术本薄荷绿 |
| `mintLight` | `#A6E6D6` | 薄荷亮部 |
| `mintDeep` | `#2F9683` | 薄荷暗部 |
| `wood` | `#D9945C` | 木桌沿/画架 |
| `woodLight` | `#F3C08B` | 木受光边 |
| `woodDeep` | `#9C5E33` | 木暗部/木纹 |
| `brass` | `#F6C453` | 黄铜套环/滑块/铆钉 |
| `brassLight` | `#FFEAAE` | 金属高光 |
| `brassDeep` | `#B57A22` | 金属暗部 |
| `plum` | `#4A3B63` | 冷调环境影/面板暗部 |
| `plumDeep` | `#2C2340` | 最深影 |
| 篮球橙（角色包） | `#FF9A45` / `#D9572A` | 球面主色/暗部（与 `coral` 区分：篮圈偏红，球偏橙） |
| 星星金 | `#FFD24A` / `#F29A22` / `#D97E18` | 评星/路星（与按钮黄区分层次） |

### 2.2 三章主题 token

| 项 | 第1章 数学课 · 数学本 | 第2章 美术课 · 美术本 | 第3章 自然课 · 自然本 |
|---|---|---|---|
| 主题词 | 暖阳教室书桌 + 横线本 + 文具 | 午后美术教室 + 方格画纸 + 画具/水彩 | 黄昏暖光自然笔记 + 田字格 + 绿植/风铃/标本 |
| 主色 60% | 纸 `#FBF3E2` → `#F3E3C8`；木桌 `#F6C38D`/`#D9955E` | 薄荷纸 `#F2F8EC` → `#D4E9DE`；方格线 `#63C7B2`（α .16） | 暖米纸 `#FBF1DC` → `#E6D2AE`；田字格 `#C56A48`（α .10–.14） |
| 辅色 30% | 数学蓝 `#4A7FC0` / `#6FA8E8` / `#2C5DA8`；页边蓝线 `#7FA9D6` | 薄荷 `#63C7B2` / `#2F9683`；木/蜜桃 `#D99A5E` / `#FF8B63` | 叶绿 `#6DBE6A` / `#3C8A52`；胡桃木 `#C58E58` / `#9A6438` |
| 强调色 10% | 珊瑚 `#FF6B4A` + 暖阳 `#FFC83D`；红线 `#FF8B80` | 暖橙 `#FF8B63` / `#FFC83D` + 珊瑚 `#FF6B4A` | 朱红 `#C9573F` / `#D9534F` + 琥珀 `#FFC83D` |
| 章节界面强调 | `#4A7FC0`（index.html 主题 accent） | `#2F8F86` | `#C9573F` |
| 氛围光 | 清晨暖阳斜束 `#FFF1C2`；窗光浮尘 | 午后蜜桃/薄荷光 `#FFEEC2` + `#FFD9A8`；彩纸屑 | 黄昏琥珀 `#FFE8A8` + 金尘 `#FFF3C8`；叶影 |
| 地板条 | 蓝数学本/珊瑚书/暖黄书（`#315CA6`/`#FF7353`/`#F8BC3A`） | 薄荷美术本/暖橙本/暖黄本（`#3AA896`/`#FF8B63`/`#F8BC3A`） | 叶绿自然本/朱红本/木托（`#4E9A5A`/`#C9573F`/`#E8B25A`） |
| 场景母题 | 盆栽、便签 `x²+y²=r²`、黄铜回形针、木尺、珊瑚橡皮、铅笔、纸飞机、书本墙 | 彩旗、笔筒+画笔、画架画布、调色盘、水彩格盘、色卡、便签「3色配色」、自粘贴 | 木风铃、标本瓶（叶/花/种子）、压花卡、信封叶签、绿植盆栽、多肉、草叶簇、叶篱栅 |

> 三章区分点（≥3 处）：背景纸型（横线 / 方格 / 田字格）、主色（蓝米 / 薄荷橙 / 暖米朱红绿）、场景道具（文具书本 / 画具彩旗 / 植物标本风铃）、地板配色与书名贴、篮架徽章（π / 调色盘 / 叶花）、移动墙造型（书本柱 / 画屏 / 叶篱木栅）。章与章不串场（数学本不出现风扇/自然叶；自然本不出现画具；美术本不出现标本瓶）。

---

## 3. 场景分层与安全区

### 3.1 每章背景分层（逻辑 600×1000；1.5x 源 900×1500）

| 层 | 资产 | 类型 | 内容 | 用法 |
|---|---|---|---|---|
| L0 远/底 | `bg_ch{1,2,3}_base` | RGB WebP（20–35KB） | 纸底渐变 + 低对比纸格/横线 + 光照暗角 + 顶部木桌沿 + 角落场景道具（右侧主道具区 / 底部边缘） | 按 theme+H+dpr 离屏缓存；全屏 cover |
| L1 近/光 | `bg_ch{1,2,3}_fg` | RGBA WebP（108–127KB） | 左上暖光斜束 3 道 + 浮尘光斑 + 小星芒 + 纸屑/叶片/纸飞机（角落，克制）；不含任何中心区装饰 | 叠在 base 上、玩法元素之下；视差平移 ±6–12 逻辑px，α 0→1 入场（260–460ms）；可轻呼吸 α±0.02 |
| L2 地板 | `el_floor_{1,2,3}` | RGB WebP（4KB） | 600×78 叠放书本/木托条 + 中央书名贴 | 贴屏幕底边 y=H-78；横向铺满；上方叠 14 逻辑px 投影渐变；可烘焙进缓存 |
| L3 场景元素 | `el_*` | RGBA WebP | 篮架、墙、方块、风扇/风带、轨道、呼吸光环、装饰小件 | 动态层逐帧/按需绘制，见 §4 |

### 3.2 不可遮挡安全区（对齐 `docs/PRESENTATION_DESIGN.md §0.3`）

背景 base 中的高对比道具只放在**边缘装饰区**；以下区域保持低对比/留白（α 装饰 ≤0.35 且不得盖住玩法元素）：

| 区域 | 逻辑矩形 | 本资产包执行方式 |
|---|---|---|
| 顶部 HUD | x 0–600, y 0–(118+insetT) | 木桌沿 0–76 逻辑（源 0–114）自带；其上仅低对比木纹/小胶带，彩旗/风铃/盆栽从 y≥110 起 |
| 公式卡 | x 6–350, y (96+insetT)–(258+insetT) | 左上区域只保留纸底+格线+暖光；数学便签/回形针在 x≥450 逻辑（源 ≥675） |
| 角色/球起点 | x 36–176, y floorY−150–floorY+12 | 数学本铅笔/橡皮在 x≥300 源（角色右），自然本信封在 x≥292 源；角色区纸面纯净 |
| 篮架走廊 | x rimX−96–600, y hoopYMin−156–floorY | 背景道具对比压到 ≤局部 1.5:1（画架/标本瓶/画布都偏柔和）；前景 fg 不在该区放高饱和点 |
| 底部操作带 | x 120–480, y floorY−176–floorY | 提示/hint 由 Canvas 绘制；背景在底部只放暖色边缘道具（书脊/页边），无强对比文字 |
| 弹道核心带 | 甜点弹道 ±28 + 星星 24 + 障碍外扩 24 | fg 只有柔光/低 α bokeh；风带流线 α≤0.35，轨道/光环仅提示性 |
| 弹窗安全边 | 面板四周 ≥16+安全区 | UI 9-slice 面板内边距：纸卡 L/R 58、T 58、B 68 CSS px（720 源→slice 150/150/150/175）；文字/印章不越界 |

装饰舱建议：A 窗边（左上边缘，静态光/帘）；B 右上（纸飞机/叶片/纸屑，周期 5–9s、幅度 ≤14 逻辑px）；C 地板两角（x≤110 或 x≥490）；D 页边（0–24 逻辑）。所有可动装饰与禁区求交，命中跳过。

---

## 4. 场景元素规格与锚点（逻辑 px）

| 元素 | 资产（源尺寸 / 逻辑） | 锚点 | 关键规格 |
|---|---|---|---|
| 篮架上段（篮板+篮圈+网） | `el_hoop_top[_2,_3]` 440×640 / 220×320 | 篮圈中心 `(80,140)`（源 160,280） | 三章几何一致，只换配色/徽章；金属/黄铜/网材质；瞄准框珊瑚色保持 1 秒可辨 |
| 篮架立柱 | `el_hoop_pole[_2,_3]` 120×600 / 60×300 | 顶部中心 `(30,0)`，底部落在 floor 顶 | 顶部套环 52px/底部法兰 56px 固定，中段纵向拉伸 1–2x 适配 H |
| 呼吸光环（移动/呼吸筐） | `el_hoop_glow` 600×340 / 300×170 | 中心 `(150,85)` 对齐篮圈中心 | 金色椭圆 + 星芒；周期 1.8–2.4s，α 0.35–0.85，scale 0.96–1.04；纯装饰 |
| 静态墙 | `el_wall_static_{1,2,3}` 240×480 / 120×240 | 底部中心 `(60,240)` | 9-slice `[L60,T140,R60,B90]` px；竖直拉伸；无轨道/无箭头/无金边 |
| 移动墙 | `el_wall_move_{1,2,3}` 240×480 / 120×240 | 底部中心，由物理 `xw(t)` 驱动 | 同 9-slice；**可动线索 3 重**：金色呼吸描边（σ7 模糊 10px）+ 顶部强调光带 + 左右圆形箭头；两侧虚线增强速度感；视觉碰撞盒与物理同源 |
| 滑轨 | `el_rail_{1,2,3}` 600×64 / 300×32 | 左侧中心（横向平铺） | 木条 + 金色虚线 + 两端方向箭头 + 3 个黄铜滑块；α .85–.95，画在墙下、背景上 |
| 悬空方块 | `el_block_{1,2,3}` 360×300 / 180×150 | 中心 `(90,75)` | 9-slice `[L96,T100,R96,B96]` px；数学=π 积木盒 / 美术=调色盘颜料盒 / 自然=叶花标本盒；底外扩 24px 软影表现悬空；内不放长文字 |
| 风扇（完整·带方向） | `el_fan_{2,3}_{right,left}` 280×280 / 140×140 | 圆心 `(70,66)`；底座底 ≈ y131 | 5 叶 + 网罩 + 底座 + 圆形方向箭头徽章（右/左）；颜色随章节（薄荷/暖橙，叶绿/琥珀）；方向必须等于 `fan.ax` 符号；建议 2.0–4.0s/圈 或叠加扇叶层 |
| 纯扇叶层（旋转用） | `el_fan_blades_{2,3}` 240×240 / 120×120 | 中心 `(60,60)` | 透明底 5 叶 + 中心毂；与完整风扇同心叠放；风带激活/球入带时 0.8–2.0s/圈 linear 无缝 |
| 风带流线 | `el_wind_ribbon_{right,left}` 480×140 / 240×70 | 左侧中心（可平铺） | 渐变发光流线 + 2 枚方向小箭头 + 纸片；**无实心粗描边**；整层 α≤0.35（推荐 .18–.30）；横向平铺偏移循环 0.8–2.0s；流向 = `ax` 符号；不得盖球/星/预测线前端 |
| 纸飞机 / 金叶 | `el_paperplane` 160×110 / 80×55；`el_leaf_gold` 128×128 / 64×64 | 中心 | P1 装饰/彩蛋；周期 5–9s、幅度 ≤14 逻辑px、α≤.35 |

**绘制顺序建议**：`bg.base（缓存）→ bg.fg（视差/光）→ floor → 静态墙 / 方块 / 轨道（el_rail）→ 风带（α≤.35）→ 移动墙 / 风扇 → 篮架 pole + top + glow → 星 / 球 / 预测线 / 拖尾 → 角色 → 粒子 / 飘字 → HUD / 公式卡 / 弹窗`。

---

## 5. UI 系统规范

### 5.1 材质与 9-slice（slice 数组为源图像素 `[L,T,R,B]`）

| 材质 | 资产 | 源/逻辑 | 9-slice | 用途 |
|---|---|---|---|---|
| 纸卡 | `ui_panel_paper` | 720 / 360 | `[150,150,150,175]` | 过关结算、选关、引导、通用提示、重置备选 |
| 亚克力 | `ui_panel_acrylic` | 720 / 360 | `[140,140,140,140]` | 机制说明卡、轻提示；半透明磨砂（压背景仍可读 → 内容区叠纸底/描影） |
| 木牌 | `ui_panel_wood` | 720 / 360 | `[150,150,150,150]` | 重置确认、设置、小结算 |
| 金边奖状 | `ui_panel_gold` / `ui_card_fullclear`（同图） | 720 / 360 | `[150,150,150,175]` | 3-5 全通关、证书内页 |
| 主按钮（暖阳黄） | `ui_btn_primary_{normal,press,disabled}` | 640×200 / 320×100 | `[108,88,108,100]` | 开始/下一关/确认/知道了；文字 18–22px 粗体 `#4A2A10` 或 `#2A2F45` |
| 次按钮（奶油纸） | `ui_btn_secondary_{normal,press,disabled}` | 640×200 / 320×100 | `[108,88,108,100]` | 重玩/选关/返回/取消 |
| 标题主 CTA | `ui_btn_start` | 680×220 / 340×110 | 整体缩放 0.97 按下 | 标题页「开始游戏/继续」 |
| 文字按钮 | `ui_btn_text_{normal,press,disabled}` | 240×80 / 120×40 | — | 重置进度等辅助操作（热区由代码 ≥44 CSS px） |
| 关闭圆钮 | `ui_btn_close` / `ui_btn_close_press` | 128 / 64 | — | 弹窗右上；热区 ≥44 CSS px |

按钮状态：常态 / 按压（下沉 2px + 厚度收小 + 高光减弱）/ 禁用（去饱和 + 低对比 + 保留形状）/ 高亮（选中标签用 active 图）。按压 80–120ms `ease-out`，松开 100–140ms 回弹；主 CTA 悬浮呼吸周期 1.8–2.6s、缩放 ≤1.03。

### 5.2 标签 / 卡片 / 徽章 / 星

| 组件 | 资产 | 逻辑尺寸 | 说明 |
|---|---|---|---|
| 章节标签 | `ui_tab_{normal,active,locked}` 460×140 | 230×70，3-slice `[100,0,100,0]` | active=珊瑚渐变+金星；locked=灰紫斜纹+锁位；文字 + 锁图标双线索 |
| 关卡卡片 | `ui_level_card_{playable,current,cleared,locked}` 268×184 | 134×92，9-slice `[60,40,60,40]` | 四态：可玩/当前（金边+「继续」角标）/已通关/未解锁（锁+斜纹+文案位） |
| 徽章 | `ui_badge_lock` 60×60、`ui_badge_perfect` 72×80、`ui_badge_new` 80×48、`ui_stamp_cleared` 64×64 | — | 锁 / 完美（P1）/ 新纪录 / 已通关印 |
| 评星 | `ui_star_gold`、`ui_star_empty` 128/64 | 64×64 | 体积感：厚底+渐变+高光+软影；灰度可区分；星心居中 |
| 章节印章 | `ui_seal_math`（蓝圆「数」）、`ui_seal_art`（青绿方「美」）、`ui_seal_nature`（朱红椭圆叶环「自」） 128/64 | 64×64 | 形状+颜色+字三线索；印泥颗粒静态不抖；1-5/2-5 盖章与 3-5 三章印章 |
| 毕业章 | `ui_medal_graduation` 160/80 | 80×80 | 金麦穗 + 学士帽 + 三色点 + 丝带 |
| 丝带/胶带 | `ui_ribbon_{coral,gold}` 280×75；`ui_tape_{sun,coral,mint,navy}` 120×38 | — | 标题丝带、面板/卡片固定胶带 |

### 5.3 HUD / 公式卡 / 力度条 / 说明卡 / 引导

| 组件 | 资产 | 逻辑尺寸 | 说明 |
|---|---|---|---|
| HUD 圆按钮底座 | `ui_hud_btn_{normal,active,press}` 144/72 | 72×72（显示约 37 CSS px） | 暖金普通、金色发光激活、按压下沉；命中圆按布局中心 x=320/400/480/560、y=46+insetT，视觉 r26、命中 r38 |
| HUD 图标 | `ui_icon_{levels,formula_on,formula_off,sound_on,sound_off,restart}` 112/56 | 56×56（显示 22–24 逻辑px） | 墨色圆润剪影 + 主题色点；替换裸字符 `fx`/emoji；off 态带珊瑚斜杠 |
| 公式卡 | `ui_formula_panel` 600×284 / 300×142 | 固定左上（≤332×144 逻辑） | 底板不透明纸卡+金木边+左上胶带；文字/公式 Canvas 绘制；内安全区 x24–276 / y24–118 |
| 力度条 | `ui_powerbar_frame` 640×96、`ui_powerbar_fill` 256×64 | 320×48 / 128×32 | 底框不透明木金边；填充金→橙裁切；78% 甜点刻度与百分比由 Canvas 叠加 |
| 机制说明卡图标 | `ui_tip_{block,hoopMove,wallMove,wind}` 144/72 | 72×72 | 奶油圆徽 + 场景示意（吊盒/移动筐/移动墙/风）；配亚克力卡 |
| 引导图示 | `ui_guide_{hold,pull,shoot}` 160/80 | 80×80 | 按住/拖到 78%/松手抛物线；1-1 三步引导纸卡 |
| 引导气泡/手指 | `ui_bubble_guide` 280×210、`ui_bubble_tail` 52×44、`ui_hand_pointer` 88×88 | P1 | 可作 1-1 guide bubble 或 tip 卡备选 |
| 笔记本图标 | `ui_notebook_{math,art,nature}` 112×128 | 112×128 | 标题/选关/证书/章节横幅装饰 |

### 5.4 章节横幅 / 标题 / 全通关

| 资产 | 源/逻辑 | 说明 |
|---|---|---|
| `ui_banner_{math,art,nature}` | 680×208 / 340×104 | 章节开场横幅：纸带 + 左右主题徽章 + 缎带尾 + 顶胶带；**文字安全区** x≈95–245 / y≈30–76 逻辑，由 Canvas 叠「第X章 · 课程名 / 数学本」；入场 60–380ms |
| `title_logo` | 960×440 / 480×220（显示 380×170） | 主标题「手绘投篮」+ 副标「笔记本大作战」字标（含篮球/星星/描边） |
| `title_mascot` | 700×700 / 350×350（显示 262×262） | 标题主插画角色小橘（含篮球/自身软影） |
| `title_books` | 840×248 / 420×124 | 三本笔记独立层（P1 可选：`title_bg` 已含桌角书本，默认不重复叠放） |
| `title_bg` / `title_fg` | 900×1500 / 600×1000 | 标题底图（教室+书桌+三本大笔记）/ 前景光效（斜光+浮尘+暗角，P1 可选） |
| `ending_cert` | 900×1200 / 600×800 | 全通关奖状底图（金边+丝带+纸纹+印章留白） |
| `ui_card_fullclear` / `ui_panel_gold` | 720×720 / 360×360 | 全通关弹窗 9-slice 金边面板（二者同图） |

---

## 6. 落地建议（给开发 A · VA 映射）

1. **导入方式**：以 `manifest_scene.json` 为唯一资产表（`assets` 为 key→元数据；`vaKey` 为建议的 VA key；`nineSlice.ltrb_px` 可直接写入 VA `meta.slice`；`tile:"x"` 表示横向平铺）。只内联实际用到的 P0 项：场景背景 3×2、地板 3、篮架 6+1、墙 6+轨道 3、方块 3、风扇 4（可按关卡懒加载/复用）、风带 2、UI 约 40 项。内联后约 1.5–1.8MB（含角色包后请按 2.5MB 预算挑选；重复/别名项只留一份：`ui_card_fullclear` 与 `ui_panel_gold` 同图、`el_wall_books` 与 `el_wall_static_1` 同图、`title_fg`/`title_books` 为 P1 可省）。
2. **背景组合**：`bg.<theme>` = base（缓存层）；fg 用独立层画在玩法元素之下（与 base 同 cover 变换，视差 offset `±(6..12)*S.parallax` 逻辑px）；floor 画在底部 y=H−78 逻辑；三者可按 `theme|W×H|dpr` 合成一张缓存以省 drawCall。
3. **VA key 建议**（详见 manifest `vaAliasHints`）：
   - `bg.math/art/nature` → `bg_ch1/2/3_base`（另存 fg 层）；`bg.title` → `title_bg`；`title.logo` → `title_logo`；`title.books` → `title_books`（可选）
   - `btn.yellow` / `btn.paper` → `ui_btn_primary_*` / `ui_btn_secondary_*`（9-slice）；`btn.start` → `ui_btn_start`
   - `panel.win/levels/tutorial` → `ui_panel_paper`；`panel.tip` → `ui_panel_acrylic`；`panel.reset` → `ui_panel_wood`；`panel.fullclear` → `ui_panel_gold`（或 `ui_card_fullclear`）
   - `hud.levels/formula_on/formula_off/sound_on/sound_off/restart` → 底座 `ui_hud_btn_{normal,active,press}` + 图标 `ui_icon_*`（当前 VA 的 60×60 `hud.*` 槽需改为「底座 + 图标」两层，或开发 A 把底座与图标合成为 6 张 60×60 运行时贴图）
   - `seal.math/art/nature` → `ui_seal_*`；`tip.*` → `ui_tip_*`；`star.gold` → `ui_star_gold`；`star.empty` → `ui_star_empty`
4. **关卡元素接入**：三章障碍/篮架几何与现有物理 `geo` 完全一致（`el_hoop_top` 仍 220×320 逻辑、篮圈中心 (80,140)；`el_wall_*` 9-slice 竖直拉伸；`el_block_*` 9-slice）。在 `VA.override.obstacles/fans/hoopSprite` 中用 `VA.draw` 替换即可；移动墙用 `C.wallX(w, hoopT)` 同源；风带流线按物理 `fan.ax` 镜像/选左右图，α≤0.35，`globalCompositeOperation` 保持 `source-over`。
5. **动效参数**（与 FEEL/UX_POLISH 一致）：
   - 背景入场：base 交叉淡入 220ms；fg 光扫 α 0→1（260–460ms）；跨章翻页 380ms、输入 140ms 恢复
   - 风扇：完整图整体 `rotate(2π*t/(2.0..4.0s))` 或纯扇叶层 0.8–2.0s/圈 linear；风带流线平铺偏移 `-(t*speed*dir) mod 240`（dir=sign(ax)），循环 0.8–2.0s；球入/出风带 150ms 内流线加速/粒子响应
   - 移动墙：金色描边/箭头静态；可用 `sin` 做 α 0.55–0.85 轻呼吸（周期 1.6–2.2s）；轨道箭头方向指示可动方向
   - 移动/呼吸篮筐：el_hoop_glow α 0.35–0.85、scale 0.96–1.04、周期 1.8–2.4s；与物理 `hoopT` 同相
   - 按钮/弹窗：按压 80–120ms、回弹 100–140ms；弹窗 260–340ms `cubic-bezier(.22,1.2,.36,1)`（overshoot ≤8%）；150ms 后可点
   - 印章盖章：160–220ms，scale 1.25→1.0 + 旋转 -8°→目标角，静态不抖；完美/新纪录徽章 0.65–0.75s 淡入
   - 粒子（金闪/纸屑/彩带）由 Canvas 程序化，形状区分星屑/纸片/光点，上位 ≤150
6. **性能**：背景层离屏缓存（≤4 张）；fg 视差层可缓存为独立 canvas 或直接 drawImage 1 次/帧；风带/轨道平铺用 pattern 或 drawImage 重复；预渲染粒子 sprite 避免每帧 `shadowBlur`/大对象；`dpr=min(devicePixelRatio,2)`；首屏先显示纸底渐变再异步 decode 图片（`VA.preload`）。
7. **降级**：任一 WebP 解码失败/缺 key 时，按 v2 色板用 Canvas 渐变/圆角纸卡兜底（不得白块/裂图，不退回旧 v1 涂鸦）；iOS Safari 14+ 若个别 WebP 不支持，可把 UI/元素替换为同源 PNG（`_src/scene/png/` 保留 PNG 母版）或由 Canvas 复刻。

---

## 7. 体积预算与自检数据

| 分组 | 数量 | 体积 | 预算/说明 |
|---|---|---|---|
| 三章背景（6）+ 场景元素（33） | 39 | **743.5 KB** | ≤1.0MB ✔；单张背景最大 `bg_ch3_fg` 126.6KB（硬上限 ≤260KB ✔；仅 fg 超 100KB，其余 base/FG 20–35/108–127KB） |
| UI 系统 | 68 | 441.1 KB | UI 最大 `ui_panel_acrylic` 51.9KB；其余 1–25KB |
| 标题 / 全通关 | 6（含 title_fg、books） | 349.7 KB | P0 项 217.8KB；`title_fg` 101.4KB、`title_books` 30.5KB 为 P1 可省 |
| 总计 | 113 项 | **1534.3 KB** | WebP q76–88（method 6）；内联 base64 后约 2.0MB，需按 VA 精选（见 §6.1） |

质量自检（脚本 + 截图取证，详见 §8）：
- 全部 113 张 WebP 可解码、尺寸/模式写入 `_src/scene/sizes.json`；`preview-scene-v2.html` 截图 `broken=[]`（0 破图）；控制台无错。
- DPR2 关键屏截图（390×844@2x，780×1688）：`_review_scene/screens/screen-01..12_390x844@2x.png`。
- 对比度：正文/标签主要在 Canvas 绘制（`ink #2A2F45` 对 `paper #FBF3E2` ≈ 12.6:1；珊瑚按钮文字用 `#4A2A10`/`#FFF8E7` 描影处理 ≥4.5:1）；玩法元素（珊瑚篮圈/白网、金/蓝/绿墙、木/彩盒、风带柔线）与局部背景对比 ≥3:1；灰度下靠形状/明度区分。
- 清晰度：背景 900×1500 在 390×844@DPR2 下放大倍率 R=(600×0.65×2)/900？按 cover 高 844@2x 时 R≈1.33≤1.5；UI/图标按建议逻辑尺寸 R≤1.0–1.1≤1.25。

---

## 8. 预览与自查迭代记录

合成样张：`art/v2/preview-scene-v2.html`（12 屏：标题 / 3 章游玩 / 1-4 方块+移动筐 / 3-3 高筐双风 / 过关 / 选关 / 全通关 / 机制说明卡 / 引导 / 重置）。

| 轮次 | 审查截图 | 发现的问题 | 修正 |
|---|---|---|---|
| 第 1 轮 | `_review_scene/_tmp_check_1.png`（页1 总览）、`_tmp_check_2.png`（页2 总览） | ① 标题页 `title_books` 与 `title_bg` 已烘焙书本重复，画面拥挤；② 标题章节点徽 pill 因缺 `position:absolute` 跑到左上角被裁切；③ 高于地面的篮筐（1-4、3-3）立柱未接到地板，悬空；④ 选关面板底部空白过大，8 卡未填满；⑤ 2-1/3-1 移动墙与底部 hint 重叠且偏小；⑥ HUD 标题与右侧按钮重叠（390 宽） | ① 标题页移除 `title_books` 叠层（保留资产作 P1 可选），角色放大到 266 居中压书桌，CTA 回到 722；② 给 `.title-badge` 加 `position:absolute; white-space:nowrap`，改文案为锁定文案「3 章 · 15 关 · 物理真的算给你看」；③ 1-4 立柱高 305、3-3 立柱高 379 接到底板；④ 选关面板缩至 460 高并补第 9 张「待续 · 新本子」虚线卡；⑤ 2-1 移动墙移到 x256、3-1 移到 x272，墙高 80，hint 缩短避让；⑥ HUD 标题左移到 146px、16.5px，避开四按钮 |
| 第 2 轮 | `_review_scene/screens/screen-01_390x844@2x.png`（标题）、`screen-03_390x844@2x.png`（2-1 美术本）、`screen-08_390x844@2x.png`（选关） | ① 标题页 badge 文本仍折行两行；② 选关面板 `返回` 上方空隙仍偏大；③ 2-1 画布墙被 hint 压住/细节看不清（已定位） | ① badge `white-space:nowrap` 并缩短间距，单行显示；② 面板缩至 460、返回上移到 508、提示下移；③ 2-1 wall 移到 256+ 缩短 hint；复核 `broken=[]` 无破图，DPR2 边缘清晰、材质/光影方向一致、三章 1 秒可区分 |
| 终检 | 全部 12 屏 @2x 重截 | 无破图、无裁切/错位（按 390×844 构图）；文字层级与按钮热区符合规范；三章背景/道具/纸型/配色明显不同且同一系列 | 通过 |

总览图（交付审图用）：
- `_review_scene/preview-scene-1.png`（1258×1858，6 屏：标题 + 三章 + 方块/高筐）
- `_review_scene/preview-scene-2.png`（1258×1884，6 屏：过关/选关/全通关/说明卡/引导/重置）
- `_review_scene/screens/screen-01..12_390x844@2x.png`（780×1688 单屏 1:1 取证）

---

## 9. 资产清单（按组）

> 完整逐项元数据（file/w/h/logicalW/logicalH/anchor/nineSlice/priority/sizeKB/usage/vaKey/theme）见 `art/v2/manifest_scene.json`；逐项文件体积表见 `art/v2/assets_scene/INDEX.md`。

- **背景**：`bg_ch1_base/fg`、`bg_ch2_base/fg`、`bg_ch3_base/fg`
- **地板**：`el_floor_1/2/3`
- **篮架**：`el_hoop_top`(+`_2`,`_3`)、`el_hoop_pole`(+`_2`,`_3`)、`el_hoop_glow`
- **墙/轨**：`el_wall_static_1/2/3`、`el_wall_move_1/2/3`、`el_rail_1/2/3`、`el_wall_books`（兼容别名）
- **方块**：`el_block_1/2/3`
- **风扇/风带**：`el_fan_2_right/left`、`el_fan_3_right/left`、`el_fan_blades_2/3`、`el_wind_ribbon_right/left`
- **装饰**：`el_paperplane`、`el_leaf_gold`
- **标题/奖状**：`title_bg`、`title_fg`、`title_logo`、`title_mascot`、`title_books`、`ending_cert`
- **按钮**：`ui_btn_primary_{normal,press,disabled}`、`ui_btn_secondary_{normal,press,disabled}`、`ui_btn_text_{normal,press,disabled}`、`ui_btn_start`、`ui_btn_close`、`ui_btn_close_press`
- **面板**：`ui_panel_paper`、`ui_panel_acrylic`、`ui_panel_wood`、`ui_panel_gold`、`ui_card_fullclear`
- **标签/卡片/徽章/星**：`ui_tab_{normal,active,locked}`、`ui_level_card_{playable,current,cleared,locked}`、`ui_badge_{lock,perfect,new}`、`ui_stamp_cleared`、`ui_star_{gold,empty}`
- **HUD**：`ui_hud_btn_{normal,active,press}`、`ui_icon_{levels,formula_on,formula_off,sound_on,sound_off,restart}`、`ui_formula_panel`、`ui_powerbar_{frame,fill}`
- **装饰/胶带/丝带**：`ui_ribbon_{coral,gold}`、`ui_tape_{sun,coral,mint,navy}`
- **印章/毕业章**：`ui_seal_{math,art,nature}`、`ui_medal_graduation`
- **章节横幅/说明卡/引导**：`ui_banner_{math,art,nature}`、`ui_tip_{block,hoopMove,wallMove,wind}`、`ui_guide_{hold,pull,shoot}`、`ui_bubble_guide`、`ui_bubble_tail`、`ui_hand_pointer`
- **笔记本图标**：`ui_notebook_{math,art,nature}`

---

## 10. 源文件与重建

```bash
# 场景/元素/UI SVG 生成（在项目根目录）
node art/v2/_src/scene/gen-ch1.mjs        # 第1章 base/fg/地板/书墙/篮架/方块
node art/v2/_src/scene/gen-ch2.mjs        # 第2章 base/fg/地板/画屏墙/颜料盒/轨道
node art/v2/_src/scene/gen-ch3.mjs        # 第3章 base/fg/地板/叶篱墙/标本盒/轨道
node art/v2/_src/scene/gen-hoops.mjs      # 第2/3章篮架 + 通用呼吸光环
node art/v2/_src/scene/gen-fans.mjs       # 风扇/扇叶/风带/纸飞机/金叶
node art/v2/_src/scene/gen-el-extra.mjs   # 第1章移动书墙/轨道 + title_books/title_fg
node art/v2/_src/scene/gen-ui.mjs         # 基础 UI 控件
node art/v2/_src/scene/gen-ui2.mjs        # HUD 图标/印章/横幅/说明卡/引导/金边面板
node art/v2/_src/scene/gen-title.mjs      # title_bg/title_logo/title_mascot/start/ending_cert
# 栅格化 SVG→PNG（无头 Chrome）并压缩 WebP→assets_scene + sizes.json
node art/v2/_src/scene/render.mjs
python art/v2/_src/scene/to_webp.py
# 重生成 manifest
python art/v2/_src/scene/build_manifest_scene.py
# 样张截图（390×844@2x）
node art/v2/_src/scene/shot.mjs "file:///.../art/v2/preview-scene-v2.html" 1258 844 1 art/v2/_review_scene/preview-full.png
node art/v2/_src/scene/shot-screens.mjs "file:///.../art/v2/preview-scene-v2.html" 2 art/v2/_review_scene/screens
```
