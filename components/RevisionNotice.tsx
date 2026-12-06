/* 개정 예정 안내 띠 — 약관 제4조 ② · 방침 제16조: 시행 7일 전부터 바뀌는 내용과 시행일을 이 사이트에 알린다.
   방식: 현재 판은 시행일까지 그대로 효력이 있고 그대로 보인다. 그 위에 이 띠가 시행일과 바뀌는 곳을 알리고 개정 예정본(`/…/upcoming`)으로 잇는다.
   예정본은 반대 방향(현재 판으로) 띠 하나를 달고 noindex 다. 시행 뒤(`PR2_IN_FORCE`)에는 아무것도 그리지 않는다 — 시행 커밋에서 이 파일도 지운다.
   대상은 약관과 개인정보 처리방침뿐이다(환불 정책은 이 개정에 걸리지 않는다). 문장은 조사까지 통째로 적는다. */
import { PR2_NOTICE, pr2Date, pr2PostedDate } from '@/lib/policy';

type Lang = 'en' | 'ko';
type Doc = 'terms' | 'privacy';

const T = {
  ko: {
    label: ['개정 예정 안내', '시행 예정본'],
    current: {
      terms: (d: string, p: string) =>
        `이 이용약관은 ${d}에 개정됩니다(${p} 게시). 바뀌는 곳: 제9조의2(편집 방식과 되돌리기)에 열려 있는 시퀀스나 파일이 바로 바뀌는 예외와 신뢰 모드를 적고, 제9조의3(키 자동화)에 메뉴 명령 전달을 더하고, 제13조(외부 서비스)에 Chat 의 AI 도구가 파일을 읽을 수 있다는 점과 음성 인식 방법을 적으며, 부칙을 고칩니다. 개정 약관이 시행되기 전까지는 지금 보시는 약관이 그대로 적용됩니다.`,
      privacy: (d: string, p: string) =>
        `이 개인정보 처리방침은 ${d}에 개정됩니다(${p} 게시). 바뀌는 곳: 제2조 ③-2(PR Plugin 이 네트워크와 통신하는 경우)에 Chat 의 AI 도구가 읽은 파일의 내용이 해당 회사로 간다는 점, 키 없는 받아쓰기의 내려받기, ElevenLabs 사용 범위를 더 정확히 적고, 제7조 ③의 목록에 Hugging Face 를 더하며, 제16조의 날짜를 고칩니다. 개정 방침이 시행되기 전까지는 지금 보시는 방침이 그대로 적용됩니다.`,
    },
    upcoming: {
      terms: (d: string) => `이 약관은 ${d}부터 적용됩니다. 그날까지는 현재 약관이 적용됩니다.`,
      privacy: (d: string) => `이 방침은 ${d}부터 적용됩니다. 그날까지는 현재 방침이 적용됩니다.`,
    },
    links: { terms: ['개정 예정 약관 보기', '현재 약관 보기'], privacy: ['개정 예정 방침 보기', '현재 방침 보기'] },
  },
  en: {
    label: ['Notice of upcoming change', 'Not yet in force'],
    current: {
      terms: (d: string, p: string) =>
        `These Terms will be revised on ${d} (posted ${p}). What changes: Section 9-2 (How Edits Are Made and Undone) lists what changes the open sequence or your files directly and describes trust mode, Section 9-3 (Key Automation) adds menu commands sent to Premiere Pro, Section 13 (Third-Party Services) says that the AI tool in Chat can read files on your computer and how speech recognition can be run, and the Effective Date changes. The Terms on this page stay in force until the revised ones take effect.`,
      privacy: (d: string, p: string) =>
        `This Privacy Policy will be revised on ${d} (posted ${p}). What changes: Section 2.4 (when the PR Plugin talks to the network) says more precisely that the contents of files the AI tool in Chat reads go to that company, adds the download for key-free transcription and the full range of ElevenLabs use, Section 4 adds Hugging Face to the list of third parties, and Section 8 shows the new date. The policy on this page stays in force until the revised one takes effect.`,
    },
    upcoming: {
      terms: (d: string) => `These Terms apply from ${d}. Until then the current Terms apply.`,
      privacy: (d: string) => `This policy applies from ${d}. Until then the current policy applies.`,
    },
    links: { terms: ['Read the revised Terms', 'Read the current Terms'], privacy: ['Read the revised policy', 'Read the current policy'] },
  },
} as const;

export default function RevisionNotice({ lang, doc, view }: { lang: Lang; doc: Doc; view: 'current' | 'upcoming' }) {
  if (!PR2_NOTICE) return null;
  const t = T[lang];
  const base = `${lang === 'ko' ? '/ko' : ''}/${doc}`;
  const [toUpcoming, toCurrent] = t.links[doc];
  const upcoming = view === 'upcoming';
  const body = upcoming ? t.upcoming[doc](pr2Date(lang)) : t.current[doc](pr2Date(lang), pr2PostedDate(lang));
  const label = t.label[upcoming ? 1 : 0];
  return (
    <aside role="note" aria-label={label} className="mb-8 border-2 border-[var(--ink-black)] px-4 py-3 text-[15px] leading-relaxed text-[var(--text-primary)]">
      <p>
        <strong>{label}</strong> · {body}{' '}
        <a href={upcoming ? base : `${base}/upcoming`} className="font-semibold underline underline-offset-4">
          {upcoming ? toCurrent : toUpcoming} →
        </a>
      </p>
    </aside>
  );
}
