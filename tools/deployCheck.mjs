#!/usr/bin/env node
/* 배포 게이트 — `npm run build` 가 구운 `out/` 을 **기계로** 검사한다.
   손으로 훑는 검수를 대체하려고 만든 게 아니라, **같은 결함이 두 번 나가는 걸** 막으려고 만들었다.
   여기 있는 검사는 전부 실제로 한 번씩 났던 것이다:

     [checkout] 프로토가 모든 CTA 를 `#price` 로 보냈고 가격 섹션엔 버튼이 0이었다 → 팔 수 없는 페이지
     [legal]    약관·개인정보·환불이 href 없는 텍스트였다 → 결제 페이지가 약관 없이 나갈 뻔했다
     [update]   패널 `version.json` 이 가리키는 계약 경로인데 링크가 안 걸려 있었다
     [proto]    "프로토타입 — 확정본 아님" 배지가 세 장 전부에 남아 있었다
     [numbers]  사이트가 없는 프리셋 112개를 두 달간 광고했고 `42 scripts` 가 아직 promo-assets 에 산다
     [banned]   오너가 폐기한 메시지("브리프 하나로 완성 영상")가 카피로 되살아나는 것
     [i18n]     국문이 클라이언트 스왑이라 주소도 색인도 없었다
     [assets]   시트를 안 옮겨서 판이 비어 보였다
     [share]    하위 경로가 레이아웃의 og:url(루트)을 물려받아 공유하면 루트 카드가 떴고, `/ae` 는 og:image 가 없었다
     [404]      모르는 주소가 Next 기본 흰 화면(`lang` 없음·링크 0)이었다
     [biz]      사업자 등록(2026-09-22) 뒤에도 전자상거래법 §10·§13 필수 표시(대표·사업자번호·신고번호·전화…)가 0 이었다
     [third-party] 폰트를 Google·jsDelivr 에서 받아 방문자 IP 가 두 회사로 갔다(자체 호스팅 2026-09-30)
     [usage]    사용법을 개발 우회(`DOCS_PLUGIN_REF`)로 읽은 채 배포하면 안 나간 문서가 출고본 Docs 에 실린다
     [film]     브랜드 영상(14MB)이 공개 repo 의 public/ 에 커밋될 뻔했다(2026-10-05) — 영상은 R2, 히어로 <source> 는 dl.younameit.works
     [anchors]  앵커 링크(`#tool-<id>` · `/ae/docs#install` …)가 가리키는 id 가 구운 페이지에 없다 — 툴 개명·이사가 외부 링크만 죽이는 게 아니라 내부 링크도 죽인다
     [pr]       PR 플러그인 면(`/pr`)은 결제 링크·기능 동결·PR 법 조항·제3자 고지가 갖춰지기 전엔 팔 수 없다 — 자리표시자 그대로 나가는 걸 막는다(2026-10-10)
     [assethost] 프로덕션 빌드에서 `public/` 그림·영상이 `younameit.works`(한국에서 LAX 경유, 요청마다 1~2초) 로 되돌아가 있었다 → 상대 경로가 남았나, 릴리스가 buildProd 의 `out/` 인가
     [pr-update] 패널 `version.json` 의 `url`(`/pr/update`)이 출시 당일 404 였다(2026-11-16) — 두 언어가 구워졌고 · 정규 주소가 계약 주소이고 · 현재 버전 내려받기 링크와 SHA-256 이 있는지

     [analytics] 분석(GTM·GA4·Meta)을 방침 고지 7일 전에 켜거나, 방침이 "쿠키 없음"이라 말하는데 켜거나, 동의 전에 Google 로 요청이 나가는 것 · 결제 뒤 면(/thanks)이 색인에 들어가는 것
     [policy]   방침·약관 개정은 시행 7일 전부터 알려야 한다(방침 제16조 · 약관 제4조) — 새 방침이 현재 판인 빌드가 시행일 전에 나가거나(이메일 폼이 시행 전 개인정보를 받는다), 고지 띠가 죽은 채 남는 것.
                PR Plugin 개정(약관·방침·환불, `lib/policy.ts` PR_*)은 10-24 고지 계획이 통째로 빠졌다가 2026-11-07 고지로 다시 잡혔다 — 시행일·게시일·띠·예정본 짝을 기계로 본다

   실행: node tools/deployCheck.mjs              (빌드 뒤에 돌린다)
         node tools/deployCheck.mjs --release    (`npm run deploy` 가 쓴다 — 시행일 게이트 [policy] 가 경고가 아니라 실패가 된다)
   종료코드 0 = 통과 · 1 = 실패. 실패는 "배포하지 마라" 다. */
import fs from 'node:fs';
import path from 'node:path';
import { usageSrcVerdict } from './usageMd.mjs';

const OUT = path.join(process.cwd(), 'out');
const fail = [];
const warn = [];
const ok = [];

if (!fs.existsSync(OUT)) {
  console.error('out/ 이 없다 — `npm run build` 를 먼저 돌려라.');
  process.exit(1);
}

/* ── 페이지 수집 ────────────────────────────────────────────────── */
const pages = [];
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name.endsWith('.html')) pages.push(p);
  }
})(OUT);

const rel = (p) => '/' + path.relative(OUT, p).replace(/\\/g, '/');
const read = (p) => fs.readFileSync(p, 'utf8');
const text = (html) =>
  html
    .replace(/<script[\s\S]*?<\/script>/g, ' ')
    .replace(/<style[\s\S]*?<\/style>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ');

const REQUIRED = ['/index.html', '/ae.html', '/ae/docs.html'];
const missing = REQUIRED.filter((r) => !pages.some((p) => rel(p) === r));
if (missing.length) fail.push(`[routes] 빠진 페이지: ${missing.join(' · ')}`);
else ok.push(`[routes] ${REQUIRED.join(' · ')} 존재`);

/* 국문 정적 경로 — 없으면 국문은 주소도 색인도 없다 */
const KO = ['/ko.html', '/ko/ae.html', '/ko/ae/docs.html'];
/* PR 플러그인 제3자 라이선스 고지(PRD §8) — `PR_LEGAL.notices`. 플러그인의 THIRD-PARTY-NOTICES.md 사본을 그대로 싣는 읽는 면이라 같은 셸 푸터를 쓴다.
   본문 검사는 아래 `[pr]`(링크 · 라이선스 원문 보존). 사본·재복사 규칙 = `lib/notices.ts`. */
const NOTICES_PAGES = ['/pr/notices.html', '/ko/pr/notices.html'];
/* PR 플러그인 업데이트 면 — 패널 version.json 의 `url` 이 가리키는 계약 경로(2026-11-16). 셸 푸터를 쓰는 읽는 면이라 법·사업자·공유 검사를 같이 탄다. 고유 검사는 아래 `[pr-update]`. */
const PR_UPDATE_PAGES = ['/pr/update.html', '/ko/pr/update.html'];
/* 셸 푸터를 쓰는 나머지 면 — 2026-09-26 전엔 구 `Navbar`/`Footer` 였고 `Buy` 가 없는 앵커(`/#pricing`)로 갔다.
   같은 법·지원 검사를 태워서 구 크롬이 되살아나면 여기서 잡는다. */
const READING = ['/update.html', '/ko/update.html', '/terms.html', '/privacy.html', '/refund.html',
  '/ko/terms.html', '/ko/privacy.html', '/ko/refund.html', '/newsletter.html', '/ko/newsletter.html', '/download.html', '/ko/download.html',
  '/thanks.html', '/ko/thanks.html', ...NOTICES_PAGES, ...PR_UPDATE_PAGES];
/* PR 플러그인 판매 면(2026-10-10) — 셸 푸터를 쓰는 판매 면이라 법·사업자·공유 검사를 같이 탄다. 고유 검사는 아래 `[pr]`. */
const PR_PAGES = ['/pr.html', '/ko/pr.html'];
const prMissing = PR_PAGES.filter((r) => !pages.some((p) => rel(p) === r));
if (prMissing.length) fail.push(`[routes] 빠진 PR 페이지: ${prMissing.join(' · ')}`);
else ok.push(`[routes] ${PR_PAGES.join(' · ')} 존재`);
const koMissing = KO.filter((r) => !pages.some((p) => rel(p) === r));
if (koMissing.length) fail.push(`[i18n] 국문 정적 경로가 없다: ${koMissing.join(' · ')} — 클라이언트 토글만으로는 색인도 공유도 안 된다`);
else ok.push('[i18n] 국문 정적 경로 3장');

/* ── 페이지별 검사 ──────────────────────────────────────────────── */
const CHECKOUT = 'buy.polar.sh';
const BIZ_REG = read(path.join(process.cwd(), 'lib/product.ts')).match(/regNo:\s*'([^']+)'/)?.[1] || '(regNo 없음)';
/* 통신판매업 신고번호 — 비어 있으면 신고 면제 중(공정위 확인 링크를 걸지 않는다). */
const MAIL_ORDER = read(path.join(process.cwd(), 'lib/product.ts')).match(/mailOrderNo:\s*'([^']*)'/)?.[1] || '';
const BANNED = [
  ['브리프 하나로', '오너 2026-08-31 폐기'],
  ['완성 영상', '오너 2026-08-31 폐기'],
  ['AI-powered', '금지어'],
  ['autopilot', '금지어'],
  ['42 scripts', '실제 39 — 낡은 숫자'],
  ['112', '구 모션 프리셋 수(실제 26) — CSS 폭이 아니라 본문에 있으면 결함'],
  ['프로토타입', '프로토 배지'],
  ['확정본 아님', '프로토 배지'],
  ['Lorem', '자리표시자'],
  ['TODO', '자리표시자'],
];

