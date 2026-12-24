'use client';
/* 01 결과 — 툴을 누르면 무엇이 되는지 영상으로 보인다. 2026-12-24 오너: 팀 영상으로 만든다.
   구 `Who`(직군 카드 4장)는 뺐다 — `/ae` 의 타깃은 모션 디자이너 한 명이다(오너 2026-12-23 D1). */
import { useT } from '@/components/site3p/lang';
import { Plate3 } from '@/components/site3p/Plate3';
import { asset } from '@/lib/asset';
import ToolClip, { type ToolClipId } from './ToolClip';

const CLIPS: ToolClipId[] = ['fit-precomps', 'depth-focus', 'start-marker'];

export default function Show() {
  const { t } = useT();
  return (
    <section id="show" data-plate="01" data-name="ae.plate.show">
      <div className="sec tight">
        <div className="sec-head">
          <div className="no"><img src={asset('/riso/stones/stone-2.webp')} alt="" /> <span className="lab">01</span></div>
          <h2 className="disp"><Plate3 k="ae.show.h" boil={false} /></h2>
        </div>
        <div className="tclips big">
          {CLIPS.map((id) => <ToolClip id={id} text={t(`ae.show.${id}`)} key={id} />)}
        </div>
      </div>
    </section>
  );
}
