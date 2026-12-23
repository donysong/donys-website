// syncFonts.mjs — 원스토어 ONE 모바일고딕(본문 Regular·Bold + 제목체) 공식 OTF 를 빌드 전에 준비한다.
// 🔴 이 사이트 repo 는 공개다. 라이선스(원스토어 · https://www.onestorecorp.com/sv/fordev_font/ (2026-12 부터 404)): 상업 이용·웹사이트 탑재(임베딩) 가능,
//    **글꼴 파일의 수정·재배포 금지** → 파일을 git 에 올리지 않는다(.gitignore `assets/fonts/one-mobile/`).
//    변환(woff2·서브셋)도 안 한다 — 공식 zip 의 OTF 를 그대로 탑재한다(next/font/local 이 해시 이름으로 굽는다).
// + GS 혜자로운 Bold(GS리테일 · https://hyejaroun.com) — 국문 빨간 잉크 판 제목 전용(오너 2026-10-26). 웹폰트 탑재 허용 · 수정·재배포 금지 · BI/CI(브랜드명·슬로건) 용도 금지.
// 순서: assets/fonts/one-mobile/ 에 이미 있으면 그대로 · 없으면 공식 zip 두 개를 받아 bsdtar 로 푼다(윈도는 System32 의 tar — Git Bash 의 GNU tar 는 zip 을 못 푼다).
// 2026-12-23: 원스토어 사이트가 개편되며 글꼴 페이지와 zip 이 404 가 됐다 → 인터넷 아카이브가 그 주소에서 받아 둔 같은 zip 을 쓴다. 받은 OTF 는 SHA-256 으로 대조한다(그 전까지 쓰던 파일의 값).
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dst = join(root, 'assets/fonts/one-mobile');
const FILES = {
  'ONE Mobile OTF Regular.otf': { zip: 'ONE Mobile Regular.zip', sha: 'a81196afe6451e536ff885702d6699e291b78104168ae836a11bf9b4aeefbc28' },
  'ONE Mobile OTF Bold.otf': { zip: 'ONE Mobile Regular.zip', sha: '4d982597603c3881a200a02794f5dc1c1be7362166c2fa513c58a66552960d1c' },
  'ONE Mobile Title OTF.otf': { zip: 'ONE Mobile Title.zip', sha: '631734338956bede006c48ecbfcbfd9b291d95797647b84581ba30baf8b5f794' },
};
const BASE = 'https://web.archive.org/web/20260206143301id_/https://www.onestorecorp.com/assets/fonts/';
const TAR = process.platform === 'win32' ? join(process.env.SystemRoot || 'C:/Windows', 'System32/tar.exe') : 'tar';
mkdirSync(dst, { recursive: true });
const need = Object.keys(FILES).filter((f) => !existsSync(join(dst, f)));
if (need.length) {
  const work = mkdtempSync(join(tmpdir(), 'onemobile-'));
  for (const zip of new Set(need.map((f) => FILES[f].zip))) {
    const zp = join(work, zip);
    // curl(윈10+ · 맥 기본) — 보관소가 Node fetch 에는 429 를 준다(2026-12-23 실측). -f = HTTP 오류면 실패로 끝난다.
    try { execFileSync('curl', ['-fsSL', '--retry', '2', '-o', zp, BASE + encodeURIComponent(zip)], { stdio: ['ignore', 'ignore', 'inherit'] }); }
    catch { console.error(`✗ ${zip} 받기 실패 — 앞서 빌드한 폴더의 assets/fonts/one-mobile/ 을 복사해도 된다`); process.exit(1); }
    execFileSync(TAR, ['-xf', zp, '-C', work]);
  }
  for (const f of need) {
    const from = join(work, f);
    if (!existsSync(from)) { console.error(`✗ ${f} 가 공식 zip 에 없다 — 원스토어 배포본이 바뀌었는지 확인`); process.exit(1); }
    const sha = createHash('sha256').update(readFileSync(from)).digest('hex');
    if (sha !== FILES[f].sha) { console.error(`✗ ${f} 의 SHA-256 이 다르다(${sha}) — 받은 파일을 쓰지 않는다`); process.exit(1); }
    copyFileSync(from, join(dst, f));
  }
}
const HJ = join(root, 'assets/fonts/one-mobile/GSHYEJAROUN-Bold.otf');
if (!existsSync(HJ)) {
  const res = await fetch('https://hyejaroun.com/public/downloads/gs-hyejaroun/GSHYEJAROUN-Bold.otf');
  if (!res.ok) { console.error(`✗ GS 혜자로운 받기 실패 ${res.status}`); process.exit(1); }
  writeFileSync(HJ, Buffer.from(await res.arrayBuffer()));
}
console.log(`ONE 모바일고딕 ${Object.keys(FILES).length}개 준비 → assets/fonts/one-mobile/ (git 에 안 올라간다)`);
