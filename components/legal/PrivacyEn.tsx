import ReadingShell, { InkTitle } from '@/components/ReadingShell';
import { ANALYTICS_ON } from '@/lib/analytics';
import { BUSINESS } from '@/lib/product';
import { GA_ITEMS } from '@/lib/googleTransfer';
import RevisionNotice from '@/components/RevisionNotice';
import { analyticsDate, policyDate, prDate, prPostedDate, pr2Date, pr2PostedDate, pr2Text, type PolicyView } from '@/lib/policy';

/* 방침 본문 — `/privacy`. You Name It PR Plugin 조항은 2026-11-14 시행(`lib/policy.ts` 의 `PR_EFFECTIVE`) — 그 전 판은 git 이력(162faa2)에 있다.
   PR 조항 초안 = PR 플러그인 repo `gtm/legal/privacy-additions.md`(⚖️ 전문가 검토 전). `rev`(동의 기반 방문 통계 조항을 싣는가) = `ANALYTICS_ON` — 국문판 머리 주석 참고.
   국문판(`components/legal/PrivacyKo.tsx`)과 **사실이 같아야 한다**(§2.4 = 국문 제2조 ③-2, 대조 근거는 국문판 머리 주석). 설계서 ANALYTICS_PLAN §12 ③. */
/* 🔴 **법 문서는 출고본과 대조해서 고친다** (2026-09-26 — 처음 대조했더니 §2.3 이 출고본과 반대 말을 했다:
   *"렌더된 프레임은 업로드되지 않는다"* 인데 Chat 의 코어 툴 `previewFrame` 이 컴프를 PNG 로 렌더해 모델에 보낸다).
   §2.3 의 목록은 **플러그인 출고 태그의 네트워크 호출 전수**다 — 대조 명령:
     git -C ../Dony-s-AE-Plugin grep -ohE "https://[a-zA-Z0-9._-]+" v<VERSION> -- donys/src | sort -u
   호스트가 늘면 여기 항목과 §4 를 같이 고치고 개정일을 올려라(§8 이 스스로 약속한 것이다).
   조항 구조·책임 문구는 오너 사안이다 — 사실만 고친다. */
