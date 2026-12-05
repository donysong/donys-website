'use client';
/* 02 What it is — myth line, then the plain line that pays it back (v5 `/ae` 02 `.posi`), then three cells (`.howto`, the
   Docs vocabulary): silence cuts free · not a subscription · originals stay (positioning, owner 2026-12-05: the free silence cut is the way in).
   Every `{names}` slot is filled from claimable features only (`lib/pr.ts`) — the source says "rewrite it from the features that are on".
     pr.posi.plain   the toolbox's jobs still done by hand (Unnest · project collect · FX Search · Face Track · take candidates) — `pr.f.<id>.ex`
     pr.diff2.free   the other free tools                                   — `pr.f.<id>.name`, line drops when none
     pr.safe.li1     work done on a copy / a new sequence / new tracks (silence cuts · captions · speed ramps · noise removal · skin smoothing · Unnest) — `pr.f.<id>.ex`
     pr.safe.li2     tools on the selected clips with plugin undo (Offset · Anchor point · Wiggle · Ease curve; Face Track is written out in the
                     string, because only its zoom and following text or stickers change the picked clips: 9:16 and the mosaic go to a new sequence / new tracks)
     pr.safe.fx      FX Search: adds effects or presets, plugin undo takes off only what it added (PRD §14 2026-11-19) — only while `fxconsole` is on */
import { Html, useT } from '@/components/site3p/lang';
import type { PrFeature } from '@/lib/product';
import { prClaimable } from '@/lib/pr';
import Head from './Head';
import { joinNames } from './state';

const CHORES: PrFeature[] = ['unnest', 'collect', 'fxconsole', 'facetrack', 'autocut.ngTakes'];
const FREE_TOOLS: PrFeature[] = ['offset', 'anchor', 'bins', 'watchfolder', 'assets'];
const ON_COPY: PrFeature[] = ['autocut.basic', 'captions.longform', 'speedramp', 'denoise', 'beauty', 'unnest'];
const DIRECT: PrFeature[] = ['offset', 'anchor', 'wiggle', 'easecurve'];

export default function Posi() {
  const { t, lang } = useT();
  const names = (ids: PrFeature[], part: 'ex' | 'name') => joinNames(lang, ids.filter(prClaimable).map((id) => t(`pr.f.${id}.${part}`)));
  const fill = (k: string, s: string) => t(k).split('{names}').join(s);
  const chores = names(CHORES, 'ex');
  const tools = names(FREE_TOOLS, 'name');
  const onCopy = names(ON_COPY, 'ex');
  const direct = names(DIRECT, 'name');
  return (
    <section id="posi" className="onnote" data-plate="02" data-name="pr.plate.posi">
      <div className="sec tight">
        <Head no="02" stone={5} k="pr.plate.posi" />
        <div className="posi">
          <Html k="pr.posi.myth" as="p" className="myth" />
          <div>
            <p className="plain" dangerouslySetInnerHTML={{ __html: fill('pr.posi.plain', chores) }} />
            <Html k="pr.posi.plain2" as="p" className="plain" style={{ marginTop: 16, opacity: 0.82 }} />
          </div>
        </div>

        <div className="howto pr-diff">
          {prClaimable('autocut.basic') ? (
            <div>
              <h3>{t('pr.diff2.h')}</h3>
              <Html k="pr.diff2.p" as="p" />
              {tools ? <p className="pr-more">{fill('pr.diff2.free', tools)}</p> : null}
            </div>
          ) : null}
          <div>
            <h3>{t('pr.diff1.h')}</h3>
            <Html k="pr.diff1.p" as="p" />
          </div>
          <div>
            <h3>{t('pr.safe.h')}</h3>
            <Html k="pr.safe.p" as="p" />
            <ul>
              {onCopy ? <li dangerouslySetInnerHTML={{ __html: fill('pr.safe.li1', onCopy) }} /> : null}
              {direct ? <li dangerouslySetInnerHTML={{ __html: fill('pr.safe.li2', direct) }} /> : null}
              {prClaimable('fxconsole') ? <li>{t('pr.safe.fx')}</li> : null}
              <li>{t('pr.safe.li3')}</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
