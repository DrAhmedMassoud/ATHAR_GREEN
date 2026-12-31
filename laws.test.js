'use strict';
// بطاقات التشريعات: data/laws-catalog.json هو المصدر، و laws.html مولَّد منه.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { ROOT } = require('./helpers');

const data = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/laws-catalog.json'), 'utf8'));
const items = data.items;
const page = fs.readFileSync(path.join(ROOT, 'laws.html'), 'utf8');
const filters = new Set([...page.matchAll(/data-filter="([^"]+)"/g)].map(m => m[1]));
const dup = a => a.filter((v, i) => a.indexOf(v) !== i);

test('laws.html مطابق لملف البيانات (python tools/build_laws.py --check)', t => {
  const py = ['python3', 'python'].find(c => spawnSync(c, ['--version']).status === 0);
  if (!py) return t.skip('Python غير متاح');
  const r = spawnSync(py, [path.join(ROOT, 'tools/build_laws.py'), '--check'], { encoding: 'utf8' });
  assert.equal(r.status, 0, r.stdout + r.stderr);
});

test('عدد البطاقات في الصفحة = عدد السجلات', () => {
  assert.equal((page.match(/<article class="law-card"/g) || []).length, items.length);
});

test('كل سجل مكتمل الحقول', () => {
  for (const c of items) {
    for (const k of ['category', 'search', 'kind', 'year', 'iconClass', 'icon', 'title', 'description', 'summary', 'note']) {
      assert.ok(String(c[k] || '').trim(), `${c.title || '?'}: الحقل ${k} فارغ`);
    }
    assert.ok(c.meta.length >= 1 && c.details.length >= 1, `${c.title}: بيانات ناقصة`);
    assert.ok(c.links.length >= 1 && c.links.every(l => /^https?:\/\//.test(l.href) && l.text), `${c.title}: روابط غير صالحة`);
  }
});

test('كل فئة لها زر تصفية في الصفحة', () => {
  for (const c of items) assert.ok(filters.has(c.category), `فئة بلا زر تصفية: ${c.category} (${c.title})`);
});

test('العناوين فريدة', () => {
  assert.equal(dup(items.map(c => c.title)).length, 0, 'مكرر: ' + dup(items.map(c => c.title)));
});

test('ملفات PDF المحلية موجودة فعلًا', () => {
  const pdfs = items.filter(c => c.action.type === 'pdf');
  assert.ok(pdfs.length > 0);
  for (const c of pdfs) assert.ok(fs.existsSync(path.join(ROOT, c.action.file)), `ملف مفقود: ${c.action.file}`);
});

test('أزرار الإجراء: رابط https أو ملف محلي موجود', () => {
  for (const c of items.filter(c => c.action.type === 'link')) {
    const href = c.action.href;
    if (/^https?:\/\//.test(href)) assert.match(href, /^https:\/\//, `${c.title}: رابط غير مشفّر ${href}`);
    else assert.ok(fs.existsSync(path.join(ROOT, href.split('#')[0])), `${c.title}: ملف محلي مفقود ${href}`);
  }
});
