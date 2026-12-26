/* 🔴 **생성물이다. 손으로 고치지 마라.**
   고칠 곳은 `tools/build-docs-data.mjs` 이고, 고친 뒤에는  npm run build:docs  를 돌려라.
   내용의 정본은 플러그인 repo 의 **출고 태그 v2.13.0** 다 — 툴은 `src/data/builtinScripts.ts`,
   설명은 `src/i18n/{ko,en}.ts`, 패널은 `CSXS/manifest.xml`, 이펙트는 `seed-presets/effects/`.
   (워킹트리가 아니다 — 사이트가 파는 건 구매자가 받는 zxp 다.)
   여기 숫자를 손으로 올리면 그 순간 사이트가 없는 걸 광고하기 시작한다(전례 둘 — 생성기 머리말).

   🔴 릴리스 노트는 여기 없다 — `lib/releases.ts` 가 정본이고 페이지가 직접 읽는다. */

/** 이 파일을 찍은 플러그인 태그. `lib/product.ts` VERSION 과 같아야 한다. */
export const DOCS_TAG = "v2.13.0";

export type DocsCat = "motion" | "layer" | "comp" | "shape" | "stylize" | "export";
export type DocsPreview = 'sheet' | 'none';

/** 툴 한 장. `ko`/`en` 은 패널 툴팁에서 뽑은 한 줄이며 `<b>` 를 품을 수 있다. */
export type DocsTool = {
  /** 플러그인 id — 카드 앵커(`#tool-<id>`)도 이 값이다. */
  id: string;
  /** 표시 이름 — 로케일 무관 영문. 패널 버튼에 뜨는 문자열과 같다. */
  name: string;
  cat: DocsCat;
  /** sheet = 16프레임 프리뷰 시트 · none = 빈 판 */
  preview: DocsPreview;
  ko: string;
  en: string;
};

/** AE 창 메뉴 ▸ Extensions 에 뜨는 패널. `name` 은 메뉴 라벨 그대로다(로케일 무관). */
export type DocsPanel = { key: string; name: string };

export const DOCS_CATS: readonly DocsCat[] = ["motion", "layer", "comp", "shape", "stylize", "export"];

