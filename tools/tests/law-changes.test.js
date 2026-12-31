'use strict';
// صفحة سجل تغييرات القوانين: تعمل على بيانات المصفوفة وسجل التشريعات الحقيقيين.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { ROOT, optionalDeps } = require('./helpers');

const deps = optionalDeps();
const skip = deps ? false : 'يتطلب npm install (jsdom)';

function load() {
  const { JSDOM } = deps;
  const html = fs.readFileSync(path.join(ROOT, 'law-changes.html'), 'utf8');
  const dom = new JSDOM(html, { url: 'http://localhost/law-changes.html', runScripts: 'outside-only' });
  for (const f of ['assets/environmental-matrix.js', 'assets/law-changes-data.js', 'assets/law-changes.js']) dom.window.eval(fs.readFileSync(path.join(ROOT, f), 'utf8'));
  return dom.window;
}
const $ = (w, id) => w.document.getElementById(id);

test('الصفحة تعرض الإحصاءات والمصادر والتشريعات وقائمة المطابقة', { skip }, () => {
  const w = load();
  assert.equal(w.document.querySelectorAll('.lc-stat').length, 0, 'تم حذف بطاقات «حالة المراجع الآن»');
  assert.ok(w.document.getElementById('lcAuditor'), 'تفاصيل المدقق موجودة');
  assert.equal($(w, 'lcList').querySelectorAll('.lc-item').length, 121);
  assert.ok($(w, 'lcSources').querySelectorAll('tr').length >= 10);
  assert.equal($(w, 'lcChecklist').querySelectorAll('tr').length, 27);
  assert.equal($(w, 'lcChecklistCount').textContent, '27');
});

test('عدّاد «يلزم مطابقة» يطابق حالة المصفوفة (27 ملحق 1 + 24 تقرير حالة البيئة)', { skip }, () => {
  const w = load();
  const rows = [...$(w, 'lcSources').querySelectorAll('tr.need')];
  assert.equal(rows.reduce((n, r) => n + Number(r.children[3].textContent || 0), 0), 51);
});

test('البحث والتصفية في سجل التعديلات', { skip }, () => {
  const w = load();
  const search = $(w, 'lcSearch'); search.value = '2466'; search.dispatchEvent(new w.Event('input'));
  const n = $(w, 'lcList').querySelectorAll('.lc-item').length;
  assert.ok(n >= 1 && n < 121);
  search.value = 'نص لا وجود له إطلاقًا 99999'; search.dispatchEvent(new w.Event('input'));
  assert.match($(w, 'lcList').textContent, /لا نتائج/);
  search.value = ''; const only = $(w, 'lcOnlyRel'); only.checked = true; only.dispatchEvent(new w.Event('change'));
  const rel = $(w, 'lcList').querySelectorAll('.lc-item').length;
  assert.ok(rel > 0 && rel < 121);
});

test('قائمة المطابقة لا تُدرج إلا قيود الملحق 1 المعدّلة', { skip }, () => {
  const w = load();
  const ids = [...$(w, 'lcChecklist').querySelectorAll('tr')].map(r => r.children[0].textContent);
  assert.equal(ids[0], 'REF-032');
  assert.equal(ids[ids.length - 1], 'REF-058');
});

test('لا HTML خطِر: عناوين التشريعات تُهرَّب', { skip }, () => {
  const w = load();
  assert.equal($(w, 'lcList').querySelectorAll('script, img, iframe').length, 0);
});
