/* 빨간 띠 = 플러그인 **Brush Stroke 수채** 로 칠한 띠 (오너 2026-12-26 *"브러시 스트로크 수채화 로직대로 다시"*).
   `public/riso/brush-wash.webp` = 플러그인의 수채 코드(`brushRibbon.ribbonWashPolygon` → `brushStroke` 의 wash 획 → 패치한 p5.brush)로 곧은 띠 네 장을 굽고
   (반지름 200 · 스며들기 22/35 · 씨앗 2·6·7·4) 이음매 없이 이은 그림. 젖은 테두리 · 안료 고임 · 번짐이 전부 엔진이 낸 화소다.
   🔴 안료만 얹으면 파란 종이가 비쳐 자주색이 된다(오너 *"하우스 레드 아님"*) — 그래서 옅은 자리는 투명이 아니라 옅은 빨강으로 구웠다.
   여기서는 그 그림을 줄기 길을 따라 휘어 붙인다. 그려진 데까지(`p`)만 보이고, 앞머리도 그림의 테두리로 둥글게 닫힌다.
   가장자리는 툴박스 Edge Boil 처럼 초당 4번 흔들린다(팀 피드백 2026-12-26).
   한계: 캔버스가 판 전체 높이다(최대 600만 화소로 줄인다), 판이 8000px 를 넘게 길어지면 화면 크기 캔버스를 옮겨 그리는 방식으로 바꾼다. */
export const BOIL_FPS = 4;
const STEP = 10;            // 길 토막 길이(px)
const LAP = 24;             // 토막끼리 겹치는 길이(px)
const REACH = 1.15;         // 그림의 세로 반 = 띠 반지름의 1.15배(테두리가 거칠게 튀어나올 자리)
const LOOP = 23.6;          // 그림 한 바퀴 길이 = 띠 반지름의 23.6배
const MAX_PIXELS = 6e6;

const VERT = `#version 300 es
in vec2 pos; in vec4 seg; in vec4 run; in vec4 tan;    // 토막의 두 끝 · 시작까지의 거리, 길이, 첫 토막인가, 끝 토막인가 · 두 끝에서 길의 방향
uniform vec2 size;
out vec2 at; flat out vec4 S; flat out vec4 R; flat out vec4 T;
void main(){ at = pos; S = seg; R = run; T = tan; gl_Position = vec4(pos.x / size.x * 2. - 1., 1. - pos.y / size.y * 2., 0., 1.); }`;

const FRAG = `#version 300 es
precision highp float;
in vec2 at; flat in vec4 S; flat in vec4 R; flat in vec4 T; out vec4 ink;
uniform sampler2D wash; uniform float r, front, seed;
uniform vec4 tip;           // 붓이 지금 있는 자리 xy · 나아가는 방향 xy
float h(vec2 p){ p = fract(p * vec2(.1031, .1030) + seed * .137); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x * 7.13) * 2. - 1.; }
float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
void main(){
  /* 이 토막까지의 실제 거리. 겹친 토막 중 제일 가까운 것이 이긴다(gl_FragDepth) — 급히 꺾여도 접힌 자국이 없다 */
  vec2 t = (S.zw - S.xy) / R.y, e = at - S.xy;
  float v = length(e - t * clamp(dot(e, t), 0., R.y)) * (dot(e, vec2(-t.y, t.x)) < 0. ? -1. : 1.);
  float a0 = dot(e, T.xy), a1 = dot(S.zw - at, T.zw), s = R.x + R.y * clamp(a0 / max(a0 + a1, .001), 0., 1.), past = 0.;   // 두 끝의 수직선 사이를 나눠 잰다 — 꺾인 바깥쪽도 결이 이어진다
  if (R.z > 0. && a0 < 0.) { s = past = a0; v = dot(e, vec2(-T.y, T.x)); }
  if (R.w > 0. && a1 < 0.) s = R.x + R.y - a1;
  if (s > front) { e = at - tip.xy; past = dot(e, tip.zw); v = dot(e, vec2(-tip.w, tip.z)); s = front + past; }   // 앞머리 = 붓 자리의 원
  float wide = abs(v) / r, d = length(vec2(v, past)) / r;              // d: 0 = 가운데 줄 · 1 = 가장자리
  float rough = (n(at / 60.) * 3. + n(at / 19.) * 1.6 + n(at / 6.) * .9) / r;
  wide += rough * smoothstep(.55, .95, wide);
  d += rough * smoothstep(.55, .95, d);
  if (d > ${REACH.toFixed(2)}) discard;
  float u = s / (r * ${LOOP.toFixed(1)}), side = smoothstep(-.1, .1, v / r), k = ${(1 / (REACH * 2)).toFixed(4)};
  vec4 c = mix(texture(wash, vec2(u, .5 - wide * k)), texture(wash, vec2(u, .5 + wide * k)), side);
  float a = mix(texture(wash, vec2(u, .5 - d * k)).a, texture(wash, vec2(u, .5 + d * k)).a, side);
  if (a < .01) discard;
  vec3 rgb = c.rgb / max(c.a, .01);
  rgb = mix(rgb, vec3(.667, 0., .07), smoothstep(0., .12, d - wide) * smoothstep(.9, 1., d) * .6);   // 둥근 끝에도 젖은 테두리
  ink = vec4(rgb * a, a);
  gl_FragDepth = d / ${REACH.toFixed(2)};
}`;