/* Published license text the notices pages must carry verbatim: a GitHub user name with "112" in it and an author's
   address in the `ws` MIT copyright line. Only these exact strings, only on those two pages, are taken out before
   [banned] and [pii] read the page; any other "112" or Gmail there still fails (owner, 2026-11-08). */
const THIRD_PARTY_TEXT = ['muhwagwa0112', 'einaros@gmail.com', 'shiqi.yu@gmail.com'];
const scrubNotices = (r, s) => (NOTICES_PAGES.includes(r) ? THIRD_PARTY_TEXT.reduce((o, w) => o.split(w).join(''), s) : s);

for (const p of pages) {
  const r = rel(p);
  const html = read(p);
  const body = text(html);
  const isProduct = /^\/(ko\/)?ae(\.html|\/)/.test(r);
  const isSurface = REQUIRED.includes(r) || KO.includes(r) || READING.includes(r) || PR_PAGES.includes(r);
  const isKo = r === '/ko.html' || r.startsWith('/ko/');

  for (const [w, why] of BANNED) {
    if (scrubNotices(r, body).includes(w)) fail.push(`[banned] ${r} 에 "${w}" (${why})`);
  }

  if (isProduct) {
    if (!html.includes(CHECKOUT)) fail.push(`[checkout] ${r} 에 결제 링크(${CHECKOUT})가 없다 — 팔 수 없는 페이지다`);
    /* 가격 섹션 = 결제 버튼 **하나**, 그리고 그게 결제 링크다. 🔴 구 규칙은 "버튼 0 — 레일이 CTA 독점"(레퍼런스 원리 7)이었는데
       2026-09-30 오너가 *"buy it once 여기에 구매 버튼 하나 달아"* 로 뒤집었다. 대신 그 버튼이 보이는 동안 레일이 숨는다(Shell `BuyRail`)
       — 한 화면에 결제 CTA 하나는 그대로다.
       2026-10-15 Free · Pro 두 칸이 되면서 "링크 하나" 를 **"바깥 링크(https://…) 하나 = 결제"** 로 좁혔다: Free 칸의 무료 다운로드 폼이 약관·개인정보
       체크박스 링크(사이트 안)를 가진다. 그 둘 말고 사이트 안 링크가 늘어도 막는다 — 가격 판이 링크 장터가 되지 않게. */
    const price = html.match(/<section[^>]*id="price"[\s\S]*?<\/section>/);
    const links = price ? price[0].match(/<a\s[^>]*>/g) || [] : [];
    const outbound = links.filter((a) => /href="https?:/.test(a));
    if (price && (outbound.length !== 1 || !outbound[0].includes(CHECKOUT)))
      fail.push(`[price] ${r} 가격 섹션의 바깥 링크 ${outbound.length}개 — 결제 버튼 하나여야 한다`);
    const innerAllowed = [isKo ? '/ko/terms' : '/terms', isKo ? '/ko/privacy' : '/privacy'];
    const strayInner = links.filter((a) => !/href="https?:/.test(a)).map((a) => a.match(/href="([^"]*)"/)?.[1]).filter((h) => !innerAllowed.includes(h));
    if (price && strayInner.length) fail.push(`[price] ${r} 가격 섹션에 허용 밖의 사이트 안 링크 ${strayInner.join(' · ')} — 약관·개인정보만 허용`);
    /* 무료 다운로드 폼 — 가격 판의 Free 칸에 있어야 한다(없으면 무료 입구가 사라진 채 나간다). 필수 동의 체크박스 · 봇 덫 · 약관/개인정보 링크. */
    if (price && !(price[0].includes('data-free-form') && price[0].includes('id="free-email"') && price[0].includes('name="website"')))
      fail.push(`[free] ${r} 가격 판에 무료 다운로드 폼(data-free-form · #free-email · 봇 덫)이 없다`);
    else if (price) ok.push(`[free] ${r} 가격 판에 무료 다운로드 폼`);
    /* 필수 동의는 **둘**이다(이용약관 · 개인정보 수집·이용 — 2026-10-15). 하나로 합친 옛 폼이 되돌아오는 걸 막는다. */
    if (price && !(price[0].includes('data-consent="terms"') && price[0].includes('data-consent="privacy"')))
      fail.push(`[free] ${r} 가격 판의 무료 다운로드 폼에 필수 동의 둘(data-consent="terms" · "privacy")이 없다`);
  }

  if (isSurface) {
    /* 🔴 업데이트 노트·법 3장은 **로캘을 따라간다**(VOICE_AND_TERMS §5-4) — 국문 면은 `/ko/…`. 계약 경로 `/update` 는
       영문 면이 걸고, `/ko/update` 첫 화면이 영문 전환을 갖는다. 법 3장 국문판 = 2026-09-30. */
    const L = (h) => (isKo ? '/ko' + h : h);
    /* `/update` is the AE release log. The PR plugin's pages (`/pr` and its reading pages) carry the PR one, `/pr/update` (`[pr-update]`), in their footer instead. */
    const isPr = /^\/(ko\/)?pr(\.html|\/)/.test(r);
    for (const [href, label] of [[L('/terms'), '약관'], [L('/privacy'), '개인정보'], [L('/refund'), '환불'], [L(isPr ? '/pr/update' : '/update'), '업데이트']]) {
      if (!html.includes(`href="${href}"`)) fail.push(`[legal] ${r} 에 ${label} 링크(${href})가 없다`);
    }
    /* 사업자 줄(Shell `BizLine`) — §10 초기화면 표시. 셸 푸터라 모든 면에 있어야 한다. 공정위 공개페이지 링크는 통신판매업 신고 정보를
       띄우는 페이지라 **신고번호가 있을 때만** 요구한다(면제 중엔 빈 결과 — 2026-10-14). 면제 중엔 반대로 그 링크가 없어야 한다. */
    const ftcLink = html.includes('bizCommPop.do?wrkr_no=' + BIZ_REG.replace(/-/g, ''));
    if (!html.includes(BIZ_REG)) fail.push(`[biz] ${r} 에 사업자등록번호(${BIZ_REG})가 없다 — 전자상거래법 §10`);
    if (MAIL_ORDER && !ftcLink) fail.push(`[biz] ${r} 에 공정위 사업자정보 확인 링크가 없다(신고번호 있음)`);
    if (!MAIL_ORDER && ftcLink) fail.push(`[biz] ${r} 에 공정위 확인 링크가 있다 — 신고 면제 중엔 빈 결과라 걸지 않는다`);
    if (!/mailto:support@younameit\.works/.test(html)) fail.push(`[contact] ${r} 에 지원 주소가 없다`);
    if (/gmail\.com/i.test(scrubNotices(r, html))) fail.push(`[pii] ${r} 에 개인 Gmail 이 있다`);
    /* 방문자 브라우저를 제3자 서버로 보내지 않는다 — 폰트는 자체 호스팅, 분석은 Cloudflare Web Analytics 하나(2026-09-30).
       되살아나면 개인정보 처리방침(국문 제7조 ② "다른 회사의 서버에 직접 요청하게 하지 않습니다")이 거짓이 된다. */
    const tp = html.match(/(?:src|href)="https?:\/\/(fonts\.googleapis\.com|fonts\.gstatic\.com|cdn\.jsdelivr\.net|www\.googletagmanager\.com|www\.google-analytics\.com)/);
    if (tp) fail.push(`[third-party] ${r} 가 방문자 브라우저를 ${tp[1]} 로 보낸다 — 처리방침 제7조 ②`);
    /* 🔴 대표자 성명은 더 이상 금지어가 아니다 — 전자상거래법 §10 이 **표시를 요구한다**(2026-09-30). 대신 주민등록번호 꼴을 막는다
       (사업자등록증명에 같이 찍혀 있다 — 옮겨 적다 새는 자리). */
    /* `C:/Users/Public/…` 는 개인 경로가 아니라 Windows 공용 폴더다 — 사용법(patternLab 의 PNG 임시 폴더)이 글자로 적는다.
       이걸 막으면 v2.8.0 사용법이 실리는 날 [pii] 가 오탐으로 배포를 막는다(2026-10-02 검증 적발). 홈 경로(`/Users/<이름>/`)는 그대로 잡는다. */
    if (/\/Users\/(?!Public\/)|DEV_BYPASS/.test(html)) fail.push(`[pii] ${r} 에 로컬 경로·내부 문자열이 새어 있다`);
    if (/\b\d{6}-(?:[1-4]\d{6}|[1-4]?\*{6,7})/.test(body)) fail.push(`[pii] ${r} 에 주민등록번호 꼴이 있다`);
  }

  /* 공유 카드 — 색인되는 면은 자기 og:url(= canonical)과 실재하는 og:image 를 가진다 */
  if (isSurface) {
    const meta = (p) => html.match(new RegExp(`<meta[^>]*property="${p}"[^>]*content="([^"]*)"`))?.[1];
    const canon = html.match(/<link[^>]*rel="canonical"[^>]*href="([^"]*)"/)?.[1];
    const ogUrl = meta('og:url'), ogImg = meta('og:image');
    if (!ogImg) fail.push(`[share] ${r} 에 og:image 가 없다 — 링크 미리보기가 빈 카드로 나간다`);
    else if (!fs.existsSync(path.join(OUT, new URL(ogImg).pathname))) fail.push(`[share] ${r} og:image 가 없는 파일 ${ogImg}`);
    if (!ogUrl || !canon || ogUrl.replace(/\/$/, '') !== canon.replace(/\/$/, ''))
      fail.push(`[share] ${r} og:url(${ogUrl}) ≠ canonical(${canon}) — 공유하면 다른 페이지로 정규화된다`);
  }

  /* 로컬 자산 실존 — 깨진 이미지는 판이 비어 보인다. 로컬 영상(`<source src>` · 패널 클립)도 센다 — 없는 영상은 포스터만 남아 조용히 죽는다.
     R2 에 있는 브랜드 영상(https://…)은 이 검사의 몫이 아니다 — 아래 `[film]`. */
  /* 프로덕션 빌드는 `_next/static` 과 `public/` 그림·영상을 `https://<자산 호스트>/…` 로 내보낸다(`next.config.ts` · `lib/asset.ts`) — 호스트를 떼고 `out/` 에서 찾는다. */
  const assetHost = html.match(/(https:\/\/[^"'\s/]+)\/_next\/static\//)?.[1] ?? '';
  const local = assetHost ? html.split(assetHost + '/').join('/') : html;
  for (const m of local.matchAll(/(?:src|href|poster)="(\/[^"#?]+\.(?:webp|png|jpg|svg|css|js|json|zxp|mp4|webm))"/g)) {
    const f = path.join(OUT, m[1]);
    if (!fs.existsSync(f)) fail.push(`[assets] ${r} → 없는 파일 ${m[1]}`);
  }

  /* 정적 그림 호스트 — 프로덕션 빌드(`_next/static` 이 자산 호스트에서 온다)에선 `public/` 그림·영상도 같은 호스트에서 와야 한다. 상대 경로가 남았다 = `asset()` 을 안 거쳤다 →
     그 요청은 `younameit.works`(LAX)로 간다. 구운 HTML 은 `"/riso/x.webp"` · `url(/riso/x.png)` 모양(RSC 페이로드의 `\"/riso/…` 도 같다)이고, `og:image` · JSON-LD 는
     `https://younameit.works/…` 라 앞 글자가 달라 안 걸린다. 면제 = 파비콘(브라우저가 정식 도메인에서 읽는다) · 영상(`.webm` · `.mp4` — `pages.dev` 가 Range 에 206 을 안 줘서 Safari 가 거부한다, `PanelClip.tsx`). CSS 파일 안의 `url(/riso/…)` 는 스타일시트가 자산 호스트에서
     오므로 그 호스트로 풀린다 — 여기서 볼 게 아니다. */
  if (assetHost) {
    const FAVICON = /^\/(?:icon\.png|apple-touch-icon\.png|favicon\.ico)$/;
    const stray = new Set([...html.matchAll(/["'(=](\/(?!_next\/)[^"'()\s\\]+\.(?:webp|png|jpg|jpeg|gif|svg|avif))/g)].map((m) => m[1]).filter((u) => !FAVICON.test(u)));
    if (stray.size) fail.push(`[assethost] ${r} 에 자산 호스트(${assetHost})를 안 거친 상대 경로 ${stray.size}개 — lib/asset.ts 의 asset() 으로 감싼다: ${[...stray].slice(0, 4).join(' · ')}`);
  }
}

/* ── 자산 호스트 ── 릴리스는 `tools/buildProd.mjs` 로 만든 `out/` 이어야 한다(그냥 `npm run build` 의 `out/` 은 JS·글꼴·그림이 전부 `younameit.works` 로 돌아간다 — 2026-11-16 로딩 개선). */
{
  const prod = pages.some((p) => /https:\/\/[^"'\s/]+\/_next\/static\//.test(read(p)));
  if (process.argv.includes('--release') && !prod) fail.push('[assethost] `--release` 인데 `_next/static` 이 같은 출처다 — `node tools/buildProd.mjs` 로 다시 빌드한다(YNI_ASSET_PREFIX)');
  else if (prod && !fail.some((f) => f.startsWith('[assethost]'))) ok.push('[assethost] 프로덕션 빌드 — `_next/static` · `public/` 그림·영상이 자산 호스트에서 온다');
}

/* ── 브랜드 영상 ── `/ae` 히어로 가운데(`components/site4/ae/Film.tsx` `FILM_SRC`). 🔴 영상은 R2 `dl.younameit.works` 에 산다
   (오너 2026-10-05 — 14MB 를 공개 repo·Pages 에 싣지 않는다). 여기선 **주소의 모양만** 본다 — 게이트가 네트워크를 타면 빌드가
   바깥 사정에 묶인다. 주소가 살아 있는지(200 · video/mp4 · Range 206)는 R2 에 올릴 때 확인한다. */
{
  const R2 = 'https://dl.younameit.works/';
  for (const r of ['/ae.html', '/ko/ae.html']) {
    const p = pages.find((x) => rel(x) === r);
    if (!p) continue;   // [routes]·[i18n] 이 이미 막는다
    const fig = read(p).match(/<div class="bfilm">[\s\S]*?<\/div>/)?.[0] ?? '';
    const src = fig.match(/<source src="([^"]+)"/)?.[1];
    if (!src) fail.push(`[film] ${r} 히어로에 브랜드 영상(<source>)이 없다`);
    else if (!src.startsWith(R2) || !src.endsWith('.mp4')) fail.push(`[film] ${r} 영상 주소 ${src} — ${R2}…mp4 여야 한다(R2 호스팅)`);
    else ok.push(`[film] ${r} → ${src}`);
  }
  const local = path.join(OUT, 'riso/brand');
  const big = fs.existsSync(local) ? fs.readdirSync(local).filter((f) => /\.(mp4|webm|mov)$/i.test(f)) : [];
  if (big.length) fail.push(`[film] public/riso/brand/ 에 영상 파일이 있다(${big.join(' · ')}) — 영상은 R2 에만 둔다. repo 는 공개라 커밋하면 이력에 영구히 남는다`);
}

/* ── 무료 다운로드 페이지 ── 확인 메일의 링크가 여는 곳(`?confirm=`). 폼이 구워져 있고 색인되지 않는지 본다(토큰 주소). */
for (const r of ['/download.html', '/ko/download.html']) {
  const p = pages.find((x) => rel(x) === r);
  if (!p) continue;   // [routes] 가 아니라 READING 목록 대조라 없으면 아래 법 링크 검사 이전에 `READING` 이 이미 알려 준다
  const h = read(p);
  if (!h.includes('data-free-form') || !h.includes('id="free-email"')) fail.push(`[free] ${r} 에 무료 다운로드 폼이 없다`);
  else if (!/<meta[^>]*name="robots"[^>]*noindex/.test(h)) fail.push(`[free] ${r} 가 색인된다 — 확인 토큰이 주소에 달려 오는 면이다(noindex)`);
  else ok.push(`[free] ${r} 폼 + noindex`);
  if (!h.includes('data-consent="terms"') || !h.includes('data-consent="privacy"')) fail.push(`[free] ${r} 의 폼에 필수 동의 둘(data-consent="terms" · "privacy")이 없다`);
}

/* ── 무료 다운로드 정보 보유 기간 ── "그 주소로 마지막 안내 메일을 보낸 날부터 3년"(2026-10-15 오너 판정)이 방침·폼에 **같은 말로** 적혀 있어야 한다.
   방침 제3조 · 폼 고지 · 확인 메일(`functions/_lib/download.ts` transferNotice — 시험 `test:fn`) 중 하나만 고치면 동의 화면과 방침이 서로 다른 기간을 말한다.
   표현을 일부러 고정했다(ko "마지막 안내 메일" + "3년" · en "last notice email" + "3 years") — 문구를 바꿀 땐 이 줄도 같이. */
for (const [r, a, b] of [['/ko/privacy.html', '마지막 안내 메일', '3년'], ['/ko/download.html', '마지막 안내 메일', '3년'], ['/ko/ae.html', '마지막 안내 메일', '3년'],
  ['/privacy.html', 'last notice email', '3 years'], ['/download.html', 'last notice email', '3 years'], ['/ae.html', 'last notice email', '3 years']]) {
  const p = pages.find((x) => rel(x) === r);
  if (!p) continue;
  const h = read(p);
  if (!h.includes(a) || !h.includes(b)) fail.push(`[retention] ${r} 에 보유 기간 문구("${a}" · "${b}")가 없다 — 방침 제3조·폼 고지·확인 메일이 같은 기간을 말해야 한다`);
  else if (/삭제를 요청하실 때까지|Resend until you ask us to delete|is kept until you ask us to delete/.test(h)) fail.push(`[retention] ${r} 에 옛 보유 기간("삭제를 요청하실 때까지")이 남았다`);
  else ok.push(`[retention] ${r} ${b} (마지막 안내 메일 기준)`);
}

/* ── 방침·약관 시행일 ── 방침 제16조·약관 제4조 = "시행 7일 전부터 사이트에 알린다". 시행일 = `lib/policy.ts` 한 곳.
   이 빌드는 새 방침이 **현재 판**이다(고지 단계의 띠·`/…/upcoming` 는 시행일에 지웠다). 그래서:
   · 시행일 전이면 배포하면 안 된다 — 새 방침이 효력을 갖기 전에 이메일 폼이 개인정보를 받는다. `--release`(npm run deploy)에서 실패, 평소엔 경고.
   · 띠·예정본이 남아 있으면 죽은 링크다. · 법 면의 날짜가 시행일과 같아야 한다(상수를 올리고 문구를 안 올리는 사고). */
{
  const EFFECTIVE = read(path.join(process.cwd(), 'lib/policy.ts')).match(/POLICY_EFFECTIVE\s*=\s*'(\d{4})-(\d{2})-(\d{2})'/);
  const release = process.argv.includes('--release');
  if (!EFFECTIVE) fail.push('[policy] lib/policy.ts 에서 POLICY_EFFECTIVE 를 못 읽었다');
  else {
    const [, Y, M, D] = EFFECTIVE;
    const iso = `${Y}-${M}-${D}`;
    const today = new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10);   // KST
    const dateKo = `${Y}년 ${Number(M)}월 ${Number(D)}일`;
    const dateEn = `${['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][Number(M) - 1]} ${Number(D)}, ${Y}`;
    const html = (r) => { const p = pages.find((x) => rel(x) === r); return p ? read(p) : ''; };
    const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const humanIso = (iso, lang) => { const m = (iso || '').match(/^(\d{4})-(\d{2})-(\d{2})$/); if (!m) return null; return lang === 'ko' ? `${m[1]}년 ${Number(m[2])}월 ${Number(m[3])}일` : `${MONTHS[Number(m[2]) - 1]} ${Number(m[3])}, ${m[1]}`; };
    /* 두 번째 개정(동의 기반 방문 통계 — `lib/analytics.ts`): ANALYTICS_EFFECTIVE 가 있고 GTM_ID 가 비면 *고지 단계* —
       방침 현재 판 위에 개정 예정 띠가 있고 `/…/privacy/upcoming` 이 있어야 한다. */
    const asrc = read(path.join(process.cwd(), 'lib/analytics.ts'));
    const effA = asrc.match(/ANALYTICS_EFFECTIVE(?::\s*string)?\s*=\s*'([^']*)'/)?.[1] ?? '';
    const gtmA = asrc.match(/GTM_ID(?::\s*string)?\s*=\s*'([^']*)'/)?.[1] ?? '';
    const notice = effA !== '' && gtmA === '';
    /* 세 번째 개정(You Name It PR Plugin — `lib/policy.ts` PR_POSTED · PR_EFFECTIVE · PR_IN_FORCE): PR_IN_FORCE 가 false 면 *고지 단계* —
       약관·방침·환불 현재 판 셋 위에 띠(시행일 + 게시일)가 있고 `/…/upcoming` 이 있으며 noindex 다. 시행일 ≥ 게시일 + 7일(약관 제4조 ②).
       true 면 현재 판이 개정본이고(시행일을 말한다), 시행일 전 배포를 `--release` 가 막는다. 고지·시행 어느 쪽도 아닌 문서에 띠·예정본이 남으면 죽은 링크다. */
    const psrc = read(path.join(process.cwd(), 'lib/policy.ts'));
    /* `export const` 로 묶는다 — 머리 주석이 "PR_IN_FORCE = true" 같은 절차를 글로 적고 있어서, 안 묶으면 주석을 읽는다. */
    const prPosted = psrc.match(/export const PR_POSTED\s*=\s*'(\d{4}-\d{2}-\d{2})'/)?.[1];
    const prEff = psrc.match(/export const PR_EFFECTIVE\s*=\s*'(\d{4}-\d{2}-\d{2})'/)?.[1];
    const prForce = psrc.match(/export const PR_IN_FORCE(?::\s*boolean)?\s*=\s*(true|false)/)?.[1];
    if (!prPosted || !prEff || !prForce) fail.push('[policy] lib/policy.ts 에서 PR_POSTED / PR_EFFECTIVE / PR_IN_FORCE 를 못 읽었다');
    const prNotice = prForce === 'false';
    const prInForce = prForce === 'true';
    /* 네 번째 개정(PR 편집·승인·AI 도구 설명을 제품 동작에 맞춤 — `lib/policy.ts` PR2_POSTED · PR2_EFFECTIVE · PR2_IN_FORCE): 약관·방침 둘만 건다(환불은 아니다).
       PR2_IN_FORCE 가 false 면 *고지 단계* — 현재 판 위에 띠(시행일 + 게시일), `/…/upcoming`(noindex)이 개정본, **현재 판에는 개정 문장이 없어야** 한다(시행 전이다).
       true 면 현재 판이 개정본이고 띠·예정본이 남으면 죽은 링크다. */
    const pr2Posted = psrc.match(/export const PR2_POSTED\s*=\s*'(\d{4}-\d{2}-\d{2})'/)?.[1];
    const pr2Eff = psrc.match(/export const PR2_EFFECTIVE\s*=\s*'(\d{4}-\d{2}-\d{2})'/)?.[1];
    const pr2Force = psrc.match(/export const PR2_IN_FORCE(?::\s*boolean)?\s*=\s*(true|false)/)?.[1];
    if (!pr2Posted || !pr2Eff || !pr2Force) fail.push('[policy] lib/policy.ts 에서 PR2_POSTED / PR2_EFFECTIVE / PR2_IN_FORCE 를 못 읽었다');
    const pr2Notice = pr2Force === 'false';
    const pr2InForce = pr2Force === 'true';
    /* 개정 문장의 표지 — 예정본에는 있고 고지 단계의 현재 판에는 없다(시행 전에 새 문장이 효력을 가진 것처럼 보이면 안 된다). */
    const PR2_MARK = { '/terms': 'Unless you switch on trust mode', '/ko/terms': '신뢰 모드를 켜지 않으면', '/privacy': 'audio used by key-free transcription on Windows', '/ko/privacy': 'Windows 의 키 없는 받아쓰기에 쓰는 오디오' };
    const f0 = fail.length;
    for (const [u, d] of [['/privacy', dateEn], ['/terms', dateEn], ['/refund', null], ['/ko/privacy', dateKo], ['/ko/terms', dateKo], ['/ko/refund', null]]) {
      const lang = u.startsWith('/ko') ? 'ko' : 'en';
      const cur = html(u + '.html');
      const up = html(u + '/upcoming.html');
      const hasBand = cur.includes(`href="${u}/upcoming"`), hasUp = !!up;
      const analyticsHere = notice && u.endsWith('/privacy');
      const pr2Here = pr2Notice && /\/(terms|privacy)$/.test(u);
      if (analyticsHere || prNotice || pr2Here) {
        if (!hasBand) fail.push(`[policy] ${u} 에 개정 예정 띠(→ ${u}/upcoming)가 없다 — 고지 단계인데 방문자에게 개정을 알리지 않는다`);
        if (!hasUp) fail.push(`[policy] ${u}/upcoming 이 없다 — 띠가 잇는 개정 예정본`);
        else if (!/<meta[^>]*name="robots"[^>]*content="[^"]*noindex/.test(up)) fail.push(`[policy] ${u}/upcoming 이 noindex 가 아니다`);
        const da = analyticsHere ? humanIso(effA, lang) : null;
        if (da && !cur.includes(da)) fail.push(`[policy] ${u} 의 개정 예정 띠에 시행일 "${da}"(ANALYTICS_EFFECTIVE)가 없다`);
        if (prNotice) {
          const dp = humanIso(prEff, lang), dq = humanIso(prPosted, lang);
          if (dp && dq && !(cur.includes(dp) && cur.includes(dq))) fail.push(`[policy] ${u} 의 개정 예정 띠에 PR 시행일 "${dp}"·게시일 "${dq}"(PR_EFFECTIVE · PR_POSTED)가 없다`);
          if (dp && hasUp && !up.includes(dp)) fail.push(`[policy] ${u}/upcoming 이 PR 시행일 "${dp}" 를 말하지 않는다`);
        }
        if (pr2Here) {
          const dp = humanIso(pr2Eff, lang), dq = humanIso(pr2Posted, lang), mk = PR2_MARK[u];
          if (dp && dq && !(cur.includes(dp) && cur.includes(dq))) fail.push(`[policy] ${u} 의 개정 예정 띠에 시행일 "${dp}"·게시일 "${dq}"(PR2_EFFECTIVE · PR2_POSTED)가 없다`);
          if (dp && hasUp && !up.includes(dp)) fail.push(`[policy] ${u}/upcoming 이 시행일 "${dp}"(PR2_EFFECTIVE)를 말하지 않는다`);
          if (mk && cur.includes(mk)) fail.push(`[policy] ${u} 현재 판에 개정 문장("${mk}")이 있다 — 시행일(${pr2Eff}) 전에는 현재 판이 옛 문장이어야 한다(pr2Text(view) 갈래)`);
          if (mk && hasUp && !up.includes(mk)) fail.push(`[policy] ${u}/upcoming 에 개정 문장("${mk}")이 없다 — 예정본이 개정본이 아니다`);
        }
      } else if (hasBand || hasUp) fail.push(`[policy] ${u} 에 고지 띠·시행 예정본이 남았다 — 개정이 시행되면 같이 지운다`);
      if (prInForce) {
        const dp = humanIso(prEff, lang);
        if (dp && !cur.includes(dp)) fail.push(`[policy] ${u} 에 PR 시행일 "${dp}" 가 없다 — PR_IN_FORCE 인데 현재 판이 개정본이 아니다`);
      }
      /* 약관·방침의 현재 판은 가장 늦게 시행된 개정의 날짜를 말해야 한다(상수를 올리고 문구를 안 올리는 사고). 환불은 이 개정에 안 걸려 POLICY_EFFECTIVE 그대로다. */
      const dNow = /\/(terms|privacy)$/.test(u) && pr2Eff ? humanIso(pr2InForce ? pr2Eff : prEff, lang) : d;
      if (dNow && !cur.includes(dNow)) fail.push(`[policy] ${u} 에 시행일 "${dNow}"(lib/policy.ts)가 없다`);
    }
    const sitemap = fs.existsSync(path.join(OUT, 'sitemap.xml')) ? read(path.join(OUT, 'sitemap.xml')) : '';
    if (/\/(terms|privacy|refund)\/upcoming/.test(sitemap)) fail.push('[policy] sitemap.xml 에 /…/upcoming 이 있다 — 시행 예정본은 색인 대상이 아니다');
    if (prPosted && prEff) {
      const minEff = new Date(Date.parse(prPosted) + 7 * 86400e3).toISOString().slice(0, 10);
      if (prEff < minEff) fail.push(`[policy] PR_EFFECTIVE(${prEff})가 PR_POSTED(${prPosted}) + 7일(${minEff})보다 이르다 — 약관 제4조 ②·방침 제16조의 7일 고지가 모자란다`);
      if (prNotice && release && today > prPosted) warn.push(`[policy] 오늘(${today} KST)은 PR 고지 게시일(${prPosted}) 뒤다 — 고지가 처음 뜨는 배포라면 PR_POSTED 를 오늘로, PR_EFFECTIVE 를 오늘 + 7일 이후로 민다(이미 떠 있으면 무시)`);
      if (prNotice && today >= prEff) warn.push(`[policy] 오늘(${today} KST)은 PR 시행일(${prEff}) 이후다 — PR_IN_FORCE 를 true 로 바꾸고, 걸린 개정이 없어진 문서의 /…/upcoming 을 지울 차례`);
      if (prInForce && today < prEff) (release ? fail : warn).push(`[policy] 오늘(${today} KST)은 PR 시행일(${prEff}) 전이다 — PR 조항이 현재 판인 이 빌드는 시행일 전에 배포하지 마라. 먼저 고지 판(PR_IN_FORCE = false)을 낸다`);
    }
    if (pr2Posted && pr2Eff) {
      const minEff2 = new Date(Date.parse(pr2Posted) + 7 * 86400e3).toISOString().slice(0, 10);
      if (pr2Eff < minEff2) fail.push(`[policy] PR2_EFFECTIVE(${pr2Eff})가 PR2_POSTED(${pr2Posted}) + 7일(${minEff2})보다 이르다 — 약관 제4조 ②·방침 제16조의 7일 고지가 모자란다`);
      if (pr2Notice && release && today > pr2Posted) warn.push(`[policy] 오늘(${today} KST)은 개정 고지 게시일(PR2_POSTED ${pr2Posted}) 뒤다 — 고지가 처음 뜨는 배포라면 PR2_POSTED 를 오늘로, PR2_EFFECTIVE 를 오늘 + 7일 이후로 민다(이미 떠 있으면 무시)`);
      if (pr2Notice && today >= pr2Eff) warn.push(`[policy] 오늘(${today} KST)은 개정 시행일(PR2_EFFECTIVE ${pr2Eff}) 이후다 — PR2_IN_FORCE 를 true 로 바꾸고 띠·/…/{terms,privacy}/upcoming·옛 문장 갈래(n ? 새 : 옛)를 지울 차례`);
      if (pr2InForce && today < pr2Eff) (release ? fail : warn).push(`[policy] 오늘(${today} KST)은 개정 시행일(PR2_EFFECTIVE ${pr2Eff}) 전이다 — 개정 문장이 현재 판인 이 빌드는 시행일 전에 배포하지 마라. 먼저 고지 판(PR2_IN_FORCE = false)을 낸다`);
    }
    if (fail.length === f0 && pr2Notice) ok.push(`[policy] 개정 고지 단계 — 게시 ${pr2Posted} · 시행 ${pr2Eff} · 약관·방침 현재 판(옛 문장) 위 띠 + /…/upcoming(noindex, 개정 문장)`);
    if (fail.length === f0 && prNotice) ok.push(`[policy] PR 개정 고지 단계 — 게시 ${prPosted} · 시행 ${prEff} · 약관·방침·환불 현재 판 위 띠 + /…/upcoming(noindex)`);
    if (today < iso) (release ? fail : warn).push(`[policy] 오늘(${today} KST)은 시행일(${iso}) 전이다 — 새 방침이 현재 판인 이 빌드는 시행일 전에 배포하지 마라(이메일 폼이 시행 전 개인정보를 받는다). 먼저 고지 판(policy-notice)을 낸다`);
    if (!fail.some((f) => f.startsWith('[policy]')) && today >= iso) ok.push(`[policy] 시행 ${iso} 이후 — 새 방침이 현재 판`);
  }
}

/* ── 분석·광고 측정 ── 설계 = 플러그인 repo donys/docs/ANALYTICS_PLAN.md §11. 켜는 버튼 = `lib/analytics.ts` 의 `GTM_ID`.
   · 항상: 결제 뒤 면(/thanks)은 noindex 이고 sitemap 에 없다(Polar Success URL 전용 · 색인에 들어가면 주문 ID 쿼리가 검색에 샌다).
   · 꺼져 있을 때(GTM_ID 빔): 푸터에 *쿠키 설정* 링크(#cookies)가 없어야 한다(죽은 링크).
     ANALYTICS_EFFECTIVE 가 있으면 *고지 단계* — 시행일 ≥ 방침 시행일+8일, 개정 예정본(`/…/privacy/upcoming`)이 있고 noindex 이며 핵심 값(14개월·Google 연락처)을 말한다(띠는 [policy] 가 본다).
   · 켜져 있을 때: ① 켜는 날(ANALYTICS_EFFECTIVE = 방침 개정 고지 +7일)이 지났다 ② 모든 면 푸터에 *쿠키 설정* 링크 ③ 정적 HTML 에 googletagmanager.com 이 없다
     (GTM 은 동의 뒤에 JS 로 주입한다 — HTML 에 있으면 동의 전 요청이 나간다) ④ 방침 EN·KO 가 Google Tag Manager·Meta 를 고지하고 국문에 옛 *쿠키를 설치하지 않으며* 가 없다. */
{
  const src = read(path.join(process.cwd(), 'lib/analytics.ts'));
  const gtm = src.match(/GTM_ID(?::\s*string)?\s*=\s*'([^']*)'/)?.[1];
  const eff = src.match(/ANALYTICS_EFFECTIVE(?::\s*string)?\s*=\s*'([^']*)'/)?.[1];
  const release = process.argv.includes('--release');
  const html = (r) => { const p = pages.find((x) => rel(x) === r); return p ? read(p) : ''; };
  /* 방침이 이름으로 고지해야 하는 제3자 — Meta 는 `META_PIXEL_ON`(lib/consent.ts)일 때만. 2026-10-20 오너: 1차는 GA4 만. */
  const metaOn = /META_PIXEL_ON\s*=\s*true/.test(read(path.join(process.cwd(), 'lib/consent.ts')));
  const needDisclose = ['Google Tag Manager', 'Google Analytics', ...(metaOn ? ['Meta Pixel'] : [])];
  if (gtm === undefined || eff === undefined) fail.push('[analytics] lib/analytics.ts 에서 GTM_ID / ANALYTICS_EFFECTIVE 를 못 읽었다');
  else {
    for (const r of ['/thanks.html', '/ko/thanks.html']) {
      if (!/<meta[^>]*name="robots"[^>]*content="[^"]*noindex/.test(html(r))) fail.push(`[analytics] ${r} 가 noindex 가 아니다 — 주문 ID(?checkout_id=)가 검색에 샌다`);
    }
    const sitemap = fs.existsSync(path.join(OUT, 'sitemap.xml')) ? read(path.join(OUT, 'sitemap.xml')) : '';
    if (/\/thanks/.test(sitemap)) fail.push('[analytics] sitemap.xml 에 /thanks 가 있다 — 결제 뒤 면은 색인 대상이 아니다');
    const surfaces = [...REQUIRED, ...KO, ...READING];
    /* 개정본이 *반드시* 말해야 하는 것 — 이름만이 아니라 배너와 같은 표(`lib/googleTransfer.ts`)의 핵심 값. 켠 뒤엔 현재 판, 고지 단계엔 개정 예정본이 읽힌다. */
    const revisedNeeds = { '/privacy': [...needDisclose, '14 months'], '/ko/privacy': [...needDisclose, '14개월', 'googlekrsupport@google.com'] };
    const policyToday = new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10);   // KST
    if (gtm === '') {
      const dead = surfaces.filter((r) => html(r).includes('href="#cookies"'));
      if (dead.length) fail.push(`[analytics] GTM_ID 가 비었는데 *쿠키 설정* 링크가 있다(죽은 링크): ${dead.join(' · ')}`);
      else if (eff === '') ok.push('[analytics] 꺼져 있음(GTM_ID 빔) — 로더·배너·푸터 링크 없음');
      else {
        /* 고지 단계 — 시행일은 정해졌고 켜진 건 없다. 시행일이 방침 시행일(POLICY_EFFECTIVE)+8일 이전이면 고지 기간이 모자란다(고지는 그 방침이 시행된 뒤에야 나갈 수 있다). */
        const f0 = fail.length;
        const pe = read(path.join(process.cwd(), 'lib/policy.ts')).match(/POLICY_EFFECTIVE\s*=\s*'(\d{4}-\d{2}-\d{2})'/)?.[1];
        const minEff = pe ? new Date(Date.parse(pe) + 8 * 86400e3).toISOString().slice(0, 10) : null;
        if (!/^\d{4}-\d{2}-\d{2}$/.test(eff)) fail.push(`[analytics] ANALYTICS_EFFECTIVE "${eff}" 가 YYYY-MM-DD 가 아니다`);
        else if (minEff && eff < minEff) fail.push(`[analytics] ANALYTICS_EFFECTIVE(${eff})가 방침 시행일(${pe})+8일(${minEff})보다 이르다 — 고지 7일이 모자란다`);
        for (const [r, need] of Object.entries(revisedNeeds)) {
          const up = html(r + '/upcoming.html');
          for (const w of need) if (!up.includes(w)) fail.push(`[analytics] ${r}/upcoming 이 "${w}" 를 말하지 않는다 — 개정 예정본이 불완전하다(ANALYTICS_PLAN §12)`);
          if (!/<meta[^>]*name="robots"[^>]*content="[^"]*noindex/.test(up)) fail.push(`[analytics] ${r}/upcoming 이 noindex 가 아니다`);
        }
        if (/\/privacy\/upcoming/.test(sitemap)) fail.push('[analytics] sitemap.xml 에 /privacy/upcoming 이 있다');
        if (fail.length === f0) ok.push(`[analytics] 고지 단계 — 시행일 ${eff} · 개정 예정본 /…/privacy/upcoming · 꺼져 있음(GTM_ID 빔)${policyToday >= eff ? ' · ⚠️ 시행일이 지났다: GTM_ID 를 채우고 예정본을 걷어낼 차례' : ''}`);
      }
    } else {
      const f0 = fail.length;
      if (!/^GTM-[A-Z0-9]{4,}$/.test(gtm)) fail.push(`[analytics] GTM_ID "${gtm}" 가 GTM-XXXX 꼴이 아니다`);
      const today = new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10);   // KST
      if (!/^\d{4}-\d{2}-\d{2}$/.test(eff)) fail.push('[analytics] GTM_ID 를 채웠는데 ANALYTICS_EFFECTIVE(방침 개정 고지 +7일)가 비었다 — 켜는 날을 정해라');
      else if (today < eff) (release ? fail : warn).push(`[analytics] 오늘(${today} KST)은 분석을 켜도 되는 날(${eff}) 전이다 — 방침 제16조(시행 7일 전 고지)`);
      for (const r of surfaces) {
        const h = html(r);
        if (!h) continue;
        if (!h.includes('href="#cookies"')) fail.push(`[analytics] ${r} 에 *쿠키 설정* 링크(#cookies)가 없다 — 동의를 다시 열 길이 없다`);
        if (h.includes('googletagmanager.com')) fail.push(`[analytics] ${r} 의 정적 HTML 에 googletagmanager.com 이 있다 — 동의 전에 Google 로 요청이 나간다(GTM 은 동의 뒤 JS 주입)`);
      }
      for (const [r, need] of Object.entries(revisedNeeds))
        for (const w of need) if (!html(r + '.html').includes(w)) fail.push(`[analytics] ${r} 가 ${w} 를 고지하지 않는다 — 방침 개정(ANALYTICS_PLAN §12)이 먼저다`);
      if (html('/ko/privacy.html').includes('쿠키를 설치하지 않으며')) fail.push('[analytics] /ko/privacy 가 아직 "쿠키를 설치하지 않으며" 라고 말한다 — 제10조를 개정해라');
      if (fail.length === f0) ok.push(`[analytics] 켜짐 ${gtm} · 켜는 날 ${eff} · 푸터 링크 · 정적 HTML 에 Google 요청 0 · 방침 고지`);
    }
  }
}

/* ── 404 ── 모르는 주소가 막다른 길이 아닌가 */
const nf = pages.find((p) => rel(p) === '/404.html');
if (!nf) fail.push('[404] out/404.html 이 없다');
else {
  const h = read(nf);
  const need = ['href="/"', 'href="/ae"', 'href="/ae/docs"'].filter((x) => !h.includes(x));
  if (need.length || !/<html[^>]*lang=/.test(h)) fail.push(`[404] 셸·링크가 없는 기본 화면이다 — 빠진 것: ${need.join(' · ') || '<html lang>'}`);
  else ok.push('[404] 셸 + / · /ae · /ae/docs 링크');
}

/* ── 숫자 정본 대조 ─────────────────────────────────────────────── */
const product = read(path.join(process.cwd(), 'lib/product.ts'));
const num = (k) => Number(product.match(new RegExp(`${k}:\\s*(\\d+)`))?.[1]);
const COUNTS = { scripts: num('scripts'), motion: num('motion'), gradients: num('gradients') };
const home = pages.find((p) => rel(p) === '/ae.html');
if (home) {
  const b = text(read(home));
  if (COUNTS.scripts && !b.includes(String(COUNTS.scripts)))
    warn.push(`[numbers] /ae 에 툴 수 ${COUNTS.scripts} 가 안 보인다 — 자리표시자가 안 채워졌을 수 있다`);
  else ok.push(`[numbers] 툴 ${COUNTS.scripts} · 모션 ${COUNTS.motion} · 그라디언트 ${COUNTS.gradients} = lib/product.ts`);
}

/* ── 사업자 필수 표시 ─────────────────────────────────────────────
   전자상거래법 §10(초기화면: 상호·대표·주소·전화·이메일·사업자등록번호·약관·호스팅) · §13(통신판매업 신고번호).
   값은 `lib/product.ts` BUSINESS 한 곳이다 — 빈 값이면 푸터가 그 줄을 안 그리므로 **여기서** 배포를 세운다. */
const bizVal = (k) => product.match(new RegExp(`\\n\\s*${k}:\\s*'([^']*)'`))?.[1];
if (!bizVal('phone')) fail.push('[biz] lib/product.ts BUSINESS.phone 가 비어 있다 — 전화번호(§10) 없이 나간다. 오너가 채운다');
else ok.push(`[biz] BUSINESS.phone = ${bizVal('phone')}`);
/* 통신판매업 신고는 면제 중이다(오너 2026-09-30 — 직전연도 거래 50회 미만). 배포를 막지 않고 **매 빌드 상기**만 한다. */
if (!bizVal('mailOrderNo')) warn.push('[biz] 통신판매업 신고 면제 중(직전연도 50회 미만) — 매년 1월 직전연도 판매 수를 확인하고, 50건을 넘었으면 신고 후 BUSINESS.mailOrderNo');
else ok.push(`[biz] BUSINESS.mailOrderNo = ${bizVal('mailOrderNo')}`);

/* ── 사전 EN/KO 대칭 ────────────────────────────────────────────── */
for (const f of ['shared', 'home', 'ae', 'docs', 'v33', 'pr']) {
  const p = path.join(process.cwd(), 'lib/copy', f + '.ts');
  if (!fs.existsSync(p)) continue;
  const s = read(p);
  const i = s.indexOf('en: {'), j = s.indexOf('ko: {');
  if (i < 0 || j < 0) { fail.push(`[i18n] lib/copy/${f}.ts 에 en/ko 블록이 없다`); continue; }
  const keys = (blk) => new Set([...blk.matchAll(/'([a-zA-Z0-9_.]+)'\s*:/g)].map((m) => m[1]));
  const en = keys(s.slice(i, j)), ko = keys(s.slice(j));
  const onlyEn = [...en].filter((k) => !ko.has(k));
  const onlyKo = [...ko].filter((k) => !en.has(k));
  if (onlyEn.length || onlyKo.length)
    fail.push(`[i18n] lib/copy/${f}.ts 비대칭 — EN만 ${onlyEn.length}(${onlyEn.slice(0, 5)}) · KO만 ${onlyKo.length}(${onlyKo.slice(0, 5)})`);
  else ok.push(`[i18n] lib/copy/${f}.ts ${en.size}/${ko.size} 대칭`);
}

/* ── PR 플러그인 면 (`/pr` · `/ko/pr`, 2026-10-10 · 무료판 + Pro 동시 판매 2026-11-10) ───────────────────────────────────
   Values = the `PR` block in `lib/product.ts`. A failure here means "this page cannot sell yet": an empty checkout link
   (a buy button nobody can press), feature states not copied from the release registry (selling what is not in the build),
   terms that do not cover the product, no third-party notices page (PRD §8).
   Date gates (`PR.launchOn` · `PR.checkoutOpensOn`): a button before its day is baked as `data-pending="opens"` and the browser
   opens it on the day (`components/site4/pr/state.tsx`). That is fine **only while the build day is before that day**.
   `--release` before `launchOn` fails — the page would go public before launch day.
   Both dates empty (owner 2026-11-11: launch day not set, "date to be announced") = every button stays closed and the copy says so; `--release`
   fails then too (there is no day to go public on), a plain check only warns. One date set without the other always fails.
   🔴 A failure here stops the **whole site** deploy — do not merge this branch into the deploy line before the PR values are in. */
{
  const prv = (k) => product.match(new RegExp(`\\b${k}:\\s*'([^']*)'`))?.[1];
  const release = process.argv.includes('--release');
  const today = new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10);   // KST
  const launchOn = prv('launchOn') || '', opensOn = prv('checkoutOpensOn') || '';
  const dated = Boolean(launchOn && opensOn);
  for (const [k, v] of [['launchOn', launchOn], ['checkoutOpensOn', opensOn]]) {
    if (v && !/^\d{4}-\d{2}-\d{2}$/.test(v)) fail.push(`[pr] PR.${k} "${v}" 가 YYYY-MM-DD 가 아니다`);
  }
  if (Boolean(launchOn) !== Boolean(opensOn)) fail.push(`[pr] PR.launchOn("${launchOn}")과 PR.checkoutOpensOn("${opensOn}") 은 같이 채우거나 같이 비워 둔다`);
  if (launchOn && opensOn && opensOn < launchOn) fail.push(`[pr] PR.checkoutOpensOn(${opensOn})이 launchOn(${launchOn})보다 이르다`);
  if (!dated) (release ? fail : warn).push('[pr] 출시일이 없다(PR.launchOn · PR.checkoutOpensOn 이 비어 있다, 오너 2026-11-11 "날짜 미정") — 결제는 전부 닫혀 있고 /pr 은 날짜 미정이라고 말한다. 출시일을 정하면 두 값을 같은 날로 채운다');
  if (launchOn && today < launchOn) (release ? fail : warn).push(`[pr] 오늘(${today} KST)은 출시일(PR.launchOn ${launchOn}) 전이다 — 이 빌드를 배포하면 /pr 이 출시 전에 공개된다(무료판 버튼은 그날까지 날짜만 보인다)`);
  if (opensOn && today < opensOn) warn.push(`[pr] Pro·번들 결제는 ${opensOn} 에 열린다 — 이 빌드의 구매 버튼은 날짜만 보이고, 방문자 브라우저가 그날 00:00 KST 에 연다. 🔴 Polar Pro·번들 상품은 그날까지 비공개로, 출시 가격(D1) 날짜도 이 날에 맞춰 둔다`);
  for (const [k, what] of [['checkoutFree', '무료판'], ['checkoutPro', 'Pro'], ['checkoutBundle', '번들']]) {
    const v = prv(k);
    if (!v) fail.push(`[pr] lib/product.ts PR.${k} 가 비어 있다 — ${what} 구매 버튼이 href 없이 나간다. Polar 링크(PR repo gtm/polar/polar-setup.md §4)를 오너가 채운다`);
    else if (!v.startsWith(`https://${CHECKOUT}/`)) fail.push(`[pr] PR.${k} = ${v} — Polar 결제 링크(https://${CHECKOUT}/…)가 아니다`);
    else ok.push(`[pr] PR.${k} = ${v}`);
  }
  if (!prv('featuresFrozenOn')) fail.push('[pr] PR.featuresFrozenOn 이 비어 있다 — 기능 상태(PR_FEATURES[].state)를 출고 레지스트리에서 옮겨 적지 않았다. 판정 게이트 절차 = lib/product.ts 주석');
  /* The terms cover PR once the PR revision is on the site (notice band + upcoming text, or in force) — `[policy]` checks that part.
     Here: the checkout opens on that revision's effective day or later, never before, so nobody buys under terms that do not cover the product
     (the launch day itself is separate and may be unset, 2026-11-11). */
  const prEffective = read(path.join(process.cwd(), 'lib/policy.ts')).match(/export const PR_EFFECTIVE\s*=\s*'(\d{4}-\d{2}-\d{2})'/)?.[1];
  if (!prEffective) fail.push('[pr] lib/policy.ts 에 PR_EFFECTIVE 가 없다 — PR 조항을 담은 약관·방침·환불 개정(고지)이 사이트에 없다');
  else if (opensOn && opensOn < prEffective) fail.push(`[pr] PR.checkoutOpensOn(${opensOn}) < lib/policy.ts PR_EFFECTIVE(${prEffective}) — Pro 결제는 PR 약관 시행일 전에 열 수 없다`);
  else ok.push(opensOn ? `[pr] Pro 결제일 ${opensOn} ≥ PR 약관 시행일 ${prEffective}` : `[pr] Pro 결제일 미정 — PR 약관 시행일은 ${prEffective} (정하면 그날 이후여야 한다)`);
  /* Third-party notices (PRD §8 "앱과 사이트에"): the path is set, both locales are baked, /pr and /ko/pr link to it, and every fenced
     license text of the shipped copy (`content/pr/THIRD-PARTY-NOTICES.md`, see `lib/notices.ts`) is on the page exactly as in the copy. */
  const noticesPath = product.match(/\bnotices:\s*'([^']+)'/)?.[1];
  if (!noticesPath) fail.push('[pr] PR_LEGAL.notices 가 비어 있다 — 제3자 라이선스 고지 면이 없다(PRD §8 "앱과 사이트에", PR repo gtm/legal/third-party-notices.md)');
  else {
    const unesc = (s) => s.replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
    const licenses = [...read(path.join(process.cwd(), 'content/pr/THIRD-PARTY-NOTICES.md')).replace(/\r\n?/g, '\n').matchAll(/^```[^\n]*\n([\s\S]*?)\n```$/gm)].map((m) => m[1]);
    if (!licenses.length) fail.push('[pr] content/pr/THIRD-PARTY-NOTICES.md 에 라이선스 원문(``` 블록)이 없다 — 사본이 비었거나 형식이 바뀌었다');
    for (const [from, at] of [['/pr.html', noticesPath], ['/ko/pr.html', '/ko' + noticesPath]]) {
      const page = pages.find((x) => rel(x) === at + '.html');
      const linker = pages.find((x) => rel(x) === from);
      if (!page) { fail.push(`[pr] ${at} 가 구워지지 않았다 — PR_LEGAL.notices(${noticesPath})가 가리키는 면이 없다`); continue; }
      if (linker && !read(linker).includes(`href="${at}"`)) { fail.push(`[pr] ${from} 에 제3자 고지 링크(${at})가 없다`); continue; }
      const pres = [...read(page).replace(/<script[\s\S]*?<\/script>/g, '').matchAll(/<pre(?:\s[^>]*)?>([\s\S]*?)<\/pre>/g)].map((m) => unesc(m[1]).replace(/^\n/, ''));   // a browser drops one newline right after <pre> (React adds one when the text starts with a newline)
      const lost = licenses.filter((l) => !pres.includes(l));
      if (lost.length) fail.push(`[pr] ${at} 에서 라이선스 원문 ${lost.length}개가 사본과 다르다(첫 줄: "${lost[0].split('\n')[0]}") — 원문은 한 글자도 바꾸지 않는다`);
      else if (licenses.length) ok.push(`[pr] ${at} 라이선스 원문 ${licenses.length}개 보존 · ${from} 에서 링크`);
    }
  }
  const prPro = prv('checkoutPro'), prFree = prv('checkoutFree');
  const aeCheckout = product.match(/export const CHECKOUT_URL =\s*'([^']+)'/)?.[1];
  /* A gated button is honest only before its day; on or after it the build must carry the link. */
  const gated = (a, day) => /data-pending="opens"/.test(a) && !/\shref="/.test(a) && (!day || today < day);
  const hrefOf = (a) => a.match(/\shref="([^"]*)"/)?.[1];
  for (const r of PR_PAGES) {
    const p = pages.find((x) => rel(x) === r);
    if (!p) continue;   // [routes] already stops it
    const html = read(p);
    const body = text(html);
    /* source ⟦D…⟧ markers and unfilled placeholders must not reach the screen */
    if (body.includes('⟦')) fail.push(`[pr] ${r} 에 원문 확인 표식(⟦…⟧)이 새어 있다`);
    const ph = body.match(/\{[a-zA-Z]+\}/);
    if (ph) fail.push(`[pr] ${r} 에 안 채운 자리표시자 ${ph[0]} — lib/copy.ts prNums 에 없거나 컴포넌트가 안 채웠다`);
    /* the shell defaults to the AE checkout — an AE link here means PrPage forgot `buy` */
    if (aeCheckout && html.includes(aeCheckout)) fail.push(`[pr] ${r} 에 AE 결제 링크가 있다 — PR 면의 구매 버튼은 전부 PR.checkoutPro 여야 한다`);
    /* price sheet = exactly two links: the Pro button (`data-price-cta`) and the free checkout (Price.tsx) */
    const price = html.match(/<section[^>]*id="price"[\s\S]*?<\/section>/);
    const links = price ? price[0].match(/<a\s[^>]*>/g) || [] : [];
    const cta = links.filter((a) => /data-price-cta/.test(a)), rest = links.filter((a) => !/data-price-cta/.test(a));
    if (!price) fail.push(`[pr] ${r} 에 가격 판(#price)이 없다`);
    else if (cta.length !== 1 || rest.length !== 1) fail.push(`[pr] ${r} 가격 판의 링크 ${links.length}개(Pro 버튼 ${cta.length}) — Pro 버튼 하나 + 무료판 하나여야 한다`);
    else if (!(hrefOf(rest[0]) || '').startsWith(prFree || '\0') && !gated(rest[0], launchOn) && !/data-pending="checkout"/.test(rest[0]))
      fail.push(`[pr] ${r} 가격 판의 둘째 링크가 무료판 결제(PR.checkoutFree)가 아니다(${hrefOf(rest[0]) || 'href 없음'})`);
    else ok.push(`[pr] ${r} 가격 판 = Pro 버튼 + 무료판`);
    /* filled (purchase) buttons = PR Pro checkout, or gated before the checkout day. Free version and bundle are outlines (REBRAND §9.9 ③). */
    for (const a of html.match(/<a\s[^>]*>/g) || []) {
      const cls = a.match(/\sclass="([^"]*)"/)?.[1] || '';
      const filled = /(^|\s)(btn-fill|buy|rail)(\s|$)/.test(cls) || (/(^|\s)circ(\s|$)/.test(cls) && /(^|\s)fill(\s|$)/.test(cls));
      if (!filled) continue;
      const href = hrefOf(a);
      if (!href && /data-pending="checkout"/.test(a)) continue;   // empty link — the checkoutPro failure above already says so
      if (!href && /data-pending="opens"/.test(a)) {
        if (!gated(a, opensOn)) fail.push(`[pr] ${r} 의 채움 버튼(${cls})이 결제일(${opensOn})이 지났는데도 닫혀 구워졌다`);
        continue;
      }
      if (!prPro || !href || !href.startsWith(prPro)) fail.push(`[pr] ${r} 의 채움 버튼(${cls})이 PR Pro 결제가 아닌 곳(${href || 'href 없음'})으로 간다`);
    }
  }
}

