#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""把 art/_src/gen.html 中的 canvas 素材逐个用无头 Chrome 渲染成 2x 透明底 PNG。

用法：
    python art/_src/render_assets.py            # 渲染全部
    python art/_src/render_assets.py ball hud_restart   # 只重渲指定 id
输出：
    art/assets/<id>.png
依赖：
    - 本机 Chrome（路径见 CHROME）
    - Pillow
"""
import os, subprocess, sys, tempfile, shutil
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))   # .../art
SRC = os.path.join(ROOT, '_src')
OUT = os.path.join(ROOT, 'assets')
GEN = 'file:///' + os.path.join(SRC, 'gen.html').replace('\\', '/')
CHROME = r'C:\Program Files\Google\Chrome\Application\chrome.exe'
K = 2

# (id, 逻辑宽, 逻辑高)  —— 与 assets-defs.js 的 ASSETS 表保持一致
ITEMS = [
    ('char_idle', 120, 120),
    ('char_draw', 120, 120),
    ('char_celebrate', 120, 120),
    ('char_sad', 120, 120),
    ('ball', 72, 72),
    ('star_gold', 64, 64),
    ('star_silver', 64, 64),
    ('star_hollow', 64, 64),
    ('confetti_sheet', 112, 56),
    ('hud_restart', 60, 60),
    ('hud_sound', 60, 60),
    ('hud_sound_off', 60, 60),
    ('hud_formula', 60, 60),
    ('hud_formula_on', 60, 60),
    ('hud_levels', 60, 60),
    ('star_progress', 44, 44),
    ('logo_title', 380, 170),
    ('sticker_paperplane', 72, 72),
    ('sticker_sweatdrop', 48, 48),
    ('sticker_pencilshavings', 80, 60),
    ('sticker_tape', 100, 34),
    ('sticker_sparkle', 56, 56),
]

only = set(sys.argv[1:]) if len(sys.argv) > 1 else None
os.makedirs(OUT, exist_ok=True)
profile = tempfile.mkdtemp(prefix='hoops_art_chrome_')
tmp = os.path.join(profile, '_shot.png')
report = []
try:
    for (aid, w, h) in ITEMS:
        if only and aid not in only:
            continue
        if os.path.exists(tmp):
            os.remove(tmp)
        cmd = [
            CHROME, '--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run',
            '--default-background-color=00000000',
            '--window-size=%d,%d' % (w, h),
            '--force-device-scale-factor=%d' % K,
            '--virtual-time-budget=600',
            '--user-data-dir=' + profile,
            '--screenshot=' + tmp,
            GEN + '?id=' + aid,
        ]
        p = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, timeout=90)
        if not os.path.exists(tmp):
            print('FAILED (no screenshot):', aid, p.stderr.decode('utf-8', 'ignore')[-400:])
            continue
        im = Image.open(tmp).convert('RGBA')
        # Chrome 在 Windows 上可能把窗口宽度钳到 500：只裁左上角 canvas 区域
        if im.size != (w * K, h * K):
            im = im.crop((0, 0, w * K, h * K))
        out = os.path.join(OUT, aid + '.png')
        im.save(out, optimize=True)
        sz = os.path.getsize(out)
        lo, hi = im.getchannel('A').getextrema()
        report.append((aid, im.size, sz, lo, hi))
finally:
    shutil.rmtree(profile, ignore_errors=True)

print('%-26s %-12s %8s  %s' % ('asset', 'size', 'bytes', 'alpha-range'))
for r in report:
    print('%-26s %-12s %8d  %d..%d' % (r[0], '%dx%d' % r[1], r[2], r[3], r[4]))
print('total bytes:', sum(r[2] for r in report))
