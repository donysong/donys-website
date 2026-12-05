#!/usr/bin/env python3
"""돌 글리프 빛 레이어 굽기 — `public/riso/stones/stone-N-glow.webp` (2026-12-05, 이슈 #55).

오너 판정 2026-11-10 *"스크롤 모션으로 가"* — 돌 7장은 통짜 그대로 GSAP 스크롤 모션(이동·회전·시차 · **글리프 빛 펄스**).
돌 그림은 한 장(래스터)이라 글리프만 따로 밝힐 층이 없다 → 원본 돌에서 글리프를 뽑아 **빛만 있는 한 장**을 굽는다.
같은 720×704 상자라 돌 위에 그대로 겹치고, 화면은 이 층의 opacity 만 움직인다(합성 단계 — 필터·블렌드 0).

단계:
  1. 글리프 마스크 — 흰 글리프(3~7) = 밝기 > 140(몸통 90퍼센타일 ≈ 83) · 파란 글리프(1·2) = 파랑 > 150 이고 파랑 − 빨강 > 60.
  2. 열림(5) → 닫힘(5) — 몸통의 밝은 알갱이 점을 지우고 글리프 안 알갱이 구멍을 메운다.
  3. 심 = 마스크 가우시안 1.2 · 번짐 = 가우시안 26 × 2.6(최대 .85) · 넓은 빛 = 가우시안 70 × 1.6 × .45 · 둘의 최대 → 돌 알파를 9px 깎은 안쪽에서만(빛이 종이로 새지 않게).
  4. 색 — 흰 글리프는 크림 쪽 흰빛 `(255,252,240)` · 파란 글리프는 브랜드 파랑을 밝힌 `(150,228,255)`. webp q80.

돌 원본이 바뀌면 다시 굽는다:  python tools/stoneGlow.py public/riso/stones   (pillow · numpy)
"""
import sys
import numpy as np
from PIL import Image, ImageFilter

WHITE = (255, 252, 240)
BLUE = (150, 228, 255)


def glow(path: str, blue: bool) -> Image.Image:
    im = Image.open(path).convert('RGBA')
    a = np.asarray(im).astype(np.float32)
    r, g, b, al = a[..., 0], a[..., 1], a[..., 2], a[..., 3]
    if blue:
        m = (b > 150) & (b > r + 60)
    else:
        m = r * .299 + g * .587 + b * .114 > 140
    m &= al > 250
    mask = Image.fromarray((m * 255).astype(np.uint8))
    mask = mask.filter(ImageFilter.MinFilter(5)).filter(ImageFilter.MaxFilter(5))
    mask = mask.filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.MinFilter(5))
    core = np.asarray(mask.filter(ImageFilter.GaussianBlur(1.2))).astype(np.float32) / 255
    halo = np.clip(np.asarray(mask.filter(ImageFilter.GaussianBlur(26))).astype(np.float32) / 255 * 2.6, 0, 1) * .85
    bloom = np.asarray(mask.filter(ImageFilter.GaussianBlur(70))).astype(np.float32) / 255 * 1.6 * .45
    inside = np.asarray(Image.fromarray(al.astype(np.uint8)).filter(ImageFilter.MinFilter(9))).astype(np.float32) / 255
    out = np.zeros_like(a)
    out[..., :3] = BLUE if blue else WHITE
    out[..., 3] = np.clip(np.maximum(np.maximum(core, halo), bloom), 0, 1) * inside * 255
    o = Image.fromarray(out.astype(np.uint8), 'RGBA')
    # 자체 점검 — 글리프가 돌 가운데 한 덩어리로 잡혔는지(알갱이가 섞이면 마스크 상자가 돌 전체로 번진다)
    x0, y0, x1, y1 = mask.getbbox()
    assert m.sum() > 5000 and x0 > 200 and x1 < 600 and y0 > 120 and y1 < 600, (path, m.sum(), (x0, y0, x1, y1))
    return o


if __name__ == '__main__':
    d = sys.argv[1] if len(sys.argv) > 1 else 'public/riso/stones'
    for i in range(1, 8):
        glow(f'{d}/stone-{i}.webp', i in (1, 2)).save(f'{d}/stone-{i}-glow.webp', 'WEBP', quality=80, method=6)
        print(f'stone-{i}-glow.webp')
