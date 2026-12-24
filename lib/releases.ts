/* 릴리스 노트 이력 — 정본. /update 페이지와 홈의 Notes 절이 **같은 배열**을 읽는다.
   🔴 "최신 버전" 의 정본은 여기가 아니라 lib/product.ts 의 VERSION 이다 (다운로드 URL 이
      그 값으로 조립된다). RELEASES[0].version 과 VERSION 이 갈라지면 update 페이지가
      빌드를 깨뜨린다 — 그 단정은 app/update/page.tsx 에 있다.

   🔴 **`items.ko` 와 `items.en` 은 같은 길이여야 한다 — 항목이 1:1 로 대응한다.**
      둘이 어긋나면 안 된다: 한쪽에만 항목을 더하는 순간 같은 릴리스가 언어마다 다른
      내용을 말하게 되고, 건수 배지(`docs.log.n`)도 언어마다 달라진다. 노트를 고칠 때는
      **항상 두 배열을 같은 인덱스에서** 고쳐라. 항목을 지울 때도 같다.

   🔴 EN 은 번역이지 새 카피가 아니다. 한국어가 말하는 것만 옮긴다 — 수치·버전·OS 조건은
      글자 그대로다(`512` · `240` · `3.5MB → 5.1MB` · `Apple Silicon 에서만`). 로그는 역사라
      그 버전 당시의 사실을 현재값으로 고치지 않는다(v2.4.0 의 `툴 41개`·`패널 최대 3개`,
      그 뒤 은퇴한 `Torn Paper`). 톤 정본 = lib/copy/ae.ts 의 `en`.

   🔴 툴·패널·이펙트 이름은 로케일 무관 영문이다 — 양쪽 배열에서 같은 문자열을 쓴다. */
/* `card` = 홈·/ae 릴리스 카드용 한두 문장(해요체 · 오너 2026-10-26 *"카드만 따로 짧게"*). 노트(`items`)가 정본이고 카드는 그 요약이다 —
   노트에 없는 사실을 카드에 쓰지 마라. 없으면 카드는 노트 첫 문장을 쓴다(V5.tsx). */
export type Release = { version: string; date: string; card?: { ko: string; en: string }; items: { ko: string[]; en: string[] } };

