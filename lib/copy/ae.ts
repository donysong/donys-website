/* `ae` 페이지 사전 — EN/KO. 🔴 이 파일은 **이 페이지 레인만** 고친다.
   v3.3 에 같은 문장이 이미 있으면 새 키를 만들지 말고 그 키를 그대로 써라(EN 번역이 붙어 있다).

   재사용 중인 v33 키(여기 다시 적지 마라 — `lib/copy/v33.ts` 가 정본이다):
     r1.* ~ r4.*  역할 카드 4장 · role.l · role.hint · role.say
     meta.once · meta.two · meta.refund   히어로 도장 3
   셸 키(`shared.ts`): s.brand · s.docs · s.buy · s.buy.price

   🔴 숫자는 박지 마라 — {scripts} {motion} {textPresets} {gradients} {curves} {expressions}
   {tools} {skills} {effects} {price} {version} 는 `lib/copy.ts` 가 `lib/product.ts` 로 채운다.
   {rest}(= Docs 로 넘기는 나머지 툴 수)와 {portal}(= `PORTAL_URL`)만 컴포넌트가 채운다 — `lib/copy.ts` 의
   자리표시자 표에 없어서다(Features · Faq · Specs).
   🔴 사이트는 **출고 태그**를 설명한다, 플러그인 HEAD 가 아니다 — 숫자·툴·화면 전부 (`lib/product.ts` 주석).
   🔴 `#price` 안의 문자열에는 `<a` 를 넣지 마라 — deployCheck `[price]` 가 세운다(가격 섹션 CTA 0 규칙).
   🔴 낱말·말투 정본 = 플러그인 `donys/docs/VOICE_AND_TERMS.md` §2~§3 — 컴퓨터(machine·기기 금지) ·
   activate/deactivate(release·인증 금지) · 불투명도(투명도 = 반대 뜻) · 속성 · US 철자 · KO 합니다체(안내에 명령형 금지). */
import type { Dict } from './types';

