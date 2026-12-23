/* PR plugin release notes — the history `/pr/update` · `/ko/pr/update` show (the page the panel's `version.json` `url` points to; contract: `pr/Update.tsx` header).

   To release a new version, **add one object at the top** and change nothing else on the page:
     1. `PR.version` in `lib/product.ts` → the new version (download file names, `{version}` in the copy and the JSON-LD all follow it).
     2. a new first entry below: `version`, `date` (the day it went to R2, YYYY-MM-DD, KST), `sha256` (of the signed `.zxp`: the value in that release's `version.json`
        / `release/younameit-pr-<v>.zxp.sha256`), and `items` (what changed, for a user).
   🔴 "Latest" is `PR.version`; this list is its history. If the first entry is not `PR.version` the build stops (below), and `npm run test:pr` checks the rest
   (hash shape, EN and KO lines in step, no repeated version).
   🔴 `items.en` and `items.ko` are **the same length, line for line** — one line said in both languages, never a line in only one. Dates are history: written as they were. */
import { PR } from './product';

export type PrRelease = { version: string; date: string; sha256: string; items: { en: string[]; ko: string[] } };

export const PR_RELEASES: readonly PrRelease[] = [
  {
    version: '1.0.9',
    date: '2026-12-23',
    sha256: 'a233211abb5affb39e118ef98214c018985c1e05753a58e4ac3d98b9e3e52586',
    items: {
      en: [
        'When Creative Cloud is not running, "Install now" in Settings ▸ Updates says so at once on Windows. Before, the notice could take about 5 minutes. This applies to updates made from 1.0.9 on: when you update to 1.0.9 itself, open Creative Cloud first.',
        'In confirmation dialogs, Tab now stays on the two buttons, and Enter does nothing when neither button is selected. Before, pressing Tab and then Enter could confirm a delete.',
      ],
      ko: [
        'Creative Cloud가 꺼져 있으면 설정 ▸ 업데이트의 "지금 설치"가 바로 알려 드려요(Windows). 전에는 안내가 나오기까지 5분쯤 걸릴 수 있었어요. 1.0.9에서 다음 버전으로 올릴 때부터 적용되니, 이번 1.0.9로 올릴 때는 Creative Cloud를 먼저 켜 주세요.',
        '확인 창에서 Tab을 누르면 두 버튼 사이에서만 움직이고, 선택된 버튼이 없으면 Enter를 눌러도 아무 일도 일어나지 않아요. 전에는 Tab을 누른 뒤 Enter를 누르면 삭제가 확인될 수 있었어요.',
      ],
    },
  },
  {
    version: '1.0.8',
    date: '2026-12-23',
    sha256: '45651d3e885621526c9948e203a52f0b9dd5a61715798a07936ad0b5646b872c',
    items: {
      en: [
        'Face Track finds faces with a new detector. On the clips we have, it caught masked faces more often. The camera now holds still while a face is still, follows smoothly when it moves, and follows each shot separately across picture cuts. The trade-off is more keyframes than before (1.2 to 2.1 times per minute). Clips with "Scale to Frame Size" on are calculated at the size Premiere draws them.',
        'Speed ramp now looks only at the clip you picked, so effects on other clips no longer stop it. The result is a new sequence holding only that clip (copy it back into your timeline; the report lists the steps).',
        'Silence cut and Chat check each track\'s Sync Lock before they delete. If Premiere would refuse the combination, they stop before changing anything and say why and what to do. Checked on Windows and macOS.',
        'The Silence cut XML fast path and speed ramp keep "Scale to Frame Size". Before, the setting was lost and a 4K clip in a 1080 sequence could come back at another size.',
        'Captions: short-form cards are held like long-form ones (until the next caption, cut at a picture cut). You can keep the original next to a translation (long-form: two tracks; short-form: one translation line under the cards). Saved styles appear in every project\'s Track Style list (you still pick one there). Fixing a word keeps its timing when the word count is unchanged. A names-and-terms field is new (it adds 20% to the transcription price). A review survives closing the panel, and there are find and replace and a mark for words the recognition was unsure of.',
        'Long-form captions can be translated into 11 languages, with one caption track per language. Your own Claude or Codex does the translation.',
        'Transcription now reads every overlapping audio track. Before, only the upper track was transcribed and narration underneath could be missing. Transcription use can go up. Stretches with no speech are not sent.',
        'Denoise has a strength slider. Assets can load more results, filter vertical videos and search in Korean. Anchor point moves clips with Position keyframes (Bezier keys can shift a few pixels and an undo may not restore them exactly). Skin smoothing filters only the area around the faces. Collect can gather only the chosen sequences (image sequences are skipped). Unnest carries the nested clips\' own effects. Tools remember their last values and Wiggle / Ease curve have presets.',
        'Watch folder can watch several folders (up to 8). The single-folder setting from 1.0.7 is not carried over, so the folder has to be added once more.',
        'AI Chat runs every editing feature and the project features (short-form captions, bin cleanup, watch folder, collect, assets). It can export a sequence to a video file (up to 5 seconds Premiere renders at once; longer goes to the Media Encoder queue and starts the whole queue; cancel it in Media Encoder). On Windows it reads caption tracks and saves them as SRT, and finds graphic clips by their words. It reads long sequences in smaller pages. When it cannot do something it says "Not done, nothing was changed: reason".',
        'AI Chat no longer overwrites a graphic clip\'s text or removes its text layer.',
      ],
      ko: [
        'Face Track이 얼굴을 새 방식으로 찾아요. 우리가 가진 영상에서는 마스크를 쓴 얼굴도 더 잘 잡았어요. 카메라는 얼굴이 가만히 있으면 멈추고, 움직일 때는 부드럽게 따라가고, 화면 컷에서는 끊어서 따라가요. 그 대신 키프레임이 전보다 많아질 수 있어요(분당 1.2~2.1배). "프레임 크기에 맞게 비율 조정"이 켜진 클립도 그려지는 크기에 맞춰 계산해요.',
        '속도 램프가 고른 클립 하나만 살펴요. 다른 클립에 효과가 있어도 거부하지 않아요. 대신 결과는 그 클립 하나만 든 새 시퀀스예요(원래 타임라인에는 복사해서 붙여 넣어 쓰고, 순서는 보고서에 있어요).',
        '무음 컷과 Chat이 지우기 전에 Sync Lock을 확인해요. Premiere가 지울 수 없는 조합이면 아무것도 바꾸기 전에 이유와 방법을 알려 드려요. Windows와 macOS에서 확인했어요.',
        '무음 컷의 XML 빠른 경로와 속도 램프가 "프레임 크기에 맞게 비율 조정"을 유지해요. 전에는 이 설정이 꺼져서 4K 클립이 1080 시퀀스에서 다른 크기로 보일 수 있었어요.',
        '자막: 숏폼 카드도 롱폼처럼 다음 자막까지 유지되고 화면 컷에서 끊겨요. 원문과 번역을 함께 넣을 수 있어요(롱폼은 트랙 두 개, 숏폼은 카드 아래 번역 한 줄). 저장한 스타일이 모든 프로젝트의 Track Style 목록에 들어가요(적용은 목록에서 한 번 골라요). 글자 수정은 단어 수가 같으면 다시 맞추지 않고 바로 바뀌어요. 이름 · 용어 칸이 생겼어요(받아쓰기 요금이 20% 더해져요). 검수를 닫아도 이어서 할 수 있고, 찾아 바꾸기와 확신이 낮은 단어 표시가 있어요.',
        '롱폼 자막을 11개 언어로 번역할 수 있고, 여러 언어를 한 번에 고르면 언어마다 자막 트랙이 생겨요. 번역은 쓰고 계신 Claude나 Codex가 해요.',
        '받아쓰기가 겹친 오디오 트랙을 모두 살펴요. 전에는 위 트랙만 받아써서 아래 내레이션이 빠질 수 있었어요. 받아쓰기 사용량이 늘 수 있어요. 말소리가 없는 구간은 보내지 않아요.',
        '노이즈 제거에 강도 슬라이더가 생겼어요. 에셋은 더 보기 · 세로 영상 · 한국어 검색이 돼요. 앵커 포인트는 위치 키프레임이 있는 클립도 옮겨요(베지어 키는 몇 픽셀 어긋날 수 있고 되돌려도 완전히 같지 않을 수 있어요). 피부 보정은 얼굴 주변만 필터해요. 수집은 고른 시퀀스의 미디어만 모을 수 있어요(이미지 시퀀스는 건너뛰어요). Unnest가 안쪽 클립의 효과도 옮겨요. 툴이 마지막 값을 기억하고, Wiggle · Ease curve에 프리셋이 있어요.',
        '감시 폴더를 여러 개(최대 8개) 둘 수 있어요. 1.0.7에서 쓰던 한 폴더 설정은 이어지지 않아서, 폴더를 한 번 다시 추가해야 해요.',
        'AI Chat이 편집 기능 전부와 프로젝트 기능(숏폼 자막 · 빈 정리 · 감시 폴더 · 수집 · 에셋)을 실행해요. 시퀀스를 영상 파일로 내보낼 수도 있어요(5초 이하는 Premiere가 바로, 더 길면 Media Encoder 대기열에 넣고 대기열 전체를 시작해요. 취소는 Media Encoder에서 해요). Windows에서는 자막 트랙을 읽어 SRT로 저장하고, 그래픽 클립의 글자로 클립을 찾아요. 긴 시퀀스는 여러 쪽으로 나눠 가볍게 읽어요. 할 수 없었던 일은 "하지 않았습니다. 아무것도 바뀌지 않았습니다: 이유"로 알려 드려요.',
        '그래픽 클립의 글자 레이어를 AI가 덮어쓰거나 지우지 않도록 막았어요.',
      ],
    },
  },
  {
    version: '1.0.7',
    date: '2026-12-07',
    sha256: 'dfb85aba5fc4e1e5608721875156739d21736798d2dd09e39a742cb72aa5f560',
    items: {
      en: [
        'Clip markers work again. In 1.0.6 every clip marker was refused, whatever the "Write clip markers to XMP" setting in Premiere said. The panel now adds a clip marker when it reads that setting as off. When it is on, Premiere would write the marker into the original media file, so the plugin does not add one and the message tells you to turn the setting off. Where Premiere has not saved the setting yet (Premiere 27 on a Mac), the message tells you to turn the box on and off once and run it again. Checked on Windows and macOS.',
        'Razor cuts, ripple delete and frame grabs now work on sequences whose Start Time is not 0 (for example a timecode that starts at 01:00:00:00). They were refused before. Checked at 29.97 drop-frame, 23.976, 25 and 59.94 fps on Windows and macOS.',
        'AI Chat can now run 68 Premiere menu commands, up from 29 (Windows only). Each was checked on Premiere 25.6.6, 26.5.2 and 27.0.0. Other marker commands that could write into a media file are left out, as Add Marker already was.',
        'The Silence cut preview now shows the "cut straight, without a J/L cut" note once instead of twice.',
        'When an update from Settings ▸ Updates fails because Creative Cloud is not running, the panel now says to open Creative Cloud and try again, and keeps "Install now" so you can retry at once.',
        'The trust-mode confirmation in AI Chat now says that menu commands and scripts change the open sequence and are undone with Undo in Premiere.',
      ],
      ko: [
        '클립 마커가 다시 들어가요. 1.0.6에서는 Premiere의 "XMP에 클립 마커 쓰기" 설정과 상관없이 클립 마커를 전부 거부했어요. 이제 패널이 그 설정이 꺼져 있는 것을 확인하면 클립 마커를 넣어요. 켜져 있으면 Premiere가 마커를 원본 미디어 파일에 기록하기 때문에 넣지 않고, 설정을 끄라고 알려 드려요. Mac의 Premiere 27처럼 설정 값이 아직 저장돼 있지 않으면, 그 칸을 한 번 켰다가 끈 뒤 다시 실행하라고 알려 드려요. Windows와 macOS에서 확인했어요.',
        '시작 시간이 0이 아닌 시퀀스(예: 타임코드가 01:00:00:00에서 시작)에서도 자르기, 리플 삭제, 프레임 캡처가 돼요. 전에는 거부했어요. 29.97 드롭프레임, 23.976, 25, 59.94 fps에서 Windows와 macOS로 확인했어요.',
        'AI Chat이 실행하는 Premiere 메뉴 명령이 29개에서 68개로 늘었어요(Windows만 해당). 명령마다 Premiere 25.6.6, 26.5.2, 27.0.0에서 확인했어요. 미디어 파일에 마커를 쓸 수 있는 다른 명령은 Add Marker처럼 뺐어요.',
        '무음 컷 미리보기의 "J/L 없이 바로 잘랐어요" 안내가 두 번 나오던 것을 한 번만 나오게 했어요.',
        'Creative Cloud가 꺼져 있어서 설정 ▸ 업데이트의 설치가 실패하면, Creative Cloud를 켠 뒤 다시 시도하라고 알려 주고 "지금 설치"를 그대로 두어 바로 다시 누를 수 있어요.',
        'AI Chat의 신뢰 모드 확인 창이 메뉴 명령과 스크립트가 열려 있는 시퀀스를 바꾸고, Premiere의 되돌리기로 되돌린다고 알려 줘요.',
      ],
    },
  },
  {
    version: '1.0.6',
    date: '2026-12-05',
    sha256: '1a30f8cc92b83d75c78acb88efb8802c68ba550acc3479e0e8a97d37a75a63bb',
    items: {
      en: [
        'Silence cut can now make J-cuts and L-cuts (Pro). A positive J/L value gives a J-cut (sound first), a negative one an L-cut (picture first), from −1 to +1 second. As with every silence cut, the work happens on a duplicate and your sequence stays as it is. Where the picture has no spare frames, or a cut is too close to another cut or to either end of the sequence, it is cut straight, and the report says how many. With many cuts the J/L step can add minutes, so the panel shows an estimate before you run. AI Chat cannot make J/L cuts yet. J-cuts and L-cuts were checked on Windows and macOS.',
        'Claude Code in AI Chat no longer writes or edits existing project and media files (told apart by extension); before, allowing it on the approval card could change them. It also cannot write its own settings and skill files from the chat: add skills yourself (Chat settings ▸ Skills ▸ Open folder). Captions, text files and new files still ask on the card.',
        'Add Marker is no longer one of the Premiere menu commands AI Chat can run: with a timeline clip selected, Premiere could write the marker into the original media file. Chat still adds sequence markers through an edit plan.',
      ],
      ko: [
        '무음 컷에서 J컷·L컷을 만들 수 있어요(Pro). J/L 값을 +로 두면 J컷(소리가 먼저), −로 두면 L컷(화면이 먼저)이에요(−1초 ~ +1초). 평소 무음 컷처럼 복제한 시퀀스에서 작업하고 원본 시퀀스는 그대로예요. 화면을 늘릴 프레임이 없거나 다른 컷·시퀀스 처음과 끝에 너무 가까운 곳은 바로 자르고, 몇 곳인지 알려 드려요. 컷이 많으면 J/L 단계에 몇 분이 더 걸릴 수 있어서 실행 전에 어림 시간을 보여 줘요. AI Chat에서는 아직 만들 수 없어요. J컷·L컷은 Windows와 macOS에서 확인했어요.',
        'AI Chat의 Claude Code는 이제 이미 있는 프로젝트 파일과 미디어 파일(확장자로 구분)을 쓰거나 고치지 않아요. 전에는 승인 카드에서 허용하면 바꿀 수 있었어요. Claude Code 자신의 설정·스킬 파일도 대화로는 쓸 수 없어요. 스킬은 Chat 설정 ▸ 스킬 ▸ 폴더 열기로 직접 넣어요. 자막·글 파일과 새 파일은 전처럼 카드로 물어봐요.',
        'AI Chat이 실행하는 Premiere 메뉴 명령에서 "Add Marker(마커 추가)"를 뺐어요. 타임라인 클립이 선택돼 있으면 Premiere가 마커를 원본 미디어 파일에 기록할 수 있었어요. 시퀀스 마커는 Chat이 편집 계획으로 계속 넣어요.',
      ],
    },
  },
  {
    version: '1.0.5',
    date: '2026-12-02',
    sha256: 'f8973b74d50e70283cd3df2239ec4380d956a37c49ee550cd3e9b6b907be1505',
    items: {
      en: [
        'Settings ▸ Updates can now install a new version from inside the panel when the plugin was installed with our install script. The script puts the plugin in a folder for all users, which the panel usually cannot write to, so until now this row only offered the download page. The panel now downloads the new version, checks it against the published checksum and passes it to Adobe\'s plugin installer, the same one the install script uses. Restart Premiere Pro to use it. If Adobe\'s installer is missing or fails, the panel says so and offers the download page. This version itself still has to be installed from the download page once; later versions can then be installed from the panel. Checked on Windows and macOS.',
        'On some Windows PCs, links in the panels still did not open in 1.0.4 (the download page, Get Pro, the pages where you get API keys, Help). The 1.0.4 notes said links now open, which was not true on those computers. Links now open through Windows itself (on a Mac, through its own open command), and if that fails the panel tries Premiere\'s own way.',
      ],
      ko: [
        '설치 스크립트로 설치했다면 이제 설정 ▸ 업데이트에서 새 버전을 패널 안에서 바로 설치할 수 있어요. 설치 스크립트는 플러그인을 모든 사용자용 폴더에 넣는데, 패널은 대개 이 폴더에 쓸 수 없어서 지금까지는 다운로드 페이지만 안내했어요. 이제 패널이 새 버전을 받고 공개된 체크섬과 맞는지 확인한 뒤, 설치 스크립트가 쓰는 것과 같은 Adobe 플러그인 설치 도구에 넘겨요. Premiere Pro를 다시 시작하면 적용돼요. Adobe 설치 도구가 없거나 실패하면 그렇다고 알리고 다운로드 페이지를 안내해요. 이번 버전은 다운로드 페이지에서 한 번 직접 설치해야 하고, 다음 버전부터 패널에서 설치할 수 있어요. Windows와 macOS에서 확인했어요.',
        '일부 Windows PC에서는 1.0.4에서도 패널의 링크(다운로드 페이지, Pro 구매 안내, API 키를 받는 페이지, 사용 안내)가 열리지 않았어요. 1.0.4 업데이트 노트에 링크가 이제 열린다고 적었는데, 그 컴퓨터들에서는 사실과 달랐어요. 이제 링크를 Windows를 통해 직접 열고(Mac은 자체 열기 명령), 그게 안 되면 Premiere의 방식으로 다시 시도해요.',
      ],
    },
  },
  {
    version: '1.0.4',
    date: '2026-12-01',
    sha256: '338d3527a51480db840e963d1392d168086e5278ef8501b81f5963e7a295a20f',
    items: {
      en: [
        'Speed ramp is now available (Pro). It puts a speed curve you draw (2 to 8 keys, 10 to 1000% speed) onto one clip of a new sequence as Premiere\'s own Time Remapping keys, and your sequence stays as it is. Linked audio keeps normal speed, is unlinked and is cut by as much as the video gets shorter; sequence markers are not carried over (the report says how many). Keys sit on whole frames, so they can be less than 2 frames off the curve, and the panel marks that as approximate. A sequence with effects, titles, transitions or nested clips can\'t be rebuilt this way, so the panel offers markers and the manual steps instead.',
        'Unnest now lays multicam clips and merged clips out on new tracks, in the rebuild mode. Every camera goes in, with only what the clip shows and plays left on; when that can\'t be read, it refuses rather than guess. A merged clip\'s source files are synced to within one frame, labelled approximate. Windows first, Mac in preparation.',
        'Unnest can take several nest clips at once, and one OK runs them all (the keep-effects mode still takes one at a time). When a run may take a minute or more, the panel says about how long before you start (it depends on how Premiere is running) and shows the time left while it runs. You can stop at any point, and what was done so far can still be undone.',
        'What FX Search adds can now be undone from inside the plugin: only the effect it added comes off, and a clip you changed afterwards is left alone, with the reason. Your own and Premiere\'s video effect presets now come up in the same search, with the same undo; the plugin adds their effects one by one and writes in their values and keyframes. On a clip that already has keyframes, a preset replaces them, so Enter stops at the preview first, and undo brings back the keyframes\' times and values exactly and their curves approximately.',
        'Long-form captions now stay on screen until the next caption (still at most 7 seconds each). When the pause after one is longer than 3 seconds, it ends at the first picture cut in that pause, or where the speech ends if there is no cut. A cut can be one made in the timeline or a scene change inside the footage itself. Slow transitions such as dissolves can be missed, and fast motion can be taken for a cut.',
        'Captions now transcribe every dialogue track by default, inside nested sequences too: each audio track that is not muted and whose name doesn\'t look like music or sound effects. Choose a track to use only that one. Where several tracks play at the same time, only the upper one is transcribed, and the report says for how long when it is a second or more. So if two people talk at once on two tracks, the lower one is missed.',
        'The caption font is now Paperlogy (SIL Open Font License), and it comes with the plugin. Premiere uses installed fonts only, so the caption settings have an Install line: it installs the font for your user account only, with no admin rights. Short-form captions install it by themselves before they place their graphics; if that fails, they are placed as a transparent video instead and the report says why. On a Mac, Premiere used the font right away; on Windows it may need one restart of Premiere. The long-form caption style preset ("You Name It Captions": white text on a 70% black box) now comes with the plugin too. Scripts can\'t set caption styles, so you apply it once in Premiere, as the Captions tool shows.',
        'On Premiere Pro 26 and 27, short-form captions are now placed as caption graphics (Motion Graphics template clips) on a new video track, so after placing you can still change each card\'s text, font and colours in Premiere\'s Properties or Essential Graphics panel. Each card highlights one word, and the Fill spoken words style now highlights the spoken word one at a time instead (approximate). On Premiere Pro 25 they are placed as a transparent video as before, and the preview and the report say why.',
        'Chat can do more. Every tool is there from the start and stays after a reconnect. New tools import files into the project, add a caption track from an SRT or timed text (translated captions, say), select clips, create bins, move and rename project items (with plugin undo), open a sequence, move the playhead and export a range\'s audio to a WAV file. That WAV is rebuilt from the source files, not Premiere\'s mix, so volume, effects and panning are not in it. Each of these shows an approval card first, like other Chat changes.',
        'Chat can run Premiere menu commands, only ones measured in Premiere, and each one shows an approval card first. Premiere\'s own Edit ▸ Undo takes back what a command changes. In a Premiere that is not in English, it runs a command only when it can confirm the menu item, and otherwise says so. Menu commands work on Windows only for now, with key automation on.',
        'With Claude Code, Chat can also read and find files on your computer and search the web. It writes or edits a file only after you allow it in the Chat panel, every time: trust mode does not cover file changes, and no answer within 2 minutes counts as not allowed.',
        'Chat result cards now show the same approximation lines as the tools in the panel (a merged clip\'s sync "within one frame", for example). Moves, inserts and ripple trims from Chat keep linked video and audio together, and an edit that would pull them apart is refused before anything changes. A plan that needs new tracks adds them on a duplicate of the sequence.',
        'Project collect is much faster. With Collect whole files, one real project of about 1,550 files went from about two hours to under two minutes (Premiere Pro 27.0 on Windows). .aegraphic items, and on Premiere Pro 27 also After Effects compositions, are now relinked to their copies (measured on Windows). Items Premiere doesn\'t let a plugin relink are still copied, and the report says that in the copy they use the original file.',
        'When a locked track (background music, say) holds clips in a range Silence cut removes, Silence cut now cuts and closes the gaps on the other tracks and leaves the locked track as it is. Before, it could stop there. The preview and the report say how far that track ends up out of step, and whether clips linked to it were cut without their links. To cut it too, unlock it before you run.',
        'When a clip had two effects with the same name (two Gaussian Blurs, say), a change meant for the second one could land on the first, and the check after it read the first one too, so it was reported as done. That is fixed: Ease curve, Unnest and Chat now change the exact effect meant, and stop with the reason when they can\'t tell which one it is.',
        'Links in the panels (Get Pro, the Polar portal, the pages where you get API keys, the update page, and Help, Terms and Privacy in Settings) now open in your default browser. In earlier versions they did not open.',
        'When Premiere slows down for a while, Silence cut, Unnest and other edits now wait (up to about 30 seconds) and carry on instead of stopping; if the sequence changed in the meantime, they stop and say so. If the plugin can\'t read the sequence before an edit (when Premiere doesn\'t answer, for example), it stops before changing anything instead of editing without that check.',
        'Long-form captions could stop with "nothing applied" because the timeline seemed to have changed when it had not: a clip the plugin could not read on an upper track was counted again in the last check. That is fixed. When the timeline did change, the details now name the clip that moved.',
      ],
      ko: [
        '속도 램프를 이제 쓸 수 있어요(Pro). 그래프에 그린 속도 곡선(키 2~8개, 속도 10~1000%)을 새 시퀀스의 클립 하나에 Premiere 자체의 시간 다시 매핑 키로 넣고, 원래 시퀀스는 그대로 둬요. 연결된 오디오는 원래 속도로 두고 연결을 풀어 영상이 짧아진 만큼 자르며, 시퀀스 마커는 새 시퀀스로 옮기지 않아요(보고서에 개수를 적어요). 키가 프레임 단위로 들어가서 곡선과 2프레임 미만으로 어긋날 수 있고, 패널이 이를 근사라고 표시해요. 효과·자막·전환·중첩 클립이 있는 시퀀스는 이 방식으로 만들 수 없어서, 대신 마커와 직접 설정하는 방법을 안내해요.',
        'Unnest가 멀티캠 클립과 병합된 클립도 재구성 모드로 새 트랙에 풀어 놓아요. 카메라는 모두 깔고 클립에서 보이고 들리던 것만 켜 두며, 그걸 읽지 못하면 짐작하지 않고 거절해요. 병합된 클립은 원본 파일을 1프레임 이내로 싱크를 맞춰 놓고 근사라고 표시해요. Windows 먼저 지원하고 Mac은 준비 중이에요.',
        'Unnest가 여러 중첩 클립을 한 번에 풀어요. 확인 한 번으로 모두 실행해요(효과 유지 모드는 여전히 하나씩이에요). 1분 이상 걸릴 것 같으면 시작 전에 걸릴 시간을 대략 알려 주고(Premiere 상태에 따라 달라져요), 도는 동안 남은 시간을 보여 줘요. 언제든 멈출 수 있고, 그때까지 한 것은 되돌릴 수 있어요.',
        'FX 검색으로 넣은 이펙트를 플러그인 안에서 되돌릴 수 있어요. 넣은 이펙트만 빼고, 넣은 뒤 바뀐 클립은 건드리지 않고 이유를 알려 드려요. 내 프리셋과 Premiere 기본 비디오 이펙트 프리셋도 같은 검색에 나오고 같은 방법으로 되돌려요. 플러그인이 프리셋의 이펙트를 하나씩 넣고 값과 키프레임을 써 넣어요. 키프레임이 이미 있는 클립에서는 프리셋이 키프레임을 덮어써서 Enter를 눌러도 먼저 미리보기에서 멈추고, 되돌리면 키프레임의 시간과 값은 정확히, 곡선은 근사로 돌아와요.',
        '롱폼 자막이 다음 자막 직전까지 화면에 남아요(한 자막은 여전히 최대 7초). 뒤에 오는 쉼이 3초보다 길면 그 쉼 안의 첫 화면 컷에서 끊고, 컷이 없으면 말이 끝나는 곳에서 끊어요. 타임라인에서 자른 곳뿐 아니라 영상 파일 안에서 장면이 바뀌는 곳도 컷으로 봐요. 디졸브처럼 느린 전환은 놓칠 수 있고, 움직임이 큰 장면을 컷으로 볼 수도 있어요.',
        '자막이 기본으로 모든 대사 트랙을 받아써요. 중첩 시퀀스 안도 받아써요. 소리가 꺼져 있지 않고 이름이 음악·효과음처럼 보이지 않는 오디오 트랙이 대상이고, 트랙을 직접 고르면 그 트랙만 써요. 여러 트랙이 동시에 나오는 곳은 위쪽 트랙만 받아쓰고, 겹친 시간이 1초 이상이면 보고서에 적어요. 그래서 두 사람이 다른 트랙에서 동시에 말하면 아래쪽 말은 빠져요.',
        '자막 글꼴이 페이퍼로지(Paperlogy, SIL 오픈 폰트 라이선스)로 바뀌었고, 플러그인에 들어 있어요. Premiere는 설치된 글꼴만 쓰기 때문에 자막 설정에 글꼴 설치 줄을 두었어요. 지금 사용자 계정에만 설치하고 관리자 권한은 필요 없어요. 숏폼 자막은 그래픽을 넣기 전에 글꼴을 스스로 설치하고, 설치에 실패하면 대신 투명 영상으로 넣고 보고서에 이유를 적어요. Mac에서는 Premiere가 설치한 글꼴을 바로 썼고, Windows에서는 Premiere를 한 번 다시 켜야 할 수 있어요. 롱폼 자막 스타일 프리셋("You Name It Captions", 70% 검정 상자 위 흰 글자)도 이제 플러그인에 들어 있어요. 자막 스타일은 스크립트로 지정할 수 없어서, 자막 툴 안내대로 Premiere에서 한 번 직접 적용해요.',
        'Premiere Pro 26·27에서는 숏폼 자막을 자막 그래픽(모션 그래픽 템플릿) 클립으로 새 비디오 트랙에 넣어요. 넣은 뒤에도 Premiere의 속성 패널이나 기본 그래픽(Essential Graphics) 패널에서 카드마다 글자·글꼴·색을 고칠 수 있어요. 카드마다 강조 단어는 하나이고, \'말한 단어 채우기\' 스타일은 이제 말하는 어절을 하나씩 강조하는 근사로 들어가요. Premiere Pro 25에서는 전처럼 투명 영상으로 넣고, 미리보기와 보고서에 이유를 적어요.',
        'Chat이 할 수 있는 일이 늘었어요. 모든 도구가 처음부터 보이고, 다시 연결해도 사라지지 않아요. 새 도구로 파일을 프로젝트에 가져오고, SRT나 시간이 붙은 텍스트로 자막 트랙을 추가하고(번역한 자막 등), 클립을 선택하고, 빈을 만들고, 프로젝트 항목을 옮기거나 이름을 바꾸고(플러그인 되돌리기 포함), 시퀀스를 열고, 재생 헤드를 옮기고, 구간의 소리를 WAV 파일로 내보내요. 이 WAV는 Premiere의 믹스가 아니라 원본 파일에서 다시 모은 소리라서 볼륨·효과·패닝이 빠져요. 다른 Chat 변경처럼 모두 승인 카드가 먼저 떠요.',
        'Chat이 Premiere 메뉴 명령을 실행할 수 있어요. Premiere에서 측정한 명령만 쓰고, 명령마다 승인 카드가 먼저 떠요. 명령이 바꾼 것은 Premiere의 편집 ▸ 실행 취소로 되돌려요. 영어가 아닌 Premiere에서는 메뉴 항목을 확인할 수 있을 때만 실행하고, 확인하지 못하면 그렇게 알려요. 메뉴 명령은 지금은 Windows에서만, 키 자동화를 켰을 때 돼요.',
        'Chat을 Claude Code로 쓰면 컴퓨터의 파일을 읽고 찾거나 웹을 검색할 수도 있어요. 파일을 쓰거나 고치는 건 Chat 패널에서 매번 허용해야만 해요. 신뢰 모드는 파일 변경에는 적용되지 않고, 2분 안에 답하지 않으면 허용하지 않은 것으로 처리해요.',
        'Chat 결과 카드에도 패널 툴과 같은 근사 줄이 나와요(예: 병합된 클립 싱크 "1프레임 이내"). Chat의 이동·삽입·리플 트림은 연결된 비디오와 오디오를 함께 다루고, 둘을 어긋나게 할 편집은 아무것도 바꾸기 전에 거절해요. 새 트랙이 필요한 계획은 시퀀스 복제본에 트랙을 더해요.',
        '프로젝트 수집이 훨씬 빨라졌어요. \'파일 통째로 모으기\'로 실제 프로젝트 하나(파일 약 1,550개)를 모을 때 약 2시간 걸리던 것이 2분 안에 끝났어요(Windows, Premiere Pro 27.0). .aegraphic 항목과, Premiere Pro 27에서는 After Effects 컴포지션도 이제 사본에서 복사한 파일로 다시 연결해요(Windows에서 측정). Premiere가 플러그인의 재연결을 막는 항목은 그대로 복사하고, 사본의 그 항목은 원본 파일을 쓴다고 보고서에 적어요.',
        '잠긴 트랙(배경 음악 등)이 무음 컷이 지울 구간에 클립을 갖고 있으면, 이제 나머지 트랙을 자르고 빈자리를 당기며 잠긴 트랙은 그대로 둬요. 전에는 여기서 멈출 수 있었어요. 그 트랙이 얼마나 어긋나는지, 그 트랙과 연결된 클립이 연결 없이 잘렸는지를 미리보기와 보고서에 적어요. 함께 자르려면 실행 전에 잠금을 풀면 돼요.',
        '같은 이름의 이펙트가 한 클립에 둘 있을 때(가우시안 흐림 두 개 등) 두 번째에 넣을 값이 첫 번째에 들어가고, 확인도 첫 번째를 읽어서 된 것으로 보고할 수 있었어요. 이 문제를 고쳤어요. 이제 이징 커브, Unnest, Chat이 정확히 그 이펙트를 바꾸고, 어느 쪽인지 알 수 없으면 이유와 함께 멈춰요.',
        '패널의 링크(Pro 구매 안내, Polar 포털, API 키를 받는 페이지, 업데이트 페이지, 설정의 사용 안내·이용약관·개인정보처리방침)가 이제 기본 브라우저에서 열려요. 이전 버전에서는 열리지 않았어요.',
        'Premiere가 한동안 느려지면 무음 컷, Unnest 같은 편집이 멈추지 않고 기다렸다가(최대 30초쯤) 이어 가요. 그사이 시퀀스가 바뀌었으면 멈추고 알려요. 편집 전에 시퀀스를 읽지 못하면(Premiere가 답하지 않을 때 등) 확인 없이 편집하지 않고, 아무것도 바꾸기 전에 멈춰요.',
        '롱폼 자막이 타임라인이 바뀌지 않았는데도 바뀐 것으로 보고 "적용 안 됨"으로 멈출 수 있었어요. 플러그인이 읽지 못한 위쪽 트랙 클립을 마지막 확인에서 다시 셌기 때문이에요. 이 문제를 고쳤어요. 타임라인이 실제로 바뀌었을 때는 이제 상세 정보에 움직인 클립이 나와요.',
      ],
    },
  },
  {
    version: '1.0.3',
    date: '2026-11-29',
    sha256: '6a0839616c9fee234af502e9011027d275a3e2b2998b5c4c2f66aef8ad0fdc0a',
    items: {
      en: [
        'On Windows, API keys were being saved without encryption, and that is fixed. The PowerShell command that encrypts a key always failed, and when it failed the key was saved as plain text. From 1.0.0 to 1.0.2, the panel and the website saying keys are stored encrypted on Windows was wrong. This covers the ElevenLabs key, the asset search keys (GIPHY, Pexels, Freesound) and the Chat API keys (Claude, OpenAI). Keys are now encrypted with your Windows account, and a key saved as plain text earlier is encrypted in place the next time it is read. If encryption fails, the key is not saved as plain text and you are told why (the stored key stays as it was). macOS still uses the Keychain.',
        'Because those keys were stored as plain text, old copies may remain in backups or in unused space on the disk. If that concerns you, we recommend issuing a new key at each service and saving it again.',
      ],
      ko: [
        'Windows에서 API 키가 암호화되지 않은 채 저장되던 것을 고쳤어요. 키를 암호화하는 PowerShell 명령이 늘 실패했고, 실패하면 평문으로 저장했어요. 1.0.0부터 1.0.2까지 패널과 웹사이트의 \'Windows에서는 암호화해서 저장해요\'는 사실과 달랐어요. ElevenLabs 키, 에셋 검색 키(GIPHY, Pexels, Freesound), Chat의 API 키(Claude, OpenAI)가 해당돼요. 이제 Windows 사용자 계정으로 암호화해서 저장하고, 예전에 평문으로 저장된 키는 다음에 읽을 때 그 자리에서 암호화해요. 암호화에 실패하면 평문으로 저장하지 않고 이유를 알려요(저장돼 있던 키는 그대로예요). macOS는 그대로 키체인을 써요.',
        '평문으로 저장돼 있던 키는 예전 내용이 백업이나 디스크의 빈 공간에 남아 있을 수 있어요. 걱정되면 각 서비스에서 키를 새로 발급받아 다시 저장하는 것을 권해요.',
      ],
    },
  },
  {
    version: '1.0.2',
    date: '2026-11-18',
    sha256: 'c51705ac410e2b57c1e03210b83049db3c3f9712bda1263187f91376d7eae6c9',
    items: {
      en: [
        'Silence cut no longer stops at its first cut when Sync Lock is turned off on the sequence\'s tracks. In 1.0.0 and 1.0.1 it stopped there. It works on a copy, so your original sequence was not changed.',
        'On a Mac, your API keys (ElevenLabs, GIPHY, Pexels, Freesound) are now kept in the macOS Keychain, next to the Chat keys that were already there. A key saved by an earlier version moves there the first time the plugin looks for it, and the old file is removed only after the Keychain returns the same key. If macOS denies access to the Keychain, the panel says so and what to do (code E-KEYCHAIN). On Windows nothing changed: keys are still encrypted with Windows\' per-user encryption.',
        'Audio tracks are now judged by what the ffmpeg in use can decode, including an ffmpeg you set in Settings. A file with one audio track that ffmpeg cannot decode (iPhone spatial audio or AC-4, for example) next to one it can is no longer skipped by Captions and Silence cut as having several audio streams; the plugin uses the track it can read. Project collect copies such a file whole, and its report says why, so the track is not lost.',
        'The wording in the panels is shorter and clearer. Only the words changed.',
      ],
      ko: [
        '시퀀스 트랙의 동기화 잠금(Sync Lock)을 끈 상태에서 무음 컷이 첫 컷에서 멈추던 문제를 고쳤어요. 1.0.0과 1.0.1에서는 거기서 멈췄어요. 무음 컷은 복제본에서 일하기 때문에 원래 시퀀스는 바뀌지 않았어요.',
        'Mac에서 API 키(ElevenLabs, GIPHY, Pexels, Freesound)를 macOS 키체인에 저장해요. Chat 키는 이미 거기에 있었어요. 이전 버전에서 저장한 키는 플러그인이 처음 찾을 때 키체인으로 옮겨지고, 키체인이 같은 키를 돌려준 뒤에야 옛 파일을 지워요. macOS가 키체인 접근을 거부하면 패널이 그렇게 알리고 할 일을 안내해요(코드 E-KEYCHAIN). Windows는 그대로예요. 키는 Windows의 사용자별 암호화로 저장해요.',
        '쓰고 있는 ffmpeg(설정에서 직접 지정한 ffmpeg 포함)가 실제로 읽을 수 있는 오디오 트랙인지 확인해요. 읽을 수 없는 트랙(예: iPhone 공간 오디오, AC-4)과 읽을 수 있는 트랙이 함께 든 파일을 자막과 무음 컷이 "오디오 스트림이 여러 개"라며 건너뛰던 것을 고쳤고, 이제 읽을 수 있는 트랙을 써요. 프로젝트 수집은 이런 파일을 통째로 복사하고 이유를 보고서에 적어서 그 트랙을 잃지 않게 해요.',
        '패널 문구를 더 짧고 분명하게 다듬었어요. 바뀐 것은 문구뿐이에요.',
      ],
    },
  },
  {
    version: '1.0.1',
    date: '2026-11-17',
    sha256: 'cc8a8acb6e1afadf854f5eb9a8b7d47c2509bc4d7c079edc145f81b10d3ca92d',
    items: {
      en: [
        'Unnest now carries the nested clip\'s Crop and Anti-flicker values over to each clip it unpacks (rebuild mode). Rotated clips and values with keyframes are not carried; the plugin lists them instead.',
        'Captions can now be translated after transcription: English to Korean, or the other way round. It is optional: in Settings, choose Off, Claude Code or Codex (Off by default). Translation runs through the CLI installed on your computer, and the caption text is sent to that service. Cue times stay as they were, only the text changes, and the report notes that it is a machine translation.',
      ],
      ko: [
        '중첩 풀기(Unnest)가 중첩 클립의 자르기(Crop)와 안티 플리커 값을 풀린 각 클립으로 옮겨요(재구성 모드). 회전된 클립과 키프레임이 있는 값은 옮기지 않고 목록으로 알려 드려요.',
        '자막을 받아쓴 뒤 번역할 수 있어요. 영어를 한국어로, 또는 반대로요. 선택 기능이라 설정에서 안 함, Claude Code, Codex 중에 고르시면 되고 기본은 안 함이에요. 쓰시는 컴퓨터에 설치된 CLI로 번역하며, 번역할 자막 글자가 그 서비스로 보내져요. 큐 시간은 그대로이고 글자만 바뀌며, 기계 번역이라는 표시가 결과 보고서에 남아요.',
      ],
    },
  },
  {
    version: '1.0.0',
    date: '2026-11-16',
    sha256: '22bb7f53892741c5833d0b963011cec4e6835427a637224dfba7cea136082334',
    items: {
      en: ['First release, for Windows and macOS.'],
      ko: ['Windows와 macOS용으로 처음 출시했어요.'],
    },
  },
];

/* A static export evaluates this module while it prerenders, so a release cut in `lib/product.ts` without its notes (or the reverse) fails the build, not the deploy. */
if (PR_RELEASES[0].version !== PR.version) {
  throw new Error(`PR version mismatch: lib/product.ts PR.version is ${PR.version} but PR_RELEASES[0] is ${PR_RELEASES[0].version}. Cut a release by changing both (PR.version is the source, PR_RELEASES[0] its notes).`);
}
