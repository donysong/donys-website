'use client';
/* 01 결과 — 툴을 누르면 무엇이 되는지 영상으로 보인다. 2026-12-24 오너: 팀 영상으로 만든다.
   6편 = 두 줄(2026-12-26 — 첫 화면에 있던 3편이 내려왔다). 무료 툴이 맨 앞이고, 파란 화면 편과 실사 편을 번갈아 놓는다.
   구 `Who`(직군 카드 4장)는 뺐다 — `/ae` 의 타깃은 모션 디자이너 한 명이다(오너 2026-12-23 D1).
   판 머리(번호 · 제목)도 없다 — 영상이 바로 나오는데 "영상으로 먼저 보세요"는 군말이다(오너 2026-12-26). 이름은 `aria-label` 로만 남긴다. */
import { useT } from '@/components/site3p/lang';
import ToolClip, { type ToolClipId } from './ToolClip';

const CLIPS: ToolClipId[] = ['sequence-layers', 'depth-focus', 'fit-precomps', 'depth-wash', 'start-marker', 'pattern-lab'];

export default function Show() {
  const { t } = useT();
  return (
    <section id="show" data-plate="01" data-name="ae.plate.show" aria-label={t('ae.plate.show')}>
      <div className="sec tight">
        <div className="tclips">
          {CLIPS.map((id) => <ToolClip id={id} text={t(`ae.show.${id}`)} key={id} />)}
        </div>
      </div>
    </section>
  );
}
