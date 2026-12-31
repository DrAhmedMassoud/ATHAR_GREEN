'use strict';
// الهيرو ثلاثي الأبعاد (ملفات وCSP) + مخزن نسخة المواصفة المحلية.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { ROOT, optionalDeps } = require('./helpers');
const deps = optionalDeps();
const skip = deps ? false : 'يتطلب npm install';
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');

test('الصفحة الرئيسية: قصة السكرول (6 لوحات + فصول + صورة بديلة) وسكربت محلي بلا مصادر خارجية', () => {
  const html = read('index.html');
  assert.ok(html.includes('id="story"') && html.includes('assets/story/story.js') && html.includes('assets/story/poster.webp'));
  assert.equal((html.match(/class="story-panel/g) || []).length, 6);
  assert.equal((html.match(/data-ll="/g) || []).length, 8);
  assert.equal((html.match(/<h1[ >]/g) || []).length, 1, 'عنوان h1 واحد فقط');
  assert.ok(html.includes('id="story-end"'));
  assert.ok(fs.statSync(path.join(ROOT, 'assets/story/poster.webp')).size > 5000);
  const js = read('assets/story/story.js');
  assert.ok(!/(fetch|XMLHttpRequest|importScripts)\(["']https?:/.test(js), 'لا طلبات شبكة خارجية');
  assert.ok(fs.existsSync(path.join(ROOT, 'assets/story/THIRD-PARTY-LICENSES.txt')));
  assert.ok(!fs.existsSync(path.join(ROOT, 'assets/hero3d')), 'تم حذف الجزيرة القديمة');
});

test('قصة السكرول: كل لوحة لها فصل ونص ورابط محلي صالح، وملف CSS يحتوي وضع بلا حركة', () => {
  const html = read('index.html'); const css = read('assets/story.css');
  const panels = [...html.matchAll(/<article class="story-panel[^>]*data-ch="(\d)"[\s\S]*?<\/article>/g)];
  assert.deepEqual(panels.map(m => m[1]), ['0', '1', '2', '3', '4', '5']);
  for (const m of panels) for (const h of m[0].matchAll(/href="([^"#][^"]*)"/g)) { const f = h[1].split('#')[0]; assert.ok(!f || fs.existsSync(path.join(ROOT, f)), 'رابط مكسور: ' + h[1]); }
  assert.ok(css.includes('.story--static') && css.includes('@media (max-width: 859px)'));
});