/* ── PR 업데이트 면 (`/pr/update` · `/ko/pr/update`, 2026-11-16) ─────────────────────────────────────────────
   패널의 version.json `url`(PR repo `scripts/release/version-json.mjs` RELEASE_NOTES_URL = SITE + /pr/update)이 가리키는 **계약 경로**다. 출시 당일 이 주소가 404 였다 —
   새 버전이 나오면 패널의 "업데이트 있음" 안내가 사람을 여기로 보낸다. 본다: 두 언어가 구워졌고 · 정규 주소가 계약 주소이고 · 현재 버전(`PR.version`)의 내려받기 링크 둘
   (Windows · macOS zip)과 그 버전 .zxp 의 SHA-256 이 본문에 있고 · 안 채운 자리표시자가 없고 · 사이트맵에 있다. 릴리스 노트 항목 없이 `PR.version` 만 올리는 일은
   빌드가 먼저 막는다(`lib/prReleases.ts`). */
{
  const ver = product.match(/\bversion:\s*'(\d+\.\d+\.\d+)'/)?.[1];
  const dl = product.match(/export const DIST_BASE\s*=\s*'([^']+)'/)?.[1];
  const site = product.match(/export const SITE\s*=\s*'([^']+)'/)?.[1];
  const sha = read(path.join(process.cwd(), 'lib/prReleases.ts')).match(/sha256:\s*'([0-9a-f]{64})'/)?.[1];
  const sitemap = fs.existsSync(path.join(OUT, 'sitemap.xml')) ? read(path.join(OUT, 'sitemap.xml')) : '';
  if (!ver || !dl || !site || !sha) fail.push('[pr-update] lib/product.ts 의 PR.version · DIST_BASE · SITE 또는 lib/prReleases.ts 의 첫 sha256 을 못 읽었다');
  else {
    for (const r of PR_UPDATE_PAGES) {
      const p = pages.find((x) => rel(x) === r);
      if (!p) { fail.push(`[pr-update] ${r} 가 구워지지 않았다 — 패널 version.json 의 url(${site}/pr/update)이 404 가 된다`); continue; }
      const html = read(p);
      const at = r.replace(/\.html$/, '');
      const canon = html.match(/<link[^>]*rel="canonical"[^>]*href="([^"]*)"/)?.[1];
      if (canon?.replace(/\/$/, '') !==`${site}${at}`) fail.push(`[pr-update] ${r} 의 canonical(${canon})이 ${site}${at} 가 아니다`);
      const miss = ['win', 'mac'].map((os) => `${dl}/pr/younameit-pr-${ver}-${os}.zip`).filter((u) => !html.includes(`href="${u}"`));
      if (miss.length) fail.push(`[pr-update] ${r} 에 현재 버전(${ver}) 내려받기 링크가 없다: ${miss.join(' · ')}`);
      if (!html.includes(sha)) fail.push(`[pr-update] ${r} 에 첫 릴리스 항목의 .zxp SHA-256 이 없다`);
      const ph = text(html).match(/\{[a-zA-Z]+\}/);
      if (ph) fail.push(`[pr-update] ${r} 에 안 채운 자리표시자 ${ph[0]}`);
      if (!sitemap.includes(`${site}${at}</loc>`)) fail.push(`[pr-update] sitemap.xml 에 ${site}${at} 가 없다`);
      if (!fail.some((f) => f.startsWith(`[pr-update] ${r}`))) ok.push(`[pr-update] ${r} 구워짐 · 정규 주소 · 내려받기 링크 둘 · SHA-256 · 사이트맵`);
    }
  }
}