export const RELEASES: Release[] = [
  /* 날짜 = 출고일. 근거 = 플러그인 `git log v2.12.0..v2.13.0` 중 유저가 체감하는 것 + `donys/WORK_LOG.md` 2026-12-23 ~ 12-24.
     ⑴~⑷ Blob Track `c50a7994` · `b312705c` · `92e9fa91` · `26b236f2`(이펙트 1.2.0) · 버튼과 설치 `ce93f366` — 윈도 · 맥 라이브(#122) · 설치 버튼 두 OS 통과. 인텔 맥 미지원 · Premiere 는 일부러 안 싣는다(#118)
     ⑸ 캐러셀 `738ddce2`(#117 · 윈도 AE 2027 · Coverflow Focus 미디어 20 · 모션 블러 켬 · 프레임당 810 → 556 ms · 비율 중앙값 0.679 · 값 다름 0). 맥은 안 쟀다
     ⑹ 화면 글자 2차 `75edfbe5` · `f12d5035` · `a02bbad9`(17창 — 헤드리스 확인) ⑺ Enter/Esc `98176762` ⑻ 받기 오류 문구 `ce93f366`(`DepthInstallError` 가 번역 키를 들고 다닌다)
     ⚠️ 뺀 것: Pattern Lab "시드 섞기" 버튼 잘림 · Multi Fill 좁은 폭 겹침 · Bento 재적용 버튼 이름 — 체감이 작다 · bench · 하네스 · 문서 · 이미 나간 Depth Blur 이펙트(이번에 다시 안 올렸다). */
  {
    version: '2.13.0',
    date: '2026-12-24',
    card: { ko: '새 툴 Blob Track이 들어왔어요. 화면에서 밝거나 움직이는 곳을 찾아 박스, 좌표, 연결선을 그려요.', en: 'There is a new tool, Blob Track. It finds bright or moving areas in the picture and draws boxes, coordinates and connecting lines on them.' },
    items: {
      ko: [
        'Blob Track: 새 Pro 툴이에요. 레이어를 고르고 누르면 화면에서 밝은 곳, 어두운 곳, 특정 색, 움직이는 곳을 프레임마다 찾아 박스, 마커, 연결선, 라벨을 그려요. 값은 Effect Controls에서 바꾸고 키프레임도 넣을 수 있어요. 윈도와 맥(Apple Silicon)에서 확인했어요.',
        'Blob Track: 내장 룩 40종 중에서 골라 시작해요. 박스 안은 빗금, 반전, 글리치, 모자이크, 확대 같은 방식으로 채우고, 라벨 글꼴은 5종이에요. 라벨에는 영문 대문자와 숫자만 나와요.',
        'Blob Track: Track Numbers를 켜면 레이어를 처음부터 끝까지 한 번 훑어서 같은 덩어리에 같은 번호를 붙여요. 그다음에는 박스의 떨림을 줄이거나 지나온 자리를 선으로 남길 수 있어요. 텍스트나 셰이프 레이어가 화면을 크게 가로지르면 끝부분에서 번호가 바뀔 수 있는데, 프리컴프로 감싸면 끝까지 이어져요.',
        'Blob Track: 처음 누르면 이펙트 설치 창이 떠요. 관리자 승인을 한 번 하고 After Effects를 재시작한 뒤 다시 누르면 적용돼요. 인텔 맥과 Premiere Pro에서는 쓸 수 없어요.',
        'Carousel: 재생과 렌더가 빨라졌어요. 윈도에서 카드 20장짜리 Coverflow Focus를 쟀더니 한 프레임을 그리는 시간이 810ms에서 556ms로 줄었어요. 맥에서는 재지 않았어요. 이미 만든 캐러셀은 다시 적용해야 빨라져요.',
        'Toolbox: 창 17개에서 설명 문장을 더 줄이고 그림과 버튼으로 바꿨어요. 자세한 설명은 창 위쪽 ⓘ에 있어요. Vertex Grid, Master Shadow, Face Track, Points to Nulls, Multi Fill, Anchor Point, Organize Project, Depth Pass, Overshoot, GIF Converter, Distribute Values, Text Exploder, Fit Layer, Click React, Cursor Click, Bento Grid, Pattern Lab이에요.',
        'Master Shadow, Effector: 창을 연 뒤 Enter와 Esc가 창이 아니라 After Effects로 가던 것과, 제거 버튼에서 Enter를 누르면 적용까지 되던 것을 고쳤어요.',
        'Depth Pass: 처음 쓸 때 파일을 받다가 끊기면 영어 오류가 그대로 나오던 것을 고쳤어요. 이제 무엇이 안 됐고 어떻게 하면 되는지 알려 줘요.',
      ],
      en: [
        'Blob Track: A new Pro tool. Select layers and click: on every frame it finds bright areas, dark areas, a color you pick, or movement, and draws boxes, markers, connecting lines and labels. Adjust and keyframe the values in Effect Controls. Checked on Windows and macOS (Apple silicon).',
        'Blob Track: Start from one of 40 built-in looks. Fill the boxes with hatching, invert, glitch, mosaic, magnify and more, and choose from five label fonts. Labels show capital Latin letters and digits only.',
        'Blob Track: Turn on Track Numbers and it scans the layer once from start to end, so the same blob keeps the same number. After that you can steady the boxes or leave a line where each blob has been. When a text or shape layer travels far across the frame, the numbers can change near the end; put the layer in a precomp and they hold to the end.',
        'Blob Track: The first click opens an install window. Approve it once as administrator, restart After Effects, and click the tool again. It does not work on Intel Macs or in Premiere Pro.',
        'Carousel: Playback and rendering are faster. On Windows, a Coverflow Focus carousel with 20 cards went from 810 ms to 556 ms per frame. We did not measure it on macOS. Carousels you already made need to be applied again to get faster.',
        'Toolbox: 17 more dialogs use pictures and buttons instead of sentences, with details behind the ⓘ at the top: Vertex Grid, Master Shadow, Face Track, Points to Nulls, Multi Fill, Anchor Point, Organize Project, Depth Pass, Overshoot, GIF Converter, Distribute Values, Text Exploder, Fit Layer, Click React, Cursor Click, Bento Grid and Pattern Lab.',
        'Master Shadow, Effector: Fixed Enter and Esc going to After Effects instead of the dialog, and Enter on the Remove button also applying.',
        'Depth Pass: If the first-time download is interrupted, you no longer see a raw error in English only. The message now says what went wrong and what to do next.',
      ],
    },
  },
  /* 날짜 = 출고일. 근거 = 플러그인 `git log v2.11.3..v2.12.0` 중 유저가 체감하는 것 + `donys/WORK_LOG.md` 2026-12-16 ~ 12-23.
     근거 커밋(항목 순서 = 배열 순서):
     ⑴ Wash `985a633e` · `fa5c1439` · `f70716a1`(색 셋) — 윈도 라이브 · 패널 E2E(12-16 · 12-22 · 12-23) · 맥 = 이슈 #119(12-23 · M5 Max · AE 27.0x78 · 전부 통과 · 인텔 맥 미확인) ⑵ Scan 삭제 `8cf522ce` · 옛 Scan 프로젝트 렌더 Δ0(L15) · 거절 문구 `DW_OLD_SCAN`
     ⑶ 맵 푸티지 정리 `3c11b7a1`(#110 ⑤ · 윈도) + 복제 컴프 맵 유실 `1c3016d4`(#115 · 윈도 · 맥) — 둘 다 v2.11.3 에 있던 결함(`depthPassImport` 가 옛 프리컴프를 무조건 지웠다)
     ⑷ 모션 블러 토글 `1923be6d`(윈도) ⑸ 내 경로 `7e0df7ea`(윈도 · 선에서 0.5 px 안) + 미리보기 소실점 `77b1d7b8`(orbit-path 하나 · 헤드리스)
     ⑹ 되돌리기 `cd3cfec7` · `64d53fa7` · `55d0c195` · `d03d16ae`(윈도 · 맥) ⑺ 백업 20개 `362ba39e` · `64d53fa7`(되돌리기 직전 백업은 따로 3개)
     ⑻ 스킬 29개 삭제 `7cb6a24e`(motion 16) · `ada3b82a`(layout 5 · template 5 · effect 1) · `b64ed051`(writing 2) · 청소 규칙 `332b92bc` `ac495452`. 🔴 품질 · 속도가 좋아졌다고 쓰지 마라 — 측정하지 않았다(오너 12-16)
     ⑼ 이미지 `68ca5e32` · `833745b7` · `77b1d7b8`(윈도 · 맥 46/46 대화 내용 동일) ⑽ 문장 중복 `b33e9e18`(실제 CLI 응답 재생 + 맥 패널 1턴: 중간 문장 4개가 한 번씩 · #119) + 답변 언어 `91d7e581`(#116 열림 — 굳은 대화 재생 6/6 → 0/6 · 새 대화 효과는 못 봤다)
     ⑾ 오류 코드 · 입력 복원 `d1c49cca`(오프라인 시험만) ⑿ 인증 전환 `a7f22edd`(#113 · 맥 라이브) ⒀ 화면 글자 `070954f4` `cafed78d` `3b64e276` `2ed00528` `acb8385d` `f4ca8be4` · 문서 앵커 40/40 라이브 확인(ko · en) ⒁ 키 파일 `20cddb55` · `8179a000`(실패를 주입한 시험에서 재현 — 실제 사용자 보고는 없다)
     ⚠️ 뺀 것(다음 사람이 "왜 빠졌지"로 되돌리지 않게):
     ⑴ 쓰기 툴 시간 초과 = "결과 불확실" 문구 `231ac395` — 모델이 읽는 문장이고 모델 행동이 바뀌는지는 안 쟀다 ⑵ 입력창 밖 파일 드롭 가드(`d1c49cca`) — 원래 결함을 우리 패널에서 재현한 적이 없다
     ⑶ 컨텍스트 메뉴 6 px 삐짐 · Round Corners 라벨 · 헤더 "툴 N개" 배지 삭제 — 체감이 작다 ⑷ 상주 프롬프트 · 디자인 애드엔덤 · `motionCatalogQuery` 삭제 — 내부 · 효과 미측정
     ⑸ 캐러셀 catch 문자열(#111) — AE 오류를 보고하는 길의 수리라 평소엔 안 보인다 ⑹ 캐러셀 CR-FX — 되돌렸다(`03f8e840`) ⑺ 블롭 트랙(#118) — main 에 없다 ⑻ `native/aegpDev` · aeCtl · bench · 하네스 · 문서 · 서명 검사 — 출고본에 없거나 개발용. */
  {
    version: '2.12.0',
    date: '2026-12-23',
    card: { ko: 'Depth Pass에 깊이를 따라 색이 번지는 전환 Wash가 들어왔어요. Chat의 되돌리기는 이제 원본 프로젝트 파일을 되돌려요.', en: 'Depth Pass has a new transition, Wash, that floods the picture with color along its depth. Revert in Chat now restores your original project file.' },
    items: {
      ko: [
        'Depth Pass: 새 전환 \'트랜지션 (Wash)\'이 들어왔어요. 컷으로 이어지는 레이어 2개를 고르면, 컷 앞 1초 동안 앞 장면이 가까운 곳부터 색에 잠기고 컷 뒤 1초 동안 뒤 장면의 색이 먼 곳부터 벗겨져요. 색 3개와 블러 세기는 Effect Controls에서 바꾸고, 맵을 다시 굽지 않아도 바로 반영돼요. 원본 레이어 2개는 바뀌지 않아요. 윈도와 맥(Apple Silicon)에서 확인했어요.',
        'Depth Pass: \'트랜지션 (Scan)\'은 없어졌어요. 예전에 만든 Scan 전환은 화면과 렌더가 그대로예요. 그 레이어에 Wash를 쓰려면 Depth · Scan 레이어들과 와이프를 먼저 지워 주세요.',
        'Depth Pass: 리그를 다시 실행할 때마다 프로젝트에 예전 맵 푸티지가 쌓이던 것을 고쳤어요. 리그가 있는 컴프를 복제한 뒤 원본에 다시 실행하면 복제본의 맵이 사라져 블러가 꺼지던 것도 고쳤어요.',
        'Carousel: 창에서 모션 블러를 켜고 꺼요. 작업하는 동안 꺼 두면 미리보기가 가벼워져요. 꺼 둔 채 렌더하면 모션 블러가 없으니 최종 렌더 전에 다시 켜 주세요.',
        'Carousel: 경로를 그린 셰이프 레이어 하나를 고르고 창을 연 뒤 Path Smile, Path Line, Orbit Path 중 하나로 만들면 카드가 그 경로를 따라가요. 전에는 프리셋의 경로로 돌고, 고른 셰이프는 카드 한 장으로 들어갔어요. 카드가 그린 선에서 어긋나던 것과, 창의 Orbit Path 미리보기가 실제 결과와 다른 높이에 그려지던 것도 고쳤어요.',
        'Chat: 되돌리기가 원본 프로젝트 파일을 되돌려요. 전에는 백업 사본을 열어서, 이어서 저장하면 원본이 아니라 사본에 저장됐어요. 되돌리기에 실패하면 원본 파일을 되돌리기 전 상태로 돌려놓아요. 윈도와 맥에서 확인했어요.',
        'Chat: 프로젝트 폴더의 00_DOC/.checkpoints에 쌓이는 자동 백업은 최근 20개만 남겨요. 업데이트한 뒤 새 백업이 생길 때 그보다 오래된 백업은 지워져요. 남겨 둘 백업이 있으면 다른 폴더로 옮겨 주세요.',
        'Chat: 기본으로 들어 있던 스킬 31개 중 29개를 뺐어요. 모션, 레이아웃, 템플릿, 그림자 패턴 스킬과 2.10.0에 넣은 한국어 맞춤법 검사, 글 다듬기 스킬이에요. 직접 만들거나 고친 스킬은 지우지 않아요.',
        'Chat: Claude가 작업을 확인하려고 만든 미리보기 그림이 대화창에 보여요. 대화 속 이미지는 따로 저장해서 대화 기록 파일이 작아져요. 업데이트한 뒤 Chat을 처음 열 때 예전 대화를 한 번 옮기고, 대화 내용은 그대로예요. 윈도와 맥에서 확인했어요.',
        'Chat: 작업 중간에 쓰는 문장이 화면에 두 번 나오던 것을 고쳤어요. 한국어로 요청했는데 영어로 답하는 일도 줄였어요. 작업 중간의 짧은 메모는 아직 영어로 나올 때가 있어요.',
        'Chat: 답이 시작되기 전에 요청이 실패하면 보낸 글과 첨부를 입력창에 돌려놓아요. 요청이 너무 많거나 서버가 붐벼서 실패하면 429, 529 같은 코드로 이유를 보여 줘요.',
        'Chat: 설정에서 API 키를 구독으로 바꾼 직후에 보낸 메시지가 API 키로 나가던 것을 고쳤어요.',
        'Toolbox, Library: 화면의 설명 글을 줄였어요. Toolbox 툴에 마우스를 올리면 그림과 이름만 보이고, 설명은 툴을 우클릭해 \'사용 안내\'를 고르면 브라우저에서 열려요. Effector, Carousel, Brush Stroke, Round Corners, Auto Marker 창은 설명 문장 대신 그림과 버튼으로 보여 주고, 자세한 설명은 창 위쪽 ⓘ에 있어요. Library의 이펙트 설명은 옵션 창의 ⓘ로 옮겼어요.',
        'Library: 윈도에서 지운 무료 검색 키가 다시 나타나거나, 예전 키가 새 키를 덮을 수 있던 것을 고쳤어요.',
      ],
      en: [
        'Depth Pass: There is a new transition, Transition (Wash). Select two layers that meet at a cut. During the second before the cut, color floods the outgoing shot from the nearest parts back; during the second after it, the color peels off the incoming shot from the farthest parts forward. Change the three colors and the blur amount in Effect Controls, with no need to bake the maps again. The two original layers are not changed. Checked on Windows and macOS (Apple silicon).',
        'Depth Pass: Transition (Scan) is gone. Scan transitions you already made look and render the same. To use Wash on those layers, delete the Depth · Scan layers and the wipe first.',
        'Depth Pass: Running the rig again no longer leaves the old map footage behind in the project. Also fixed a case where, after you duplicated a comp with a rig and ran Depth Pass again on the original, the copy lost its map and its blur turned off.',
        'Carousel: You can turn motion blur on and off in the dialog. Turning it off while you work makes previews lighter. If you render with it off, there is no motion blur, so turn it back on before the final render.',
        'Carousel: Select one shape layer with a path, open the dialog, and create with Path Smile, Path Line or Orbit Path: the cards now follow that path. Before, they ran along the preset\'s own path and the shape was added as a card. Also fixed cards sitting off the drawn line, and the Orbit Path preview in the dialog being drawn at a different height from the real result.',
        'Chat: Revert now restores your original project file. Before, it opened the backup copy, so saving afterwards wrote to the copy instead of the original. If a revert fails, the original file is put back to how it was before the revert. Checked on Windows and macOS.',
        'Chat: The automatic backups in 00_DOC/.checkpoints in the project folder are now limited to the latest 20. After you update, older ones are deleted the next time a backup is made. Move any backup you want to keep to another folder.',
        'Chat: 29 of the 31 built-in skills were removed: the motion, layout, template and shadow pattern skills, and the Korean spelling and rewriting skills added in 2.10.0. Skills you made or edited yourself are not deleted.',
        'Chat: The preview images Claude makes to check its work now show in the conversation. Images are stored separately, so conversation files are smaller. The first time you open Chat after updating, older conversations are moved over once and their content stays the same. Checked on Windows and macOS.',
        'Chat: Sentences written between steps no longer appear twice. Chat also answers Korean requests in English less often; short notes between steps can still come out in English.',
        'Chat: If a request fails before any answer starts, your text and attachments go back into the input box. If it failed because of too many requests or an overloaded server, the reason is shown as a code such as 429 or 529.',
        'Chat: Fixed a message sent right after switching from API key to subscription in settings still going out on the API key.',
        'Toolbox, Library: There is less explanatory text on screen. Hovering a Toolbox tool shows only its picture and name; right-click the tool and choose Docs to open the description in your browser. The Effector, Carousel, Brush Stroke, Round Corners and Auto Marker dialogs use pictures and buttons instead of sentences, with details behind the ⓘ at the top. Effect descriptions in Library moved to the ⓘ in the options window.',
        'Library: Fixed deleted free-search keys coming back on Windows, or an old key overwriting a new one.',
      ],
    },
  },
  /* 날짜 = 출고일(공개 때 확정 · 초안은 2026-12-08). 근거 = 플러그인 `git log v2.11.2..v2.11.3` 중 유저가 체감하는 것(`donys/src` · `donys/jsx` 를 건드린 커밋).
     ⑴ Depth Pass 맵 = 맵 소스 격자 `b534545d`(#106 · 윈도 라이브 64/0 · 부모 있는 대상 Auto Focus 0 · 이동 대상 블러 Δ23.9 → 0) ⑵ 접힌 대상 거절 `6e0b7b20`(#106 감사 MED · 레인 AE 21/0) · Scan 접힘 거절 순서 `2e8f2dca`(⑵ 의 회귀 수리 — 2.11.2 에 없던 것이라 따로 안 적는다)
     ⑶ 맵 프리컴프를 Precompose 명령 없이 `2c063e0b`(#112 · 맥 F1 변형 35/0 ×3 · `--only=P6` 6/0 · 윈도 F1 35/0) ⑷ Chat runMenuCommand `bb8df17a` `ad5f1331` `0e2bcf25` `61615703` `23a719a0`(윈도 라이브 13/13 · AE 27.0 윈도만) + 맥 거절 문구 Cmd `8bab667c` ⑸ runJsx openTemplate 거부 `50408332`.
     뺀 것: bench · 하네스 · 문서 · 시험 · `96a6119e`(개발 도구). */
  {
    version: '2.11.3',
    date: '2026-12-08',
    card: { ko: 'Depth Pass가 부모가 있는 레이어와 옮기거나 돌린 레이어에서도 맞게 동작해요. Chat이 After Effects 메뉴 명령 17가지를 직접 실행해요.', en: 'Depth Pass now works correctly on layers with a parent and on layers you moved or rotated. Chat can run 17 After Effects menu commands.' },
    items: {
      ko: [
        'Depth Pass: 부모가 있는 레이어에서 Auto Focus가 0으로 나오던 것과, 옮기거나 돌린 레이어에서 블러가 영상과 어긋나던 것을 고쳤어요. 이제 레이어가 어디에 있든 맵이 레이어 자기 영상 자리에서 읽혀요. 윈도와 맥에서 확인했어요.',
        'Depth Pass: 접기(Collapse Transformations)나 연속 래스터가 켜진 레이어는 블러가 영상과 어긋나서, 이제 이유와 함께 거절해요. 맵만 만들기와 Transition (Scan)의 아래 레이어는 그대로 쓸 수 있어요. 윈도에서 확인했어요.',
        'Depth Pass: 이전 버전으로 만든 리그 위에 다시 실행할 때 맵 프리컴프를 After Effects의 Precompose 명령 없이 만들어요. 맥 테스트에서 이 명령이 After Effects를 멈추게 한 적이 있어서 바꿨고, 결과는 같아요. 맥에서 세 번 돌려 확인했어요.',
        'Chat: After Effects 메뉴 명령 17가지를 Chat이 직접 실행하고 결과를 확인해요. 텍스트에서 셰이프나 마스크 만들기, 기준점 가운데로, 작업 영역 자르기·추출·들어내기, 키프레임 시간 반전, 셰이프 묶기·풀기, 속성 펼치기 같은 스크립트로 못 하던 것들이에요. 윈도 After Effects 27.0에서만 실행하고, 다른 버전과 맥에서는 거절하면서 메뉴 위치를 알려줘요. 윈도에서 확인했어요.',
        'Chat: Chat이 보내는 스크립트 안의 템플릿 열기(app.openTemplate)도 프로젝트 열기(app.open)처럼 실행 전에 막아요.',
      ],
      en: [
        'Depth Pass: Fixed Auto Focus reading 0 on layers with a parent, and blur drifting away from the footage on layers you moved or rotated. The map is now read in the layer\'s own picture space wherever the layer sits. Checked on Windows and macOS.',
        'Depth Pass: Layers with Collapse Transformations or Continuously Rasterize on make the blur drift from the footage, so Depth Pass now refuses them and says why. Map only and the layer under Transition (Scan) still work. Checked on Windows.',
        'Depth Pass: When you run it again over a rig made with an earlier version, the map precomp is now built without After Effects\' Precompose command. That command froze After Effects in macOS testing, so it was replaced; the result is the same. Checked on macOS with three repeat runs.',
        'Chat: Chat can now run 17 After Effects menu commands and check the result: text to shapes or masks, center anchor point, trim, extract, or lift the work area, time-reverse keyframes, group and ungroup shapes, reveal properties, and other things scripts cannot do. It runs only in After Effects 27.0 for Windows; on other versions and on macOS it refuses and tells you where the menu item is. Checked on Windows.',
        'Chat: A script from Chat that opens a template (app.openTemplate) is now blocked before it runs, the same as opening a project (app.open).',
      ],
    },
  },
  /* 날짜 = 출고일 2026-12-05. 근거 = 플러그인 `git log v2.11.1..v2.11.2` 중 유저가 체감하는 것 + `donys/WORK_LOG.md` 2026-12-05 · `donys/usage/{ko,en}/depthPass.md`.
     ⑴⑵⑶ Depth Pass 컨트롤을 대상 레이어로 `1d237446` · 초점 노브 이름 `0a0fc10e` (윈도 라이브 42/0 · 부모 있는 대상의 Auto Focus 0 = 라이브 L3b · 이슈 #106) ⑷ 뎁스 실행 파일 반쪽 설치 `80ce381d` `022e8930`(#102 · 오프라인 시험)
     ⑸ 오류 알림 `5f915262` `5cce5e9f`(#105 · 윈도 라이브) ⑹ Chat 식 점검 `27f92ff3` `5cce5e9f`(#101 · 윈도 라이브 253 레이어) ⑺ 툴 설명 40개 `6141f850`.
     뺀 것: `9772886b`(2.11.1 로 이미 나감) · 개발 빌드 전용 뎁스 맵 생성기(출고본에 없음) · bench · 하네스 · 문서. */
  {
    version: '2.11.2',
    date: '2026-12-05',
    card: { ko: 'Depth Pass 조절 노브가 레이어에 바로 붙어요. 이전 버전으로 만든 리그는 컨트롤 널을 지우고 다시 적용해야 해요.', en: 'Depth Pass controls now sit on the layer itself. Rigs from earlier versions need their control null deleted before you run it again.' },
    items: {
      ko: [
        'Depth Pass: 조절 노브를 컨트롤 널 대신 대상 레이어에 이펙트 하나(Depth · Controls)로 달아요. 레이어를 나누거나(Split Layer) 복제하면 조각마다 노브가 따라가서 블러 양, 초점, 시차를 따로 맞출 수 있어요. Near Clip, Far Clip은 조각들이 맵 하나를 같이 써서 나누기 전 레이어 쪽 값만 적용돼요. 레이어를 나누는 것은 스크립트로 확인했고 단축키(Ctrl+Shift+D)로는 확인하지 않았어요. 윈도에서 확인했고 맥에서는 확인하지 않았어요.',
        'Depth Pass: 이전 버전으로 만든 리그는 화면과 렌더가 그대로예요. 그 레이어에 다시 실행하려면 컨트롤 널(Depth · Control (레이어 이름))을 통째로 지운 뒤 실행하세요. 노브 값은 기본값으로 돌아가고 맵도 다시 구워요. 쓰던 값이 있으면 지우기 전에 적어 두세요.',
        'Depth Pass: 초점 노브 이름이 Focus Distance (manual), Focus Point (Auto Focus)로 바뀌었어요. Auto Focus가 꺼져 있으면 Focus Distance가, 켜져 있으면 Focus Point가 초점을 정해요. Focus Point의 기본 위치는 레이어 가운데이고, 레이어를 옮기거나 크기, 회전을 바꿔도 영상의 같은 자리를 가리켜요. 부모가 있는 레이어에서는 Auto Focus가 제대로 동작하지 않고 가장 먼 곳에 초점이 맞아요.',
        'Depth Pass: 처음 쓸 때 받는 실행 파일 설치가 중간에 끊긴 채 남으면 매번 실패하던 것을 고쳤어요. 이제 빠진 파일이 있으면 다시 받아요.',
        'After Effects가 낸 오류는 알림에 After Effects의 원래 오류 문장을 괄호로 함께 보여 줘요. 긴 문장은 잘라서 보여 줘요.',
        'Chat: 레이어가 많은 컴프에서 Chat이 편집한 뒤 익스프레션이 깨졌는지 확인하지 못하던 것을 고쳤어요. 시간 안에 다 보지 못하면 어디까지 확인했는지 알려요. 윈도에서 레이어 253개 컴프로 확인했어요.',
        'Toolbox: 툴에 마우스를 올리면 뜨는 설명 40개를 짧게 다듬었어요.',
      ],
      en: [
        'Depth Pass: The controls now sit on the target layer itself, as a single effect (Depth · Controls), instead of on a control null. When you split a layer (Split Layer) or duplicate it, each piece keeps its own controls, so you can set blur amount, focus, and parallax separately. Near Clip and Far Clip follow only the original layer, because the pieces share one map. Splitting was checked by script, not with the Ctrl+Shift+D shortcut. Checked on Windows; not checked on macOS.',
        'Depth Pass: Rigs made with earlier versions look and render the same. To run Depth Pass on that layer again, first delete the whole control null (Depth · Control (layer name)). The controls go back to their defaults and the map is baked again, so note any values you want to keep before deleting it.',
        'Depth Pass: The focus controls are now named Focus Distance (manual) and Focus Point (Auto Focus). With Auto Focus off, Focus Distance sets the focus; with it on, Focus Point does. Focus Point starts at the center of the layer and keeps pointing at the same spot in the footage when you move, scale, or rotate the layer. On a layer that has a parent, Auto Focus does not work properly and focuses on the farthest depth.',
        'Depth Pass: If the first-use runtime download was left half installed, Depth Pass kept failing. It now downloads the missing files again.',
        'When After Effects reports an error, the message now includes the original After Effects text in parentheses. Long text is shortened.',
        'Chat: In comps with many layers, Chat could not check whether its edits had broken expressions. It now does, and if it runs out of time it says how far it checked. Checked on Windows with a 253-layer comp.',
        'Toolbox: Shortened the hover descriptions of 40 tools.',
      ],
    },
  },
  /* 날짜 = 출고일 2026-12-01(핫픽스 · 오너 판정 *"핫픽스로 내자"*). 근거 = 플러그인 태그 `v2.11.1` = `v2.11.0` + `a30e5985`(제품 수리 하나) · `ce42277b`(시험만 — 노트 대상 아님).
     ⑴ 오너 보고 2026-12-01: dreamina mp4(24.2246 fps) 컴프에서 리그 → 토스트 `common.errAEGeneric`. 원인 = AE 가 그 컴프의 frameRate(24.2246246)와 frameDuration(1/24.2250)을
     다르게 읽어 주는데 프레임 수를 frameRate 로 세어 격리 컴프 work area 가 컴프보다 7e-5 s 길어졌다("Value 4.5 out of range"). 렌더(획득) 단계라 리그 · 뎁스 맵만 · 트랜지션 (Scan) 셋 다 같은 함수
     (`depthPassRender`)를 탄다. 라이브 = 같은 mp4 로 수리판 렌더 109장 성공(플러그인 WORK_LOG 2026-12-01). 토스트 문구 = 플러그인 `src/i18n/{ko,en}.ts` `common.errAEGeneric` 그대로. */
  {
    version: '2.11.1',
    date: '2026-12-01',
    card: { ko: '프레임레이트가 표준 값이 아닌 영상에서 Depth Pass가 멈추던 것을 고쳤어요.', en: 'Fixes Depth Pass stopping on footage with a non-standard frame rate.' },
    items: {
      ko: [
        'Depth Pass: 프레임레이트가 24fps·30fps 같은 표준 값이 아닌 영상(예: AI로 만든 mp4)에서 리그·뎁스 맵만·트랜지션 (Scan) 모드가 프레임을 굽는 단계에서 "After Effects 가 오류를 냈습니다 — 실행 취소한 뒤 다시 시도하세요"로 멈추던 것을 고쳤어요. 이제 After Effects가 실제로 쓰는 프레임 길이로 프레임 수를 세요.',
      ],
      en: [
        'Depth Pass: On footage whose frame rate is not a standard value like 24 or 30 fps (for example, an AI-generated mp4), the Rig, Depth map only, and Transition (Scan) modes stopped while baking frames with "After Effects reported an error — undo, then try again". Frames are now counted with the frame duration After Effects actually uses.',
      ],
    },
  },
  /* 날짜 = 출고 예정일 2026-11-29(오너 지정 · 🔴 배포 전 — 이 항목은 아직 나가지 않았다). 근거 = 플러그인 태그 `v2.11.0`(`9bfbb27f`) 의 `git log v2.10.1..v2.11.0`(`65d6af65..9bfbb27f` · 689커밋 중 feat·fix·perf 224) 중 유저가 체감하는 것 + `donys/WORK_LOG.md`(origin/main) 2026-11-02 이후 절.
     화면 이름 · 한계 · 확인한 환경은 태그의 `donys/usage/{ko,en}` · `src/i18n/{ko,en}.ts` · `DEPTH_DOF_BUILD_PLAN` §0 · §12 · `AE_CONTROL_PLAN` §10.5 · `AE_TRAPS` "속성 트리 순회 상한" 으로 대조했다. 2.10.1 뒤 한 달치(11-02 ~ 11-26)가 한 번에 나가서 항목이 많다.
     근거 커밋(항목 순서 = 배열 순서):
     ⑴ Depth Blur `09c101aa` · `d13eb0f7` · `4cc2181b` · `304852d3` · `0de03bf0` · `d356ef24` · `027b2a30`(GPU 포팅 `a6bf0cbd` · 맵 배치 `ea879aa4` `51bc11be`) · 오너 판정 O9 *"지금 화질로 출고"* · R-final 통과(2026-11-26, DEPTH_DOF_BUILD_PLAN §0 표 끝) ·
     ⑵ 뎁스 맵만 + 파일 저장 `ec3a792b` · `9ac81070` · `c329d501` · `206c4957` ⑶ 트랜지션 (Scan) `e87db323` · `5af7918a` · `cab0fb55` · `d482d83d` · `46477783` · `401b6f41` · `18306432` · `8f9c64c7` ⑷ 맵 반픽셀 `3a3cc3b4`(오너 승인 2026-11-08 · 수치 = WORK_LOG VSHIFT) ·
     ⑸ Brush Stroke `17125cf0` · `cab9096e` · `60d367fa` · `3e8432e0` · `e939a6be`(해칭 안내 문턱 ×2 → ×3 · 오너 2026-11-26) · `fa5bb182` · `0ab64899` · `31badffb` · `cdf4553a` · `14d5a4c9` ⑹ Pattern Lab 붓 패턴 `c5b2c3e5` · `ff2b6ea5` · `460ec321` · `312a8b6b` · `847b2015` ·
     ⑺ Effect Controls `bc1a1847` · `7a451719` · `f59b3606` · `20a12f75` ⑻ 나레이션 컷 늘이기 `817aefd2` · `606ee5fd` ⑼ 프로젝트 전환 거절 `400bb5d0` · `3d6197e0` · `0f3b0d01` ⑽ 템플릿 억제 누수 `6bdab821` ·
     ⑾ Unprecomp 늘이기 `b146a2f1` · `3a96f48b` · `f0b37bad` · `7d60b524` · `2a7b4cf0` ⑿ Unprecomp Ctrl+Z `561d8a40` · `c565f4c3` ⒀ 토스트 `8fa70ce6` · `e2ce95dc` ⒁ 순회 상한 `5e3008f5` · `6d78e04d` · `ccd62ad3` · `1f78a5d0` ·
     ⒂ 윈도 키 암호화 `a1ff5d69` · `4b28106e` · `303517cf` ⒃ tar `aec4193a` ⒄ 캐러셀 재생 `e5758ec0` ⒅ Organize 렌더 큐 `0fb20a7c` ⒆ Bento Fill 선택 `528ba396`.
     🔴 오너 확인: ⒂ 의 *"2.9.0 노트의 '윈도에서는 암호화해서 저장해요'는 사실과 달랐어요"* 한 문장은 플러그인 WORK_LOG 2026-11-10 W4(#88)가 근거다 — DPAPI 스크립트가 `Add-Type -AssemblyName System.Security` 없이 늘 실패해 평문으로 저장했다(이력상 첫 도입부터). 같은 주장이 `lib/copy/docs.ts` · `components/legal/Privacy{Ko,En}.tsx` 에도 있다(2.11.0 부터 사실). 정정 문장을 둘지는 오너 판단.
     ⚠️ **뺀 것**(다음 사람이 "왜 빠졌지"로 되돌리지 않게):
     ⑴ 다이얼로그 Enter/Esc 를 패널이 받게 한 것(#51 `e6ea318f` `48f0ba9e` `bc873644`) — 문제(오버레이·버튼 포커스의 키가 AE 에서 페이지에 안 닿음)는 윈도 라이브로 쟀지만 수리는 오프라인 시험뿐이고 실제 CEP 가 키를 거르는 경로는 못 잰 것으로 남았다 ·
     ⑵ Combobox "입력한 글자 그대로" 줄 · 목록 테두리 클릭(#22 `08b16caf` `bbb7e0e3` `8acb8eb8`) — Pattern Lab 폰트 칸과 Effector 의 작은 표면 ⑶ Cursor Click 리플 끔의 그룹 Scale 누수(`49fcda48`) — 근거가 코드 독해이고 AE 실측이 아니다 ·
     ⑷ Chat 입력 단계 · 색 엔진 지식(aeApi 색인 · runJsx 설명 한 줄 `3ea4c827` `7a451719`) — 오프라인 계기에서 입력 단계는 2/10 · 색 엔진만 10/10 이고 라이브는 한 턴씩이라 문장으로 세우지 않았다(`app.restart()` 거절 `e877f3fe` 도 실동작 미실시) ·
     ⑸ Codex 응답 묶기 `22f8d780` · 게이지 입력 방어 `bbfe1607` · 수동 압축 턴 비용 `e3c8a615` — 체감이 작거나 화면에 비용 칸이 없다(2.10.1 과 같은 이유) ⑹ 웹 렌더 임시 폴더 청소 `21bb6cbf` `cf1ce920` · 프로세스 kill 신원 확인 `15307719` `4bf3d4b8` · 레이아웃 폴링 `375370a3` — 내부 위생 ·
     ⑺ typo 키트 · 로컬 전용 프리셋(`ce37ae31` `b5022f48` `d00c48f1`) — 출고 제외(2026-10-01) ⑻ runJsx 프리플라이트 보강 L-B · #21 · #90 — 가드 내부 ⑼ 하네스 · bench · 자 · 린트 · 문서 · 릴리스 스크립트 · aeCtl 전부 ·
     ⑽ 플러그인 `#102` 맥 곁발견 셋(`depthBlurInstall.test` 맥 · `unprecompUndoLive.cjs` · 맥 `bin/depth` 의 `node_modules` 없음) — 수리 안 됨이라 노트에 못 쓴다(보고에 적었다). */
  {
    version: '2.11.0',
    date: '2026-11-29',
    card: { ko: 'Brush Stroke가 새로 들어왔어요. 윈도의 Depth Pass는 전용 Depth Blur 이펙트로 흐려요.', en: 'Brush Stroke is new. On Windows, Depth Pass now blurs with its own Depth Blur effect.' },
    items: {
      ko: [
        'Depth Pass: 윈도에서는 리그가 Camera Lens Blur 대신 새 이펙트 Depth Blur(분류 You Name It)로 흐려요. 피사체 둘레에 후광이 남던 것을 줄이려고 만든 이펙트예요. 처음 리그를 만들 때 한 번 설치하고, Windows 관리자 승인 한 번과 After Effects 재시작이 필요해요. 설치되지 않았거나 설치한 뒤 재시작하지 않았으면 리그를 만들지 않고 이유를 알려요. Camera Lens Blur로 대신 만들지는 않아요. After Effects 27 이상이 필요하고 27에서 확인했어요. GPU로 그리며 NVIDIA GPU에서만 확인했어요. GPU로 그리지 못한 프레임은 CPU로 그리는데, 그림은 8-bit 1단계 이내로 같고 더 느려요. 흐린 두 층이 만나는 경계의 가는 선은 Camera Lens Blur와 같은 수준으로 남아요. 이전 버전이 만든 리그에서 다시 실행하면 맨 위 Camera Lens Blur를 같은 자리의 Depth Blur로 바꿔요. 조리개 모양처럼 Camera Lens Blur에서 직접 바꾼 값은 옮겨지지 않아요. macOS는 Camera Lens Blur를 그대로 써요.',
        'Depth Pass: 뎁스 맵만 만드는 모드가 생겼어요. 창의 모드에서 \'뎁스 맵만\'을 고르면 선택한 레이어마다 맵 레이어 하나를 그 레이어 바로 위에 얹고, 리그와 블러는 만들지 않아요. 맵은 가이드 레이어가 아니라 뷰어와 렌더에 그대로 보여요. \'파일로도 저장\'을 켜면 맵을 MP4(H.264, 8-bit 회색)나 16-bit PNG 시퀀스 파일로 저장하고, 저장한 폴더를 열어 줘요. MP4는 FFmpeg가 없으면 처음 한 번 내려받아요(약 80MB, GIF Converter와 같은 파일을 써요). 저장한 파일은 After Effects 밖에 있어서 Ctrl+Z로 지워지지 않아요. After Effects가 저장한 MP4를 PNG 시퀀스와 같은 회색으로 읽는지는 윈도 After Effects 27.0에서 확인했고(차이는 8-bit 1단계 이내), 맥 After Effects 27.0에서도 같은 시험을 통과했어요.',
        'Depth Pass: 트랜지션 (Scan) 모드가 생겼어요. 시간이 겹치는 레이어 두 장을 고르면 들어오는 레이어의 깊이 순서대로 가까운 곳(또는 먼 곳)부터 넘어가고, 그 경계로 빛나는 스캔 선이 지나가요. Progress, Direction, Line Color, Line Width, Glow Intensity 노브가 컨트롤 널에 생겨요. Ctrl+Z 한 번이 트랜지션 전체를 되돌려요. 윈도에서 확인했고 맥에서는 확인하지 않았어요. 스캔 선 Glow의 반경은 컴프의 짧은 변에 비례해 적용할 때 정해져서, 컴프 크기를 바꾸면 다시 실행해야 해요. 3D 레이어에서는 스캔 선이 들어오는 레이어의 위치, 스케일, 회전을 따라가지 않아요.',
        'Depth Pass: 뎁스 맵이 영상보다 살짝 밀려 있던 것을 바로잡았어요. 1080p에서 어긋남이 고화질은 가로 0.35px, 세로 0.24px에서 0.08px, 0.03px로, 표준은 0.59px, 0.47px에서 0.10px, 0.09px로 줄었어요(측정한 클립 6개 기준). 이미 만든 맵은 그대로이고, 다시 실행하면 새 맵으로 바뀌어요.',
        'Brush Stroke가 새로 들어왔어요(Pro). 셰이프 레이어의 경로를 붓으로 구워서 PNG 레이어 한 장으로 만들어요. 붓은 펜, 로트링 펜, 연필 2B·HB·2H, 색연필, 목탄, 크레용, 파스텔, 스프레이, 마커 11종이고, 경로를 따라 띠로 칠하는 수채와 해칭 텍스처도 있어요. 붓 레이어는 원본 셰이프에 부모로 연결돼 셰이프의 이동, 회전, 크기를 따라가고, 익스프레션과 이펙트가 없어서 재생이 무거워지지 않아요. 원본 셰이프는 지우지 않고 눈만 꺼 둬요. 붓 레이어를 골라 열면 지난 값으로 열리고, 적용하면 셰이프의 지금 경로로 다시 구워요. 애니메이션은 없음, 그려지기, 모양 따라가기 중에서 고르고, 장마다 결이 새로 생기는 끓이기와 굽기 간격도 있어요. 애니메이션은 저장한 프로젝트에서만 되고, 프로젝트 옆 Brush Bakes 폴더에 PNG 시퀀스로 구워요. 적용 한 번은 Ctrl+Z 한 번으로 되돌아가요. 해칭은 띠 폭이 간격의 세 배보다 좁으면 빗금이 끊길 수 있다고 다이얼로그가 알려 줘요. 윈도에서 확인했어요. 맥에서는 붓이 쓰는 WebGL2가 되는 것과 Pattern Lab의 붓 패턴까지만 확인했고, Brush Stroke 자체는 확인하지 못했어요. 같은 시드라도 GPU가 다르면 결이 조금 달라요. 3D 레이어, 잠긴 레이어, 셰이프가 아닌 레이어는 적용하지 않고 이유를 알려요.',
        'Pattern Lab: 붓 패턴 4종이 생겼어요. 손 해칭, 수채 워시, 흐름선 필드, 크레용 매스를 질감 있는 붓으로 그려서 PNG로 구워요(셰이프 출력은 없어요). 종이는 투명 종이(고른 색 그대로 아래 레이어 위에 얹혀요)와 종이 느낌(흰 종이 위에서 섞인 색) 중에서 골라요. 첫 굽기는 붓을 준비하느라 몇 초 걸려요. 긴 변이 2048px를 넘는 컴프에서는 2×를 골라도 1×로 굽고 안내문이 떠요. 윈도와 맥(출고 전 개발 판)에서 확인했어요.',
        'Chat: 레이어의 Effect Controls 패널을 열어 줘요. 레이어를 지목하거나 선택해 두면 선택이 그 레이어 하나로 바뀌고 패널이 그 레이어로 떠요. 지금은 윈도 After Effects 27.0에서만 동작하고, 다른 버전과 macOS에서는 F3을 눌러 달라고 안내해요. 텍스트와 셰이프 레이어는 패널이 뜨지 않아서 거절하고 같은 안내를 해요. 토글이라서 패널이 이미 열려 있으면 닫힐 수도 있고, 열려 있는지는 읽을 수 없어요. 패널이 아예 닫혀 있거나 창으로 떠 있을 때는 확인하지 못했어요.',
        'Chat: 시간을 늘이거나 줄인 레이어에 나레이션 컷(EDL)을 적용해도 요청한 구간대로 잘려요. 시간 늘이기가 200%인 레이어에서는 성공이라고 알리면서 다른 구간이 남던 것을 고쳤어요. 거꾸로 재생(시간 늘이기가 음수)인 레이어와, 타임 리맵을 켠 채 시간 늘이기가 100%가 아닌 레이어는 아무것도 바꾸지 않고 이유를 알려요. 타임 리맵이 켜져 있어도 늘이기가 100%이면 컷하고, 리맵을 바꿨다면 다른 구간이 보일 수 있다는 경고를 남겨요. 윈도에서 확인했어요.',
        'Chat: 프로젝트를 열고 닫는 코드가 Ctrl+Z 경고를 부르던 것을 막았어요. Chat이 만든 코드가 After Effects 안에서 프로젝트를 열고 닫거나 메모리를 비우면 다음 Ctrl+Z에서 \'Undo group mismatch\' 경고창이 뜨고 편집이 되돌아가지 않았어요. 이제 그런 코드는 실행하기 전에 거절하고, 프로젝트를 열거나 닫는 호출만 따로 예약 실행으로 보내고 이어서 할 일은 다음 코드에서 하라고 안내해요. 이미지 캐시만 비우는 코드는 그대로 돼요.',
        'Chat: 템플릿을 채우거나 조립한 뒤에 저장하지 않은 프로젝트가 묻지 않고 저장되던 것을 고쳤어요. 템플릿을 열 때 켜 둔 경고창 숨기기가 풀리지 않고 남아서, 이어지는 새 프로젝트 작업이 저장 확인창 없이 직전 프로젝트 파일에 저장했어요(윈도 측정에서 파일 크기가 바뀌었어요). 이제 템플릿을 연 직후에 풀어요. 템플릿 채우기와 조립은 윈도에서 확인했어요.',
        'Unprecomp: 시간을 늘이거나 줄인 프리컴프도 풀기 전과 같은 시각에 보이게 풀어요. 이전에는 프리컴프 레이어의 시간 늘이기를 복사본에 반영하지 않아서 안쪽 레이어의 타이밍이 어긋났어요. 이제 복사본의 시작, 시간 늘이기, 인·아웃 포인트를 같은 비율로 바꾸고, 옮긴 시각을 다시 읽어 1ms 넘게 다르면 이번 실행을 되돌리고 알려요. 타임 리맵을 켠 프리컴프와 거꾸로 재생(시간 늘이기가 음수)인 프리컴프는 풀지 않고 그대로 두고, 함께 고른 다른 프리컴프를 풀면서 건너뛴 수를 알려요. 복사본의 시간 늘이기가 After Effects가 담을 수 있는 범위(1%~9900%)를 벗어나는 레이어가 하나라도 있으면 아무것도 바꾸지 않아요. 프리컴프 레이어의 시작이 0이 아니거나 시간 늘이기가 있으면, time을 쓰는 익스프레션은 풀기 전과 다르게 움직여요.',
        'Unprecomp: Ctrl+Z 한 번으로 풀기 전으로 돌아가요. 이전에는 되돌려도 복사본이 남았어요. 이제 복사, 자리 이동, 타이밍과 부모 보정, 원본 끄기가 undo 그룹 하나에 들어가요. After Effects 27.0은 undo 그룹 안에서 부모가 있는 레이어의 복사를 거부해서, 그런 레이어는 복사하는 동안만 부모 연결을 풀었다가 그 자리에서 다시 이어요. 그래도 거부하는 판에서는 복사와 자리 이동을 그룹 밖에서 하고, 이때는 Ctrl+Z가 한 번 넘게 필요하다고 완료 알림에 적어요. 이펙트를 건 레이어가 든 프리컴프까지 윈도 After Effects 27.0에서 확인했고, 맥 27.0에서도 풀기와 되돌리기가 통과했어요.',
        '알림 토스트가 단어 한가운데서 줄을 바꾸지 않아요. 줄은 띄어쓰기에서만 바뀌고, 괄호나 하이픈 앞뒤에서도 어절이 갈라지지 않아요. 50자가 넘는 긴 알림에서 둘째 글자가 비어 보이던 것(\'Baked\'가 \'B ked\'로 보였어요)도 고쳤어요. After Effects 패널에서 윈도와 맥 모두 확인했어요.',
        '속성을 훑는 코드가 끝없이 도는 일을 막았어요. 개발 중 윈도 After Effects 27에서 속성을 훑는 코드가 PNG 레이어 하나에서 27분 넘게 멈춘 적이 있어요. 원인은 찾지 못했고 같은 환경에서 다시 재현되지 않았어요. 그래서 원인 대신 결과를 막아요. 레이어 속성을 재귀로 훑는 곳은 한 번에 120초나 노드 500만 개까지만 보고 멈춰요. 쓰기 작업은 대부분 아무것도 바꾸지 않고 멈추며 이유를 알려요(Bento Grid는 멈추지 않고 느린 예전 방식으로 만들어요). 읽기만 하는 곳은 읽은 데까지만 보여 줘요. Chat의 레이어 이름 바꾸기와 표현식 점검, Curves의 적용과 키프레임 복사·붙여넣기, Expressions의 적용, Sequence Layers, Loop In/Out, Duplicate with Precomps, Effector, Bento Grid가 해당돼요. 셰이프 안의 경로만 훑는 툴은 이번 판에 넣지 않았어요. 레이어 290개짜리 컴프를 훑을 때는 한도에 닿지 않았어요(윈도에서 노드 하나에 7~10µs). 이 속도면 노드 한도는 약 35~50초에 닿고, 그 전까지는 진행 표시가 없어요. 윈도와 맥에서 확인했어요.',
        '윈도에서 API 키가 암호화되지 않은 채 저장되던 것을 고쳤어요. 키를 암호화하는 PowerShell 명령이 실패하고 있었고, 실패하면 평문으로 저장했어요. 2.9.0 노트의 \'윈도에서는 암호화해서 저장해요\'는 사실과 달랐어요. Chat의 API 키, Library 무료 검색 키(Pexels, GIPHY, Freesound), ElevenLabs 키가 해당돼요. 이제 Windows 사용자 계정으로 암호화해서 저장하고, 예전에 평문으로 저장된 키는 다음에 읽을 때 그 자리에서 암호화해요. 암호화에 실패하면 평문으로 저장하지 않고 이유를 알려요(저장돼 있던 값은 그대로예요). macOS는 키체인에 저장하는 그대로예요.',
        'Chat: 윈도에서 ffmpeg를 내려받은 뒤 풀지 못하던 것을 고쳤어요. PATH 앞쪽에 Git for Windows의 tar가 있는 PC에서는 내려받은 zip을 풀다가 \'tar extract failed\'로 멈췄어요. 이제 Windows에 들어 있는 tar(System32의 tar.exe)로 풀어요. 참고 영상 분석이나 텍스트 프리셋 확인 이미지처럼 ffmpeg가 필요한 기능에 해당돼요. 그런 PC에서 이전 판이 실패하는 것을 재현하고 고친 판을 확인했어요. 실제 After Effects 패널 안의 PATH는 확인하지 못했어요.',
        'Carousel: 재생이 가벼워졌어요. 카드 20장짜리 포커스 커버플로를 모션 블러 없이 재생하면 프레임당 134ms에서 105ms로 줄었어요(윈도 PC 한 대, After Effects 26.5). 값과 픽셀은 그대로예요. 만들기도 2.06초에서 1.88초로 조금 빨라졌어요. 이미 만든 캐러셀은 그대로 동작하고, 창에서 다시 적용하면 빨라져요. 맥과 모션 블러를 켠 재생은 재지 않았어요.',
        'Organize Project: 렌더 큐에 남은 옛 항목 때문에 컴프가 엉뚱한 폴더로 가던 것을 고쳤어요. 이전에는 렌더 큐에 등록된 컴프를 무조건 FINAL로 보내서, 큐에 끝난 항목이 남은 프리뷰 컴프와 다른 컴프 안에서 쓰는 컴프까지 FINAL 폴더로 가고 메인 컴프는 MAIN에 남았어요. 이제 이름에 prev, preview, prv, draft, wip, 테스트가 들어간 컴프는 큐에 있어도 PREVIEW이고, 다른 컴프가 쓰는 컴프는 큐에 있어도 FINAL이 되지 않아요. 이름으로 가를 수 없는 최상위 컴프는 렌더 큐에 있으면 FINAL, 없으면 MAIN이에요. 이미 정리한 프로젝트의 옛 FINAL 폴더 항목은 \'템플릿 폴더 안도 다시 분류\'를 켜야 새 자리로 옮겨져요. 이 규칙은 시험으로 확인했고 After Effects에서 직접 돌려 보지는 않았어요.',
        'Bento Grid: Fill을 적용하면 마지막 칸이 선택돼요. 칸을 복사해 옮기는 경로에서는 첫 칸이 선택돼 있었어요. 맥 After Effects에서 수리 전후를 번갈아 돌려 확인했어요.',
      ],
      en: [
        'Depth Pass: on Windows, the rig now blurs with a new effect, Depth Blur (category You Name It), instead of Camera Lens Blur. It was built to reduce the halo that stayed around the subject. It installs once, the first time you build a rig, and needs one Windows administrator approval and an After Effects restart. If it isn\'t installed, or After Effects wasn\'t restarted after installing, the rig isn\'t built and you are told why. It does not fall back to Camera Lens Blur. After Effects 27 or later is required, and we checked on 27. It draws on the GPU and we only checked NVIDIA GPUs. Frames the GPU can\'t draw are drawn on the CPU, which gives the same picture to within one 8-bit step and is slower. The thin seam where two blurred layers meet stays at the same level as Camera Lens Blur. Running Depth Pass again on a rig made by an earlier version swaps the top Camera Lens Blur for Depth Blur in the same spot. Values you changed by hand in Camera Lens Blur, such as the aperture shape, are not carried over. macOS keeps using Camera Lens Blur.',
        'Depth Pass: there is a mode that builds only the depth map. Choose "Depth map only" under Mode and each selected layer gets one map layer right above it, with no rig and no blur. The map is not a guide layer, so it shows in the viewer and in renders. Turn on "Also save to a file" to save the map as an MP4 (H.264, 8-bit gray) or a 16-bit PNG sequence, and the folder opens when it\'s done. The first MP4 save downloads FFmpeg if it isn\'t installed (about 80 MB, the same file GIF Converter uses). Saved files live outside After Effects, so Ctrl+Z does not delete them. We checked on Windows After Effects 27.0 that After Effects reads the saved MP4 as the same gray as the PNG sequence (within one 8-bit step), and the same test also passed on a Mac with After Effects 27.0.',
        'Depth Pass: there is a Transition (Scan) mode. Select two layers that overlap in time and the incoming layer takes over in its own depth order, nearest or farthest first, with a glowing scan line sweeping along the edge. The control null gets Progress, Direction, Line Color, Line Width and Glow Intensity. One Ctrl+Z undoes the whole transition. We checked it on Windows, not on a Mac. The scan line\'s Glow radius is set when you apply, in proportion to the comp\'s short side, so run it again after changing the comp size. With 3D layers, the scan line doesn\'t follow the incoming layer\'s position, scale or rotation.',
        'Depth Pass: the depth map sat slightly off from the footage, and that is fixed. At 1080p the offset dropped from 0.35 px horizontally and 0.24 px vertically to 0.08 px and 0.03 px on High quality, and from 0.59 px and 0.47 px to 0.10 px and 0.09 px on Standard (measured on 6 clips). Maps you already made don\'t change. Run it again to get the new map.',
        'Brush Stroke is new (Pro). It bakes a shape layer\'s path with a brush into one PNG layer. There are 11 brushes (Pen, Technical pen, Pencil 2B, HB and 2H, Colored pencil, Charcoal, Crayon, Pastel, Spray and Marker), plus Watercolor and Hatching textures that paint a band along the path. The brush layer is parented to the original shape, so it follows the shape\'s move, rotation and scale, and it has no expressions or effects, so playback doesn\'t get heavy. The original shape isn\'t deleted, only hidden. Select a brush layer and open the tool to get its last settings; applying re-bakes it from the shape\'s current path. Animation can be None, Draw on or Follow shape, with Boil (a fresh texture on every image) and a bake interval. Animation works only in a saved project and bakes a PNG sequence into a Brush Bakes folder next to it. One apply is one Ctrl+Z. For hatching, the dialog warns that the lines can break when the band is narrower than three times the spacing. We checked it on Windows. On a Mac we only checked that the WebGL2 the brush needs works and that Pattern Lab\'s brush patterns run; Brush Stroke itself is not checked there. Even with the same seed, the texture differs a little between GPUs. 3D layers, locked layers and layers that aren\'t shapes are refused with a reason.',
        'Pattern Lab: four brush patterns were added. Hand Hatch, Watercolor Wash, Flow Field and Crayon Mass are painted with textured brushes and baked to PNG (there is no shape output). Pick the paper: Clear puts the color you chose on top of the layers below as it is, and Paper tint mixes it on white paper. The first bake takes a few seconds while the brush loads. On a comp whose long side is over 2048 px, choosing 2× bakes at 1× and a note appears. Checked on Windows and Mac (Mac on a pre-release build).',
        'Chat: it can open a layer\'s Effect Controls panel. Name a layer, or select one, and the selection changes to that layer alone and the panel shows it. For now it works only in Windows After Effects 27.0; on other versions and on macOS it asks you to press F3. Text and shape layers don\'t show a panel, so those are refused with the same advice. It is a toggle, so it may close the panel if it is already open, and there is no way to read whether it is open. We didn\'t check it when the panel is fully closed or floating in its own window.',
        'Chat: narration cuts (EDL) land on the requested sections even on layers that are stretched or squeezed. On a layer stretched to 200%, the reply used to report success while a different section stayed; that is fixed. A reversed layer (negative stretch) and a layer with Time Remap on and a stretch other than 100% are left untouched, and you are told why. With Time Remap on and the stretch at 100%, the cut goes ahead and a warning says a different section may show if you changed the remap. Checked on Windows.',
        'Chat: code that opens or closes projects no longer triggers an Undo warning. When code written by Chat opened or closed a project, or purged memory, from inside After Effects, the next Ctrl+Z showed an "Undo group mismatch" warning and your edits didn\'t undo. That code is now refused before it runs, and Chat is told to send the project open or close on its own as a scheduled task and continue in its next step. Code that only clears the image cache still runs.',
        'Chat: after filling or assembling a template, a project with unsaved changes was being saved without asking. The "hide dialogs" state switched on while the template opened wasn\'t turned off, so the next new-project step saved the previous project file with no save prompt (the file size changed in our Windows test). It is now turned off right after the template opens. Template fill and assembly were checked on Windows.',
        'Unprecomp: a precomp that was stretched or squeezed in time now unpacks so its layers show at the same time as before. Before, the precomp layer\'s time stretch wasn\'t applied to the copies, so the layers inside came out with off timing. The copies\' start, stretch and in and out points are now scaled by the same ratio, and the moved times are read back; if any differs by more than 1 ms, the run is undone and you are told. Precomps with Time Remap on and reversed precomps (negative stretch) are left as they are, the other selected precomps are unpacked, and the skipped count is reported. If any copy\'s stretch would fall outside what After Effects can hold (1% to 9900%), nothing is changed. If the precomp layer\'s start isn\'t 0 or it has a stretch, expressions that use time behave differently from before unpacking.',
        'Unprecomp: one Ctrl+Z takes you back to before the unpack. Before, undoing left the copies behind. Copying, moving into place, timing and parent fixes, and turning off the original now sit in a single undo group. After Effects 27.0 refuses to copy a layer that has a parent inside an undo group, so such a layer is unparented only while it is copied and re-linked on the spot. On a build that still refuses, copying and moving happen outside the group, and the completion notice says Ctrl+Z is needed more than once. Checked on Windows After Effects 27.0, including a precomp with effect layers, and unpack and undo also passed on a Mac with 27.0.',
        'Notification toasts no longer break a line in the middle of a word. Lines now break only at spaces, and a word isn\'t split next to a bracket or after a hyphen either. Fixed the second letter showing as blank in long toasts over 50 characters ("Baked" looked like "B ked"). Checked inside the After Effects panel on both Windows and Mac.',
        'Walks over a project\'s properties can no longer run forever. During development, code that walks properties in Windows After Effects 27 once hung for over 27 minutes on a single PNG layer. We didn\'t find the cause and it hasn\'t reproduced in the same setup, so we cap the outcome instead. Places that walk layer properties recursively now stop after 120 seconds or 5 million nodes per call. Most tools that write stop without changing anything and tell you why (Bento Grid doesn\'t stop; it builds the slower old way instead); read-only places show only what they got through. This covers Chat\'s layer renaming and expression check, Apply and Copy/Paste keyframes in Curves, Apply in Expressions, Sequence Layers, Loop In/Out, Duplicate with Precomps, Effector and Bento Grid. Tools that only walk the paths inside a shape aren\'t covered in this version. A 290-layer comp didn\'t reach the cap (7 to 10 µs per node on Windows). At that speed the node cap comes first, after roughly 35 to 50 seconds, and there is no progress display until then. Checked on Windows and Mac.',
        'On Windows, API keys were being saved without encryption, and that is fixed. The PowerShell command that encrypts a key was failing, and when it failed the key was saved as plain text. The 2.9.0 note saying keys are stored encrypted on Windows was wrong. This covers the Chat API keys, the Library free-search keys (Pexels, GIPHY, Freesound) and the ElevenLabs key. Keys are now encrypted with your Windows account, and a key saved as plain text earlier is encrypted in place the next time it is read. If encryption fails, the key is not saved as plain text and you are told why (the stored value stays as it was). macOS still uses the Keychain.',
        'Chat: on Windows, an ffmpeg download that couldn\'t be unpacked is fixed. On a PC where Git for Windows\' tar comes first in PATH, unpacking the downloaded zip stopped with "tar extract failed". It now unpacks with the tar that ships with Windows (tar.exe in System32). This covers features that need ffmpeg, such as reference video analysis and the check image for text presets. We reproduced the earlier build failing on such a PC and checked the fixed build there. We did not check the PATH inside a real After Effects panel.',
        'Carousel: playback is lighter. Playing a 20-card Coverflow Focus carousel without motion blur went from 134 ms to 105 ms per frame (one Windows PC, After Effects 26.5), with the same values and pixels. Building also got slightly faster, from 2.06 s to 1.88 s. Carousels you already made keep working as they are, and re-applying from the dialog makes them faster. We didn\'t measure on a Mac or with motion blur on.',
        'Organize Project: comps no longer land in the wrong folder because of old entries left in the render queue. Before, any comp registered in the render queue went straight to FINAL, so a preview comp, or a comp used inside another comp, with a finished queue entry ended up in FINAL while the main comp stayed in MAIN. Now a comp whose name has prev, preview, prv, draft, wip or 테스트 is PREVIEW even if it is queued, and a comp that other comps use never becomes FINAL. A top-level comp that the name can\'t place is FINAL if it is in the render queue and MAIN if not. Items already in an old FINAL folder of a project you organized earlier move to their new places only with "Re-sort inside template folders" on. We checked the rule with tests and haven\'t run it in After Effects.',
        'Bento Grid: after applying Fill, the last cell is selected. On the path that copies cells into place, the first cell had been selected instead. Checked on a Mac in After Effects by alternating runs before and after the fix.',
      ],
    },
  },
  /* 날짜 = 출고일 2026-10-30. 근거 = 플러그인 태그 `v2.10.1`(`65d6af65`) 의 `git log v2.10.0..v2.10.1` 중 유저가 체감하는 fix·perf 만. 문구 정본 = 플러그인 `docs/FREE_PRO_SPLIT.md` §7 v2.10.1(2026-10-30 확정판 — 맥 NFD 라이브 PASS · 벤토 윈도 ABBA + 맥 실측).
     ⚠️ **뺀 것**: 세션 비용 집계 수리(화면에 비용 칸이 없다) · Parent to Null · Unprecomp 의 잠긴 레이어 처리(2.10.0 노트에 이미 있다) · renameLayers 읽기 기한 · 하네스·bench·린트·릴리스 스크립트. */
  {
    version: '2.10.1',
    date: '2026-10-30',
    card: { ko: '잠긴 레이어에서 멈추던 툴을 고치고, 큰 Bento Grid 적용 시간을 줄였어요.', en: 'Tools that stopped on locked layers now finish, and large Bento Grids take less time to apply.' },
    items: {
      ko: [
        'Chat: 컨텍스트 게이지가 모르는 값을 채워 넣지 않아요. [1m]이 붙지 않은 Claude 모델은 첫 응답을 받아야 컨텍스트 창 크기를 알 수 있어요(새로 설치한 직후나 처음 쓰는 모델). 그 전에는 12.3k/—처럼 쓴 토큰만 보이고, 퍼센트와 막대, 압축 안내(80% 이상)는 첫 응답 뒤에 나타나요. 이전에는 실제 창과 다른 200k로 나눈 퍼센트가 나올 수 있었어요. 모델을 바꿔 이어 간 대화나 웹 검색이 낀 턴에서 다른 모델의 창 크기를 가져오던 것도 고쳤어요.',
        'Chat: \'입력 N · 출력 N\' 토큰 수를 실제 사용량대로 세요. 응답 하나가 여러 번 더해져 입력과 캐시 수치가 부풀고, 출력은 응답 시작 때의 임시값만 더해져 훨씬 적게 나오던 것을 고쳤어요. 업데이트 전에 시작한 대화는 이미 쌓인 숫자를 고치지 않고 그 위에 새 방식으로 더해요.',
        '잠긴 레이어를 고르면 중간에 멈추던 툴을 고쳤어요. Text Exploder, RGB Split, Shapes from Vector, Duplicate with Precomps는 잠긴 레이어를 만나면 잠긴 조각이나 복제된 컴프와 폴더가 반쯤 남은 채 실패했어요. 이제 끝까지 진행해요. 다른 이유로 중간에 실패해도(Text Exploder의 자소 모드 포함) 이번 실행이 만든 레이어를 지우고 꺼 둔 원본을 다시 켜요. Duplicate with Precomps는 복제한 컴프와 폴더도 지워요.',
        'Depth Pass: 컴프에 잠긴 레이어가 있어도 돼요. 잠긴 레이어가 하나만 있어도 렌더 단계에서 통째로 실패하던 것을 고쳤어요. 내 컴프의 잠금은 건드리지 않아요.',
        'Carousel: 잠가 둔 캐러셀 레이어가 있어도 \'다시 적용\'과 \'복제\'가 돼요. Controls, 카드, 그림자 사본 같은 레이어를 잠가 둔 채 누르면 중간에 멈추면서 만들다 만 카드나 컴프가 남았어요. 이제 끝까지 만들고 잠금은 원래대로 돌려놔요.',
        'Chat: 나레이션 컷(EDL) 적용이 결과를 사실대로 알려요. 잠긴 오디오 레이어에 컷을 적용하면 성공이라고 알리면서 실제로는 컷하지 않은 원본이 겹쳐 재생되던 것을 고쳤어요. 구간의 끝이 원본 길이를 넘으면 원본의 끝으로 맞추고 다음 구간을 거기에 이어 붙이며, 응답에 잘렸다는 표시를 남겨요. 원본 밖에 있는 구간은 경고와 함께 빼요.',
        'Chat: 오버레이가 둘 이상인 템플릿을 제대로 조립해요. 오디오나 그레인처럼 전체 길이에 깔리는 오버레이가 둘 이상이면 둘째부터 시작과 끝 지점이 맞지 않은 채 경고 없이 남았어요. 이제 오버레이가 모두 0초에서 시작하고, 끝은 조립한 컴프 길이를 넘지 않으며, 템플릿에 있던 순서대로 쌓여요. 잠긴 오버레이는 놓는 동안만 풀고 다시 잠가요.',
        'Bento Grid: 큰 격자를 훨씬 짧게 적용해요. \'빈 격자\' 모드에 출력 \'셰이프\'로 큰 격자를 적용하면, After Effects가 그 컴프를 뷰어에 열어 둔 채 레이어를 쌓느라 오래 걸렸고 패널이 먼저 \'시간 초과\'를 띄울 수 있었어요. 이제 적용하는 동안 빈 컴프를 대신 열어 두었다가 끝나면 원래 컴프로 돌아와요. 측정한 윈도 PC 한 대에서 30×30은 약 78초에서 약 6초로, 40×40은 약 4분 29초에서 약 12초로 줄었어요. 맥(After Effects 26.5)에서는 30×30이 약 3초, 40×40이 약 6초에 끝났어요(맥의 이전 값은 재지 않았어요). 시간은 PC와 프로젝트에 따라 달라요. 패널이 기다리는 한도도 큰 격자에 맞게 늘렸어요. 그래도 \'시간 초과\'가 뜨면 After Effects는 끝까지 만들기 때문에, 같은 격자를 다시 누르면 겹쳐 쌓여요.',
        '패널 구성 파일이 지워지면 패널이 따라와요. 내 패널 구성을 저장한 파일(panelLayouts.json)이 After Effects 밖에서 지워지면, 열려 있는 패널이 몇 초 안에 패널이 없는 처음 상태로 돌아가요. 이전에는 지워진 줄 모르고 옛 구성을 계속 그렸어요.',
        'Chat: 확인용 이미지 시트가 임시 폴더에 쌓이지 않아요. Chat이 텍스트 프리셋을 적용해 보고 만드는 이미지 시트(donys_typo_contact_*.png)가 임시 폴더에 계속 남았어요. 이제 만든 지 7일이 지난 시트는 새 시트를 만들기 직전에 지워요. 7일 안의 시트와 다른 임시 파일은 그대로 둬요.',
        'Chat: 맥에서 한글 파일명을 같은 파일로 알아봐요. 맥에서 파일명이 자모가 풀어진 형태(NFD)인 한글 파일을 Chat으로 두 번 가져오면 같은 파일로 알아보지 못해 푸티지가 중복으로 들어갔고, 이름이 겹치는 레이어에 붙는 \' 2\'와 \' 3\'이 붙지 않을 수 있었어요(영문 파일명은 정상이었어요). 2.10.0의 \'같은 파일을 다시 가져와도 중복 항목을 만들지 않아요\'가 이제 이 경우에도 적용되고, 레이어 이름도 겹치지 않게 붙어요.',
      ],
      en: [
        'Chat: the context gauge no longer fills in a number it doesn\'t know. A Claude model without [1m] only reveals its context window size with its first reply (right after a fresh install, or the first time you use a model). Until then the gauge shows just the tokens used, like 12.3k/—; the percentage, the bar and the compact prompt (at 80%) appear once that reply reports the window size. Before, it could show a percentage divided by a 200k window that didn\'t match the real one. It also no longer picks up another model\'s window size in a conversation resumed on a different model, or in a turn that used web search.',
        'Chat: the "N in · N out" token counts now follow real usage. One reply used to be added several times, which inflated the input and cache figures, while output counted only a placeholder from the start of each reply and came out far too low. Conversations started before the update keep the numbers already stored; new usage is added on top the new way.',
        'Tools that stopped halfway on locked layers now finish. Text Exploder, RGB Split, Shapes from Vector and Duplicate with Precomps used to fail on a locked layer and leave locked pieces, or a duplicated comp and folder, half-built. They now run to the end. If one still fails for another reason (Text Exploder\'s Jamo mode included), it removes what that run made and turns the hidden original back on. Duplicate with Precomps also removes the comps and folder it duplicated.',
        'Depth Pass: works when the comp has locked layers. A single locked layer used to make it fail outright at the render step. Your comp\'s locks are left alone.',
        'Carousel: Re-apply and Duplicate work with locked carousel layers. With Controls, cards or shadow copies locked, pressing either used to stop partway and leave half-built cards or comps behind. It now builds to the end and puts the locks back as they were.',
        'Chat: narration cuts (EDL) report what really happened. Applying cuts to a locked audio layer used to report success while the uncut original played overlapping; that is fixed. If a segment ends past the end of the source, it is trimmed to the source\'s end, the next segment follows from there, and the reply marks it as trimmed. A segment entirely outside the source is dropped with a warning.',
        'Chat: assembling a template with two or more overlays works. With overlays that span the whole length, such as audio or grain, the second and later ones kept the wrong start and end points with no warning. All overlays now start at 0 s, end no later than the assembled comp, and stack in the template\'s order. A locked overlay is unlocked only while it is placed and locked again afterwards.',
        'Bento Grid: large grids apply in much less time. Applying a large grid in "Empty grid" mode with Shapes output used to be slow because After Effects kept that comp open in the viewer while the layers were stacked, and the panel could show "timed out" before it finished. The tool now keeps an empty comp open in the viewer while it builds and returns to your comp afterwards. On the one Windows PC we measured, a 30×30 grid went from about 78 s to about 6 s and a 40×40 grid from about 4 min 29 s to about 12 s. On a Mac (After Effects 26.5) a 30×30 grid finished in about 3 s and a 40×40 grid in about 6 s (we did not measure the Mac before the change). Times depend on the PC and the project. The panel\'s wait limit was also raised to fit large grids. If "timed out" still appears, After Effects finishes the job anyway, so pressing the same grid again stacks a second one on top.',
        'Deleting the panel layout file is picked up. If the file that stores your panel setup (panelLayouts.json) is deleted outside After Effects, open panels now return to the empty starting state within a few seconds. Before, they kept drawing the old layout.',
        'Chat: check images no longer pile up in the temp folder. The image sheets Chat makes after applying a text preset (donys_typo_contact_*.png) used to stay in the temp folder forever. Sheets older than 7 days are now deleted just before a new one is made; newer sheets and other temp files are left alone.',
        'Chat: Korean file names on Mac are recognized as the same file. On a Mac, importing a Korean-named file whose name is stored in decomposed form (NFD) twice through Chat was not recognized as the same file and created a duplicate footage item, and the \' 2\' / \' 3\' suffix for layers with the same name might not be added (English names were fine). The 2.10.0 behavior "importing the same file again no longer adds a duplicate item" now covers this case too, and layer names get their suffixes without colliding.',
      ],
    },
  },
  /* 날짜 = 출고일 2026-10-23(개정 방침 시행일 — 웹 배포 · R2 · Polar 같은 날). 근거 = 플러그인 태그 `v2.10.0`(2026-10-23 재봉인 `8f5bf416` · 서명 zxp sha256 `9894e160…` — 10-21 봉인 `0cac8d04` 뒤 챗 buildLayoutFromRef 확인 수리만 더했다(노트 줄 변화 없음) · 10-17 봉인 `35db945f` 뒤 챗 업그레이드·10-18/10-20 배치 동승 · 추가 15줄 = 챗 5 + 배치 4 + 10-20 레인 4 + 캐러셀 경로 칸 1 + 캐러셀 경량화 1(오너 10-21), 정본 FREE_PRO_SPLIT §7 · ko 영상 줄의 탭 이름은 UI 그대로 '영상').
     문구 정본 = 플러그인 `docs/FREE_PRO_SPLIT.md` §7(2026-10-17 사실 확인판 — 개수 26/13 · 검출기 · 감도 · 크레딧 · Codex 기록 위치를 코드·실측으로 대조했다).
     마크다운 굵게만 걷었다(다른 회차처럼 평문).
     §7 끝 *"남은 오너 판단"* 3개 = 오너 판정 2026-10-17: 좁은 도킹 수리 줄은 **넣었다**(플러그인 `0972ce93` Library 132px flex-wrap · 자 libraryNarrow.test ·
     `3445064e` Effector 링크 피커 가로 밀림 — 둘 다 v2.9.0..v2.10.0). ⚠️ **뺀 것**: 수동 이전 팁(robocopy — 해당자 극소 · 실데이터 미시험, 문의 오면 1:1) ·
     "분석이 느려질 수 있음"(실측 반증 2026-10-17 — 윈도 GPU WebGL 1080p 프레임당 tiny 12 ms · SSD 7 ms · 읽기 13 ms 공통. 근거 = 플러그인 FREE_PRO_SPLIT §7). */
  {
    version: '2.10.0',
    date: '2026-10-23',
    card: { ko: '무료 버전이 생겼어요. Library, Curves, Expressions와 Toolbox 툴 26개는 키 없이 써요.', en: 'There’s a free version now. Library, Curves, Expressions and 26 Toolbox tools work without a key.' },
    items: {
      ko: [
        '무료판이 생겼어요. 라이선스 키가 없어도 Library, Curves, Expressions 전부와 Toolbox 툴 26개를 써요. Chat, Custom 1, Toolbox의 Pro 툴 13개는 Pro 키가 있어야 열리고, 잠긴 툴은 목록에 잠금 아이콘이 붙어요. Library의 \'이펙트\' 탭은 이름이 \'내 이펙트\'로 바뀌었어요.',
        '무료판도 업데이트 알림을 받아요.',
        'Face Track: 장면이 바뀌는 컷에서 박스가 끝나고, 얼굴이 화면 밖으로 나가면 박스가 사라져요. 컷은 이웃 프레임의 색 차이로 판정해서 디졸브처럼 서서히 바뀌는 전환은 못 잡아요. 0.3초 이하로 끊긴 구간은 이어 붙여요. 얼굴 검출기를 SSD MobileNet v1으로 바꿔 더 정확해졌어요(감도 3단, 기본은 \'정밀\'). 블러와 모자이크는 화면 가장자리를 드나드는 얼굴이 반쪽만 드러나지 않게 마스크를 앞뒤로 더 길게 켜고, 움직임을 이어서 예측하고, 더 넓게 잡아요. 화면 높이의 5%가 안 되는 작은 얼굴은 아직 놓칠 수 있어요.',
        'AE+PR 번들 키로도 After Effects 플러그인을 활성화해요(2.9.0에서는 번들 키를 거절했어요).',
        'Library 무료 검색: Pexels와 Freesound 결과에 작가와 출처를 표기해요(Freesound는 CC BY-NC 음원을 기본으로 빼요). 출처 표기 줄은 GIPHY를 포함해 늘 보여요. 제3자 고지에 gifsicle과 얼굴 검출 모델(SSD MobileNet)을 더했어요.',
        'Library를 좁게 도킹하면 맨 위 탭 줄, 서브탭 줄, 무료 검색 키 연결 안내가 넘치거나 겹치던 걸 고쳤어요. Effector의 대상 속성 목록이 가로로 밀리던 것도 고쳤어요.',
        '(2.8.0 누락분) 윈도에서 로컬 앱 데이터 폴더(LOCALAPPDATA)를 다른 곳으로 옮겨 뒀다면 패널 데이터도 거기에 저장해요. 예전 위치의 데이터는 자동으로 옮기지 않아요.',
        '(2.8.0 누락분) 윈도에서 Codex 대화 기록 위치가 바뀌어서, 2.8.0 전에 시작한 Codex 탭 대화는 이어 갈 수 없어요. Codex를 쓰는 윈도 사용자 모두 해당돼요.',
        'Chat: 웹에서 이미지를 찾아 바로 넣어요. 모델이 웹을 검색해 기사나 페이지의 이미지를 미리보기로 보여 주고, 고른 이미지를 받아 프로젝트에 넣어요(webp, avif는 PNG로 바꿔요). Pexels, Wikimedia Commons, GIPHY 스톡 검색도 돼요(Pexels와 GIPHY는 Library에 저장한 키를 써요). 받은 파일마다 옆에 출처를 적고, 프로젝트 폴더의 CREDITS.md에도 한 줄씩 남겨요. 써도 되는지, 출처를 어떻게 표기할지는 직접 확인해 주세요.',
        'Chat: 영상 다운로드(선택 기능). 설정 → 영상에서 켜면 yt-dlp를 내려받고, 영상 페이지에서 원하는 구간만 After Effects용 mp4로 받아요. 기본은 꺼져 있고, 사이트 약관과 저작권 판단은 사용자 몫이에요. 내 컴퓨터에 있는 영상의 구간 자르기도 돼요.',
        'Chat: 렌더하는 동안에도 After Effects를 쓸 수 있어요. Chat이 렌더를 별도 프로세스로 돌리고, 진행률을 보거나 취소할 수 있어요. 저장된 프로젝트를 렌더하기 때문에, 저장 안 한 변경이 있으면 먼저 저장할지 물어봐요.',
        'Chat: 덜 막혀요. 이펙트 이름을 잘못 짐작해도 맞는 이펙트를 찾아 넣고, 없는 속성을 고치려 하면 실제 이름 목록을 보여 줘요. 표현식 값이 파라미터 범위에서 잘리거나, 레이어 이름을 바꿔서 다른 표현식이 깨지면 바로 알려 줘요. 같은 파일을 다시 가져와도 프로젝트에 중복 항목을 만들지 않아요.',
        'Chat: 중간에 다시 시작하느라 멈추던 일이 없어졌어요. 이미지를 첨부하거나 큰 작업을 시킬 때 Chat이 한 번 다시 시작하며 생기던 지연이 사라졌어요.',
        'Chat: 글쓰기 스킬 2개. 한국어 자막과 문구의 맞춤법, 띄어쓰기, 문법을 이유와 함께 고쳐 주고, AI가 쓴 티가 나는 한국어 글을 자연스럽게 다듬어요. "맞춤법 봐줘", "자연스럽게 다듬어줘"처럼 말하면 돼요.',
        'Chat: Toolbox 툴을 직접 실행해요. Write On, Parent to Null, Unprecomp, RGB Split처럼 다이얼로그가 없는 Toolbox 툴 16개를 버튼을 누를 때와 같은 방식으로 실행해요. 실행 전에는 다른 After Effects 변경처럼 승인 창이 떠요.',
        'Chat: 웹 페이지 렌더(선택 기능). 설정 → 웹 렌더에서 켜면, 자바스크립트로 그려서 그냥 읽으면 비어 보이는 페이지를 설치된 Chrome, Edge, Brave로 한 장 열어 글과 이미지 후보를 읽어요. 기본은 꺼져 있고, 켤 때 오픈소스 도구 agent-browser(약 18MB, Apache-2.0)를 내려받아요. 쿠키와 로그인은 쓰지 않아요.',
        'Organize Project: 폴더 구성을 직접 정해요. 폴더 이름과 위치를 바꾸고, 종류마다 분류 낱말과 확장자를 고칠 수 있어요. 판정 순서는 그대로고, 같은 낱말을 두 종류에 넣으면 저장하기 전에 알려 줘요. 템플릿 하나를 저장해 두고 파일로 내보내거나 가져올 수도 있어요. 다시 정리할 때 이미 템플릿 폴더 안에 있는 항목은 건드리지 않고, \'다시 분류\'를 켜면 바뀐 템플릿 자리로 옮겨요. 저장 안 한 편집을 덮어쓰기 전에는 한 번 물어봐요. 무료판에서도 써요.',
        'Carousel: 경로 따라가기를 찾기 쉬워졌어요. 창 본문의 \'경로 따라가기\' 칸에 경로 프리셋(스마일 아크, 직선 패스, 궤도 패스) 바로가기와 버튼이 있어요. 펜, 사각형, 타원으로 그린 셰이프 레이어 하나를 고르고 누르면 새 캐러셀도 바로 그 경로를 따라가요(창을 연 채로 골라도 돼요).',
        'Carousel: 가벼워졌어요. 카드 20장 캐러셀 기준으로 미리보기와 모션 블러 렌더가 20~35%쯤 짧아졌고, 만들기는 2배 넘게 빨라졌어요(측정한 PC 기준). Hero Slider가 아니면 그림자 사본 레이어를 만들지 않아요. Effect Controls 드롭다운에서 Hero Slider로 바꿨다면 창에서 다시 적용해야 그림자가 생겨요.',
        '텍스트 퇴장 모션이 레이어 끝에서 잘리지 않아요. 스프링 퇴장처럼 끝맺음이 긴 모션은 레이어가 끝나기 전에 다 끝나도록 일찍 시작해요. 끝맺음이 짧은 프리셋은 타이밍이 그대로예요.',
        'Round Corners, Points to Nulls, Auto Marker가 프로젝트 패널에 빈 \'Solids\' 폴더나 안 쓰는 널을 남기지 않아요.',
        'Parent to Null이 잠긴 레이어를 만나면 부모 없는 널을 남기는 대신 먼저 알려 줘요. Unprecomp가 프리컴프 안의 잠긴 레이어에서 멈추면서 복사본을 반쯤 남기던 것도 고쳤어요.',
        'After Effects를 두 개 띄워도 한쪽 Chat이 다른 쪽 Chat 연결을 끊지 않아요.',
      ],
      en: [
        'There is now a free version. Without a license key you can use all of Library, Curves and Expressions, plus 26 Toolbox tools. Chat, Custom 1 and the 13 Pro Toolbox tools need a Pro key; locked tools appear in the list with a lock icon. The Library "Effects" tab is now called "My Effects".',
        'Free users get update notices too.',
        'Face Track: boxes now end at scene cuts (detected from the color difference between neighboring frames; gradual transitions such as dissolves are not caught) and disappear when the face leaves the frame. Detection gaps of 0.3 s or less are bridged. The face detector is now SSD MobileNet v1 for better accuracy (three sensitivity levels; the default is unchanged). For blur and mosaic, the mask now starts earlier and ends later around the frame edges, follows the face\'s motion through them, and is slightly wider, so a half-visible face is not exposed. Faces smaller than 5% of the frame height can still be missed.',
        'AE+PR bundle keys now activate the After Effects plugin (2.9.0 rejected them).',
        'Library free search: author/source credit is now shown for Pexels and Freesound results (Freesound CC BY-NC sounds are excluded by default), and the credit row is always visible, GIPHY included. The third-party notices now list gifsicle and the face-detection model (SSD MobileNet).',
        'Fixed the top tab row, sub-tab row and the free-search key notice overflowing or overlapping when Library is docked narrow. The Effector Target property list no longer shifts sideways.',
        '(Owed from 2.8.0) On Windows, if you moved your local app data folder (LOCALAPPDATA), the panel now stores its data there too. Data at the old location is not moved automatically.',
        '(Owed from 2.8.0) On Windows, the Codex conversation history moved, so Codex tab conversations started before 2.8.0 can\'t be continued (this applies to every Windows user of Codex).',
        'Chat: finds web images and brings them in. The model searches the web, shows previews of the images on an article or page, then downloads the one you pick into the project (webp/avif are converted to PNG). Stock search covers Pexels, Wikimedia Commons and GIPHY (Pexels and GIPHY use the keys saved in Library). Each downloaded file gets its source recorded beside it and a line in CREDITS.md in the project folder. Check usage rights and attribution yourself.',
        'Chat: video download (optional). Turn it on in Settings → Video to install yt-dlp, then download just the section you need from a video page as an After Effects–ready mp4. It is off by default; site terms and copyright are your responsibility. Chat can also cut a section out of a local video.',
        'Chat: After Effects stays usable while rendering. Chat renders in a separate process, with progress and cancel. It renders the saved project, so if there are unsaved changes it asks before saving.',
        'Chat: fewer dead ends. A mistyped effect name still finds the right effect, and setting a property that does not exist shows the real names. Chat warns right away when an expression\'s value is clipped by the parameter\'s range, or when renaming a layer breaks another expression. Importing the same file again no longer adds a duplicate item.',
        'Chat: no more restart delay. Attaching an image or asking for a large job no longer makes Chat restart once first.',
        'Chat: two writing skills. Chat checks Korean captions and copy for spelling, spacing and grammar and explains each fix, and rewrites Korean text that reads as AI-written so it sounds natural. Ask with phrases like "check the spelling" or "make this read naturally".',
        'Chat: runs Toolbox tools directly. Chat can run the 16 Toolbox tools that have no dialog, such as Write On, Parent to Null, Unprecomp and RGB Split, the same way the buttons do. Like any other After Effects change, it asks for approval first.',
        'Chat: web page rendering (optional). Turn it on in Settings → Web Render to let Chat open one page that draws its content with JavaScript (and looks empty to a plain read) in your installed Chrome, Edge or Brave and read its text and image candidates. It is off by default; turning it on downloads the open-source tool agent-browser (about 18 MB, Apache-2.0). No cookies or logins are used.',
        'Organize Project: set up your own folders. Rename and move folders, and edit the classification words and file extensions for each kind (the order of the checks stays the same, and a word put in two kinds is flagged before saving). Save one template and export or import it as a file. When you organize again, items already inside the template folders are left where they are; turn on "Reclassify" to move them to the changed template\'s places. You are asked once before unsaved edits are overwritten. Available in the free version.',
        'Carousel: Follow a path is easier to find. The new "Follow a path" section in the dialog has shortcuts to the path presets (Path Smile · Path Line · Orbit Path) and the button. Select one shape layer drawn with the pen, rectangle or ellipse tool and press it. A new carousel now follows that path straight away (you can pick the layer while the window is open).',
        'Carousel: lighter. On a 20-card carousel, preview and motion-blur renders take about 20–35% less time, and building one is more than twice as fast (measured on our test PC). Presets other than Hero Slider no longer create shadow-copy layers. If you switch a carousel to Hero Slider from the Effect Controls dropdown, reapply it from the dialog to add that shadow.',
        'Text exit animations are no longer cut off at the end of the layer. Exits with a long settle, such as the spring exit, start early enough to finish before the layer ends. Presets with a short settle keep their timing.',
        'Round Corners, Points to Nulls and Auto Marker no longer leave an empty "Solids" folder or unused nulls in the Project panel.',
        'Parent to Null now stops with a message when it meets locked layers, instead of leaving a null with no children. Unprecomp no longer stops halfway on a locked layer inside a precomp and leaves half the copies behind.',
        'With two After Effects windows open, Chat in one no longer cuts off Chat in the other.',
      ],
    },
  },
  /* 날짜 = 실제 출고일 2026-10-13(태그 · R2 · Polar · 배포 같은 날).
     근거 = 플러그인 태그 `v2.9.0`(`5b261f8b`) 의 `git log v2.8.0..v2.9.0` 중 유저가 체감하는 feat·fix·perf 만.
     카탈로그 숫자(COUNTS)는 이 태그에서 그대로다 — src/data/* diff 0 · schemas.ts 는 설명 문구만 바뀌었다.
     ⚠️ **뺀 것**: 하네스·bench·린트·문서 · 의사 이펙트 matchName 개명 등 내부 수리 · Chat 프롬프트 다듬기와 토큰 절감 ·
     evalScript 와이어 교체(체감은 빨라짐뿐이라 항목을 세우지 않았다) · 캐러셀 호버 시트 재제작(기능 변화 아님). */
  {
    version: '2.9.0',
    date: '2026-10-13',
    card: { ko: '툴 9개의 조절 값을 이펙트 하나에 모았어요.', en: 'The controls for nine tools are now in one effect.' },
    items: {
      ko: [
        'Effector, Click React, Cursor Click, Round Corners, Master Shadow, Depth Pass, Overshoot, Edge Boil, Typewriter의 조절 값이 Effect Controls에서 이펙트 한 장으로 모였어요. 이제 슬라이더 여러 개를 찾아다니지 않아도 돼요.',
        '이전 버전에서 위 툴로 만든 리그는 그대로 다시 적용할 수 없어요. 해제하거나 그 컨트롤을 지우고 다시 적용해 주세요. 패널도 같은 안내를 띄워요.',
        'Effector에서 가끔 나던 "내부 오류"를 고쳤어요. 한국어 After Effects에서 Fill Opacity 같은 % 속성이 목록에서 빠지던 것, 오디오 이펙트와 구형 이펙트가 이펙트 고르기에 섞이던 것도 고쳤어요.',
        'Chat을 Claude나 Codex 구독 대신 API 키로도 써요. 설정의 계정 탭에서 백엔드마다 구독 로그인과 API 키 중 하나를 고르면 돼요. 키는 맥에서는 키체인에, 윈도에서는 암호화해서 저장해요.',
        'Chat에 이미지를 레퍼런스로 주면 색을 못 뽑던 걸 고쳤어요. 여러 시점을 미리 볼 때 일부 프레임이 실패해도 나머지 프레임은 그대로 보여 줘요.',
        'Bento Grid의 Fill과 Cut이 빨라졌고, 적용이 끝났는데도 시간 초과라고 알리던 걸 고쳤어요.',
        '드롭다운이 After Effects 안에서 안 열리던 걸 고쳤어요. 좁게 도킹한 패널에서 다이얼로그 버튼이 넘치거나 Effector 이펙트 고르기 칸이 찌그러지던 것도 고쳤어요.',
        'Carousel 갤러리 미리보기가 초당 30프레임으로 부드럽게 돌아요. 툴 미리보기 이미지는 7.7MB에서 3.5MB로 가벼워졌어요.',
        '맥의 Pattern Lab 폰트 목록에서 시스템이 숨긴 폰트를 뺐어요. After Effects가 받지 않는 폰트 이름도 목록에 넣지 않아요.',
        '잘못된 라이선스 키를 넣어도 기존 활성화가 풀리지 않아요. 윈도에서 오프라인인데 CLI가 "이미 최신"이라고 나오던 것도 고쳤어요.',
      ],
      en: [
        'The controls for Effector, Click React, Cursor Click, Round Corners, Master Shadow, Depth Pass, Overshoot, Edge Boil and Typewriter now sit in a single effect in Effect Controls. No more hunting through separate sliders.',
        'Rigs made with these tools in an earlier version can\'t be re-applied as they are. Release them or delete their controls, then apply again. The panel shows the same message.',
        'Fixed the intermittent "internal error" in the Effector. In Korean After Effects, % properties such as Fill Opacity no longer drop out of the list, and audio and obsolete effects no longer show up in the effect picker.',
        'Chat can run on an API key instead of a Claude or Codex subscription. In the Account tab of settings, choose subscription login or API key for each backend. Keys are kept in the Keychain on Mac and stored encrypted on Windows.',
        'Fixed Chat failing to pull colors from an image reference. When previewing several times at once, the frames that succeed are still shown if some fail.',
        'Bento Grid Fill and Cut are faster, and they no longer report a timeout after the apply has finished.',
        'Fixed dropdowns not opening inside After Effects. In a narrowly docked panel, dialog buttons no longer overflow and the Effector effect picker no longer collapses.',
        'Carousel gallery previews play smoothly at 30 fps. Tool preview images went from 7.7MB to 3.5MB.',
        'The Pattern Lab font list on Mac leaves out fonts the system hides, and skips font names After Effects won\'t accept.',
        'Entering a wrong license key no longer undoes an existing activation. Fixed the CLI saying "already up to date" on Windows while offline.',
      ],
    },
  },
  /* 날짜 = 실제 출고일 2026-10-05(태그 · R2 · Polar · 배포 같은 날).
     🔴 **초안 근거 = 플러그인 main `bb6be638`(v2.8.0 후보)** 의 `git log v2.7.1..main` · `donys/usage/{ko,en}` · i18n.
     태그가 서면 한 번 더 대조해라. 항목마다 코드에서 찾은 것만 적었다(Carousel Controls · 내 카드 수에 맞추기 / 프리셋에 맞추기 ·
     선택한 경로 따라가기 · Reasoning effort · CLI Update 버튼 · Comp Library 탭 · Distribute Values · Vertex Grid ·
     Bento 셀 모양/Cut 타일 등).
     ⚠️ **뺀 것**(다음 사람이 "왜 빠졌지"로 되돌리지 않게):
     ⑴ Riso Print · Vox Original — 2026-10-01 오너 판정으로 로컬 전용(출고 중단). 2.7.1 항목의 Riso Print 는 역사라 그대로 둔다 ·
     ⑵ 호버 프리뷰·패널 영상·썸네일 재제작 — 눈에 보이지만 기능 변화가 아니다 ·
     ⑶ 토스트(붉은 돌)·텍스트 3단·다이얼로그 폭·한국어 문구 전수 정리·라이선스 안내 문구 — 표면 다듬기 ·
     ⑷ Chat 의 ElevenLabs(Enhance·모델 고르기)·`renameLayers` 툴 — 이 릴리스가 처음인지·유저가 부르는 면인지 확정 못 해 뺐다
        (`renameLayers` 는 COUNTS.tools 56 → 57 에 걸린다) ·
     ⑸ Effector 3D 모델/메쉬 멤버·Depth Pass 프리필·벤토/이펙터 레이어 수 상한 해제 — 세부 개선 ·
     ⑹ 하네스·bench·자·린트·문서·리팩터·검증 수리 전부 ·
     ⑺ 초안의 "Chat 이 대화를 몰래 압축하지 않는다 · 사용량 % · 80% 배너" — **v2.7.1 에 이미 있던 기능**이라 뺐다(태그 i18n 실측).
        게다가 CLI 는 창이 차면 스스로 요약할 수 있다(사용법 panel-chat 한계 줄) → "몰래 압축 안 함" 은 사실도 아니다.
     문구는 humanizer 기준으로 다듬었다(2026-10-05): 백틱 제거(2.7.1 판처럼 평문) · 대조 수사("~뿐 아니라") 제거 · 화면 이름은 한국어 UI 그대로. */
  {
    version: '2.8.0',
    date: '2026-10-05',
    card: { ko: 'Carousel을 새로 만들었어요. 드롭다운에서 레이아웃 35가지를 고를 수 있어요.', en: 'Carousel was rebuilt. One dropdown switches between 35 layouts.' },
    items: {
      ko: [
        'Carousel을 새로 지었어요. Carousel Controls 이펙트 맨 위의 Preset 드롭다운에서 레이아웃 35가지를 바로 바꿔요. 적용하면 캐러셀은 따로 만든 스테이지 컴프에 들어가고, 내 컴프에는 레이어 하나만 놓여요.',
        'Carousel에 고른 레이어가 프리셋 카드 수보다 적으면, 내 카드 수에 맞출지(기본) 프리셋에 맞출지 골라요. 앞쪽은 내 레이어 수로 다시 배치하고, 뒤쪽은 프리셋 카드 수를 지키면서 내 레이어를 반복해 채워요. 셰이프 레이어의 경로를 따라 카드가 흐르게 할 수도 있어요.',
        '이전 버전에서 만든 캐러셀은 편집할 수 없어요. 해제하고 다시 만들어 주세요. 이전 Carousel로 저장한 프리셋은 옮겨지지 않아요.',
        'Chat 모델 목록은 설치된 Claude Code와 Codex CLI가 지원하는 모델을 그대로 보여 줘요. 목록에서 CLI 버전을 확인하고 버튼 한 번으로 업데이트하고, CLI가 없으면 패널이 설치해요.',
        'Chat에서 추론 강도(Reasoning effort)를 골라요. 고를 수 있는 단계는 모델마다 달라요.',
        'Copy/Paste Keys가 Curves 패널로 옮겨 왔고, 역순으로도 붙여 넣어요. Elastic과 Bounce는 꺾이는 자리마다 키프레임을 넣고, 그래프의 첫 꺾임 손잡이를 끌어 크기와 횟수를 정해요.',
        'Library에 Comp 탭이 생겼어요. 열린 컴프를 담아 뒀다가 다른 프로젝트에서 꺼내 써요.',
        'Distribute Values는 고른 레이어의 위치, 회전, 스케일, 불투명도를 간격이나 범위, 수식으로 나눠 넣어요. Vertex Grid는 레이어 꼭짓점에서 컴프 끝까지 뻗는 그리드 선과 마크를 셰이프로 그려요. 둘 다 새 툴이에요.',
        'Bento Grid 칸 모양을 사각형, 타원, 폴리곤, 스타 중에서 골라요. Cut은 칸마다 원본의 그 영역만 담은 프리컴프를 만들어요.',
        'Effector에 After Effects 이펙트를 바로 얹을 수 있고, 얹으면 거리에 반응하도록 곧바로 연결돼요. Text Preset의 Glitch In은 박스 모자이크로 다시 만들었어요.',
        'Loop In/Out이 엉뚱한 오류를 내던 것, Position에 오버슈트 곡선을 걸면 분리만 하고 멈추던 것을 고쳤어요.',
        'Anchor Point가 스케일, 회전, 3D 방향을 따르지 않던 것, Multi Fill의 색 입력 칸이 닫히던 것, Pattern Lab의 ASCII 색과 폰트 목록이 안 열리던 것을 고쳤어요.',
      ],
      en: [
        'Carousel was rebuilt. The Preset dropdown at the top of the Carousel Controls effect switches between 35 layouts. Applying it puts the carousel in a stage comp of its own, and your comp gets a single layer.',
        'When you pick fewer layers than the preset has cards, choose Fit to my cards (the default) or Fit to preset. The first lays the preset out for your layer count; the second keeps the preset\'s card count and repeats your layers to fill it. Cards can also flow along a shape layer\'s path.',
        'Carousels made in an earlier version can\'t be edited. Release them and make them again. Presets saved with the old Carousel are not carried over.',
        'The Chat model list shows the models your installed Claude Code and Codex CLI support. You can check the CLI version in the list and update it with one button, and the panel installs the CLI if it\'s missing.',
        'Chat lets you pick a reasoning effort. The available steps depend on the model.',
        'Copy/Paste Keys moved to the Curves panel, and it can paste in reverse. Elastic and Bounce add a keyframe at every turn, and you drag the first bend handle on the graph to set size and count.',
        'The Library has a Comp tab. Save an open comp there and bring it into another project.',
        'Distribute Values spreads position, rotation, scale or opacity across the selected layers by step, range or formula. Vertex Grid draws grid lines and marks as shapes, running from a layer\'s corners to the comp edge. Both are new tools.',
        'Bento Grid cells can be rectangles, ellipses, polygons or stars. Cut makes a precomp per cell holding only that region of the original.',
        'The Effector takes any After Effects effect directly and links it to distance as soon as you apply it. The Text Preset Glitch In was rebuilt as a box mosaic.',
        'Fixed Loop In/Out raising false errors, and the overshoot curve stopping after it separated Position.',
        'Fixed Anchor Point ignoring scale, rotation and 3D orientation, the Multi Fill color input closing, and the Pattern Lab ASCII color and font list not opening.',
      ],
    },
  },
  /* 🔴 **출고본은 `2.7.1` 이다. `2.7.0` 은 태그까지 갔지만 나가지 않았다** (오너 2026-09-19) —
     R2 에 오른 `donys-2.7.0.zxp` 가 오너 수정 11건 **이전** 판이었고, 같은 이름으로 덮으면 엣지가
     최대 한 달(`.zxp` 캐시 1개월) 구판을 먹인다. 그래서 이름을 바꿔 재컷했다. 알림은 아직 안 나갔으므로
     (`version.json` 이 2.6.0 이었다) 깨지는 사용자는 없다. **`2.7.0` 을 되살리지 마라.**
     🔴 Codex 항목(`ko[2]`/`en[2]`)은 오너 판정으로 들어왔다. 근거는 전언이 아니라
     태그 실측이다 — `v2.7.0`(`8286c1d`, 2.7.1 의 부모) 에 `src/chat/provider/codex.ts` 가 있고, `i18n/{ko,en}.ts`
     의 `onboarding.altBackend` 가 **양 로캘에서** 유저에게 "Codex CLI 를 깔고 백엔드 선택에서 고르라"고
     말하며, `LoginGate.tsx` 에 Codex 전용 로그인 흐름이 있다. 숨은 기능이 아니라 제품이 이미 말하는 것이다.
     🟢 가격 논거는 그대로 선다 — Codex 인증이 `auth_mode="chatgpt"`(유저 본인 구독)라 "우리가 토큰을
     되팔지 않는다"가 유지된다. 같은 이유로 카피 7키를 Claude 단독 → 양쪽 병기로 고쳤다.
     ⚠️ **뺀 것 4건**(다음 사람이 "왜 빠졌지"로 되돌리지 않게): ⑴ 프리뷰/호버 — 죽은칸 5개 미해결 ·
     ⑵ 이펙터 텍스트 채널 — jsx 는 서 있으나 다이얼로그 UI 가 없어 **유저가 못 쓴다** ·
     ⑶ 재시작 배너 — v2.6.0 jsx 에 버전 스탬프가 없어 `unknown` 으로 빠지고 조용히 넘어간다, 즉
     2.6.0→2.7.1 에선 **안 뜬다**(처음 일하는 건 2.7.1→다음 판) · ⑷ 내부 계기·리그 변경. */
  {
    version: '2.7.1',
    date: '2026-09-19',
    card: { ko: '이펙터가 이펙트도 걸어요. Chat은 ChatGPT로도 돌아가요.', en: 'The Effector applies effects now, and Chat runs on ChatGPT too.' },
    items: {
      ko: [
        '이펙터가 이펙트도 걸어요. 프리셋을 고르면 멤버 전원에 한 번에 걸고, 거리에 반응할 속성까지 바로 이어 줘요.',
        '직접 만든 이펙트도 이펙터에 물려요. 멤버 하나에 걸고 나머지에 복사한 다음 그 파라미터를 고르면 돼요.',
        'Chat 패널이 ChatGPT도 써요. Codex CLI를 설치하면 패널 아래 백엔드 선택에서 고를 수 있고, 로그인도 패널이 안내해요. 어느 쪽이든 본인 구독으로 돌아가요. 우리는 토큰을 팔지 않아요.',
        'Chat 로그인을 이제 터미널 없이 패널 안에서 바로 해요.',
        'Auto Marker가 무엇을 기준으로 찍었는지 화면에 보여요.',
        'Riso Print를 하우스 잉크 체인으로 다시 지었어요. 텍스처가 아예 안 붙던 문제도 고쳤어요.',
        'Bento Grid 간격이 화면에서 줄어들던 것, 이미지가 컴프 밖에 남던 것을 고쳤어요.',
        'Chat 툴바가 화면 밖으로 나가던 것, 헤더에 엉뚱한 버전이 적히던 것을 고쳤어요.',
      ],
      en: [
        'The Effector can apply effects now. Pick a preset and it lands on every member at once, then links the property that reacts to distance.',
        'Your own effects work with the Effector too. Apply one to a single member, copy it to the rest, then pick that parameter.',
        'The Chat panel runs on ChatGPT too. Install the Codex CLI and you can pick it in the backend selector at the bottom of the panel; the panel walks you through signing in. Either way it runs on your own plan, and we do not sell tokens.',
        'You now sign in to Chat inside the panel instead of the terminal.',
        'Auto Marker shows on screen what it based its marks on.',
        'Riso Print was rebuilt on the house ink chain, and the texture that never attached is fixed.',
        'Fixed Bento Grid gaps shrinking on screen, and images being left outside the comp.',
        'Fixed the Chat toolbar escaping the screen and the header showing the wrong version.',
      ],
    },
  },
  {
    version: '2.6.0',
    date: '2026-09-15',
    items: {
      ko: [
        'Depth Pass가 들어왔어요. 영상이나 사진 레이어를 고르고 실행하면 깊이 맵을 만들어 그 레이어 아래에 깔고 Camera Lens Blur를 걸어 줘요. 초점은 Focus Distance 슬라이더로 정해도 되고, Auto Focus를 켜고 Focus Point를 화면에서 원하는 지점으로 끌어다 놓으면 그 지점의 깊이를 매 프레임 읽어 초점을 맞춰요. 배경 흐림은 나중에 얼마든지 다시 조절할 수 있고, 시차(깊이에 따라 밀리는 정도)도 노브로 조절해요.',
        'Depth Pass는 처음 한 번만 실행 환경을 내려받아요. 버튼을 누르면 진행률이 보이고, 끝나면 다음부터는 바로 실행돼요. 인터넷이 필요한 건 이 첫 회뿐이에요. macOS는 Apple Silicon에서만 돌아가요(Intel Mac은 지원하지 않아요). Windows에서는 그래픽카드로 계산해요.',
        'Pattern Lab의 Apply to layer에서 가로 칸 수를 512까지 올릴 수 있어요(전에는 240이었어요). 다만 칸 수를 올리면 만들어지는 도형 수가 제곱으로 늘어나니, 촘촘하게 쓸 때는 작은 값으로 먼저 확인해 보세요. 그리고 구운 타일 PNG가 프로젝트 파일 옆에 저장되도록 바뀌어서, 프로젝트를 옮겨도 그림이 따라가요.',
        'Toolbox를 정리했어요. 팔레트를 순서대로 배정하는 Sequential Fill과 무작위로 배정하는 Random Fill이 들어왔고, Parent to Null이 돌아왔어요. 안 쓰이던 툴 6종은 뺐어요. 툴 안의 숫자 조절 항목은 모두 슬라이더와 숫자 입력을 나란히 두는 방식으로 맞췄어요.',
        'Multi Fill이 색을 배정하는 순서를 타임라인 아래에서 위로(레이어를 만든 순서대로) 바꿨어요.',
        '출고 이펙트에 Riso Print가 더해져 다섯 가지가 됐어요. 리소 인쇄 특유의 잉크 번짐과 종이 질감을 실제 텍스처로 입혀요.',
        'Auto Marker가 AIFF 파일도 읽어요.',
        '패널 일곱 개의 색과 모양을 한 번 더 손봤어요. Toolbox 패널 크기 조절이 패널 끝에서 멈추지 않던 문제, Custom 패널 제목이 어긋나던 문제도 같이 고쳤어요.',
        '업데이트 알림이 하루 늦게 뜨던 문제, 인앱 설치가 실패하면 내부 오류 문구를 그대로 보여 주던 문제를 고쳤어요. 업데이트 파일을 받는 경로도 새 서버로 옮겨서 더 빠르고 안정적이에요.',
      ],
      en: [
        'Depth Pass is in. Select a video or photo layer and run it. It builds a depth map, lays it under that layer, and applies Camera Lens Blur. Set where the focus sits with the Focus Distance slider, or turn on Auto Focus and drag Focus Point to the spot you want on screen: it reads the depth under that point every frame and focuses there. The background blur stays adjustable afterwards, and parallax (how far things shift with depth) sits on a knob.',
        'Depth Pass downloads its runtime once, the first time. Press the button and you get progress; after that it runs straight away. The internet connection is only needed for that first run. On macOS it works on Apple Silicon only (Intel Macs are not supported). On Windows it computes on the graphics card.',
        'Apply to layer in Pattern Lab goes up to 512 columns (it was 240). Raising the column count grows the number of shapes it makes by the square, so when you are going dense it is better to check a small value first. Baked tile PNGs are now saved next to the project file, so the artwork travels with the project when you move it.',
        'The Toolbox has been tidied. Sequential Fill, which assigns the palette in order, and Random Fill, which assigns it at random, are in, and Parent to Null is back. Six tools that were not being used are gone. Every numeric control inside a tool now puts a slider and a number field side by side.',
        'Multi Fill now assigns colors bottom to top in the timeline, in the order you made the layers.',
        'Riso Print joins the bundled effects, making five. It lays the ink bleed and paper tooth of riso printing on as real texture.',
        'Auto Marker reads AIFF files too.',
        'All seven panels got another pass on color and shape. Two fixes came with it: resizing the Toolbox panel now stops at the panel edge, and the Custom panel title no longer sits out of line.',
        'The update notice was arriving a day late, and a failed in-app install showed the internal error text as it was. Both are fixed. Update files now come from a new server, which is faster and steadier.',
      ],
    },
  },
  {
    version: '2.5.0',
    date: '2026-09-07',
    items: {
      ko: [
        'Pattern Lab이 들어왔어요. 도트 격자, 해치, 체커, 하프톤, 트뤼셰, 동심원, 아스키, 그레인까지 여덟 가지 패턴을 슬라이더로 만들고, 벡터 셰이프나 PNG로 구워요. 스크롤, 회전, 플리커 움직임도 붙일 수 있어요. 익스프레션이나 이펙트 없이 키프레임만 찍어서 재생이 무거워지지 않아요.',
        'Pattern Lab에는 방식이 하나 더 있어요. 레이어를 고르고 열면, 그 레이어의 밝기가 패턴 농도가 되는 모드로 열려요. 밝은 곳은 빽빽하게, 어두운 곳은 성기게 찍혀서 영상이나 사진을 패턴으로 바꿀 수 있어요. 아스키 모드에서는 쓸 글자를 직접 적어요.',
        'Shadow Caster의 이름이 Master Shadow로 바뀌었어요. 접힌 서랍 안에 있던 조절 항목을 밖으로 꺼냈고, 그림자에 그라디언트를 넣을 수 있게 했어요.',
        'Cursor Click이 훨씬 커졌어요. macOS 커서 아이콘 열 가지를 쓸 수 있고, 커서가 움직이는 동안 아이콘이 바뀌어요(끌 때는 손 모양처럼요). 클릭 한 번이 아니라 여러 지점을 잇는 경로를 만들 수 있고, 각 지점 위치는 이미 있는 레이어에서 집어 와요. 클릭 리플과 도착 지점의 튕김도 조절해요.',
        'Library의 모션 프리셋이 등장과 퇴장으로 나뉘었어요. 전에는 하나를 고르면 등장과 퇴장이 같이 붙었는데, 이제 따로 고르고 각각 타이밍을 마커로 잡아요. 이동 거리는 적용한 뒤에도 Effect Controls에서 계속 바꿀 수 있어요. 텍스트 프리셋도 같은 방식이에요.',
        'Library 카드에 마우스를 올리면 나오는 미리보기가 실제로 만들어지는 결과와 다르던 문제를 고쳤어요. 곡선만 바뀌고 숫자는 그대로이던 것, 퇴장이 등장 경로를 그대로 되짚던 것, 사라진 뒤에도 잔상이 남던 것도 같이 고쳤어요.',
        '커스텀 툴박스 패널이 3개에서 1개로 줄었어요. 대신 그 패널 안에서 저장해 둔 배치를 드롭다운으로 골라 써요. 저장한 배치는 그대로 남아 있고 고르는 방식만 바뀌어서, 만들어 둔 걸 다시 만들 필요는 없어요.',
        'Fit Precomps가 한 단계 아래 프리컴프에서 멈추고 더 안쪽으로 들어가지 않던 문제를 고쳤어요. 참고로 Trim Layers to Comp는 일부러 현재 컴프만 잘라요. 안쪽까지 자르려면 After Effects의 Alt+[와 Alt+]를 쓰는 편이 나아요.',
        'Toolbox 셀 크기를 숫자로 넣을 때 두 값 말고는 입력이 안 되던 문제, 큰 타일에 이름이 안 보이던 문제를 고쳤어요.',
      ],
      en: [
        'Pattern Lab is in. It builds eight patterns on sliders (dots, hatch, checker, halftone, truchet, concentric, ASCII and grain) and bakes them to vector shapes or PNG. You can add scroll, rotate and flicker motion, and it writes keyframes only, no expressions and no effects, so playback does not get heavy.',
        'Pattern Lab has a second way in. Select a layer before you open it and it opens in the mode where that layer\'s luminance becomes the density of the pattern. Bright areas come out dense and dark areas sparse, so a video or a photo turns into a pattern. In ASCII mode you type the characters it uses yourself.',
        'Shadow Caster is now called Master Shadow. The controls that were folded away in a drawer are out in the open, and the shadow can take a gradient.',
        'Cursor Click grew a lot. Ten macOS cursor icons are available, and the icon changes as the cursor moves (a hand while dragging, for instance). Instead of a single click you can build a path through several points, and each point can take its position from a layer that is already there. The click ripple and the bounce at the arrival point are adjustable too.',
        'Motion presets in the Library are split into in and out. Picking one used to attach both; now you pick them separately and set the timing of each with a marker. The travel distance stays editable in Effect Controls after you apply it. Text presets work the same way.',
        'The preview you see when you hover a Library card did not match what actually got built. Fixed, together with three things underneath it: the curve changing while the numbers did not, the out retracing the path of the in exactly, and a trail left behind after the layer was gone.',
        'Custom Toolbox panels went from three to one. Inside that one you pick a saved layout from a dropdown instead. The layouts you saved are still there and only the way you choose them changed, so there is nothing to build again.',
        'Fit Precomps now goes deeper than one level of precomp; it used to stop there. Trim Layers to Comp still trims only the current comp, on purpose. To trim further in, After Effects’ own Alt+[ and Alt+] are the better route.',
        'Typing a Toolbox cell size as a number took only two values, and large tiles showed no name. Both are fixed.',
      ],
    },
  },
  {
    version: '2.4.0',
    date: '2026-08-31',
    items: {
      ko: [
        '제품 이름이 You Name It으로 바뀌었어요. After Effects 창 메뉴에 뜨는 이름도 같이 바뀌어서, 업데이트한 뒤 예전 이름으로 찾으면 안 보일 수 있어요. 창 메뉴에서 You Name It으로 시작하는 항목을 찾아 주세요. 설치 위치와 저장된 데이터는 그대로고, 라이선스도 다시 넣을 필요 없어요.',
        '패널 전체의 색과 모양을 새로 했어요. 크림색 계열이 파랑 단색 팔레트로 바뀌었고, 버튼은 평소엔 면을 채우지 않다가 누르는 순간에만 반전돼요. 익스프레션 에디터의 구문 색도 같은 팔레트로 맞췄어요.',
        'Toolbox를 직접 배치할 수 있어요. 버튼을 원하는 자리로 끌어다 놓고 크기를 바꾸면 되고, 겹치면 아래 버튼이 밀려나요. 빈 칸은 그대로 여백으로 남아요.',
        'Toolbox 패널을 최대 3개까지 따로 띄워요. 패널마다 다른 배치를 저장하고, 배치를 파일로 내보내거나 가져올 수 있어요.',
        '자주 쓰는 설정을 버튼으로 굳혀 둘 수 있어요. 툴을 실행할 때 넣은 값까지 같이 저장돼서, 다음부터는 한 번만 누르면 같은 설정으로 실행돼요. Library의 그라디언트, 텍스트 프리셋, 이징 커브, 익스프레션, 이펙트도 Toolbox 패널에 담을 수 있어요.',
        '새 툴 3개가 들어왔어요. Auto Marker는 오디오 박자를 읽어 마커를 찍어요. Start Marker는 작업 시작점을 표시해요. Torn Paper는 찢어진 종이 가장자리와 접힌 자국을 만들어요.',
        '툴 41개에 미리보기 그림이 붙었어요. 컴프 화면에 결과가 바로 드러나지 않는 툴도 버튼 위에서 뭘 하는지 확인할 수 있어요.',
        '설치 파일이 3.5MB에서 5.1MB로 늘었어요. 위 미리보기 그림이 들어간 만큼이에요.',
      ],
      en: [
        'The product is now called You Name It. The name in the After Effects Window menu changed with it, so after updating you may not find it under the old name. Look for the entries that start with You Name It. The install location and your saved data are unchanged, and you do not need to enter your license again.',
        'Every panel got a new color and shape. The old cream tones became a single blue palette, and buttons no longer carry a filled face; they invert only at the moment you press them. The syntax colors in the expression editor were brought onto the same palette.',
        'You arrange the Toolbox yourself now. Drag a button where you want it and resize it; when buttons overlap, the one underneath is pushed aside. Empty cells stay as empty space.',
        'Up to three Toolbox panels can be open separately. Each panel holds its own layout, and layouts export and import as files.',
        'A setting you reach for often can be frozen into a button. The values you entered when you ran the tool are saved with it, so one press runs it the same way next time. Gradients, text presets, easing curves, expressions and effects from the Library can go into a Toolbox panel too.',
        'Three new tools are in. Auto Marker reads the beat out of the audio and drops markers. Start Marker marks where the work begins. Torn Paper makes torn paper edges and fold creases.',
        '41 tools got a preview image. Even the tools whose result does not show up in the comp straight away now say what they do on the button itself.',
        'The installer grew from 3.5MB to 5.1MB. That is what the preview images above cost.',
      ],
    },
  },
  {
    version: '2.3.3',
    date: '2026-08-23',
    items: {
      ko: [
        '일주일쯤 지나면 라이선스가 풀려서 키를 다시 넣어야 하던 문제를 고쳤어요. 원인이 세 가지 겹쳐 있었어요. 컴퓨터를 알아보는 값을 재부팅이나 네트워크 상태에 따라 흔들릴 수 있는 정보로 만들었고, 오프라인 확인 중에 잠깐 통신 오류가 나면 유예 없이 바로 잠갔고, 여러 패널이 한꺼번에 켜지면 저장된 라이선스 정보가 서로 덮어쓰다 깨질 수 있었어요. 이제는 운영체제가 보장하는 영구 식별자를 쓰고, 통신이 잠깐 안 될 때는 잠그지 않고 기다려요.',
        '위 수리로 기존에 저장된 라이선스 정보는 새 방식으로 자동으로 옮겨져요. 다만 그사이 컴퓨터 이름을 바꾼 적이 있다면 업데이트 뒤 딱 한 번 키를 다시 넣어야 할 수 있어요. 그다음부터는 풀리지 않아요.',
        'Round Corners에서 네 모서리에 다른 반경을 줘도, Effect Controls의 체크박스를 손으로 켜기 전까지는 모든 모서리가 같은 값으로 보이던 문제를 고쳤어요. 이제 모서리별로 값을 주면 처음부터 다르게 적용돼요.',
        '참고로, 한 모서리 반경을 아주 크게 주면 이웃 모서리가 덜 둥글어 보이는 건 결함이 아니라 의도한 동작이에요. 두 모서리의 라운드가 한 변 위에서 겹치지 않게 비례해서 줄이는 규칙이고, Figma나 웹 CSS와 같은 방식이에요. 슬라이더에 넣은 값은 그대로 남아요.',
        '설치 파일이 14MB에서 3.5MB로 가벼워졌어요. 안 쓰게 된 대용량 리소스를 덜어 냈어요.',
      ],
      en: [
        'Fixed the license coming loose after about a week, which meant entering the key again. Three causes were stacked on top of each other: the value that identifies the computer was built out of information that can shift with a reboot or with the state of the network; a temporary network error during an offline check locked it immediately, with no grace period; and when several panels were open at once the stored license data could overwrite itself and break. It now uses the permanent identifier the operating system guarantees, and when the connection drops for a moment it waits instead of locking.',
        'With that repair, license data that is already stored is carried over to the new scheme automatically. Some of you who renamed your computer along the way may have to enter the key once more after updating. After that it stays put.',
        'In Round Corners, giving the four corners different radii and applying them still showed every corner at the same value until you turned on the checkbox in Effect Controls by hand. Per-corner values now apply as they are from the start.',
        'For reference: when a very large radius on one corner makes the neighboring corner look less round, that is intended behavior, not a defect. It is the rule that scales two roundings down proportionally so they do not overlap on the same edge, the same way Figma and web CSS do it. The value you typed into the slider is kept as it is.',
        'The installer came down from 14MB to 3.5MB. Large resources that were no longer in use were taken out.',
      ],
    },
  },
  {
    version: '2.3.2',
    date: '2026-08-21',
    items: {
      ko: [
        'After Effects 2022, 2023에서 플러그인을 설치해도 패널 목록에 아무것도 안 뜨던 문제를 고쳤어요. 설치 파일에 적힌 실행 환경 버전이 실제로 필요한 것보다 높아서, 그 버전의 After Effects가 플러그인을 아예 못 찾았어요. 안내한 지원 범위(2022 이상)와 어긋나 있던 부분이에요.',
        '이번 수정은 2022, 2023에서 설치가 되게 한 것이고, 그 버전에서 모든 동작을 확인한 건 아니에요. 이상한 점이 있으면 알려 주세요. 바로 손볼게요.',
      ],
      en: [
        'Fixed an empty panel list after installing on After Effects 2022 and 2023. The installer declared a higher runtime version than it actually needs, so those versions of After Effects never found the plugin at all. It was out of line with the support range we state (2022 and newer).',
        'That solves it as far as installing on 2022 and 2023 goes; it is not a full check of how everything behaves on those versions. If something looks off, tell us and we will deal with it right away.',
      ],
    },
  },
  {
    version: '2.3.1',
    date: '2026-08-21',
    items: {
      ko: [
        '패널이 로딩 표시만 계속 돌고 열리지 않던 문제를 고쳤어요. 설치된 폴더 이름 때문에 패널 화면을 그리는 프로세스가 켜지자마자 꺼지고, 다시 켜지기를 반복한 게 원인이었어요. 이번 버전을 설치하면 폴더 이름이 바뀌면서 증상이 사라져요.',
        '설치 프로그램이 정식 경로로 설치를 끝내지 못하던 문제를 고쳤어요. 지금까지 모든 버전이 이랬는데, 설치 프로그램이 자기 방식으로 대신 풀어 넣어서 겉으로는 설치된 것처럼 보였어요. 위의 폴더 이름 문제도 여기서 생겼어요.',
        '예전 폴더는 남아 있지만 더는 쓰이지 않아요. After Effects는 같은 확장을 여러 벌 찾으면 버전이 높은 쪽만 쓰기 때문에, 이번 버전을 설치하면 자동으로 정리된 것과 같아요. 디스크 공간이 아깝다면 예전 폴더를 지워도 돼요. Windows는 %APPDATA%\\Adobe\\CEP\\extensions, macOS는 ~/Library/Application Support/Adobe/CEP/extensions 안에 예전 이름으로 남아 있어요. Program Files 아래에 설치했다면 관리자 권한이 필요해요.',
      ],
      en: [
        'Fixed the panel spinning on its loading indicator and never opening. The name of the installed folder made the process that draws the panel exit the moment it started, and it restarted again every time. Installing this version changes the folder name, and the symptom goes away.',
        'The installer could not finish the install through the official path. Every version up to now was in this state, and because the installer unpacked the files its own way instead, it looked from the outside like the install had worked. The folder name problem above came from this.',
        'The old folder stays where it is but is no longer used. When After Effects finds several copies of the same extension it uses only the one with the higher version, so installing this version leaves you where you would be if it had been cleaned up. If you want the disk space back, you can delete the old folder. It sits under %APPDATA%\\Adobe\\CEP\\extensions on Windows and ~/Library/Application Support/Adobe/CEP/extensions on macOS, under the old name. If yours was installed under Program Files, deleting it needs administrator rights.',
      ],
    },
  },
  {
    version: '2.3.0',
    date: '2026-08-20',
    items: {
      ko: [
        'Round Corners가 Toolbox에 들어왔어요. 셰이프뿐 아니라 텍스트, 솔리드, 푸티지, 프리컴프 레이어에도 걸 수 있고, 네 모서리에 반경을 따로 줄 수 있어요. 적용한 뒤에도 Effect Controls에서 값을 계속 바꿀 수 있어서 다시 걸 필요가 없어요. 레이어 크기를 키우거나 줄여도 모서리 반경은 그대로예요. 지울 때는 Toolbox 버튼을 Alt를 누른 채 클릭하면 돼요.',
        'Proximity 툴 이름이 Effector로 바뀌었어요. 버튼 이름과 설명만 바뀌었고 동작은 같아요. 리그 안에서 만들어지는 널도 이름을 "이펙터 널"로 맞췄어요.',
        '패널이 검은 화면으로만 뜨던 문제에 대응했어요. 어떤 환경에서는 패널이 로딩 상태 그대로 멈추고 아무 메시지도 안 나왔어요. 이제는 그럴 때 화면에 원인을 띄워요. 원인을 없앤 게 아니라 보이게 한 거라서, 계속 문제가 생기면 그 메시지를 알려 주세요.',
        'Toolbox 툴팁이 패널 폭을 넘어가던 문제를 고쳤어요. 패널을 좁게 쓰면 설명 글이 그리드 밖으로 삐져나왔어요.',
        'Program Files 아래에 설치했을 때, 업데이트하면서 예전 버전 파일이 정리되지 않았는데도 아무 표시가 없던 문제를 고쳤어요. 그 위치는 파일을 지우려면 관리자 권한이 필요해요. 이제 실패하면 기록이 남아서 원인을 확인할 수 있어요.',
        '이펙트 프리셋 자동 복구가 일부 사용자에게만 안 되던 문제를 고쳤어요. 파일 줄바꿈 형식이 달라서, 내용이 같은데도 다른 파일로 알아본 게 원인이었어요.',
      ],
      en: [
        'Round Corners is in the Toolbox. It goes on text, solid, footage and precomp layers as well as shapes, and the four corners can each take a different radius. The values stay editable in Effect Controls after you apply it, so there is no need to run it again. The corner radius holds as you scale the layer up or down. To remove it, Alt+click the Toolbox button.',
        'The Proximity tool is now called Effector. Only the button name and its description changed, and it behaves the same. The null the rig creates was renamed to match ("effector null").',
        'Panels that opened as nothing but a black screen now show why. In some environments the panel stopped at the loading state and said nothing at all; now it prints the cause on screen. This makes the cause visible rather than removing it, so if you still see the problem, send us that message.',
        'Fixed Toolbox tooltips running past the width of the panel, which pushed the description text out past the grid when the panel was kept narrow.',
        'When installed under Program Files, an update could leave the old version files uncleaned with nothing said about it. Deleting files in that location needs administrator rights; now a failure leaves a record, so the cause can be checked.',
        'Fixed automatic effect preset repair not applying for some users. A difference in the line-ending format of the files made identical contents read as different files.',
      ],
    },
  },
  {
    version: '2.2.1',
    date: '2026-08-13',
    items: {
      ko: [
        'v2.1.0에서 업데이트한 분들의 설치 폴더에 예전 버전 스크립트 파일 61개가 그대로 남아 있었어요. 설치 과정이 파일을 덮어쓰기만 하고 지우지는 않았기 때문이에요. 동작에는 문제가 없었지만, v2.2.0에서 노린 소스 보호가 그분들에게만 적용되지 않았어요. 이제 새 버전이 처음 실행될 때 알아서 정리해요.',
        '업데이트 알림에 "변경 내용 · 수동 설치" 링크를 늘 보여 줘요. 전에는 설치가 실패했다고 뜰 때만 나와서, 정작 설치가 조용히 실패하면 이 페이지로 올 길이 없었어요.',
      ],
      en: [
        'For anyone who came up from v2.1.0, 61 script files from the old version were still sitting in the install folder. The install only overwrites files, it does not delete them. Nothing behaved badly, but the source protection v2.2.0 was aiming for was not in place for those people alone. The new version now clears them out on its first run.',
        'The update notice always shows the "What\'s new · manual install" link. It used to appear only when an install was reported as failed, which meant that when an install failed quietly there was no way to reach this page.',
      ],
    },
  },
  {
    version: '2.2.0',
    date: '2026-08-12',
    items: {
      ko: [
        'Cursor Click에 조절 항목이 생겼어요. 적용한 뒤에도 Effect Controls에서 누르는 크기, 누름·유지·복원 시간, 튕김, 클릭 횟수와 간격을 바꿀 수 있고, 리플 링에는 지속 시간과 불투명도가 따로 붙어요. 전에는 이 값들이 스크립트 안에 박혀 있어서 클릭 횟수 하나만 바꾸려 해도 툴을 다시 돌려야 했고, 그때마다 손으로 맞춰 둔 위치, 크기, 색이 날아갔어요.',
        'Cursor Click과 Click React의 시작 시각이 타임라인에 마커로 보여요. 모션이 어디서 시작하는지 눈으로 확인하고, 마커를 끌면 모션 전체가 따라와요.',
        'Typewriter로 글자가 찍히는 동안 텍스트 레이어가 좌우로 흔들리던 문제를 고쳤어요. 한글 왼쪽 정렬에서 특히 눈에 띄었고, 가운데 정렬에서는 정렬 자체가 왼쪽으로 무너졌어요.',
        'Toolbox의 키프레임 버튼 6개를 3개로 줄이고, 버튼에 숨어 있던 동작은 우클릭 메뉴로 모았어요. 메뉴 항목마다 옆에 단축키도 같이 보여 줘요.',
        '이징 복사·붙여넣기에서 값의 부호가 뒤집히거나 클립이 어긋나던 문제 3건을 고쳤어요.',
        '인앱 업데이트가 설치에 실패하고도 성공했다고 표시하던 문제를 고쳤어요. 이 수정은 다음 업데이트부터 효과가 있어요. v2.1.0에서 올라오는 경우 이번 한 번은 직접 설치해 주세요.',
      ],
      en: [
        'Cursor Click has controls. After you apply it you can change the press size, the press, hold and release times, the bounce, and the click count and interval in Effect Controls, and the ripple ring carries its own duration and opacity. These values used to be fixed inside the script, so changing the click count alone meant running the tool again. Every time you did, the position, size and color you had set by hand were lost.',
        'Cursor Click and Click React show their start time as a marker on the timeline. You can see where the motion begins, and dragging the marker brings the whole motion with it.',
        'Fixed the text layer in Typewriter shaking left and right while the characters were being typed. It was most visible with left-aligned Korean, and with center alignment the alignment itself collapsed to the left.',
        'The six keyframe buttons in the Toolbox became three, and the actions that were hidden inside the buttons are gathered into a right-click menu. The menu shows the keyboard shortcut next to each entry.',
        'Fixed three problems in easing copy and paste, among them values coming back with the sign flipped and a stored clip not lining up with the property it was pasted onto.',
        'Fixed an in-app update reporting success even when the install had failed. The fix takes effect from the next update onward, so if you are coming from v2.1.0, this one upgrade has to be installed by hand.',
      ],
    },
  },
];
