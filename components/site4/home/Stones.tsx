'use client';
/* 돌 일곱 — 스크롤 모션 프로토 (오너 2026-11-10 *"스크롤 모션으로 가"* · 이슈 #55 · 플러그인 repo WEBSITE_RENEWAL_PLAN §17.5 · §17.10).
   🔴 §17.10 원문(오너 2026-10-26 *"이대로"*) = *"3층 패럴랙스 블록 — 속도 −0.1 / −0.1 / −0.05 · `/` (콜아웃 뒤) · 돌 3장 콜라주"*.
      여기 구현은 다르다: 돌 7장(11-10 *"돌 7장은 통짜 그대로"*) · 속도 +.20 / +.11 / +.04(방향 반대 · 최대 2배) · 별도 블록이 아니라 콜아웃 판 안 아랫단.
      두 판정의 관계는 오너가 정한다(검토 자료에 같이 올렸다).
   재료 = 돌 7장 통짜 그대로(부위 분리 없음 — Rive 관절 리깅은 보류). 움직임 = 레퍼런스(mindmarket) 두 가지:
     · 시차 `data-scroll-speed` — 속도 × 진행도 차 × 화면 높이(Locomotive 공식, 인벤토리 §0). 영점만 옮겼다(아래 `--p0`)
     · 진행도 변환(종이비행기) — 이동 x0→x1 · 회전 r0→r1 이 자기 진행도에 선형(인벤토리 §2.4d)
   + 글리프 빛 펄스 = 미리 구운 빛 층(`stone-N-glow.webp`, `tools/stoneGlow.py`)의 opacity — 하우스 6fps 계단으로 왼쪽부터 차례로 켜진다.
   값(자리·크기·속도·회전·순서)은 전부 Stones.css 가 쥔다 — 여기선 `--p`(진행도) · `--p0`(영점) · 화면 안 여부(`.live`)만 민다.
   🔴 스크롤 이동은 `MOVES` 일 때만 — 1000px 미만 · 터치(레퍼런스도 터치에선 끈다) · 줄인 모션이면 두 변수를 아예 안 쓰고
      돌은 CSS 기본값(`--p` = `--p0` = .5) 구도에 선다. 줄인 모션은 빛도 안 깜빡인다. */
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { asset } from '@/lib/asset';
import './Stones.css';

gsap.registerPlugin(ScrollTrigger);

/* Stones.css 의 `will-change` 미디어 쿼리와 같은 조건 */
const MOVES = '(min-width:1000px) and (prefers-reduced-motion:no-preference) and (hover:hover) and (pointer:fine)';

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
  /* `--p` 0 = 상자 윗변이 화면 바닥에 닿을 때 · 1 = 상자 밑변이 화면 위를 지날 때.
     `--p0` = 상자 밑변(바로 아래가 다음 판 윗변)이 화면 바닥에 닿는 진행도. 돌은 거기서 제자리(세로 이동 0)이고 그 뒤로는 위로만 간다
     → 다음 판 윗변이 화면에 있는 동안 돌이 그 밑으로 안 들어간다(화면 크기와 무관). 창이 `MOVES` 경계를 넘으면 트리거를 걸고 걷는다.
     🔴 `gsap.matchMedia` 를 쓰지 마라 — 경계를 넘을 때 ScrollTrigger 전부를 되돌렸다 다시 재서, 마우스 화면에서 창을 1000px 위로 넓히면
     스크롤이 맨 위로 튀었다(실측 2026-12-05). */
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mq = matchMedia(MOVES);
    const put = (name: string, v: number) => el.style.setProperty(name, v.toFixed(4));
    const measure = (s: ScrollTrigger) => { put('--p0', el.offsetHeight / (s.end - s.start)); put('--p', s.progress); };
    let st: ScrollTrigger | undefined;
    const stop = () => { st?.kill(); st = undefined; el.style.removeProperty('--p'); el.style.removeProperty('--p0'); };
    const sync = () => {
      stop();
      if (!mq.matches) return;
      st = ScrollTrigger.create({ trigger: el, start: 'top bottom', end: 'bottom top', onUpdate: (s) => put('--p', s.progress), onRefresh: measure });
      measure(st);
    };
    sync();
    mq.addEventListener('change', sync);
    return () => { mq.removeEventListener('change', sync); stop(); };
  }, []);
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
