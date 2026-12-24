'use client';
/* 제품 히어로 — 워드마크 → 약속문 → 호스트·버전 → 툴 영상 3편 + 양옆 원 2개.
   빨간 원 = **무료로 받기** → 이메일 폼(`#free`) · 오른쪽 원 = Pro 결제(오너 2026-12-23 D2 — 첫 버튼은 무료). 이미 산 사람은 그 밑 링크로 Docs 설치 안내에 간다.
   가운데 = 팀이 만든 툴 영상(오너 2026-12-24). 무료 툴이 맨 앞이다 — 빨간 원과 같은 말을 해야 한다. 브랜드 영상(`home/Film.tsx`)은 홈 01 판과 이 페이지 02 판에 있다.
   🔴 약속문은 락업 **아래**다(2026-09-26). */
import { useT } from '@/components/site3p/lang';
import { Plate3 } from '@/components/site3p/Plate3';
import { useHref } from '@/components/site4/Shell';
import { CHECKOUT_URL, PRICE } from '@/lib/product';
import ToolClip from './ToolClip';

export default function Hero() {
  const { t } = useT();
  const href = useHref();
  return (
    <header className="phero">
      <h1 className="disp" lang="en">
        <span className="brandpart">{t('s.brand')}</span>
        <Plate3 k="ae.hero.plugin" />
      </h1>
      {/* 약속문 두 줄 = 두 문장(2026-10-26 오너 *"아이디어에 집중하고 반복 작업은 플러그인에 맡겨라"*). 줄은 마침표에서만 끊는다 */}
      <p className="promise">{t('ae.hero.promise').split('|').map((s, i) => <span className="promise-l" key={i}>{s}</span>)}</p>
      <p className="lab lc" style={{ color: 'var(--muted)' }}>{t('ae.hero.sub')}</p>

      <div className="pstage">
        <div className="side">
          <a className="circ fill" href="#free" data-cur>
            <span><b>{t('s.free')}</b><small>{t('ae.hero.free.note')}</small></span>
          </a>
          <a className="undercirc" href="#specs" data-cur>{t('ae.hero.specs')}</a>
        </div>

        <div className="demo tclips">
          <ToolClip id="sequence-layers" />
          <ToolClip id="depth-wash" />
          <ToolClip id="pattern-lab" />
        </div>

        <div className="side">
          <a className="circ line" href={CHECKOUT_URL} data-cur>
            <span><b>Pro {PRICE}</b><small>{t('ae.hero.buy.note')}</small></span>
          </a>
          <a className="undercirc" href={href('/ae/docs#install')} data-cur>{t('ae.hero.install')}</a>
        </div>
      </div>
      <p className="ph-pc">{t('ae.hero.pc')}</p>

      {/* 도장 4개(일회 구매 · 컴퓨터 2대 · 14일 환불 · Chat 구독) — 오너 2026-10-26 *"이건 지우자"*. 같은 말은 가격 판과 FAQ 가 한다. */}
    </header>
  );
}