export default function PrivacyEn({ view = 'current' }: { view?: PolicyView }) {
  const rev = ANALYTICS_ON;
  /* 🔴 네 번째 개정(`lib/policy.ts` PR2_*): n = 이 판이 개정 문장을 보여야 하는가. 시행일에 옛 갈래(`: 옛`)와 이 변수를 지운다. */
  const n = pr2Text(view);
  return (
    <ReadingShell lang="en" plate="s.ft.privacy">
      <header className="max-w-3xl">
        <p className="lab">You Name It</p>
        <InkTitle>Privacy Policy</InkTitle>
        <p className="text-sm">
          Last updated: {n ? pr2Date('en') : prDate('en')}
          {rev ? <> · consent-based visit statistics take effect {analyticsDate('en')}</> : null}
        </p>
      </header>
      {/* T3 — 긴 읽는 면은 파란 대지가 아니라 종이 위다. `.p3 a` 가 밑줄을 지우므로 important 로 되살린다. */}
      <div className="sheet mt-10 max-w-3xl [--m:1] [&_a]:underline!">
        <RevisionNotice lang="en" doc="privacy" view={view} />
        <div className="space-y-8 text-[15px] leading-relaxed text-[var(--text-secondary)]">
          <section>
            <h2 className="mb-3 text-lg font-semibold text-[var(--text-primary)]">1. Introduction</h2>
            <p>
              You Name It (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) respects your
              privacy. This Privacy Policy explains how we collect, use, and protect your
              information when you visit our website (younameit.works) or download, buy and use
              {' You Name It AE Plugin or You Name It PR Plugin.'}
            </p>
            <p className="mt-2">
              We are a sole proprietorship registered in the Republic of Korea ({BUSINESS.name.en} · CEO {BUSINESS.ceo.en} ·
              {' '}{BUSINESS.address.en} · Business Registration No. {BUSINESS.regNo}), and we handle personal data under
              Korea&apos;s Personal Information Protection Act. A Korean version of this policy is at{' '}
              <a href="/ko/privacy">/ko/privacy</a>.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-lg font-semibold text-[var(--text-primary)]">2. Information We Collect</h2>

            <h3 className="mb-2 mt-4 text-[15px] font-semibold text-[var(--text-primary)]">
              2.1 Information You Provide
            </h3>
            <p>
              When you purchase the Product through Polar, they collect your name,
              email address, and payment information. We receive your name, email, and order
              details — we do <strong>not</strong> receive or store your payment card
              information.
            </p>
            <p className="mt-2">
              <strong>Free download.</strong> If you ask for the free version, we collect your email address, the time you asked
              and your language. You confirm with the button in the email we send, and the download link opens only then. We use
              them to send the link, to keep a list of free-version users, and to send notices you need to use the Product
              (security and updates, not advertising).
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-6">
              <li>
                <strong>PR Plugin Free Version download.</strong> Your email address, your name if you enter one, and order details
                (order number and time), entered on Polar&apos;s checkout for the free product and passed to us by Polar.
              </li>
              <li>
                <strong>PR Plugin Pro license.</strong> Your license key, a one-way hash identifying your computer, the activation label
                (operating system, activation date, the last 4 characters of that hash and the product name; never the computer&apos;s
                name), and the activation time, sent by the Product when it activates or checks the license.
              </li>
              <li>
                <strong>Newsletter consent at the PR Plugin checkout (optional).</strong> Your email address, the time of consent and the
                version of the wording you agreed to, if you tick all three optional consent boxes on the PR Plugin checkout.
              </li>
              <li>
                <strong>AE Plugin owner code.</strong> The email address and order of your AE Plugin purchase (or the aescripts order
                email you send us), used to check your request and issue a PR Plugin Pro discount code. The code is emailed without a
                request only if you agreed to our newsletter.
              </li>
              <li>
                <strong>PR Plugin support bundle (only if you send one).</strong> Product logs (error codes, processing records),
                environment info (OS, Premiere Pro and Product versions, feature states, CPU model and memory size), Product settings
                (without keys or tokens) and the names and sizes of files in the Product&apos;s data folder, when you create the bundle in
                the Product and attach it to an email. It contains no media, project content, license keys or API keys, and the user
                name in file paths is removed. The bundle is only written as a file on your computer and is never sent automatically.
              </li>
            </ul>

            <h3 className="mb-2 mt-4 text-[15px] font-semibold text-[var(--text-primary)]">
              2.2 Automatically Collected Information
            </h3>
            <p>{rev ? 'Our website uses Cloudflare Web Analytics by default, and Google Analytics only if you accept:' : 'Our website uses one analytics service:'}</p>
            <ul className="mt-2 list-disc space-y-1 pl-6">
              <li>
                <strong>Cloudflare Web Analytics</strong> — cookieless. It does not set cookies
                and does not create a cross-site identifier.
              </li>
              {rev ? (
                <li>
                  <strong>Google Tag Manager and Google Analytics 4 (Google LLC, United States) — only if you accept.</strong> You can
                  accept or reject on the banner the first time you visit, and change your choice any time from “Cookie settings” at the
                  bottom of every page. Until you accept, nothing is requested from Google. If you accept, we send Google:{' '}
                  {GA_ITEMS.en.charAt(0).toLowerCase() + GA_ITEMS.en.slice(1)}. The cookies (_ga, _ga_*) last up to 2 years. We do not send your name, email address or anything you type, and we remove
                  the confirmation or unsubscribe token from the address before sending it. The purpose is visit statistics to improve the
                  site; we do not use it for advertising and we do not turn on Google signals or ad personalization. Your consent is the
                  legal basis, and for the transfer to the United States, your separate consent. Rejecting changes nothing about how the
                  site works.
                </li>
              ) : null}
            </ul>
            <p className="mt-2">
              {rev ? 'Except for Google Analytics when you accept, the' : 'The'} website serves every file, fonts included, from our own domain; your browser is not sent to other
              companies&apos; servers. We do not collect your name, email address, or anything you type through analytics.
              However, IP addresses are treated as personal data under the GDPR and similar laws,
              so we do not claim this analytics data is fully anonymous.
            </p>
            <p className="mt-2">
              Buttons marked Pro inside the plugin open a page on this website (/go/pro), which forwards you to the pricing
              section. We count those clicks <strong>in aggregate only</strong> — which feature&apos;s button was pressed and the
              language of the page. The count holds no IP address, browser details, cookie or other identifier. The request itself
              is handled by our host like any other page visit.
            </p>

            <h3 className="mb-2 mt-4 text-[15px] font-semibold text-[var(--text-primary)]">
              2.3 AE Plugin Data
            </h3>
            <p>
              The AE Plugin does its actual work — creating layers, effects, and keyframes —
              entirely on your machine, and it never uploads your project file. There are seven
              cases where it does talk to the network, and this is all of them:
            </p>
            <ol className="mt-2 list-decimal space-y-2 pl-6">
              <li>
                <strong>License activation and periodic re-validation.</strong> When you enter your
                license key, the plugin sends that key together with a <strong>device identifier</strong>{' '}
                to our payment provider (Polar). The identifier is a one-way hash of a hardware ID
                your operating system already exposes; if that is unavailable it falls back to a
                hash of your network adapter address and hostname. It exists so that one license
                covers a limited number of machines. We never receive the raw hardware ID, and it
                is not used for tracking or advertising.
              </li>
              <li>
                <strong>A local, encrypted license cache.</strong> The result is stored on your
                machine, encrypted with AES-256. It is not transmitted anywhere. Deleting it simply
                forces a re-check.
              </li>
              <li>
                <strong>Update checks.</strong> The plugin periodically fetches a small version
                manifest from our download host. Like any web request, this reveals your IP address
                and the time of the request to that host. It carries no license key, no account,
                and no usage data. When you choose to install an update, the new version is
                downloaded from the same host.
              </li>
              <li>
                <strong>The Chat panel.</strong> When you use Chat, the plugin runs the AI tool you
                chose — Anthropic&apos;s Claude Code or OpenAI&apos;s Codex —{' '}
                <strong>using your own Claude or ChatGPT account</strong>, and sends it what it needs
                to answer you: your messages; the structure of the composition you are working on —
                layer names, effect and property values, and similar metadata; any images you attach;
                and still frames it renders from the composition, or takes from a reference video you
                give it, to check its work. We do not receive or store any of this; it goes from your
                machine to Anthropic or OpenAI directly.
              </li>
              <li>
                <strong>One-time downloads of helper programs.</strong> Some features fetch a free
                helper program the first time they need it and keep it on your machine: Depth Pass
                downloads its runtime and depth model from our download host; GIF Converter downloads
                FFmpeg and Gifsicle from GitHub; Chat tools that read video frames download FFmpeg
                from its public build sites (evermeet.cx on macOS, GitHub or gyan.dev on Windows).
                Like any web request, this reveals your IP address and the time of the request to that
                host. It carries no license key, no account, and no project data.
              </li>
              <li>
                <strong>Stock asset search, only if you set it up.</strong> If you enter your own
                API keys for Pexels, Giphy, or Freesound, searches you run go to those services
                under your own account. Leave the keys empty and no request is ever made.
              </li>
              <li>
                <strong>Voice in Chat, only if you set it up.</strong> If you enter your own
                ElevenLabs API key, the text you ask Chat to turn into speech, and the audio you ask
                it to transcribe, go to ElevenLabs under your own account. Leave the key empty and no
                request is ever made.
              </li>
            </ol>
            <p className="mt-2">
              The AE Plugin sends <strong>no analytics, no usage statistics, and no crash reports.</strong>
            </p>

            <h3 className="mb-2 mt-4 text-[15px] font-semibold text-[var(--text-primary)]">
              2.4 PR Plugin Data — when the PR Plugin talks to the network (all of it)
            </h3>
            <p>
              The PR Plugin does its real work (finding silences, noise removal, face positions, splitting captions into lines) on
              your computer and <strong>does not upload your media or project files.</strong>
              {n ? <> What the AI tool in Chat reads from files does go to that company, as described in item 6 below.</> : null} It talks to the network in exactly
              these eight cases:
            </p>
            <ol className="mt-2 list-decimal space-y-2 pl-6">
              <li>
                <strong>License activation and periodic checks (Pro only).</strong> When you enter a license key, the Product sends it
                to Polar with a one-way hash identifying your computer and the activation label. The activation label is the name shown
                in the Polar customer portal&apos;s device list (operating system, activation date, the last 4 characters of that hash
                and the product name); it never contains the computer&apos;s name. Checks happen at activation and then once every 7
                days. If you only use the Free Version, none of this happens.
              </li>
              <li>
                <strong>Encrypted license cache on your computer.</strong> The result is stored on your computer, encrypted with
                AES-256, and is not sent anywhere.
              </li>
              <li>
                <strong>Update and feature-state checks.</strong> The Product periodically fetches a small file with version
                information and the on/off list of features from our download host (dl.younameit.works). As with any web request,
                your IP address and the time reach that host. No license key, account or usage data is included. If you choose to
                install an update, it comes from the same host.
              </li>
              <li>
                <strong>One-time download of helper programs.</strong> ffmpeg and ffprobe, used by features such as finding silences
                and noise removal, are downloaded the first time they are needed from their official source (on Windows, the gyan.dev
                build published on GitHub; on macOS, evermeet.cx or ffmpeg.martin-riedl.de), and so is the noise-removal model
                (RNNoise, from GitHub). Your IP address and the time reach that host; no license key, account or project data is
                included. A downloaded file is used only if it matches its pinned checksum.
                {n ? <> If you choose key-free transcription on Windows, the transcription program (whisper.cpp, from GitHub) and the speech model (from Hugging Face) are downloaded after you agree. The audio of that transcription does not leave your computer.</> : null}
              </li>
              <li>
                {n ? (
                  <>
                    <strong>ElevenLabs speech recognition and speech generation — only if you set it up.</strong> If you enter your own
                    ElevenLabs API key and run caption speech recognition, filler and retake candidate search, or transcription in Chat, the
                    audio of the parts involved goes <strong>straight from your computer to ElevenLabs, through your account</strong>; if you
                    approve narration in Chat, its text does. When you edit caption text and re-time it, that text goes with the audio. With
                    no key entered, no request is made.
                  </>
                ) : (
                  <>
                    <strong>Caption speech recognition — only if you set it up.</strong> If you enter your own ElevenLabs API key and run
                    speech recognition, the audio of the range you picked goes{' '}
                    <strong>straight from your computer to ElevenLabs, through your account</strong>. When you edit caption text and
                    re-time it, that text goes with the audio. With no key entered, no request is made.
                  </>
                )}
              </li>
              <li>
                <strong>The Chat panel.</strong> If you use Chat, the Product runs the AI tool you chose (Anthropic&apos;s Claude Code or
                OpenAI&apos;s Codex) <strong>under your own account</strong> and sends what it needs to answer:{' '}
                {n ? (
                  <>
                    your messages and any images you attach, the structure of the sequence you are working on (sequence, track and clip
                    names, timecodes, effect and property values, markers and similar metadata), caption text if you ask for it, still
                    frames taken from the sequence to check results, and{' '}
                    <strong>the contents of files on your computer that the AI tool reads while answering</strong>.{' '}
                    <strong>Claude Code can read files and search the web without a separate question in the panel, and Codex can also read files on your computer, read-only.</strong>{' '}
                    File names, paths and contents may include information about you or other people. If you switch on &ldquo;run scripts
                    directly&rdquo;, a script&apos;s result is passed on too.
                  </>
                ) : (
                  <>
                    your messages, the structure of the sequence you are working on (sequence, track and clip names, timecodes, effect
                    and property values, markers and similar metadata), caption text if you ask for it, and still frames taken from the
                    sequence to check results.
                  </>
                )}{' '}
                <strong>We receive and store none of it.</strong>{' '}
                {n ? <>If your files contain other people&apos;s personal information, you decide whether the AI tool may read them, and you are responsible for any consent or other legal basis that requires. </> : null}
                If you choose to install Claude Code or Codex from the Chat
                panel, the panel first shows you the official install command and runs it only after you confirm; that command
                downloads the program from the vendor&apos;s official source (claude.ai, chatgpt.com).
              </li>
              <li>
                <strong>Asset search — only if you set it up.</strong> If you enter your own GIPHY, Pexels or Freesound API key, your
                searches and the downloads you pick go to that service under your account. With no key entered, no request is made.
              </li>
              <li>
                <strong>Installation.</strong> The installer script uses Adobe&apos;s installer, already on your computer. Its
                communication with Adobe follows Adobe&apos;s policies.
              </li>
            </ol>
            <p className="mt-2">
              These <strong>never leave your computer</strong>: traffic between the panels, the hidden background extension, the
              companion plugin and the Chat MCP server (only on 127.0.0.1, with a token); Face Track&apos;s face positions (it uses a
              face-finding model that ships with the Product, finds <strong>where</strong> a face is, never <strong>who</strong> it is,
              and keeps only keyframe values); the Premiere Pro shortcut file that key automation reads; the API keys you enter
              (ElevenLabs, GIPHY, Pexels, Freesound, and the Chat API keys for Claude and OpenAI — on Windows encrypted with the
              operating system&apos;s per-user encryption, DPAPI; on macOS in the macOS Keychain. Correction: on Windows, versions
              1.0.0 to 1.0.2 always failed to encrypt and saved the keys unencrypted. From 1.0.3 they are encrypted, and a key saved
              that way earlier is encrypted in place the first time 1.0.3 reads it); and the folder Watch folder watches.
              {n ? <> Also: the audio used by key-free transcription on Windows, and the traffic of &ldquo;external agent connection&rdquo; (127.0.0.1) — requests received that way are processed as in item 6.</> : null}
            </p>
            <p className="mt-2">
              The PR Plugin <strong>sends no analytics, usage statistics or crash reports.</strong> A support bundle reaches us only if
              you create it and send it yourself.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-lg font-semibold text-[var(--text-primary)]">3. How We Use Your Information</h2>
            <ul className="list-disc space-y-1 pl-6">
              <li>To deliver your license key and product updates</li>
              <li>
                To tell Pre-order customers the date the PR Plugin Pro features open, and to issue the PR Plugin Pro discount code an
                AE Plugin buyer asks for
              </li>
              <li>To provide customer support, including cancellations and refunds</li>
              <li>To keep the transaction records the law requires (see Section 5)</li>
              <li>
                To send service notices about your purchase or your free download, such as updates, security, license and refund
                notices. These are not advertising.
              </li>
              <li>
                To send the free-version download link and keep a list of free-version users. We store your email address, the
                time you asked and your language with Resend for 3 years after the last notice email we send to that address, or until you
                ask us to delete them if that comes first. Downloading the free version does
                not by itself get you promotional email.
              </li>
              <li>
                To send our newsletter, <strong>only to people who opted in</strong> on the{' '}
                <a href="/newsletter">Newsletter</a> page or in the optional box on the free-download form and confirmed by email, or who
                ticked all three optional consent boxes on the PR Plugin checkout. We store your email address, the time you agreed and
                your language (not asked at the PR Plugin checkout) with Resend until you withdraw; when you do, we email you the result
                and delete them. We confirm your consent every two years, mark every newsletter as promotional, and include a free
                unsubscribe link. That includes the PR Plugin Pro discount code for AE Plugin buyers: without that consent, you get the
                code only if you ask for it.
              </li>
              {rev ? (
                <li>
                  To count visits to the website — with Cloudflare’s cookieless analytics, and with Google Analytics only if you accept
                  (Section 2.2).
                </li>
              ) : null}
            </ul>
            <p className="mt-2">
              We do not sell, rent, or share your personal information with third parties for
              marketing purposes.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-lg font-semibold text-[var(--text-primary)]">4. Third-Party Services</h2>
            <p>
              We use the following third-party services. Most of them process data in the United States; we transfer data to
              them only as needed to sell and support the Product{rev ? ' — and, if you accept Google Analytics, to send visit statistics to Google (Section 2.2)' : ''} (details, including each recipient&apos;s contact, are in the
              Korean version, Article 7). If you ask for the free download, the confirmation email also tells you about the
              transfer to Resend: the recipient, the country, when and how, the purpose, how long it is kept, and how to refuse
              and what happens if you do.
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-6">
              <li>
                <strong>Polar</strong> — payment processing, merchant of record, and license
                management, and the PR Plugin Free Version download. Their privacy policy is available at{' '}
                <a
                  href="https://polar.sh/legal/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--text-primary)] underline underline-offset-4 font-semibold"
                >
                  polar.sh/legal/privacy
                </a>
                .
              </li>
              <li>
                <strong>Anthropic</strong> — powers the Chat panel when you choose Claude Code,
                under your own Claude account, and receives the data described in 2.3 and 2.4. Their privacy policy is
                available at{' '}
                <a
                  href="https://www.anthropic.com/legal/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--text-primary)] underline underline-offset-4 font-semibold"
                >
                  anthropic.com/legal/privacy
                </a>
                .
              </li>
              <li>
                <strong>OpenAI</strong> — powers the Chat panel when you choose Codex, under your
                own ChatGPT account, and receives the data described in 2.3 and 2.4. Their privacy policy is
                available at{' '}
                <a
                  href="https://openai.com/policies/privacy-policy/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--text-primary)] underline underline-offset-4 font-semibold"
                >
                  openai.com/policies/privacy-policy
                </a>
                .
              </li>
              <li>
                <strong>Cloudflare</strong> — website hosting, DNS, CDN, download hosting, processing free-download requests, receiving and
                forwarding email sent to support@younameit.works, and cookieless web analytics. Their privacy policy is available at{' '}
                <a
                  href="https://www.cloudflare.com/privacypolicy/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--text-primary)] underline underline-offset-4 font-semibold"
                >
                  cloudflare.com/privacypolicy
                </a>
                .
              </li>
              <li>
                <strong>Google (Gmail)</strong> — stores the support email you send us, where we read and
                answer it. Their privacy policy is available at{' '}
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--text-primary)] underline underline-offset-4 font-semibold"
                >
                  policies.google.com/privacy
                </a>
                .
              </li>
              {rev ? (
                <li>
                  <strong>Google Tag Manager and Google Analytics</strong> — visit statistics, only if you accept (Section 2.2). Their privacy
                  policy is available at{' '}
                  <a
                    href="https://policies.google.com/privacy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--text-primary)] underline underline-offset-4 font-semibold"
                  >
                    policies.google.com/privacy
                  </a>
                  .
                </li>
              ) : null}
              <li>
                <strong>Resend (Plus Five Five, Inc.)</strong> — sends our email replies to you, sends the free-version download
                link and keeps the list of free-version users, and keeps the newsletter subscriber list and sends the newsletter
                if you subscribed{' (including people who consented on the PR Plugin checkout)'}. Their privacy
                policy is available at{' '}
                <a
                  href="https://resend.com/legal/privacy-policy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--text-primary)] underline underline-offset-4 font-semibold"
                >
                  resend.com/legal/privacy-policy
                </a>
                .
              </li>
              <li>
                <strong>Pexels, Giphy, Freesound</strong> — asset search, and only if you supply
                your own API keys for them.{' Your computer contacts them directly, under your own account; we receive none of that data.'}
              </li>
              <li>
                <strong>ElevenLabs</strong> — {n ? 'text-to-speech and speech-to-text in Chat (both Plugins), and caption speech recognition and filler and retake candidates (PR Plugin)' : 'text-to-speech and speech-to-text in Chat (AE Plugin) and caption speech recognition (PR Plugin)'}, and only if
                you supply your own API key.{' Your computer contacts it directly, under your own account; we receive none of that data.'} Their privacy policy is available at{' '}
                <a
                  href="https://elevenlabs.io/privacy-policy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--text-primary)] underline underline-offset-4 font-semibold"
                >
                  elevenlabs.io/privacy-policy
                </a>
                .
              </li>
              <li>
                <strong>GitHub, evermeet.cx, gyan.dev, ffmpeg.martin-riedl.de{n ? ', Hugging Face' : ''}</strong> — host the free helper programs (FFmpeg,
                Gifsicle, and the PR Plugin&apos;s ffmpeg, ffprobe and noise-removal model{n ? ', and for key-free transcription on Windows, whisper.cpp and the speech model (Hugging Face)' : ''}) that some features download once, as
                described in 2.3 and 2.4.
              </li>
              <li>
                <strong>Vercel</strong> — serves update checks to installs of version 2.5.0 and
                earlier, from this website&apos;s previous address. It is scheduled to be retired
                after March 15, 2027. Their privacy policy is available at{' '}
                <a
                  href="https://vercel.com/legal/privacy-policy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--text-primary)] underline underline-offset-4 font-semibold"
                >
                  vercel.com/legal/privacy-policy
                </a>
                .
              </li>
            </ul>
          </section>

          <section>
            <h2 className="mb-3 text-lg font-semibold text-[var(--text-primary)]">5. Data Retention</h2>
            <p>
              We retain your email and order information for as long as necessary to provide
              support and product updates, and delete it when you ask, except for the records Korean e-commerce law
              requires us to keep for a fixed period:
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-6">
              <li>Records of advertising and product descriptions: 6 months</li>
              <li>Records of contracts and cancellations: 5 years</li>
              <li>Records of payment and delivery: 5 years</li>
              <li>Records of complaints and dispute handling: 3 years</li>
            </ul>
            <p className="mt-2">
              We keep those records separately and delete them when the period ends.
            </p>
            <p className="mt-2">
              Free-download information (email address, time and language) is deleted 3 years after the last notice email (the
              download link, or a notice you need to use the Product) we sent to that address. If you ask us to delete it sooner,
              we delete it without delay, and if you withdraw from the newsletter, we also delete the free-download record for
              the same address. An address that still receives the newsletter follows the newsletter rule in Section 3 (until you
              withdraw).
            </p>
            {rev ? (
              <p className="mt-2">
                Visit statistics sent to Google Analytics (only if you accept): Google keeps event data for 14 months, and the cookies
                (_ga, _ga_*) expire after up to 2 years. If you withdraw your consent we delete the cookies in your browser and stop
                sending, but data already sent stays at Google for that period.
              </p>
            ) : null}
            <p className="mt-2">
              Newsletter consent given at the PR Plugin checkout is kept until you withdraw it; the consent record attached to the order
              is kept with that order&apos;s transaction records for as long as the law requires.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-lg font-semibold text-[var(--text-primary)]">6. Your Rights</h2>
            <p>You have the right to:</p>
            <ul className="mt-2 list-disc space-y-1 pl-6">
              <li>Access the personal data we hold about you</li>
              <li>Request correction or deletion of your data</li>
              <li>Ask us to stop processing it</li>
              <li>Opt out of marketing communications</li>
            </ul>
            <p className="mt-2">
              To exercise these rights, email us at{' '}
              <a href="mailto:support@younameit.works" className="text-[var(--text-primary)] underline underline-offset-4 font-semibold">
                support@younameit.works
              </a>
              {' '}from the address you bought with or used for the free download. We give you access <strong>within 10 days</strong> and handle
              correction, deletion and stop requests without delay. We cannot delete the records the law requires us to keep
              (Section 5) until their period ends.
            </p>
            {rev ? (
              <p className="mt-2">
                You can withdraw your analytics consent at any time from “Cookie settings” at the bottom of every page. Visit
                statistics are recorded only under a cookie identifier, so we cannot find a particular person’s record unless you tell us
                the value of your _ga cookie.
              </p>
            ) : null}
          </section>

          <section>
            <h2 className="mb-3 text-lg font-semibold text-[var(--text-primary)]">7. Children&apos;s Privacy</h2>
            <p>
              Our Product is not directed to children under 13. We do not knowingly collect
              personal information from children.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-lg font-semibold text-[var(--text-primary)]">8. Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. We post changes on this page at least 7 days before they
              take effect, or at least 30 days before if they are less favorable to you, in which case we also email you.
              {n ? (
                <> This policy applies from {pr2Date('en')} (posted {pr2PostedDate('en')}; previous version applied from {prDate('en')}).</>
              ) : (
                <> This policy applies from {prDate('en')} (posted {prPostedDate('en')}; previous version applied from {policyDate('en')}).</>
              )}
              {rev ? <> The parts about consent-based visit statistics (Google Analytics) take effect on {analyticsDate('en')}; the rest of this policy takes effect on {prDate('en')}.</> : null}
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-lg font-semibold text-[var(--text-primary)]">9. Contact</h2>
            <p>
              For privacy-related questions, contact our privacy officer, {BUSINESS.ceo.en} (CEO), at{' '}
              <a href="mailto:support@younameit.works" className="text-[var(--text-primary)] underline underline-offset-4 font-semibold">
                support@younameit.works
              </a>
              {BUSINESS.phone ? <> or {BUSINESS.phone}</> : null}.
            </p>
          </section>
        </div>
      </div>
    </ReadingShell>
  );
}