/* ── 사용법 생성물 — 출고본 태그에서 읽었나 ───────────────────────────
   `lib/docsUsage.ts` 는 `DOCS_PLUGIN_REF` 개발 우회로도 찍힌다(v2.8.0 이 나오기 전에 화면을 개발하는 용도). 그 상태로 나가면
   사이트가 안 나간 문서를 광고한다 — 카탈로그를 워킹트리가 아니라 태그에서 읽는 이유와 같다(생성기 머리말). */
{
  const ver = product.match(/export const VERSION\s*=\s*'(\d+\.\d+\.\d+)'/)?.[1];
  const src = read(path.join(process.cwd(), 'lib/docsUsage.ts')).match(/DOCS_USAGE_SRC\s*=\s*"([^"]*)"/)?.[1];
  if (!src) fail.push('[usage] lib/docsUsage.ts 에서 DOCS_USAGE_SRC 를 못 읽었다 — npm run build:docs');
  else { const v = usageSrcVerdict(src, ver); ({ ok, warn, fail }[v.level]).push(v.msg); }
  for (const p of pages) if (/VERIFY/.test(text(read(p)))) fail.push(`[usage] ${rel(p)} 에 VERIFY 표식이 새어 있다`);
}

/* ── 앵커 — 같은 페이지 `#id` 와 다른 페이지 `/path#id` 가 가리키는 id 가 실재하나 ──────────
   구운 HTML 의 `id="…"` 만 본다(클라이언트에서 생기는 id 는 없다). 해시 리다이렉트(`Usage.tsx` HASH_REDIRECT)는 **외부** 옛 링크용이라
   여기서는 면제하지 않는다 — 사이트 안에 옛 앵커가 남아 있으면 그게 결함이다. */
{
  const idsOf = new Map(pages.map((p) => [rel(p), new Set([...read(p).matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]))]));
  const fileOf = (u) => (u === '/' ? '/index.html' : u.replace(/\/$/, '') + '.html');
  let n = 0;
  for (const p of pages) {
    const src = read(p);
    for (const m of src.matchAll(/href="(\/[^"#?]*)?#([^"]+)"/g)) {
      /* JS 가 처리하는 버튼(`role="button"` — 푸터 *쿠키 설정* `#cookies` 는 동의 배너를 다시 연다)은 앵커가 아니다. 켜는 날 이 검사가 배포를 막았다(2026-10-20 켠 상태 시험). 링크가 있는지는 [analytics] 가 본다. */
      const tag = src.slice(src.lastIndexOf('<', m.index), src.indexOf('>', m.index) + 1);
      if (/\srole="button"/.test(tag)) continue;
      const target = m[1] ? fileOf(m[1]) : rel(p);
      const ids = idsOf.get(target);
      if (!ids) continue;   // 정적 페이지가 아닌 경로(외부 · 파일)는 이 검사의 몫이 아니다
      n++;
      if (!ids.has(decodeURIComponent(m[2]))) fail.push(`[anchors] ${rel(p)} 의 링크 ${m[1] || ''}#${m[2]} 가 ${target} 에 없는 id 를 가리킨다`);
    }
  }
  ok.push(`[anchors] 앵커 링크 ${n}개 확인`);
}

