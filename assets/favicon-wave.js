/* أيقونة الموقع المتحركة: الورقة ترفرف كعلم يحرّكه الهواء. تُرسَم 24 إطارًا مرة واحدة على canvas صغير ثم تتبدّل الأيقونة بينها.
   مع «تقليل الحركة» أو إن تعذّر canvas تبقى الأيقونة الثابتة (favicon.svg / favicon.ico) كما هي. */
(() => {
  'use strict';
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const cv = document.createElement('canvas'), S = 64, k = S / 48; cv.width = cv.height = S; const ctx = cv.getContext && cv.getContext('2d'); if (!ctx) return;
  /* الورقة كمنحنيات بيزييه مطلقة (من شعار الهيدر) نأخذ منها عيّنات لنثنيها بالموجة */
  const SEG = [[[37.7, 8.4], [24.3, 8.1], [13.1, 12.1], [9.2, 21.3]], [[9.2, 21.3], [7.0, 26.6], [9.4, 32.5], [14.6, 34.1]], [[14.6, 34.1], [20.4, 35.9], [26.4, 31.7], [29.1, 25.9]], [[29.1, 25.9], [31.3, 21.1], [32.1, 15.5], [37.7, 8.4]]];
  const VEIN = [[8.3, 39.2], [14.6, 30.2], [21.5, 25.1], [31.2, 20.5]];
  const bez = (p, t) => { const u = 1 - t; return [u * u * u * p[0][0] + 3 * u * u * t * p[1][0] + 3 * u * t * t * p[2][0] + t * t * t * p[3][0], u * u * u * p[0][1] + 3 * u * u * t * p[1][1] + 3 * u * t * t * p[2][1] + t * t * t * p[3][1]]; };
  const leaf = [], vein = []; SEG.forEach(s => { for (let i = 0; i < 14; i++) leaf.push(bez(s, i / 14)); }); for (let i = 0; i <= 18; i++) vein.push(bez(VEIN, i / 18));
  /* محور العلم: من قاعدة الساق (8.3,39.2) إلى طرف الورقة (37.7,8.4) */
  const A = [8.3, 39.2], B = [37.7, 8.4], L = Math.hypot(B[0] - A[0], B[1] - A[1]), ux = (B[0] - A[0]) / L, uy = (B[1] - A[1]) / L, vx = -uy, vy = ux;
  const wave = (pt, ph) => { const dx = pt[0] - A[0], dy = pt[1] - A[1], u = (dx * ux + dy * uy) / L, v = dx * vx + dy * vy, w = Math.max(0, u), off = 3.2 * w * w * Math.sin(w * 6.4 - ph) + 1.2 * w * Math.sin(ph); const nu = u * L - 0.9 * w * w * (1 - Math.cos(w * 6.4 - ph)); const nv = v + off;
    return [A[0] + nu * ux + nv * vx, A[1] + nu * uy + nv * vy]; };
  const FRAMES = 24, frames = [];
  for (let f = 0; f < FRAMES; f++) {
    const ph = (f / FRAMES) * Math.PI * 2; ctx.clearRect(0, 0, S, S);
    ctx.fillStyle = '#073f38'; ctx.beginPath(); const r1 = 15 * k, r2 = 5 * k; ctx.moveTo(r1, 0); ctx.lineTo(S - r1, 0); ctx.arcTo(S, 0, S, r1, r1); ctx.lineTo(S, S - r1); ctx.arcTo(S, S, S - r1, S, r1); ctx.lineTo(r2, S); ctx.arcTo(0, S, 0, S - r2, r2); ctx.lineTo(0, r1); ctx.arcTo(0, 0, r1, 0, r1); ctx.closePath(); ctx.fill();
    const tx = p => [(5.3 + p[0] * 0.78) * k, (5.3 + p[1] * 0.78) * k];
    ctx.fillStyle = '#D8F477'; ctx.beginPath(); leaf.forEach((p, i) => { const q = tx(wave(p, ph)); i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); }); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#D8F477'; ctx.lineWidth = 2.4 * k * 0.78; ctx.lineCap = 'round'; ctx.beginPath(); vein.forEach((p, i) => { const q = tx(wave(p, ph)); i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); }); ctx.stroke();
    frames.push(cv.toDataURL('image/png'));
  }
  const head = document.head; let idx = 0, cur = null;
  const set = href => { const n = document.createElement('link'); n.rel = 'icon'; n.type = 'image/png'; n.setAttribute('sizes', '64x64'); n.id = 'wave-favicon'; n.href = href; head.querySelectorAll('link[rel~="icon"]:not(#wave-favicon)').forEach(l => l.remove()); if (cur) cur.remove(); head.append(n); cur = n; };
  set(frames[0]); setInterval(() => { idx = (idx + 1) % FRAMES; set(frames[idx]); }, 90);
  window.AtharFavicon = { frames };
})();
