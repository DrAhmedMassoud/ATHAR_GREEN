/* أثر أخضر — قصة السكرول على الصفحة الرئيسية: كرة أرضية من نقاط تقترب من مصر وتتبدّل مع فصول المنصة.
   المصدر: tools/story/story.js → يُبنى إلى assets/story/story.js بـ esbuild (انظر tools/story/README.txt).
   المكتبات (كلها مجانية): three.js (MIT) · GSAP + ScrollTrigger ("no charge" license) · Lenis (MIT) · بيانات Natural Earth (ملكية عامة). */
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, SphereGeometry, ShaderMaterial, BufferGeometry, Float32BufferAttribute, Points,
  Vector3, MathUtils, CatmullRomCurve3, TubeGeometry, RingGeometry, AdditiveBlending, BackSide, FrontSide, Color, Quaternion, MeshBasicMaterial,
  CircleGeometry, LineLoop, LineBasicMaterial, DoubleSide,
} from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { BASE, BASE_N, EGY, EGY_N, BORDER } from './land.js';

(function () {
  'use strict';
  const story = document.getElementById('story'); if (!story) return;
  const stage = story.querySelector('.story-stage'), canvas = story.querySelector('.story-canvas');
  const panels = [...story.querySelectorAll('.story-panel')], labels = [...story.querySelectorAll('.story-label')];
  const dots = [...story.querySelectorAll('.story-index button')], marquee = story.querySelector('.story-marquee span');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const staticMode = () => { story.classList.add('story--static'); };
  const noGL = () => { story.classList.add('story--static', 'story--nogl'); };

  if (reduce) return staticMode();
  let renderer;
  try { renderer = new WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance', alpha: false }); } catch (e) { return noGL(); }
  if (!renderer.getContext()) return noGL();
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); noGL(); });

  /* ───── أدوات ───── */
  const rad = d => d * Math.PI / 180;
  const ll = (lat, lon, r = 1) => new Vector3(r * Math.cos(rad(lat)) * Math.sin(rad(lon)), r * Math.sin(rad(lat)), r * Math.cos(rad(lat)) * Math.cos(rad(lon)));
  const decode = (b64, n) => { const bin = atob(b64), u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); const a = new Int16Array(u.buffer); return { a, n }; };
  const C = h => new Color(h);
  const wrapPI = a => { a = (a + Math.PI) % (Math.PI * 2); if (a < 0) a += Math.PI * 2; return a - Math.PI; };
  const rng = (seed => () => { seed |= 0; seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; })(777);

  /* ───── مشهد وكاميرا ───── */
  const scene = new Scene(); scene.background = C('#031f1b');
  const FOV = 34, camera = new PerspectiveCamera(FOV, 1, 0.05, 200); camera.position.set(0, 0, 6);
  const globe = new Group(); scene.add(globe);
  const U = { time: { value: 0 }, scale: { value: 800 } };

  /* المحيط + شبكة خطوط الطول والعرض */
  const ocean = new Mesh(new SphereGeometry(1, 96, 64), new ShaderMaterial({
    uniforms: { uTime: U.time, uAmber: { value: 0 } },
    vertexShader: 'varying vec3 vP; varying vec3 vN; varying vec3 vV; void main(){ vP = position; vec4 mv = modelViewMatrix*vec4(position,1.0); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }',
    fragmentShader: `varying vec3 vP; varying vec3 vN; varying vec3 vV; uniform float uAmber;
      float gl(float v){ float f = abs(fract(v-0.5)-0.5); return 1.0 - smoothstep(0.0, 1.4*fwidth(v), f); }
      void main(){
        vec3 n = normalize(vN); float lit = dot(n, normalize(vec3(-0.5,0.55,0.75)))*0.5+0.5;
        vec3 col = mix(vec3(0.006,0.075,0.075), vec3(0.018,0.20,0.18), lit);
        float lat = asin(clamp(vP.y,-1.0,1.0)), lon = atan(vP.x, vP.z);
        float g = max(gl(lat/0.2618), gl(lon/0.2618)); col += vec3(0.35,1.0,0.8) * g * 0.07;
        float fr = pow(1.0 - clamp(dot(n, normalize(vV)),0.0,1.0), 2.6); col += mix(vec3(0.10,0.9,0.7), vec3(1.0,0.6,0.2), uAmber) * fr * 0.30;
        gl_FragColor = vec4(col, 1.0);
      }`,
  }));
  globe.add(ocean);
  const atmo = new Mesh(new SphereGeometry(1.17, 64, 48), new ShaderMaterial({
    transparent: true, side: BackSide, blending: AdditiveBlending, depthWrite: false, uniforms: { uAmber: ocean.material.uniforms.uAmber },
    vertexShader: 'varying vec3 vN; void main(){ vN = normalize(normalMatrix*normal); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
    fragmentShader: 'varying vec3 vN; uniform float uAmber; void main(){ float i = pow(max(0.0, 0.68 - dot(vN, vec3(0.0,0.0,1.0))), 3.2); gl_FragColor = vec4(mix(vec3(0.16,0.95,0.72), vec3(1.0,0.62,0.22), uAmber) * i * 0.55, i * 0.55); }',
  }));
  scene.add(atmo); /* الغلاف الجوي خارج مجموعة الدوران لأنه متماثل ويتبع موضع الكرة فقط */

  /* نقاط اليابسة */
  const dotMat = (size, ca, cb, egypt) => new ShaderMaterial({
    transparent: true, depthWrite: false, blending: AdditiveBlending,
    uniforms: { uTime: U.time, uScale: U.scale, uSize: { value: size }, uColorA: { value: C(ca) }, uColorB: { value: C(cb) }, uAmber: ocean.material.uniforms.uAmber,
      uReveal: { value: 9 }, uCenter: { value: ll(30.04, 31.24).normalize() }, uBoost: { value: 1 }, uEgypt: { value: egypt ? 1 : 0 }, uAlphaK: { value: egypt ? 0.8 : 1 } },
    vertexShader: `attribute float aSeed; uniform float uTime, uScale, uSize, uReveal, uBoost; uniform vec3 uCenter; varying float vA; varying float vS;
      void main(){
        vec4 mv = modelViewMatrix*vec4(position,1.0);
        vec3 nrm = normalize(mat3(modelViewMatrix)*normalize(position)); float face = dot(nrm, normalize(-mv.xyz));
        float d = acos(clamp(dot(normalize(position), uCenter), -1.0, 1.0));
        float rev = uReveal > 5.0 ? 1.0 : 1.0 - smoothstep(uReveal*0.30 - 0.06, uReveal*0.30, d);
        float tw = 0.75 + 0.25*sin(uTime*1.4 + aSeed*60.0);
        gl_PointSize = max(1.1, uSize*(0.7 + 0.7*aSeed)*tw*rev*uBoost*uScale / -mv.z);
        vA = rev * mix(0.07, 1.0, smoothstep(-0.05, 0.38, face)); vS = aSeed;
        gl_Position = projectionMatrix*mv;
      }`,
    fragmentShader: `uniform vec3 uColorA, uColorB; uniform float uAmber, uEgypt, uAlphaK; varying float vA; varying float vS;
      void main(){
        float d = length(gl_PointCoord-0.5); float a = smoothstep(0.5, 0.12, d)*vA*uAlphaK; if (a < 0.01) discard;
        vec3 col = mix(uColorA, uColorB, vS); col = mix(col, vec3(1.0,0.62,0.22), uAmber*(0.35+0.65*fract(vS*9.0)));
        gl_FragColor = vec4(col, a);
      }`,
  });
  const mkPoints = (data, r, mat) => {
    const pos = new Float32Array(data.n * 3), seed = new Float32Array(data.n);
    for (let i = 0; i < data.n; i++) { const v = ll(data.a[i * 2] / 100, data.a[i * 2 + 1] / 100, r); pos.set([v.x, v.y, v.z], i * 3); seed[i] = rng(); }
    const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(pos, 3)); g.setAttribute('aSeed', new Float32BufferAttribute(seed, 1));
    const p = new Points(g, mat); p.frustumCulled = false; return p;
  };
  const baseMat = dotMat(0.011, '#2fb892', '#9ff3d0', false), egyMat = dotMat(0.0019, '#74d94c', '#d2f86a', true);
  const basePts = mkPoints(decode(BASE, BASE_N), 1.002, baseMat), egyPts = mkPoints(decode(EGY, EGY_N), 1.003, egyMat);
  globe.add(basePts, egyPts);

  /* أنابيب متوهجة (النيل، حدود مصر، أقواس البيانات) */
  const tubeMat = (color, pulse, off) => new ShaderMaterial({
    transparent: true, depthWrite: false, blending: AdditiveBlending, side: DoubleSide,
    uniforms: { uTime: U.time, uProg: { value: 0 }, uAlpha: { value: 1 }, uColor: { value: C(color) }, uPulse: { value: pulse ? 1 : 0 }, uOff: { value: off || 0 } },
    vertexShader: 'varying float vU; void main(){ vU = uv.x; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
    fragmentShader: `varying float vU; uniform float uTime, uProg, uAlpha, uPulse, uOff; uniform vec3 uColor;
      void main(){ float vis = step(vU, uProg); float head = smoothstep(uProg-0.10, uProg, vU);
        float pk = uPulse * smoothstep(0.07, 0.0, abs(fract(uTime*0.2 + uOff) - vU));
        float a = vis * (0.50 + 0.5*head + pk*1.4) * uAlpha; gl_FragColor = vec4(uColor * (1.0 + pk), a); }`,
  });
  const tube = (pts, r, mat, closed, seg) => { const m = new Mesh(new TubeGeometry(new CatmullRomCurve3(pts, closed, 'catmullrom', 0.5), seg || 220, r, 5, closed), mat); m.frustumCulled = false; globe.add(m); return m; };
  const border = tube(BORDER.map(([lo, la]) => ll(la, lo, 1.006)), 0.0016, tubeMat('#d8f477'), true, 260); border.material.uniforms.uProg.value = 1; border.material.uniforms.uAlpha.value = 0;
  const NILE = [[24.09, 32.90], [24.98, 32.87], [25.70, 32.64], [26.16, 32.72], [27.18, 31.19], [28.09, 30.75], [29.07, 31.10], [30.04, 31.24]];
  const WEST = [[30.04, 31.24], [30.8, 30.9], [31.40, 30.42]], EAST = [[30.04, 31.24], [30.8, 31.6], [31.42, 31.81]];
  const nileM = tubeMat('#d8f477'), westM = tubeMat('#d8f477'), eastM = tubeMat('#d8f477');
  tube(NILE.map(([la, lo]) => ll(la, lo, 1.008)), 0.0026, nileM, false, 160); tube(WEST.map(([la, lo]) => ll(la, lo, 1.008)), 0.0019, westM, false, 40); tube(EAST.map(([la, lo]) => ll(la, lo, 1.008)), 0.0019, eastM, false, 40);

  /* مدن مصر (علامات نابضة) */
  const CITIES = [['cairo', 30.04, 31.24], ['alex', 31.20, 29.92], ['aswan', 24.09, 32.90], ['luxor', 25.70, 32.64], ['suez', 29.97, 32.55], ['hurghada', 27.26, 33.81]];
  const markers = [];
  CITIES.forEach(([id, la, lo]) => {
    const v = ll(la, lo, 1.010), g = new Group(); g.position.copy(v); g.quaternion.setFromUnitVectors(new Vector3(0, 0, 1), v.clone().normalize());
    const core = new Mesh(new CircleGeometry(0.0075, 20), new MeshBasicMaterial({ color: C('#e4ff7a'), transparent: true, depthWrite: false, blending: AdditiveBlending }));
    const ring = new Mesh(new RingGeometry(0.0085, 0.0105, 40), new MeshBasicMaterial({ color: C('#bfffe9'), transparent: true, depthWrite: false, blending: AdditiveBlending }));
    g.add(core, ring); globe.add(g); markers.push({ g, core, ring, ph: rng() * 6 });
  });
  /* دوائر تتوسّع حول القاهرة */
  const cairoN = ll(30.04, 31.24).normalize(), pulses = [];
  for (let i = 0; i < 3; i++) { const m = new Mesh(new RingGeometry(0.97, 1, 80), new MeshBasicMaterial({ color: C('#d8f477'), transparent: true, depthWrite: false, blending: AdditiveBlending, side: DoubleSide }));
    m.position.copy(cairoN).multiplyScalar(1.004); m.quaternion.setFromUnitVectors(new Vector3(0, 0, 1), cairoN); globe.add(m); pulses.push(m); }

  /* أقواس: مراجع دولية تصل إلى القاهرة */
  const FAR = [['geneva', 46.2, 6.15], ['london', 51.5, -0.12], ['newyork', 40.7, -74.0], ['beijing', 39.9, 116.4], ['nairobi', -1.29, 36.8], ['dubai', 25.2, 55.3]];
  const arcs = [];
  FAR.forEach(([id, la, lo], k) => {
    const a = ll(30.04, 31.24).normalize(), b = ll(la, lo).normalize(), w = Math.acos(MathUtils.clamp(a.dot(b), -1, 1)), pts = [];
    for (let i = 0; i <= 48; i++) { const t = i / 48, p = a.clone().multiplyScalar(Math.sin((1 - t) * w)).add(b.clone().multiplyScalar(Math.sin(t * w))).divideScalar(Math.sin(w)); pts.push(p.multiplyScalar(1.004 + 0.13 * Math.sin(Math.PI * t) * (0.35 + w / Math.PI))); }
    const mat = tubeMat(k === 0 ? '#ffffff' : '#7dffd0', true, k * 0.17); mat.uniforms.uAlpha.value = 0.9; arcs.push({ mesh: tube(pts, 0.0017, mat, false, 90), mat });
  });

  /* أقمار رصد تدور */
  const orbits = [];
  [[1.34, 62, 0.35], [1.52, -38, -0.22]].forEach(([r, inc, spd], i) => {
    const holder = new Group(); holder.rotation.x = rad(inc); holder.rotation.z = i * 0.9; scene.add(holder);
    const ring = new LineLoop(new BufferGeometry().setFromPoints(Array.from({ length: 128 }, (_, k) => new Vector3(Math.cos(k / 128 * 6.2832) * r, 0, Math.sin(k / 128 * 6.2832) * r))), new LineBasicMaterial({ color: C('#8dffd2'), transparent: true, opacity: 0.12 }));
    const sat = new Mesh(new CircleGeometry(0.014, 16), new MeshBasicMaterial({ color: C('#e4ff7a'), blending: AdditiveBlending, transparent: true, depthWrite: false, side: DoubleSide })); holder.add(ring, sat); orbits.push({ holder, sat, r, spd, a: i * 2 });
  });

  /* نجوم بعيدة */
  const stars = (() => { const n = 700, p = new Float32Array(n * 3), s = new Float32Array(n);
    for (let i = 0; i < n; i++) { const v = new Vector3(rng() - 0.5, rng() - 0.5, rng() - 0.5).normalize().multiplyScalar(30 + rng() * 40); p.set([v.x, v.y, v.z], i * 3); s[i] = rng(); }
    const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(p, 3)); g.setAttribute('aSeed', new Float32BufferAttribute(s, 1));
    const m = new Points(g, new ShaderMaterial({ transparent: true, depthWrite: false, blending: AdditiveBlending, uniforms: { uTime: U.time, uScale: U.scale },
      vertexShader: 'attribute float aSeed; uniform float uTime, uScale; varying float vA; void main(){ vec4 mv = modelViewMatrix*vec4(position,1.0); gl_PointSize = max(1.0, (0.06+0.1*aSeed)*uScale/-mv.z*(0.7+0.3*sin(uTime*0.8+aSeed*50.0))); vA = 0.25+0.5*aSeed; gl_Position = projectionMatrix*mv; }',
      fragmentShader: 'varying float vA; void main(){ float d = length(gl_PointCoord-0.5); gl_FragColor = vec4(0.75,1.0,0.9, smoothstep(0.5,0.1,d)*vA); }' }));
    m.frustumCulled = false; scene.add(m); return m; })();

  /* ───── الحالة التي يحرّكها GSAP ───── */
  const S = { lon: 8, lat: 20, dist: 5.0, gx: -0.27, gy: 0, spin: 1, spinMix: 1, nile: 0, reveal: 9, border: 0, markers: 0, labA: 0, labB: 0, arcs: 0, rings: 0, amber: 0 };
  let spinAcc = 0, W = 1, Hh = 1, mobile = false, rtl = true, hq = true;
  const ptr = { x: 0, y: 0, tx: 0, ty: 0 };
  const drag = { lon: 0, lat: 0, vx: 0, vy: 0, active: false, id: -1, x: 0, y: 0, t: 0 };
  stage.addEventListener('pointermove', e => { const r = stage.getBoundingClientRect(); ptr.tx = ((e.clientX - r.left) / r.width - 0.5) * 2; ptr.ty = ((e.clientY - r.top) / r.height - 0.5) * 2; }, { passive: true });

  /* سحب الكرة بالماوس أو اللمس: على اللمس يدور أفقيًا فقط (الحركة الرأسية تبقى للتمرير) ثم تعود الكرة تدريجيًا لوضع الفصل */
  const ignore = '.story-panel, a, button, .story-index, .story-skip';
  stage.addEventListener('pointerdown', e => {
    if (e.button > 0 || (e.target.closest && e.target.closest(ignore))) return;
    drag.active = true; drag.id = e.pointerId; drag.x = e.clientX; drag.y = e.clientY; drag.t = performance.now(); drag.vx = drag.vy = 0; drag.touch = e.pointerType === 'touch';
    try { stage.setPointerCapture(e.pointerId); } catch (_) { } stage.classList.add('is-dragging');
  });
  stage.addEventListener('pointermove', e => {
    if (!drag.active || e.pointerId !== drag.id) return;
    const now = performance.now(), dts = Math.max(0.008, (now - drag.t) / 1000), k = 0.11 + 0.05 * S.dist, dx = e.clientX - drag.x, dy = drag.touch ? 0 : e.clientY - drag.y;
    drag.lon -= dx * k; drag.lat += dy * k; drag.vx = MathUtils.lerp(drag.vx, -dx * k / dts, 0.4); drag.vy = MathUtils.lerp(drag.vy, dy * k / dts, 0.4);
    drag.x = e.clientX; drag.y = e.clientY; drag.t = now;
  });
  const endDrag = e => { if (!drag.active || (e && e.pointerId !== drag.id)) return; drag.active = false; stage.classList.remove('is-dragging'); drag.vx = MathUtils.clamp(drag.vx, -160, 160); drag.vy = MathUtils.clamp(drag.vy, -90, 90); };
  stage.addEventListener('pointerup', endDrag); stage.addEventListener('pointercancel', endDrag);
  const tmp = new Vector3(), tmpN = new Vector3(), camDir = new Vector3();
  function apply(dt) {
    const aspect = W / Hh, dF = Math.max(0.6, S.dist - 1), visH = 2 * Math.tan(rad(FOV / 2)) * dF, visW = visH * aspect; /* عمق السطح الأمامي لا المركز: يحفظ موضع مصر على الشاشة */
    ptr.x += (ptr.tx - ptr.x) * 0.05; ptr.y += (ptr.ty - ptr.y) * 0.05;
    spinAcc = wrapPI(spinAcc + dt * 0.11 * S.spin);
    if (!drag.active) { drag.lon += drag.vx * dt; drag.lat += drag.vy * dt; const f = Math.pow(0.02, dt); drag.vx *= f; drag.vy *= f; const back = Math.exp(-dt * 0.3); drag.lon *= back; drag.lat *= back; }
    drag.lat = MathUtils.clamp(drag.lat, -55, 55);
    const t = U.time.value, swayLon = Math.sin(t * 0.33) * 2.2, swayLat = Math.sin(t * 0.27 + 1) * 1.1;
    const lonEff = S.lon + swayLon + drag.lon + (spinAcc * 180 / Math.PI) * S.spinMix;
    const sx = (rtl ? 1 : -1); /* gx: سالب = جهة النص الأول؛ نعكسه في RTL/LTR */
    globe.position.set(S.gx * sx * visW + ptr.x * 0.05, S.gy * visH - ptr.y * 0.03, 0);
    globe.rotation.set(rad(S.lat + swayLat + drag.lat) + ptr.y * 0.10, -rad(lonEff) - ptr.x * 0.16, 0);
    atmo.position.copy(globe.position); orbits.forEach(o => { o.holder.position.copy(globe.position); o.a += dt * o.spd; o.sat.position.set(Math.cos(o.a) * o.r, 0, Math.sin(o.a) * o.r); o.sat.lookAt(camera.position); o.sat.visible = S.dist > 3.6; o.sat.scale.setScalar(Math.max(0.5, S.dist / 5)); });
    camera.position.set(0, 0, S.dist); camera.lookAt(0, 0, 0);
    const k = MathUtils.clamp(S.dist / 5.4, 0.28, 1);
    baseMat.uniforms.uBoost.value = k; egyMat.uniforms.uBoost.value = MathUtils.clamp(S.dist / 2.6, 0.7, 1.4);
    egyMat.uniforms.uReveal.value = S.reveal; baseMat.uniforms.uReveal.value = 9;
    ocean.material.uniforms.uAmber.value = S.amber;
    nileM.uniforms.uProg.value = MathUtils.clamp(S.nile / 0.72, 0, 1); westM.uniforms.uProg.value = MathUtils.clamp((S.nile - 0.72) / 0.28, 0, 1); eastM.uniforms.uProg.value = westM.uniforms.uProg.value;
    [nileM, westM, eastM].forEach(m => { m.uniforms.uAlpha.value = S.nile > 0 ? 1 : 0; });
    border.material.uniforms.uAlpha.value = S.border;
    markers.forEach((m, i) => { const t = U.time.value * 1.6 + m.ph, s = S.markers * (0.9 + 0.1 * Math.sin(t)); m.core.scale.setScalar(Math.max(s, 0.0001)); m.core.material.opacity = S.markers;
      const r = ((t * 0.35) % 1); m.ring.scale.setScalar(Math.max(S.markers, 0.0001) * (1 + r * 2.2)); m.ring.material.opacity = S.markers * (1 - r); });
    pulses.forEach((p, i) => { const r = (U.time.value * 0.16 + i / 3) % 1; p.scale.setScalar(0.02 + r * 0.55); p.material.opacity = S.rings * (1 - r) * 0.55; p.visible = S.rings > 0.01; });
    arcs.forEach((a, i) => { a.mat.uniforms.uProg.value = MathUtils.clamp(S.arcs * 1.35 - i * 0.05, 0, 1); a.mat.uniforms.uAlpha.value = S.arcs > 0 ? 0.9 : 0; });
    stars.rotation.y += dt * 0.004;
    /* شارات النصوص فوق الكرة */
    globe.updateMatrixWorld(); camDir.copy(camera.position);
    labels.forEach(el => {
      const [la, lo] = el.dataset.ll.split(',').map(Number), g = el.dataset.g, vis = S[g === 'a' ? 'labA' : 'labB'];
      tmp.copy(ll(la, lo, 1.02)); globe.localToWorld(tmp); tmpN.copy(tmp).sub(globe.position).normalize();
      const facing = tmpN.dot(camDir.clone().sub(tmp).normalize()); tmp.project(camera);
      const x = (tmp.x * 0.5 + 0.5) * W, y = (-tmp.y * 0.5 + 0.5) * Hh, o = vis * MathUtils.smoothstep(facing, 0.12, 0.35);
      el.style.opacity = o.toFixed(3); el.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)`; el.style.visibility = o < 0.02 ? 'hidden' : 'visible';
    });
  }

  /* ───── الحجم والتخطيط ───── */
  function resize() {
    const r = stage.getBoundingClientRect(); W = Math.max(280, r.width); Hh = Math.max(320, r.height);
    const dpr = Math.min(window.devicePixelRatio || 1, hq ? 1.75 : 1.1); renderer.setPixelRatio(dpr); renderer.setSize(W, Hh, false);
    camera.aspect = W / Hh; camera.updateProjectionMatrix(); U.scale.value = renderer.domElement.height / (2 * Math.tan(rad(FOV / 2)));
    const m = W < 860; rtl = getComputedStyle(stage).direction === 'rtl'; if (m !== mobile || !tl) { mobile = m; build(); }
  }

  /* ───── الخط الزمني (يُدار بالسكرول) ───── */
  let tl = null, st = null, target = 0, cur = 0, lenis = null;
  const stickTop = () => parseFloat(getComputedStyle(stage).top) || 67;
  const CH = [0, 0.14, 0.30, 0.47, 0.64, 0.81];
  function build() {
    if (tl) tl.kill(); if (st) st.kill(); gsap.set(panels, { clearProps: 'all' }); gsap.set(marquee, { clearProps: 'all' }); gsap.set(panels, { transformPerspective: 900 });
    Object.assign(S, { lon: 8, lat: 20, dist: mobile ? 6.2 : 5.0, gx: mobile ? 0 : -0.27, gy: mobile ? 0.2 : 0, spin: 1, spinMix: 1, nile: 0, reveal: 9, border: 0, markers: 0, labA: 0, labB: 0, arcs: 0, rings: 0, amber: 0 });
    const M = mobile, gk = W / Hh < 1.5 ? 1.3 : 1, g = v => (M ? 0 : v * gk), up = M ? 0.19 : 0;
    tl = gsap.timeline({ paused: true, defaults: { ease: 'power2.inOut' } });
    /* نوافذ انتقال قصيرة بين فترات «الثبات»: اللوحة القديمة تخرج، والكرة تعبر الشاشة، ثم تدخل اللوحة الجديدة من الجهة التي غادرتها الكرة */
    /* 1) من الكوكب إلى مصر */
    tl.to(S, { lon: 31, lat: 26, dist: M ? 4.3 : 3.5, gx: g(0.25), gy: up, spin: 0, spinMix: 0, duration: 0.07 }, 0.10);
    tl.to(S, { border: 1, duration: 0.06, ease: 'none' }, 0.17);
    /* 2) الرصد: النيل والمحطات */
    tl.to(S, { lon: 31.3, lat: 27.2, dist: M ? 3.2 : 2.35, gx: g(-0.23), gy: up, reveal: 1.0, duration: 0.06 }, 0.27);
    tl.to(S, { markers: 1, duration: 0.05, ease: 'none' }, 0.33).to(S, { nile: 1, duration: 0.12, ease: 'none' }, 0.34).to(S, { labA: 1, duration: 0.04, ease: 'none' }, 0.37);
    /* 3) الالتزامات: مراجع دولية تصل إلى القاهرة */
    tl.to(S, { lon: 29, lat: 30, dist: M ? 4.6 : 3.4, gx: g(0.24), gy: up, labA: 0, duration: 0.06 }, 0.44);
    tl.to(S, { arcs: 1, rings: 1, duration: 0.09, ease: 'none' }, 0.50).to(S, { labB: 1, duration: 0.04, ease: 'none' }, 0.52);
    /* 4) البصمة الكربونية */
    tl.to(S, { lon: 22, lat: 18, dist: M ? 5.6 : 4.4, gx: g(-0.26), gy: up, arcs: 0.35, rings: 0, labB: 0, duration: 0.06 }, 0.61);
    tl.to(S, { amber: 1, duration: 0.05, ease: 'sine.inOut' }, 0.68).to(S, { amber: 0, duration: 0.06, ease: 'sine.inOut' }, 0.74);
    /* 5) ابدأ */
    tl.to(S, { lon: 40, lat: 22, dist: M ? 6.8 : 7.4, gx: g(0), gy: M ? 0.22 : 0.27, arcs: 0, markers: 0.5, nile: 1, spin: 1, spinMix: 1, duration: 0.06 }, 0.78);
    /* اللوحات: تدخل من حافة الشاشة وتخرج منها */
    const sgnOf = el => { const side = el.dataset.side, isStart = side === 'start'; return isStart === rtl ? 1 : -1; }; /* +1 = الحافة اليمنى */
    const T = [[0, 0.10, 0.14], [0.14, 0, 0.31], [0.30, 0, 0.48], [0.47, 0, 0.65], [0.64, 0, 0.82], [0.81, 0, 2]];
    panels.forEach((el, i) => {
      const [t0, , t2] = T[i], s = sgnOf(el), dur = 0.04;
      const from = M ? { yPercent: 40, autoAlpha: 0 } : { xPercent: s * 70, autoAlpha: 0, rotateY: -s * 16 }, show = M ? { yPercent: 0, autoAlpha: 1 } : { xPercent: 0, autoAlpha: 1, rotateY: 0 };
      if (i === 0) { tl.to(el, { ...(M ? { yPercent: 30 } : { xPercent: s * 70, rotateY: -s * 16 }), autoAlpha: 0, ease: 'power2.in', duration: dur }, t2 - dur); return; }
      gsap.set(el, from); tl.fromTo(el, from, { ...show, duration: dur, ease: 'power3.out', immediateRender: false }, t0);
      if (i < panels.length - 1) tl.to(el, { ...from, ease: 'power2.in', duration: dur }, t2 - dur);
    });
    tl.to(marquee, { xPercent: rtl ? 38 : -38, ease: 'none', duration: 1 }, 0);
    st = ScrollTrigger.create({ trigger: story, start: () => 'top ' + stickTop() + 'px', invalidateOnRefresh: true, end: 'bottom bottom', onUpdate: self => { target = self.progress; } });
    cur = target = Math.max(0, Math.min(1, st.progress || 0)); tl.progress(cur); apply(0);
    ScrollTrigger.refresh();
  }

  /* ───── الحلقة ───── */
  let running = false, visible = true, frames = 0, slow = 0, lastT = 0;
  const tick = (time) => {
    if (!running) return; const t = time, dt = Math.min(0.05, lastT ? t - lastT : 0.016); lastT = t; U.time.value = t;
    cur += (target - cur) * Math.min(1, dt * 7); if (Math.abs(target - cur) < 0.0002) cur = target; tl.progress(cur);
    apply(dt); renderer.render(scene, camera);
    const idx = CH.reduce((a, c, i) => (cur >= c - 0.01 ? i : a), 0); dots.forEach((d, i) => d.classList.toggle('is-on', i === idx)); story.classList.toggle('is-started', cur > 0.015);
    if (++frames > 30 && frames < 150) { if (dt > 0.034) slow++; } if (frames === 150 && hq && slow > 60) degrade();
  };
  const degrade = () => { hq = false; resize(); };
  const run = on => { if (on && !running && !reduce && visible && !document.hidden) { running = true; lastT = 0; gsap.ticker.add(tick); } else if (!on && running) { running = false; gsap.ticker.remove(tick); } };
  const renderOnce = () => { U.time.value = 2; tl.progress(cur); apply(0); renderer.render(scene, camera); };

  gsap.registerPlugin(ScrollTrigger);
  {
    lenis = new Lenis({ lerp: 0.09, smoothWheel: true }); lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
  }
  new ResizeObserver(() => { resize(); if (!running) renderOnce(); }).observe(stage);
  new IntersectionObserver(es => { visible = es[0].isIntersecting; run(visible); }, { threshold: 0 }).observe(story);
  document.addEventListener('visibilitychange', () => run(!document.hidden));
  addEventListener('athar-lang', () => { resize(); build(); if (!running) renderOnce(); });
  /* فصول قابلة للنقر + تخطّي */
  dots.forEach((d, i) => d.addEventListener('click', () => {
    const top = story.getBoundingClientRect().top + scrollY, len = story.offsetHeight - stage.offsetHeight, y = top - stickTop() + len * (CH[i] + (i ? 0.045 : 0));
    if (lenis) lenis.scrollTo(y, { duration: 1.6 }); else scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' });
  }));
  const skip = story.querySelector('.story-skip'); if (skip) skip.addEventListener('click', e => { const to = document.getElementById('story-end'); if (!to) return; e.preventDefault(); const y = to.getBoundingClientRect().top + scrollY - 70; lenis ? lenis.scrollTo(y, { duration: 1.4 }) : scrollTo({ top: y }); });
  resize(); story.classList.add('is-ready'); run(true);
  window.AtharStory = { drag, setProgress(p) { target = cur = p; tl.progress(p); apply(0); renderer.render(scene, camera); }, stop: () => run(false), state: S, resize };
})();