export const DOCS_TOOLS: readonly DocsTool[] = [
  { id: "resetKeys", name: "Reset Keys", cat: "motion", preview: "sheet", ko: "트랜스폼 키프레임 전체 삭제", en: "Delete all transform keyframes" },
  { id: "loopInOut", name: "Loop In/Out", cat: "motion", preview: "sheet", ko: "루프 익스프레션 적용", en: "Apply loop expression" },
  { id: "overshoot", name: "Overshoot", cat: "motion", preview: "sheet", ko: "탄성 반동 익스프레션 추가", en: "Add springy overshoot expression" },
  { id: "sequenceLayers", name: "Sequence Layers", cat: "motion", preview: "sheet", ko: "레이어 순차 배치", en: "Arrange layers sequentially" },
  { id: "clickReact", name: "Click React", cat: "motion", preview: "sheet", ko: "눌렸다가 스프링처럼 돌아오는 클릭 반응", en: "Click reaction that presses the layer in and springs it back" },
  { id: "carouselRig", name: "Carousel", cat: "motion", preview: "sheet", ko: "선택 레이어로 만드는 캐러셀", en: "Turn the selected layers into a carousel" },
  { id: "effectorRig", name: "Effector", cat: "motion", preview: "sheet", ko: "스케일·불투명도·위치 등이 이펙터 널과의 거리에 반응", en: "Layers that scale, fade and move with distance from an effector null" },
  { id: "cursorClick", name: "Cursor Click", cat: "motion", preview: "sheet", ko: "셰이프로 그린 macOS 커서와 클릭·이동 모션", en: "macOS cursor built from shapes, with click and move motion" },
  { id: "autoMarker", name: "Auto Marker", cat: "motion", preview: "sheet", ko: "선택 레이어 오디오의 타격이나 박에 마커 생성", en: "Markers from the selected layer's audio, on hits or beats" },
  { id: "startMarker", name: "Start Marker", cat: "motion", preview: "sheet", ko: "레이어 마커에서 재생이 시작되는 프리컴프", en: "Precomp that starts playing at a marker on its layer" },
  { id: "resizeToComp", name: "Fit Layer to Comp", cat: "layer", preview: "sheet", ko: "Fit·Fill·Stretch 로 레이어를 컴프 크기에 맞춤", en: "Fit, fill or stretch the layer to the comp size" },
  { id: "anchorPoint", name: "Anchor Point", cat: "layer", preview: "sheet", ko: "앵커 포인트 9점 그리드 이동", en: "Snap the anchor point to a 3×3 grid on the layer" },
  { id: "textExploder", name: "Text Exploder", cat: "layer", preview: "sheet", ko: "텍스트를 글자·단어·줄·자소 레이어로 분리", en: "Split text into layers by character, word, line or jamo" },
  { id: "duplicateWithPrecomps", name: "Duplicate with Precomps", cat: "layer", preview: "sheet", ko: "하위 프리컴프까지 통째 독립 복제", en: "Duplicate comp including all nested precomps" },
  { id: "faceTrack", name: "Face Track", cat: "layer", preview: "sheet", ko: "얼굴을 따라가는 트래킹 널, 원하면 모자이크·블러 가림", en: "Nulls that track faces, with optional mosaic or blur cover" },
  { id: "depthPass", name: "Depth Pass", cat: "layer", preview: "sheet", ko: "뎁스 맵으로 만드는 피사계 심도 블러·시차·워시 트랜지션", en: "Depth map that drives depth of field blur, parallax or a wash transition" },
  { id: "randomFill", name: "Multi Fill", cat: "layer", preview: "sheet", ko: "선택 레이어에 무작위 또는 순서대로 입히는 팔레트 색", en: "Palette colors on the selected layers, random or in order" },
  { id: "addNull", name: "Parent to Null", cat: "layer", preview: "sheet", ko: "선택 레이어의 부모가 되는 새 널", en: "Parent the selected layers to a new null" },
  { id: "distributeValues", name: "Distribute Values", cat: "layer", preview: "sheet", ko: "선택 레이어에 값을 간격·범위·수식으로 분배", en: "Spread values across the selected layers by step, range or formula" },
  { id: "autoCrop", name: "Auto Crop", cat: "comp", preview: "sheet", ko: "콘텐츠 크기에 맞게 컴프 크롭", en: "Crop comp to content" },
  { id: "fitChildComps", name: "Fit Precomps", cat: "comp", preview: "sheet", ko: "프리컴프 길이를 현재 컴프에 맞춤", en: "Match precomp durations to this comp" },
  { id: "fitCompToLayers", name: "Fit Comp to Layers", cat: "comp", preview: "sheet", ko: "컴프 길이를 가장 늦게 끝나는 레이어에 맞춤", en: "Fit comp duration to the layer that ends last" },
  { id: "trimLayersToComp", name: "Trim Layers to Comp", cat: "comp", preview: "sheet", ko: "레이어 In/Out 을 컴프 길이로 자름", en: "Trim layer in/out to comp duration" },
  { id: "unprecomp", name: "Unprecomp", cat: "comp", preview: "sheet", ko: "프리컴프 해제", en: "Unpack a precomp" },
  { id: "organizeProject", name: "Organize Project", cat: "comp", preview: "sheet", ko: "프로젝트 패널을 내 폴더 템플릿대로 정리", en: "Sort the Project panel into your folder template" },
  { id: "writeOn", name: "Write On", cat: "shape", preview: "sheet", ko: "셰이프는 획 순서로, 텍스트는 읽는 순서로 써지는 애니메이션", en: "Draw shapes in stroke order and write text in reading order" },
  { id: "pointsToNulls", name: "Points to Nulls", cat: "shape", preview: "sheet", ko: "패스 포인트마다 널 컨트롤러 생성", en: "Null controller on each path point" },
  { id: "shapesFromVector", name: "Shapes from Vector", cat: "shape", preview: "sheet", ko: "벡터 레이어를 그룹별 셰이프 레이어로 변환", en: "Convert a vector layer to shape layers, one per group" },
  { id: "bentoGrid", name: "Bento Grid", cat: "shape", preview: "sheet", ko: "빈칸 또는 선택 레이어로 만드는 벤토 격자", en: "Bento grid layout, empty or built from the selected layers" },
  { id: "roundCorners", name: "Round Corners", cat: "shape", preview: "sheet", ko: "모서리마다 따로 둥글게, 스케일이 바뀌어도 반경 유지", en: "Round each corner on its own, keeping the radius as the layer scales" },
  { id: "patternLab", name: "Pattern Lab", cat: "shape", preview: "sheet", ko: "새 레이어나 선택 레이어에 입히는 배경 패턴", en: "Background patterns on a new layer or the selected layer" },
  { id: "vertexGrid", name: "Vertex Grid", cat: "shape", preview: "sheet", ko: "레이어 꼭짓점에서 컴프 끝까지 뻗는 그리드 선", en: "Grid lines running from the layer's vertices to the comp edges" },
  { id: "brushStroke", name: "Brush Stroke", cat: "shape", preview: "sheet", ko: "셰이프 경로를 따라가는 목탄·연필 붓 선과 수채·해칭", en: "Charcoal or pencil lines, watercolor or hatching along a shape's path" },
  { id: "shadowCaster", name: "Master Shadow", cat: "stylize", preview: "sheet", ko: "겹겹이 쌓는 그림자, 광원 널 하나로 방향 조절", en: "Stacked shadows aimed by one light null" },
  { id: "rgbSplit", name: "RGB Split", cat: "stylize", preview: "sheet", ko: "R·G·B 채널을 레이어 3개로 나누는 글리치", en: "Split into R, G and B layers for a glitch look" },
  { id: "edgeBoil", name: "Edge Boil", cat: "stylize", preview: "sheet", ko: "손그림처럼 떨리는 레이어 가장자리", en: "Edges that boil like frames drawn by hand" },
  { id: "typewriterCursor", name: "Typewriter (Cursor)", cat: "stylize", preview: "sheet", ko: "선택 텍스트에 자소 단위 타이핑과 깜빡이는 커서", en: "Typing with a blinking cursor, Hangul built up jamo by jamo" },
  { id: "blobTrack", name: "Blob Track", cat: "stylize", preview: "sheet", ko: "밝거나 움직이는 곳을 따라다니는 박스·마커·연결선·라벨", en: "Boxes, markers, links and labels that follow bright or moving areas" },
  { id: "createProxy", name: "Create Proxy", cat: "export", preview: "sheet", ko: "프록시 렌더용으로 컴프를 렌더 큐에 추가", en: "Add the comp to the Render Queue for a proxy render" },
  { id: "gifConverter", name: "GIF Converter", cat: "export", preview: "sheet", ko: "컴프를 GIF 로 변환", en: "Convert comp to GIF" },
  { id: "captureComp", name: "Capture Frame", cat: "export", preview: "sheet", ko: "현재 프레임 PNG 캡처", en: "Capture current frame as PNG" },
];

export const DOCS_PANELS: readonly DocsPanel[] = [
  { key: "toolbox", name: "Toolbox" },
  { key: "chat", name: "Chat" },
  { key: "library", name: "Library" },
  { key: "curves", name: "Curves" },
  { key: "expressions", name: "Expressions" },
  { key: "custom-1", name: "Custom 1" },
  { key: "support", name: "Support" },
];

/** 출고 이펙트 슬러그. 표기(이름·설명)는 `lib/copy/docs.ts` 의 `docs.fx.*` 에 있다. */
export const DOCS_FX: readonly string[] = [
  "chromatic-aberration",
  "crt-screen",
  "confetti-vector",
];
