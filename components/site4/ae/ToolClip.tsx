'use client';
/* 툴 영상 — 팀이 만든 세로 영상 6편(2026-12-24 · 원본 2160×3840)을 한 바퀴만 잘라 720×1280 으로 줄인 것. 첫 화면 3편 + 01 판 3편, 한 편은 한 번만 쓴다.
   🔴 툴마다 `무료`/`Pro` 를 붙인다 — 첫 화면의 버튼이 "무료로 받기" 라서, 딱지가 없으면 Pro 툴도 무료로 읽힌다. 등급은 `PRO_TOOLS` 가 정한다(손으로 안 쓴다).
   재생 = 화면에 들어올 때만(`PanelClip` 과 같은 계약) · 모션 줄이기 = 첫 프레임 그림만. */
import { useEffect, useRef, useState } from 'react';
import { useT } from '@/components/site3p/lang';
import { asset } from '@/lib/asset';
import { PRO_TOOLS } from '@/lib/proTools';
import './ToolClip.css';

export const TOOL_CLIPS = {
  'sequence-layers': { tool: 'sequenceLayers', name: 'Sequence Layers' },
  'fit-precomps': { tool: 'fitChildComps', name: 'Fit Precomps' },
  'start-marker': { tool: 'startMarker', name: 'Start Marker' },
  'depth-wash': { tool: 'depthPass', name: 'Depth Pass' },
  'depth-focus': { tool: 'depthPass', name: 'Depth Pass' },
  'pattern-lab': { tool: 'patternLab', name: 'Pattern Lab' },
} as const;
export type ToolClipId = keyof typeof TOOL_CLIPS;

/** 🔴 영상 자리 = R2. repo 가 공개라 영상을 커밋하지 않는다(`deployCheck [clips]`). 영상을 바꾸면 새 폴더 이름으로 올린다 — 같은 이름은 1년 캐시된다. */
const CLIP_SRC = 'https://dl.younameit.works/site/tool-clips-2026-12';

export default function ToolClip({ id, text }: { id: ToolClipId; text?: string }) {
  const { t } = useT();
  const { tool, name } = TOOL_CLIPS[id];
  const pro = PRO_TOOLS.some((p) => p.id === tool);
  const [motion, setMotion] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);
  const poster = asset(`/riso/tool-clips/${id}.webp`);
  const label = t(`ae.clip.${id}`);

  useEffect(() => { setMotion(!matchMedia('(prefers-reduced-motion: reduce)').matches); }, []);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => { /* 자동재생이 막히면 포스터가 남는다 */ }); else v.pause();
    }, { threshold: 0.15 });
    io.observe(v);
    return () => { io.disconnect(); v.pause(); };
  }, [motion]);

  return (
    <figure className="tclip">
      <div className="tclip-f">
        {motion
          ? <video ref={ref} src={`${CLIP_SRC}/${id}.mp4`} poster={poster} muted loop playsInline preload="none" role="img" aria-label={label} />
          : <img src={poster} alt={label} width={720} height={1280} decoding="async" />}
      </div>
      <figcaption>
        <span className="tclip-n"><b lang="en">{name}</b><i className={pro ? 'pro' : undefined}>{t(pro ? 'ae.price.pro.l' : 'ae.price.free.l')}</i></span>
        {text ? <span className="tclip-t">{text}</span> : null}
      </figcaption>
    </figure>
  );
}