/* 길을 `STEP` 마다 끊고, 토막마다 띠 폭의 네모를 하나씩 놓는다. 네모는 앞뒤로 `LAP` 만큼 겹쳐 꺾인 바깥쪽 틈을 메운다 */
function mesh(d: string, r: number) {
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('d', d);
  const len = path.getTotalLength(), n = Math.max(2, Math.round(len / STEP)), reach = r * REACH;
  const pts = Array.from({ length: n + 1 }, (_, i) => path.getPointAtLength((len * i) / n));
  const rows = pts.map((p, i) => {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n, i + 1)], l = Math.hypot(b.x - a.x, b.y - a.y) || 1;
    return { x: p.x, y: p.y, tx: (b.x - a.x) / l, ty: (b.y - a.y) / l, s: 0 };
  });
  const vert: number[] = [], idx: number[] = [];
  for (let i = 0; i < n; i++) {
    const a = rows[i], b = rows[i + 1], l = Math.hypot(b.x - a.x, b.y - a.y) || 1, tx = (b.x - a.x) / l, ty = (b.y - a.y) / l;
    b.s = a.s + l;
    const back = i ? LAP : reach, fore = i < n - 1 ? LAP : reach;
    for (const [e, v] of [[-back, -reach], [-back, reach], [l + fore, -reach], [l + fore, reach]])
      vert.push(a.x + tx * e - ty * v, a.y + ty * e + tx * v, a.x, a.y, b.x, b.y, a.s, l, i ? 0 : 1, i < n - 1 ? 0 : 1, a.tx, a.ty, b.tx, b.ty);
    idx.push(...[0, 1, 2, 1, 3, 2].map((k) => i * 4 + k));
  }
  return { vert: new Float32Array(vert), idx: new Uint16Array(idx), rows };
}

/** WebGL2 가 없으면 `null` — 띠는 장식이라 그때는 그냥 비운다 */
export function washBand(canvas: HTMLCanvasElement, img: HTMLImageElement) {
  const gl = canvas.getContext('webgl2', { depth: true, antialias: false });
  if (!gl) return null;
  const prog = gl.createProgram()!;
  for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
    const sh = gl.createShader(type)!;
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    gl.attachShader(prog, sh);
  }
  gl.linkProgram(prog);
  gl.useProgram(prog);
  gl.enable(gl.DEPTH_TEST);
  const at = (name: string) => gl.getUniformLocation(prog, name);
  const U = { size: at('size'), r: at('r'), front: at('front'), seed: at('seed'), tip: at('tip') };
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
  for (const [name, n, from] of [['pos', 2, 0], ['seg', 4, 2], ['run', 4, 6], ['tan', 4, 10]] as const) {
    const a = gl.getAttribLocation(prog, name);
    gl.enableVertexAttribArray(a);
    gl.vertexAttribPointer(a, n, gl.FLOAT, false, 56, from * 4);
  }
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  let count = 0, rows: ReturnType<typeof mesh>['rows'] = [];
  return {
    shape(d: string, w: number, h: number, sw: number) {
      const r = sw / 2, k = Math.min(devicePixelRatio, 2, Math.sqrt(MAX_PIXELS / (w * h)), gl.getParameter(gl.MAX_RENDERBUFFER_SIZE) / h);
      canvas.width = Math.round(w * k);
      canvas.height = Math.round(h * k);
      gl.viewport(0, 0, canvas.width, canvas.height);
      const m = mesh(d, r);
      rows = m.rows;
      count = m.idx.length;
      gl.bufferData(gl.ARRAY_BUFFER, m.vert, gl.STATIC_DRAW);
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, m.idx, gl.STATIC_DRAW);
      gl.uniform2f(U.size, w, h);
      gl.uniform1f(U.r, r);
    },
    draw(seed: number, p: number) {
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      if (p <= 0) return;
      const t = rows[Math.round((rows.length - 1) * p)];
      gl.uniform1f(U.front, t.s);
      gl.uniform4f(U.tip, t.x, t.y, t.tx, t.ty);
      gl.uniform1f(U.seed, seed % 6);
      gl.drawElements(gl.TRIANGLES, count, gl.UNSIGNED_SHORT, 0);
    },
  };
}
