'use client';
/* 돌 일곱 — 스크롤 모션 (오너 2026-11-10 *"스크롤 모션으로 가"* · 이슈 #55 · 플러그인 repo WEBSITE_RENEWAL_PLAN §17.5 · §17.10).
   자리 = 무료 콜아웃 판의 아랫단 — §17.10 *"3층 패럴랙스 블록 · `/` 콜아웃 뒤 · 돌 콜라주"*(오너 2026-10-26 *"이대로"*).
   재료 = 돌 7장 통짜 그대로(부위 분리 없음 — Rive 관절 리깅은 보류). 움직임 = 레퍼런스(mindmarket) 두 가지:
     · 시차 `data-scroll-speed` — translateY = (1 − 2p) × 속도 × 화면 높이(Locomotive 공식, 인벤토리 §0)
     · 진행도 변환(종이비행기) — 이동 x0→x1 · 회전 r0→r1 이 자기 진행도에 선형(인벤토리 §2.4d)
   + 글리프 빛 펄스 = 미리 구운 빛 층(`stone-N-glow.webp`, `tools/stoneGlow.py`)의 opacity — 하우스 6fps 계단으로 왼쪽부터 차례로 켜진다.
   값(자리·크기·속도·회전·순서)은 전부 Stones.css 가 쥔다 — 여기선 진행도 `--p` 와 화면 안 여부(`.live`)만 민다.
   🔴 1000px 미만 · 줄인 모션 = 스크롤 이동 없음(레퍼런스와 표지 P1 과 같은 규칙) — 돌은 `--p:.5`(가운데 구도)에 선다. 줄인 모션은 빛도 안 깜빡인다. */
import { useEffect, useRef } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useScrub } from '@/components/site4/motion';
import { asset } from '@/lib/asset';
import './Stones.css';

/* 왼쪽 → 오른쪽 자리 순서(빛도 이 순서로 지나간다). 층 = f 앞 · m 가운데 · b 뒤. */
const STONES = [
  { n: 7, layer: 'f' },
  { n: 3, layer: 'b' },
  { n: 4, layer: 'm' },
  { n: 1, layer: 'm' },
  { n: 6, layer: 'b' },
  { n: 5, layer: 'm' },
  { n: 2, layer: 'f' },
] as const;

export default function Stones() {
  const ref = useRef<HTMLDivElement>(null);
  /* 진행도 0 = 판 윗변이 화면 바닥에 닿을 때 · 1 = 판 바닥이 화면 위를 지날 때(레퍼런스 시차와 같은 구간) */
  useScrub(ref, 'top bottom', 'bottom top');
  /* 화면 밖이면 빛을 멈춘다(레퍼런스 물결 밑줄과 같은 규칙 — 안 보이는 애니메이션이 프레임을 잡지 않게) */
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const st = ScrollTrigger.create({ trigger: el, start: 'top bottom', end: 'bottom top', toggleClass: 'live' });
    return () => st.kill();
  }, []);
  return (
    <div className="v5-stones" ref={ref} aria-hidden="true">
      {STONES.map((s, i) => (
        <span className={`st s${i + 1} ${s.layer}`} key={s.n}>
          <img src={asset(`/riso/stones/stone-${s.n}.webp`)} alt="" width={720} height={704} loading="lazy" decoding="async" draggable={false} />
          <img className="glow" src={asset(`/riso/stones/stone-${s.n}-glow.webp`)} alt="" width={720} height={704} loading="lazy" decoding="async" draggable={false} />
        </span>
      ))}
    </div>
  );
}
