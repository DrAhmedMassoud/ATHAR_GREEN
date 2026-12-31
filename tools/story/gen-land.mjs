import { readFileSync, writeFileSync } from 'node:fs';
import { feature } from 'topojson-client';
import { geoContains } from 'd3-geo';
const landTopo = JSON.parse(readFileSync('node_modules/world-atlas/land-110m.json', 'utf8'));
const ctryTopo = JSON.parse(readFileSync('node_modules/world-atlas/countries-110m.json', 'utf8'));
const land = feature(landTopo, landTopo.objects.land);
const egy = feature(ctryTopo, ctryTopo.objects.countries).features.find(f => f.id === '818' || f.properties?.name === 'Egypt');
console.log('egypt found:', !!egy, egy && egy.geometry.type);
const N = 56000, GA = Math.PI * (3 - Math.sqrt(5));
const base = [];
for (let i = 0; i < N; i++) {
  const y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), th = GA * i;
  const lat = Math.asin(y) * 180 / Math.PI, lon = ((Math.atan2(Math.sin(th) * r, Math.cos(th) * r) * 180 / Math.PI));
  if (lat < -58) continue;                                  // نتجاهل القارة القطبية الجنوبية لتخفيف المشهد
  if (!geoContains(land, [lon, lat])) continue;
  if (geoContains(egy, [lon, lat])) continue;                // مصر لها طبقة أكثف
  base.push([lat, lon]);
}
const dense = [], step = 0.11;
for (let lat = 21.8; lat <= 31.8; lat += step) for (let lon = 24.6; lon <= 37.0; lon += step) { const jl = lon + (Math.sin(lat * 91.7) * 0.03), ja = lat + (Math.cos(lon * 83.1) * 0.03); if (geoContains(egy, [jl, ja])) dense.push([ja, jl]); }
// حدود مصر (الحلقة الخارجية الأكبر)
let rings = egy.geometry.type === 'Polygon' ? [egy.geometry.coordinates[0]] : egy.geometry.coordinates.map(p => p[0]);
rings.sort((a, b) => b.length - a.length); const border = rings[0].map(([lon, lat]) => [lon, lat]);
const pack = arr => { const a = new Int16Array(arr.length * 2); arr.forEach(([la, lo], i) => { a[i * 2] = Math.round(la * 100); a[i * 2 + 1] = Math.round(lo * 100); }); return Buffer.from(a.buffer).toString('base64'); };
const out = `// مولَّد بواسطة gen-land.mjs من Natural Earth (world-atlas 110m، ملكية عامة). lat/lon × 100 كـ Int16 (base64).\nexport const BASE_N = ${base.length};\nexport const BASE = "${pack(base)}";\nexport const EGY_N = ${dense.length};\nexport const EGY = "${pack(dense)}";\nexport const BORDER = ${JSON.stringify(border.map(([lo, la]) => [+lo.toFixed(2), +la.toFixed(2)]))};\n`;
writeFileSync('src/land.js', out); console.log('base', base.length, 'egypt', dense.length, 'border pts', border.length, 'bytes', out.length);