const AE: Dict = {
  en: {
    /* 히어로 스탬프 — v33 은 `한 번 결제`인데 이 페이지의 사양표가 `일회 구매`라 용어가 갈렸다.
       프로토4(확정본) 쪽으로 맞춘다. EN 은 v33 그대로. */
    'ae.meta.once': 'Pay once',
    'ae.meta.two': '2 computers',
    'ae.meta.refund': '14-day refund',


    /* 🔴 역할 카드 4장 — v3.3 에서 온 섹션이지만 **KO 는 프로토4 가 다시 썼다.**
       v33 의 국문은 반말·축약("매 프로젝트" · "네 레이어에" · "원하면 고쳐라")이고
       이 페이지 전체는 존댓말이다. `r1.*` 를 그대로 쓰면 구매자가 처음 읽는 섹션에서
       말투가 한 번 튄다. EN 은 v33 그대로 재사용한다(번역이 갈라질 이유가 없다).
       🔴 v33 의 `r1.*` 자체를 덮지 않는다 — 덮으면 다른 페이지 사전까지 조용히 이긴다. */
    /* ── 네비 · 판 이름 ───────────────────────────────────────── */
    'ae.nav.show': 'Videos',
    'ae.nav.what': 'Features',
    'ae.nav.price': 'Free · Pro',
    'ae.nav.faq': 'FAQ',
    'ae.plate.show': 'Videos',
    'ae.plate.posi': 'All-in-one AE plugin',
    'ae.plate.what': 'Features',
    'ae.plate.news': 'What’s new',
    'ae.plate.price': 'Free and Pro',
    'ae.plate.faq': 'Common questions',

    /* ── 히어로 ──────────────────────────────────────────────── */
    /* 🔴 페이지의 유일한 약속문이다 — 락업 **아래**, 잉크색, 20px 이상. 전엔 14px 링크색으로 락업 위에 있었다. */
    'ae.hero.promise': 'Focus on the idea.|Leave the repetitive work to the plugin.',
    'ae.hero.plugin': 'AE PLUGIN',
    'ae.hero.sub': 'After Effects 2022+ · Windows · macOS · v{version}',
    'ae.hero.buy.note': 'Pay once',
    'ae.hero.specs': 'See the specs →',
    'ae.hero.install': 'Already bought?',
    /* 홈 브랜드 영상(home/Film.tsx). `play` = 버튼 라벨(R1 · 동사로 시작) — aria 이름도 이 낱말로 시작한다(보이는 라벨 ⊂ 이름).
       `{n}` 은 Film.tsx 의 `SECONDS` 가 채운다(영상 길이는 사전이 아니라 파일 옆에 산다). 자막은 영상에 구워져 있다.
       구 몽타주 키(`ae.hero.rot.tag` · `ae.hero.cap`)는 2026-10-05 몽타주와 같이 지웠다. */
    'ae.film.title': 'You Name It brand film',
    'ae.film.soundOn': 'Turn sound on',
    'ae.film.soundOff': 'Turn sound off',
    'ae.film.subs': 'English and Korean subtitles are part of the picture.',
    'ae.meta.chat': 'Chat needs your own AI plan',

    /* ── 01 결과 영상 ── */
    'ae.show.sequence-layers': 'Offset layers by a set number of frames.',
    'ae.show.depth-wash': 'Add a depth transition on a cut.',
    'ae.show.pattern-lab': 'Turn footage into dot, hatch or ASCII patterns.',
    'ae.show.fit-precomps': 'Match precomp lengths without opening them.',
    'ae.show.depth-focus': 'Add depth of field and move the focus.',
    'ae.show.start-marker': 'Drag a marker to set where a precomp starts.',
    'ae.clip.sequence-layers': 'Sequence Layers: three stacked layer bars line up one after another when you press Apply',
    'ae.clip.fit-precomps': 'Fit Precomps: three bars of different lengths stretch to the full timeline in one click',
    'ae.clip.start-marker': 'Start Marker: dragging the marker moves the point where the layers start',
    'ae.clip.depth-wash': 'Depth Pass Wash transition: color spreads through a statue by depth and turns into the next shot',
    'ae.clip.depth-focus': 'Depth Pass: focus moves between a palace roof, trees and the buildings behind it',
    'ae.clip.pattern-lab': 'Pattern Lab: a walking deer drawn in dots, then lines, then characters',
    'ae.hero.free.note': 'We email you the link',
    'ae.hero.pc': 'We email you the link. Install it on your computer.',

    /* ── 02 포지셔닝 ─────────────────────────────────────────── */
    'ae.posi.myth': 'No more dull,<br>painful busywork.',
    'ae.posi.plain': 'Line up layers or match precomp lengths with a button in Toolbox. If there’s no tool for it, try asking Chat.',
    'ae.posi.plain2': 'Results go into the comp you have open, as layers and keyframes you can edit as usual.',

    /* ── 03 기능 ─────────────────────────────────────────────── */
    'ae.what.h': 'Seven panels',
    'ae.what.tag': 'Open the ones you need<br>from the Window menu.',

    'ae.f1.alt': 'Chat panel with the model picker, trust mode and lint',
    /* 컷 = v2.7.1 태그 · 신뢰 모드 OFF(기본값) · 새 탭(in 0 out 0) — 2026-09-28 재촬영(`tools/promo/panelSpot.mjs`). */
    'ae.f1.cap': 'The Chat panel. Unless you turn on trust mode, it asks before every change to your comp.',
    /* 🔴 쉼표 뒤에서 끊는다(2026-09-28 재인) — 쉼표 앞뒤가 한 줄에 섞여 접히면 `SAY IT, IT LANDS ON / LAYERS` 가 된다.
       국문 표제는 쉼표가 없어 그대로 둔다. */
    'ae.f1.h': 'Describe it, get keyframes',
    'ae.f1.p1': 'Type “offset the title letters by 2 frames, soft overshoot” and the keyframes go into your comp. Don’t like it? Go back to a checkpoint. Install Claude Code or Codex on your computer and sign in with your own account.',
    'ae.f1.p2': 'It runs on <b>Claude Code</b> or <b>Codex</b>, installed on your computer and signed in with <b>your own plan</b>. The panel walks you through installing and signing in. We don’t sell tokens.',
    'ae.f1.li': [
      '<b>Reads</b> the comp you are in before it changes anything',
      'Anything that changes your comp <b>asks first</b> · checkpoints and undo',
      'Lint checks for stray fonts, overlaps and low contrast <b>with one button</b>',
    ],

    /* 판 = Click React — 히어로(판 교대)·후킹 6장·역할 카드 어디에도 없는 툴이다. 같은 증거를 두 번 쓰지 않는다. */
    /* 판 = 실제 Toolbox 클립(v2.7.1 · 16:9) — 버튼 셋에 차례로 올린다. 툴 이름은 패널 정본이라 국문에서도 영문. */
    'ae.f2.alt': 'Toolbox panel, with a preview playing on the hovered button',
    'ae.f2.cap': 'The Toolbox panel. Overshoot and Sequence Layers are playing here.',
    'ae.f2.h': '{scripts} tools for keyframes, layers, precomps and shapes',
    'ae.f2.p1': 'Press a button to center an anchor or clean up keyframes. Not sure what a tool does? Hover over it and a preview plays on the button.',
    'ae.f2.p2': 'The preview on each button is <b>16 frames rendered in real AE</b>, so you see what comes out <b>before you press</b>. Settings you have dialed in freeze into <b>your own button</b>.',
    'ae.f2.li': [
      'Find it by category or search',
      'Hover a button to watch what it does before you press',
      '<b>Your own button</b>, with its arguments saved',
    ],

    'ae.hook1.p': 'Pick position, rotation, scale or opacity and give each layer a different value, by step, range or formula. They’re plain values, not expressions, so they’re easy to edit later.',
    'ae.hook2.p': 'Puts an effector rig on the selected layers. Move the null and scale and opacity change, nearest layers first. You can adjust the radius and falloff.',
    'ae.hook3.p': 'Pick a layout and each cell gets a shape or precomp layer, with its own entrance animation.',
    'ae.hook4.p': 'Adds markers to match your audio, at onsets (like bass hits) or on the tempo. No more tapping them in by hand.',
    'ae.hook5.p': 'Types Korean in order, ㅎ → 하 → 한, with a blinking cursor. Typing presets made for Latin text can’t do this.',
    'ae.hook6.p': '12 patterns, from dots, hatch, halftone and ASCII to brush styles like watercolor and crayon. Shape them with sliders and bake to vector or PNG. Feed in a layer and the pattern density follows its brightness.',
    'ae.docs.txt': 'See how to use the other {rest} tools in the Docs.',
    'ae.docs.btn': 'See all {scripts} tools',

    /* 컷 = **Motion 탭**(v2.7.1 태그 · 위치 4 · 회전 4 · 스케일 4 · 믹스 14 = {motion}) — 2026-09-28 재촬영. 이 절(등장·퇴장)의 판이다. */
    'ae.f3.alt': 'Library panel, Motion tab',
    'ae.f3.cap': 'The Library panel. {motion} motion presets, grouped by position, rotation, scale and mix.',
    'ae.f3.h': 'Separate presets for in and out',
    'ae.f3.p1': 'Put one preset on the entrance and another on the exit of the same property. Drag timeline markers to set where they start. The Assets tab searches GIPHY, Pexels and Freesound.',
    'ae.f3.p2': 'Once it’s applied, keep tuning it on the Effect Controls sliders. Apply it again and it <b>won’t overwrite the values you set.</b>',
    'ae.f3.li': [
      '<b>{motion}</b> motion presets <i>baked from spring physics</i>',
      '<b>{textPresets}</b> text presets, <i>including 4 that animate variable-font axes</i>',
      '<b>{gradients}</b> gradients · <b>{effects}</b> effect presets',
      '<b>Capture</b> a comp effect stack <b>as your own preset</b> · export it as a pack',
    ],

    'ae.f4.alt': 'Curves panel, the bezier easing editor',
    'ae.f4.cap': 'The Curves panel. Read gets the easing from AE, Apply puts it on your keyframes.',
    'ae.f4.h': 'Copy and paste keyframe easing',
    'ae.f4.p1': 'Read the easing from one keyframe and apply it to others. To shape your own, drag the handles or type numbers. Expressions have their own panel, and edits there apply after 0.6 seconds.',
    'ae.f4.p2': 'Edit an expression and it <b>applies itself 0.6 seconds later</b>, so there is no toggling back and forth to check.',
    'ae.f4.li': [
      '<b>{curves}</b> easing curves · save your own',
      '<b>{expressions}</b> expressions · 11 bundles',
      'Springs <b>baked to keyframes</b> <i>with no expressions, so playback stays light</i>',
    ],

    'ae.f5.cap': 'The Custom 1 panel, with the curve editor, expressions and gradients next to the tools.',
    'ae.f5.h': 'A panel with just what you use',
    'ae.f5.p1': 'Pick tools, presets and curves and put them where you want. Save a layout for each job and switch from the dropdown.',
    'ae.f5.p2': 'Save several layouts and swap them from a dropdown. Export one to a file and carry it to another computer.',
    'ae.f5.li': [
      'A coordinate grid <i>with cells from 24 to 160px that push each other aside when they overlap</i>',
      '<b>Several</b> saved layouts · pass them around as files',
    ],

    /* ── 05 새로 들어온 것 (가격 아래 — 오너 2026-09-29) ───────────────────────────────────── */
    'ae.news.h': 'What’s new',
    'ae.news.tag': 'Minor updates are free.',
    /* 🔴 항목·버전·날짜는 `lib/releases.ts` 에서 읽는다(News.tsx). 손으로 쓴 카드 3장은 전부 `v2.7.1` 딱지였는데
       그중 둘이 v2.6.0 기능이었다 — 손으로 쓰면 버전이 거짓말을 한다. */
    'ae.news.all': 'All release notes →',

    /* ── 04 Free · Pro (구매 버튼 하나 = `s.buy` · 무료 다운로드 폼 = Free 칸 — Price.tsx 머리 주석) ────────── */
    /* 2026-10-15 오너 — v2.10.0 부터 Free/Pro. Free = Library · Curves · Expressions · Support + Toolbox {freeTools}개. Pro = Chat · Custom + Toolbox {proTools}개.
       Pro 한 줄 = *"tell AE what to do in words (Chat) + tools you won't easily find elsewhere"*(10-15 오너: 절대형 "nobody else has"·"다른 곳에 없는" 을 낮췄다 — 비교 주장은 입증 부담이 크다).
       🔴 경쟁 제품 이름·비교·"없다"류 단정을 쓰지 마라. */
    'ae.price.h': 'Pro is a one-time payment',
    'ae.price.free.l': 'Free',
    'ae.price.free.amount': '$0',
    'ae.price.free.keep': 'No card needed. Enter your email and we’ll send the download link.',
    'ae.price.free.list': ['Library', 'Curves', 'Expressions', 'Support', '{freeTools} Toolbox tools'],
    'ae.price.pro.l': 'Pro',
    /* §16-1·15·16 (2026-09-28) — 구 "왜 구독이 아닌가" 카드는 걷었다. 🔴 `lifetime`·평생 금지(약관 §4 — 메이저는 유료일 수 있다). */
    'ae.price.amount': '{price}',
    /* 가격 옆 한 줄 = 구 카드의 결론 문장(`why.p3` 둘째 문장) 그대로. 새 주장 0. */
    'ae.price.keep': 'You can skip updates and keep using the version you have.',
    'ae.price.pro.lead': 'Everything in Free, plus',
    'ae.price.pro.list': ['<b>Chat</b>: tell AE what to do in words. You need your own Claude or ChatGPT plan.', '<b>Custom</b> panel: arrange tools, presets and curves yourself', '<b>{proTools} Pro-only Toolbox tools</b>'],
    /* 약속 셋 + 포함 셋은 Pro 칸 밑 캡션 한 줄로 합친다(칸이 둘이 되면서 구 큰 약속 목록 `.pvow` 는 걷었다). */
    'ae.price.vow': ['Pay once', 'No subscription', 'Minor updates free'],
    'ae.price.incl': ['All seven panels', 'Two computers', '14-day refund'],
    /* 구 `ae.after.*`(결제한 뒤 3단계)는 2026-09-29 오너 1-8 로 가격 판에서 뺐다 — Docs `docs.step1~3` 이 같은 순서를 갖는다. */

    /* ── 06 FAQ — 🔴 답은 판정어 한 마디로 시작한다 ──────────── */
    'ae.faq.h': 'Common questions',
    'ae.faq.tag': 'Anything else?<br>support@younameit.works',
    'ae.faq.g1': 'Work',
    'ae.faq.g2': 'Technical',
    'ae.faq.g3': 'License',
    'ae.q1.q': 'Where does my work go?',
    /* 🔴 구 판정어 `Nowhere` 는 거짓이었다 — Chat 은 입력과 컴프에서 읽은 내용을 유저 계정으로 Anthropic/OpenAI 에 보낸다. */
    'ae.q1.v': 'Only when you use Chat',
    'ae.q1.a': 'Everything except Chat runs on your computer, including Depth Pass and Face Track. Chat sends what you type and what it reads from your comp to Anthropic or OpenAI, through your own Claude Code or Codex account. <b>Your work never reaches our servers.</b>',
    'ae.q2.q': 'Type one brief and get a finished video?',
    'ae.q2.v': 'No',
    'ae.q2.a': 'It won’t make a whole video for you. It’s for <b>one job at a time</b>, like animating a title or cleaning up layers. The result comes in as layers, so you can keep working on it.',
    'ae.q3.q': 'Can I edit what comes out?',
    'ae.q3.v': 'Yes',
    'ae.q3.a': 'Whether you used a button or Chat, you get <b>ordinary AE layers, keyframes and expressions</b>. They stay even if you remove the plugin.',
    'ae.q4.q': 'What do I need to use Chat?',
    'ae.q4.v': 'Your own AI plan',
    'ae.q4.a': 'You need <b>Claude Code</b> or <b>Codex</b>. Sign in to Claude Code with a Claude Pro or Max account, or to Codex with a ChatGPT account. You can use an API key instead of a plan, and then your own account is billed for what you use. AI costs aren’t included in the plugin price. <b>Every panel except Chat</b> works without an AI plan.',
    'ae.q5.q': 'Do I need an internet connection?',
    'ae.q5.v': 'Partly',
    'ae.q5.a': 'Toolbox, Library, Curves and Expressions work offline. <b>Chat needs a connection.</b> The license is checked once every seven days, and you can keep working offline for up to 30 days.',
    'ae.q6.q': 'Which After Effects does it run on?',
    'ae.q6.v': '2022 and up',
    'ae.q6.a': 'Windows and macOS both. It installs with the free ZXP Installer (<a href="/ae/docs#install">install guide</a>).',
    'ae.q7.q': 'Does Depth Pass run on every computer?',
    'ae.q7.v': 'Not on Intel Macs',
    'ae.q7.a': 'On macOS it runs <b>on Apple Silicon only</b>. On Windows it uses the graphics card, or the CPU if that doesn’t work. It downloads about 110 MB the first time.',
    'ae.q8.q': 'Is it a subscription?',
    'ae.q8.v': 'No',
    'ae.q8.a': 'You pay once. Polar handles checkout.',
    'ae.q9.q': 'How many computers can I use it on?',
    'ae.q9.v': 'Two',
    'ae.q9.a': 'Two active at a time. When you change computers you deactivate one yourself, from the customer portal or inside the panel, and activate the new one. To <a href="{portal}" target="_blank" rel="noopener">manage your computers</a>, sign in with the email you paid with.',
    'ae.q10.q': 'Do updates cost extra?',
    'ae.q10.v': 'Minors are free',
    'ae.q10.a': 'When a notice shows up in the panel, you can install the update right there. A major version may be a paid upgrade.',
    'ae.q11.q': 'Can I get a refund?',
    'ae.q11.v': '14 days',
    /* 사실 = `/refund` (14일 · 이유 안 물음 · 주문 번호나 결제 메일). 어긋나면 둘 중 하나가 거짓이다. */
    'ae.q11.a': 'Email <a href="mailto:support@younameit.works">support@younameit.works</a> within 14 days of purchase, with your order number or the email you paid with. No need to explain why.',
    'ae.q12.q': 'Lost your key?',
    'ae.q12.v': 'It’s in the portal',
    'ae.q12.a': 'Sign in to the <a href="{portal}" target="_blank" rel="noopener">customer portal</a> with the email you paid with. Your key and the installer are there.',

    /* ── 사양 8필드 ─────────────────────────────────────────── */
    'ae.spec.h': 'Specs',
    'ae.sp1.k': 'Price',
    'ae.sp1.v': '{price} USD',
    'ae.sp1.n': 'One-time · tax depends on your country, shown at checkout · Polar',
    'ae.sp2.k': 'Host app',
    'ae.sp2.v': 'After Effects 2022 or newer',
    'ae.sp2.n': 'Seven panels · AE Window menu ▸ Extensions',
    'ae.sp3.k': 'Install',
    'ae.sp3.v': 'ZXP extension',
    'ae.sp3.n': 'Free ZXP Installer, or by hand · <a href="/ae/docs#install">install guide</a>',
    'ae.sp4.k': 'Operating system',
    'ae.sp4.v': 'Windows · macOS',
    'ae.sp4.n': 'Depth Pass runs on Apple Silicon Macs and on Windows, not on Intel Macs',
    'ae.sp5.k': 'License',
    'ae.sp5.v': '2 computers · 1 person',
    'ae.sp5.n': 'Deactivate a computer in the Support panel or the <a href="{portal}" target="_blank" rel="noopener">customer portal</a>',
    'ae.sp6.k': 'Language',
    'ae.sp6.v': '한국어 · English',
    'ae.sp6.n': 'Switch it inside the panel',
    'ae.sp7.k': 'Network',
    'ae.sp7.v': 'Checks in every 7 days',
    'ae.sp7.n': 'Up to 30 days without one · Chat needs a connection',
    'ae.sp8.k': 'Support',
    'ae.sp8.v': 'support@younameit.works',
    'ae.sp8.n': 'In-app update notices · <a href="/ae/docs#install">install guide</a>',

    /* 기능 5 판(Custom 1 클립)의 접근성 이름 — 화면엔 안 보인다. */
    'ae.f5.alt': 'Custom 1 panel with two saved layouts, swapped from the dropdown',
    /* ── v5 /ae (2026-10-26) — Pro 딱지 · 연결 링크 ── */
    'ae.v5.pro': 'Pro',
    'ae.v5.more.chat': 'How to connect Chat',
    'ae.v5.more.search': 'Connect GIPHY, Pexels and Freesound',
  },

  ko: {
    /* 히어로 스탬프 — `일회 구매`가 사양표와 같은 말이다(v33 은 `한 번 결제`). */
    'ae.meta.once': '일회 구매',
    'ae.meta.two': '컴퓨터 2대',
    'ae.meta.refund': '14일 환불',


    /* 🔴 역할 카드 4장 — v3.3 에서 온 섹션이지만 **KO 는 프로토4 가 다시 썼다.**
       v33 의 국문은 반말·축약("매 프로젝트" · "네 레이어에" · "원하면 고쳐라")이고
       이 페이지 전체는 존댓말이다. `r1.*` 를 그대로 쓰면 구매자가 처음 읽는 섹션에서
       말투가 한 번 튄다. EN 은 v33 그대로 재사용한다(번역이 갈라질 이유가 없다).
       🔴 v33 의 `r1.*` 자체를 덮지 않는다 — 덮으면 다른 페이지 사전까지 조용히 이긴다. */
    /* ── 네비 · 판 이름 ───────────────────────────────────────── */
    'ae.nav.show': '영상',
    'ae.nav.what': '기능',
    'ae.nav.price': '무료 · Pro',
    'ae.nav.faq': 'FAQ',
    'ae.plate.show': '영상',
    'ae.plate.posi': '올인원 에펙 플러그인',
    'ae.plate.what': '기능',
    'ae.plate.news': '새로 들어온 것',
    'ae.plate.price': '무료와 Pro',
    'ae.plate.faq': '자주 묻는 것',

    /* ── 히어로 ──────────────────────────────────────────────── */
    'ae.hero.promise': '아이디어에 집중하세요.|반복 작업은 플러그인이 맡을게요.',
    'ae.hero.plugin': 'AE PLUGIN',
    'ae.hero.sub': 'After Effects 2022+ · Windows · macOS · v{version}',
    'ae.hero.buy.note': '일회 구매',
    'ae.hero.specs': '사양 보기 →',
    'ae.hero.install': '이미 사셨나요?',
    'ae.film.title': 'You Name It 브랜드 영상',
    'ae.film.soundOn': '소리 켜기',
    'ae.film.soundOff': '소리 끄기',
    'ae.film.subs': '영어·한국어 자막이 화면에 들어 있어요.',
    'ae.meta.chat': 'Chat은 본인 AI 구독 필요',

    /* ── 01 결과 영상 ── */
    'ae.show.sequence-layers': '레이어를 몇 프레임씩 밀어 배치하세요.',
    'ae.show.depth-wash': '컷에 뎁스 트랜지션을 넣으세요.',
    'ae.show.pattern-lab': '영상을 도트, 해치, 아스키 패턴으로 바꾸세요.',
    'ae.show.fit-precomps': '프리컴프를 열지 않고 길이를 맞추세요.',
    'ae.show.depth-focus': '영상에 아웃포커싱을 넣고 초점을 옮기세요.',
    'ae.show.start-marker': '마커를 끌어 프리컴프 시작점을 옮기세요.',
    'ae.clip.sequence-layers': 'Sequence Layers 영상. 적용을 누르면 겹쳐 있던 레이어 막대 셋이 차례로 늘어서요',
    'ae.clip.fit-precomps': 'Fit Precomps 영상. 길이가 다른 막대 셋이 클릭 한 번에 타임라인 끝까지 맞춰져요',
    'ae.clip.start-marker': 'Start Marker 영상. 마커를 끌면 레이어가 시작하는 지점이 따라 움직여요',
    'ae.clip.depth-wash': 'Depth Pass Wash 전환 영상. 동상에 깊이를 따라 색이 번지면서 다음 장면으로 넘어가요',
    'ae.clip.depth-focus': 'Depth Pass 영상. 초점이 궁궐 지붕, 나무, 뒤쪽 건물로 옮겨 다녀요',
    'ae.clip.pattern-lab': 'Pattern Lab 영상. 걸어가는 사슴이 점, 선, 글자로 바뀌며 그려져요',
    'ae.hero.free.note': '메일로 링크 발송',
    'ae.hero.pc': '다운로드 링크를 메일로 보내 드려요. 설치는 컴퓨터에서 하세요.',

    /* ── 02 포지셔닝 ─────────────────────────────────────────── */
    /* 🔴 `네` 는 반말이다 — 이 페이지의 2인칭은 전부 `당신` 이다(역할 카드 KO 를 다시 쓴 이유와 같다). */
    'ae.posi.myth': '지루하고 괴로운 반복 작업은<br>이제 그만.',
    'ae.posi.plain': '레이어를 차례로 늘어놓거나 프리컴프 길이를 맞추는 작업은 Toolbox 버튼으로 해요. 툴에 없는 작업은 Chat에 말로 시켜 보세요.',
    'ae.posi.plain2': '결과는 열려 있는 컴프에 레이어와 키프레임으로 들어가서 평소처럼 고칠 수 있어요.',

    /* ── 03 기능 ─────────────────────────────────────────────── */
    'ae.what.h': '패널 일곱 개',
    'ae.what.tag': 'After Effects 창 메뉴에서<br>필요한 것만 열어 쓰세요.',

    'ae.f1.alt': 'Chat 패널 화면. 모델 선택, 신뢰 모드, 검사 버튼이 보여요',
    'ae.f1.cap': 'Chat 패널. 신뢰 모드를 켜지 않으면 컴프를 바꾸기 전에 매번 물어봐요.',
    'ae.f1.h': '말로 설명하면 키프레임으로',
    'ae.f1.p1': '“타이틀 글자 2프레임씩 밀고, 오버슈트 살짝”이라고 쓰면 컴프에 키프레임이 들어가요. 마음에 안 들면 체크포인트로 되돌릴 수 있어요. 내 컴퓨터에 Claude Code나 Codex를 설치하고 본인 계정으로 로그인해서 써요.',
    'ae.f1.p2': '내 컴퓨터에 설치하고 <b>본인 구독</b>으로 로그인한 <b>Claude Code</b>나 <b>Codex</b>로 돌아가요. 설치와 로그인은 패널이 차근차근 알려 줘요. 우리는 토큰을 팔지 않아요.',
    'ae.f1.li': [
      '바꾸기 전에 지금 컴프부터 <b>읽어요</b>',
      '바꾸는 동작은 <b>매번 승인 창</b> · 체크포인트와 되돌리기',
      '엉뚱한 폰트 · 겹침 · 낮은 대비를 <b>버튼 하나로</b> 검사',
    ],

    /* 판 = 실제 Toolbox 클립(v2.7.1 · 16:9) — 버튼 셋에 차례로 올린다. 툴 이름은 패널 정본이라 국문에서도 영문. */
    'ae.f2.alt': 'Toolbox 패널 화면. 버튼에 올리면 그 위에서 미리보기가 돌아요',
    'ae.f2.cap': 'Toolbox 패널. 지금 재생되는 건 Overshoot와 Sequence Layers예요.',
    'ae.f2.h': '키프레임, 레이어, 프리컴프, 셰이프 툴 {scripts}개',
    'ae.f2.p1': '앵커를 가운데로 옮기거나 키프레임을 정리할 때 버튼만 누르세요. 뭐 하는 툴인지 모르겠으면 마우스를 올려 보세요. 버튼에서 미리보기가 재생돼요.',
    'ae.f2.p2': '버튼 위 미리보기는 <b>실제 AE에서 렌더한 16프레임</b>이라, <b>누르기 전에</b> 뭐가 나올지 보여요. 한 번 맞춘 설정은 굳혀서 <b>내 버튼</b>으로 만들어요.',
    'ae.f2.li': [
      '카테고리나 검색으로 찾아요',
      '버튼에 올리면 누르기 전에 뭘 하는지 보여요',
      '인자까지 저장되는 <b>내 버튼</b>',
    ],

    'ae.hook1.p': '위치, 회전, 스케일, 불투명도 중 하나를 골라 레이어마다 다른 값을 넣어요. 간격이나 범위로 정해도 되고 수식을 써도 돼요. 익스프레션이 아니라 값이라 나중에 고치기 편해요.',
    'ae.hook2.p': '선택한 레이어에 이펙터 리그를 걸어요. 널을 움직이면 가까운 레이어부터 크기와 불투명도가 변해요. 반경과 감쇠도 조절할 수 있어요.',
    'ae.hook3.p': '배치 패턴을 고르면 칸마다 셰이프나 프리컴프 레이어가 깔려요. 등장 애니메이션은 칸마다 따로 붙어요.',
    'ae.hook4.p': '오디오에 맞춰 마커를 찍어요. 베이스가 치는 지점(온셋)이나 템포에 맞출 수 있어요. 파형 보면서 손으로 안 찍어도 돼요.',
    'ae.hook5.p': '한글을 ㅎ → 하 → 한 순서로 쳐요. 깜빡이는 커서도 같이 들어가요. 영문용 타이핑 프리셋으로는 이게 안 돼요.',
    'ae.hook6.p': '도트, 해치, 하프톤, 아스키부터 수채, 크레용 같은 붓 패턴까지 12종이에요. 슬라이더로 모양을 잡고 벡터나 PNG로 구워요. 레이어를 넣으면 그 밝기에 맞춰 패턴 농도가 바뀌어요.',
    'ae.docs.txt': '나머지 {rest}개 툴의 사용법은 Docs에 있어요.',
    'ae.docs.btn': '툴 {scripts}종 전부 보기',

    'ae.f3.alt': 'Library 패널의 Motion 탭',
    'ae.f3.cap': 'Library 패널. 모션 프리셋 {motion}개가 위치, 회전, 스케일, 믹스로 나뉘어 있어요.',
    'ae.f3.h': '등장과 퇴장을 따로 거는 프리셋',
    'ae.f3.p1': '같은 속성에 등장 프리셋과 퇴장 프리셋을 따로 걸 수 있어요. 시작하는 지점은 타임라인 마커를 끌어서 맞춰요. 에셋 탭에서는 GIPHY, Pexels, Freesound를 바로 검색해요.',
    'ae.f3.p2': '적용한 뒤에도 Effect Controls 슬라이더로 계속 만질 수 있어요. 다시 적용해도 <b>내가 맞춘 값은 안 덮어써요.</b>',
    'ae.f3.li': [
      '모션 <b>{motion}</b> <i>(스프링 물리로 구움)</i>',
      '텍스트 <b>{textPresets}</b> <i>(가변 폰트 축을 움직이는 4종 포함)</i>',
      '그라디언트 <b>{gradients}</b> · 이펙트 프리셋 <b>{effects}</b>',
      '컴프의 이펙트 스택을 <b>캡처해 내 프리셋으로</b> 저장 · 팩으로 내보내기',
    ],

    'ae.f4.alt': 'Curves 패널의 베지어 이징 에디터',
    /* v2.7.1 부터 국문 Curves 버튼이 한글이다(`읽기`·`적용` — 구 v2.6.0 컷은 영문이었다). 판과 같은 말을 쓴다. */
    'ae.f4.cap': 'Curves 패널. ‘읽기’로 AE에서 이징을 가져오고 ‘적용’으로 넣어요.',
    'ae.f4.h': '키프레임 이징 복사·붙여넣기',
    'ae.f4.p1': '키프레임에서 이징을 읽어 다른 키프레임에 적용하세요. 직접 잡을 때는 핸들을 끌거나 숫자를 넣어요. 익스프레션은 Expressions 패널에서 고치면 0.6초 뒤에 적용돼요.',
    'ae.f4.p2': '익스프레션은 고치면 <b>0.6초 뒤에 알아서 적용</b>돼요. 껐다 켜며 확인할 필요가 없어요.',
    'ae.f4.li': [
      '이징 커브 <b>{curves}</b> · 내 커브 저장',
      '익스프레션 <b>{expressions}</b> · 11개 묶음',
      '스프링을 <b>키프레임으로 구워요</b> <i>(익스프레션을 안 써서 재생이 가벼워요)</i>',
    ],

    'ae.f5.cap': 'Custom 1 패널. 툴 옆에 커브 에디터, 익스프레션, 그라디언트도 넣었어요.',
    'ae.f5.h': '자주 쓰는 것만 모은 패널',
    'ae.f5.p1': '툴, 프리셋, 커브를 골라서 원하는 자리에 놓으세요. 작업마다 배치를 저장해 두고 드롭다운에서 바꿔 써요.',
    'ae.f5.p2': '배치를 여러 개 저장해 두고 드롭다운으로 바꿔 끼워요. 파일로 내보내서 다른 컴퓨터로 옮길 수도 있어요.',
    'ae.f5.li': [
      '좌표 격자 <i>(셀 24~160px, 겹치면 서로 밀어내요)</i>',
      '저장한 배치 <b>여러 개</b> · 파일로 주고받기',
    ],

    /* ── 05 새로 들어온 것 (가격 아래 — 오너 2026-09-29) ───────────────────────────────────── */
    'ae.news.h': '새로 들어온 것',
    'ae.news.tag': '마이너 업데이트는 무료예요.',
    'ae.news.all': '업데이트 노트 전부 보기 →',

    /* ── 04 무료 · Pro (구매 버튼 하나 = `s.buy` · 무료 다운로드 폼 = Free 칸 — Price.tsx 머리 주석) ────────── */
    'ae.price.h': 'Pro는 한 번만 결제해요',
    'ae.price.free.l': '무료',
    'ae.price.free.amount': '$0',
    'ae.price.free.keep': '카드는 필요 없어요. 이메일을 넣으면 다운로드 링크를 보내 드려요.',
    'ae.price.free.list': ['Library', 'Curves', 'Expressions', 'Support', 'Toolbox 툴 {freeTools}개'],
    'ae.price.pro.l': 'Pro',
    'ae.price.amount': '{price}',
    'ae.price.keep': '업데이트를 안 해도 쓰던 버전은 계속 쓸 수 있어요.',
    'ae.price.pro.lead': '무료 기능 전부, 그리고',
    'ae.price.pro.list': ['<b>Chat</b>: 말로 시키면 AE에서 작업해요. 본인 Claude나 ChatGPT 구독이 필요해요.', '<b>Custom</b> 패널: 툴, 프리셋, 커브를 직접 배치하는 패널', 'Pro 전용 <b>Toolbox 툴 {proTools}개</b>'],
    'ae.price.vow': ['일회 구매', '구독 없음', '마이너 업데이트 무료'],
    'ae.price.incl': ['패널 7개 전부', '컴퓨터 2대', '14일 환불'],

    /* ── 06 FAQ — 🔴 답은 판정어 한 마디로 시작한다 ──────────── */
    'ae.faq.h': '자주 묻는 것',
    'ae.faq.tag': '그 밖의 질문은<br>support@younameit.works',
    'ae.faq.g1': '작업',
    'ae.faq.g2': '기술',
    'ae.faq.g3': '라이선스',
    'ae.q1.q': '내 작업물이 어디로 나가나요?',
    'ae.q1.v': 'Chat을 쓸 때만 나가요',
    'ae.q1.a': 'Chat을 빼면 전부 내 컴퓨터에서 돌아가요. Depth Pass와 Face Track도 그래요. Chat은 입력한 내용과 컴프에서 읽은 내용을 본인 Claude Code나 Codex 계정으로 Anthropic이나 OpenAI에 보내요. <b>작업물은 우리 서버로 오지 않아요.</b>',
    'ae.q2.q': '브리프 한 줄 넣으면 영상이 나오나요?',
    'ae.q2.v': '아니요',
    'ae.q2.a': '영상 한 편을 통째로 뽑아 주지는 않아요. 타이틀 모션이나 레이어 정리처럼 <b>작업을 하나씩 시키는</b> 용도예요. 결과가 레이어로 들어오니까 이어서 작업할 수 있어요.',
    'ae.q3.q': '나온 결과를 고칠 수 있나요?',
    'ae.q3.v': '네',
    'ae.q3.a': '버튼으로 만들든 Chat으로 만들든 <b>평범한 AE 레이어, 키프레임, 익스프레션</b>이에요. 플러그인을 지워도 그대로 남아요.',
    'ae.q4.q': 'Chat을 쓰려면 뭐가 필요한가요?',
    'ae.q4.v': '본인 AI 구독',
    'ae.q4.a': '<b>Claude Code</b>나 <b>Codex</b>가 필요해요. Claude Code는 Claude Pro나 Max 계정으로, Codex는 ChatGPT 계정으로 로그인해요. 구독 대신 API 키를 넣어도 되는데, 그때는 쓴 만큼 본인 계정에 청구돼요. AI 요금은 플러그인 가격에 안 들어 있어요. <b>Chat 말고 다른 패널</b>은 AI 구독 없이 쓸 수 있어요.',
    'ae.q5.q': '인터넷이 있어야 하나요?',
    'ae.q5.v': '일부만',
    'ae.q5.a': 'Toolbox, Library, Curves, Expressions는 오프라인에서도 돌아가요. <b>Chat은 연결이 필요해요.</b> 라이선스는 7일마다 한 번 확인하는데, 인터넷이 안 되면 30일까지는 그냥 쓸 수 있어요.',
    'ae.q6.q': '어떤 After Effects에서 되나요?',
    'ae.q6.v': '2022 이상',
    'ae.q6.a': 'Windows와 macOS 둘 다 돼요. 설치는 무료 ZXP Installer로 해요(<a href="/ko/ae/docs#install">설치 안내</a>).',
    'ae.q7.q': 'Depth Pass는 모든 컴퓨터에서 되나요?',
    'ae.q7.v': '인텔 맥은 안 돼요',
    'ae.q7.a': 'macOS는 <b>Apple Silicon에서만</b> 돌아가요. Windows에서는 그래픽카드로 계산하고, 안 되면 CPU로 계산해요. 처음 쓸 때 약 110MB를 한 번 받아요.',
    'ae.q8.q': '구독인가요?',
    'ae.q8.v': '아니요',
    'ae.q8.a': '한 번만 결제해요. 결제는 Polar에서 처리해요.',
    'ae.q9.q': '몇 대에서 쓸 수 있나요?',
    'ae.q9.v': '2대',
    'ae.q9.a': '두 대까지 동시에 활성화할 수 있어요. 컴퓨터를 바꿀 땐 고객 포털이나 패널에서 활성화를 해제하고, 새 컴퓨터에서 다시 활성화하세요. <a href="{portal}" target="_blank" rel="noopener">컴퓨터 관리</a> 페이지에는 구매한 메일로 로그인해요.',
    'ae.q10.q': '업데이트는 돈을 더 내나요?',
    'ae.q10.v': '마이너는 무료',
    'ae.q10.a': '패널에 알림이 뜨면 바로 받아서 설치할 수 있어요. 메이저 버전은 유료 업그레이드일 수 있어요.',
    'ae.q11.q': '환불되나요?',
    'ae.q11.v': '14일',
    'ae.q11.a': '구매 후 14일 안에 주문 번호나 결제한 메일 주소를 적어 <a href="mailto:support@younameit.works">support@younameit.works</a>로 메일을 보내 주세요. 이유는 안 적으셔도 돼요.',
    'ae.q12.q': '키를 잃어버렸어요',
    'ae.q12.v': '포털에 있어요',
    'ae.q12.a': '<a href="{portal}" target="_blank" rel="noopener">고객 포털</a>에 구매한 메일로 로그인하면 키와 설치 파일이 있어요.',

    /* ── 사양 8필드 ─────────────────────────────────────────── */
    'ae.spec.h': '사양',
    'ae.sp1.k': '가격',
    'ae.sp1.v': '{price} USD',
    'ae.sp1.n': '일회 구매 · 세금은 나라마다 달라서 결제 화면에 나와요 · 결제는 Polar',
    'ae.sp2.k': '호스트 앱',
    'ae.sp2.v': 'After Effects 2022 이상',
    'ae.sp2.n': '패널 7개 · AE 창(Window) ▸ 확장명(Extensions)',
    'ae.sp3.k': '설치 형태',
    'ae.sp3.v': 'ZXP 확장',
    'ae.sp3.n': '무료 ZXP Installer 또는 수동 설치 · <a href="/ko/ae/docs#install">설치 안내</a>',
    'ae.sp4.k': '운영체제',
    'ae.sp4.v': 'Windows · macOS',
    'ae.sp4.n': 'Depth Pass는 Apple Silicon Mac과 Windows에서만 돼요',
    'ae.sp5.k': '라이선스',
    'ae.sp5.v': '컴퓨터 2대 · 1인',
    'ae.sp5.n': '활성화 해제는 Support 패널이나 <a href="{portal}" target="_blank" rel="noopener">고객 포털</a>에서 해요',
    'ae.sp6.k': '언어',
    'ae.sp6.v': '한국어 · English',
    'ae.sp6.n': '패널 안에서 바꿔요',
    'ae.sp7.k': '네트워크',
    'ae.sp7.v': '7일마다 확인',
    'ae.sp7.n': '오프라인으로 30일까지 · Chat은 연결 필요',
    'ae.sp8.k': '지원',
    'ae.sp8.v': 'support@younameit.works',
    'ae.sp8.n': '패널 안 업데이트 알림 · <a href="/ko/ae/docs#install">설치 안내</a>',

    /* 기능 5 판(Custom 1 클립)의 접근성 이름 — 화면엔 안 보인다. */
    'ae.f5.alt': 'Custom 1 패널 화면. 저장한 배치 두 개를 드롭다운으로 바꿔요',
    /* ── v5 /ae (2026-10-26) — 숫자 판 · Pro 딱지. 숫자 자체는 lib/product.ts COUNTS ── */
    'ae.v5.pro': 'Pro',
    'ae.v5.more.chat': 'Chat 연결하는 법',
    'ae.v5.more.search': 'GIPHY·Pexels·Freesound 연결하는 법',
  },
};

export default AE;
