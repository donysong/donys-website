/* 영상 자리에는 종이 결을 안 얹는다 (팀 피드백 2026-12-26 *"영상 위에 텍스처가 또 얹어 보인다"*).
   종이 결(`.grain` 두 장)은 화면 맨 위에 고정돼 있어서 z-index 로는 영상을 그 위로 못 올린다(판마다 쌓임 맥락이 있다).
   그래서 화면에 보이는 영상 칸만큼 결에 구멍을 낸다(`clip-path`, evenodd). 영상이 안 보이면 구멍도 없다.
   패널 화면 녹화(`.pclip`)와 툴 카드 그림은 대상이 아니다 — 거기엔 결이 구워져 있지 않다. */
const MEDIA = '.p3 :is(.tclip-f, .bfilm)';

export function grainHoles() {
  const grains = document.querySelectorAll<HTMLElement>('.p3 .grain');
  const media = [...document.querySelectorAll<HTMLElement>(MEDIA)];
  if (!grains.length || !media.length) return () => {};
  let raf = 0, last = '';
  const cut = () => {
    raf = 0;
    const w = document.documentElement.clientWidth, h = innerHeight;
    let holes = '';
    for (const m of media) {
      const r = m.getBoundingClientRect();
      if (r.bottom <= 0 || r.top >= h || r.right <= 0 || r.left >= w || !r.width) continue;
      holes += `M${r.left.toFixed(1)} ${r.top.toFixed(1)}h${r.width.toFixed(1)}v${r.height.toFixed(1)}h${(-r.width).toFixed(1)}z`;
    }
    const clip = holes ? `path(evenodd,"M-9 -9H${w + 99}V${h + 199}H-9z${holes}")` : '';
    if (clip === last) return;
    last = clip;
    grains.forEach((g) => { g.style.clipPath = clip; });
  };
  const ask = () => { if (!raf) raf = requestAnimationFrame(cut); };
  /* capture — 폰에서 영상 줄(`.tclips`)을 옆으로 넘기는 스크롤도 잡는다 */
  document.addEventListener('scroll', ask, { passive: true, capture: true });
  const ro = new ResizeObserver(ask);
  ro.observe(document.body);
  addEventListener('resize', ask);
  cut();
  return () => {
    cancelAnimationFrame(raf); ro.disconnect(); removeEventListener('resize', ask);
    document.removeEventListener('scroll', ask, { capture: true });
    grains.forEach((g) => { g.style.clipPath = ''; });
  };
}