/* ── [livesource] 라이브 프로덕션 배포의 소스 커밋이 이 HEAD 의 조상인가 (`--release` 만) ─────────
   AE 와 PR 두 레인이 같은 Pages 프로젝트 `younameit` 에 배포한다. 한쪽이 origin/main 에 없는 커밋으로 배포한 뒤 다른 쪽이
   origin/main 에서 배포하면 앞 레인의 라이브 변경이 조용히 되돌아간다 — 11-24 롤백, 2026-11-29 AE v2.11.0 배포가 PR 레인의
   c608b0e(사업자 전화번호) · b21b04e · 8843af9 를 지워 개인 휴대폰 번호가 다시 떴다. 그래서 배포 전에 라이브 소스를 품고 있는지 본다.
   못 읽으면(wrangler 로그인 · 네트워크) 실패로 멈춘다 — 확인 못 한 채 배포하는 것이 바로 그 사고다. */
if (process.argv.includes('--release')) {
  const { execFileSync } = await import('node:child_process');
  const sh = (cmd, args) => execFileSync(cmd, args, { cwd: process.cwd(), encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], shell: process.platform === 'win32' });
  let src = '';
  try {
    const list = JSON.parse(sh('npx', ['wrangler', 'pages', 'deployment', 'list', '--project-name=younameit', '--environment=production', '--json']));
    src = String(list[0]?.Source || '').trim();
  } catch (e) {
    fail.push(`[livesource] 라이브 프로덕션 배포 목록을 못 읽었다(${String(e.message || e).split('\n')[0]}) — wrangler 로그인 확인 뒤 다시`);
  }
  if (src) {
    let ancestor = false;
    try { sh('git', ['merge-base', '--is-ancestor', src, 'HEAD']); ancestor = true; } catch { /* exit 1 = 조상 아님 · 128 = 커밋 없음 */ }
    if (ancestor) ok.push(`[livesource] 라이브 소스 ${src} 가 HEAD 의 조상이다`);
    else fail.push(`[livesource] 라이브 프로덕션 소스 ${src} 가 이 HEAD 에 없다 — 다른 레인이 이 브랜치 밖의 커밋으로 배포했다. 그 커밋을 먼저 합쳐라(git fetch 후 merge). 그대로 배포하면 그 변경이 라이브에서 사라진다`);
  }
}

/* ── 보고 ───────────────────────────────────────────────────────── */
const uniq = (a) => [...new Set(a)];
for (const l of uniq(ok)) console.log('  ok   ' + l);
for (const l of uniq(warn)) console.log('  WARN ' + l);
for (const l of uniq(fail)) console.log('  FAIL ' + l);
console.log(`\n페이지 ${pages.length} · 통과 ${uniq(ok).length} · 경고 ${uniq(warn).length} · 실패 ${uniq(fail).length}`);
process.exit(uniq(fail).length ? 1 : 0);
