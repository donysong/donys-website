/* 줄기 가장자리 = 툴박스 **Edge Boil** 과 같은 모양(팀 피드백 2026-12-26 *"빨간 라인은 edge boil 효과 먹이면 좋을 것 같아"*).
   툴은 가장자리를 거칠게 깎고(Roughen Edges) 잘게 흔든 뒤(Turbulent Displace) 씨앗을 초당 4번 바꾼다. 여기선 같은 일을 좌표로 한다 —
   띠의 양쪽 가장자리를 씨앗마다 다른 노이즈로 밀어 둔 외곽선을 미리 만들어 놓고 초당 4번 갈아 끼운다.
   🔴 SVG 필터(feTurbulence)로 하지 마라 — 이 띠는 높이가 5000px 가 넘고, 사파리는 넓은 면의 필터를 거부한다(site CLAUDE.md). */
export const BOIL_FPS = 4;
const SEEDS = 6;
const STEP = 5;      // 가장자리 점 간격(px)

export type Boil = { at: (seed: number, p: number) => string };

/* 1차원 값 노이즈 −1..1 */
function noise(seed: number) {
  const h = (i: number) => { const s = Math.sin(i * 127.1 + seed * 311.7) * 43758.5453; return (s - Math.floor(s)) * 2 - 1; };
  return (x: number) => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return h(i) * (1 - u) + h(i + 1) * u; };
}

export function makeBoil(d: string, sw: number): Boil {
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('d', d);
  const len = path.getTotalLength(), n = Math.max(2, Math.round(len / STEP));
  const pts = Array.from({ length: n + 1 }, (_, i) => path.getPointAtLength((len * i) / n));
  const nor = pts.map((_, i) => {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n, i + 1)], l = Math.hypot(b.x - a.x, b.y - a.y) || 1;
    return { x: -(b.y - a.y) / l, y: (b.x - a.x) / l };
  });
  const r = sw / 2;
  const seeds = Array.from({ length: SEEDS }, (_, s) => {
    const big = noise(s * 7 + 1), mid = noise(s * 7 + 2), fine = noise(s * 7 + 3);
    /* q = 가장자리를 따라간 거리(px). 굵은 물결 + 뜯긴 결 + 잔결 */
    const rough = (q: number) => r + big(q / 46) * 4.5 + mid(q / 17) * 3.5 + fine(q / 6) * 1.6;
    const side = (sign: 1 | -1, off: number) => pts.map((p, i) => {
      const k = rough(i * STEP + off) * sign;
      return `${(p.x + nor[i].x * k).toFixed(1)} ${(p.y + nor[i].y * k).toFixed(1)}`;
    });
    /* 둥근 끝 — 진행 방향(dir=1 앞 · −1 뒤)으로 반원 */
    const cap = (i: number, dir: 1 | -1) => {
      const m = Math.round((Math.PI * r) / STEP), nx = nor[i].x * dir, ny = nor[i].y * dir, tx = ny, ty = -nx, out: string[] = [];
      for (let j = 1; j < m; j++) {
        const a = (Math.PI * j) / m, k = rough(j * STEP + 9000 + (dir > 0 ? 0 : 5000)), c = Math.cos(a) * k, q = Math.sin(a) * k;
        out.push(`${(pts[i].x + nx * c + tx * q).toFixed(1)} ${(pts[i].y + ny * c + ty * q).toFixed(1)}`);
      }
      return out;
    };
    return { left: side(1, 0), right: side(-1, 40000), cap };
  });
  return {
    at(seed, p) {
      const i = Math.round(Math.min(1, Math.max(0, p)) * n), s = seeds[seed % SEEDS];
      if (i < 1) return '';
      return `M${[...s.left.slice(0, i + 1), ...s.cap(i, 1), ...s.right.slice(0, i + 1).reverse(), ...s.cap(0, -1)].join('L')}Z`;
    },
  };
}
