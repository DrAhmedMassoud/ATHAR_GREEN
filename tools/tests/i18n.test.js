'use strict';
// الترجمة الإنجليزية: قاموس الواجهة + عناوين التشريعات + محاضرة البصمة الكربونية الإنجليزية.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { ROOT } = require('./helpers');

const AR = /[\u0600-\u06FF]/;
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');

// محرك الترجمة داخل نافذة وهمية، مع كشف الدالة tr للاختبار
function loadEngine() {
  const win = {
    localStorage: { getItem: () => 'en', setItem() {} },
    document: { readyState: 'loading', addEventListener() {}, createElement: () => ({}), head: { appendChild() {} }, body: {}, documentElement: {}, title: '', querySelectorAll: () => [], querySelector: () => null },
    NodeFilter: {}, MutationObserver: function () { this.observe = () => {}; }, Event: function () {}, dispatchEvent() {}, addEventListener() {}, location: { search: '' },
  };
  win.window = win;
  const ctx = vm.createContext(win);
  for (const f of ['i18n-data.js', 'i18n-ui.js', 'i18n-data3.js']) vm.runInContext(read('assets/' + f), ctx);
  vm.runInContext(read('assets/i18n.js').replace('})();\n', 'window.__tr=tr;})();\n'), ctx);
  return win.__tr;
}
const tr = loadEngine();
const dictOf = () => { const w = { window: {} }; w.window = w; vm.runInContext(read('assets/i18n-data3.js'), vm.createContext(w)); return w.ATHAR_I18N_X3; };

test('نصوص مركّبة تُترجم بالقوالب والتفكيك', () => {
  assert.equal(tr('معلومات عامة عن PM10'), 'General information about PM10');
  assert.equal(tr('+3 قيود أخرى'), '+3 more limits');
  assert.equal(tr('7 أغسطس 2024'), '7 August 2024');
  assert.equal(tr('11 مؤشرًا · 0 قراءة'), '11 indicators · 0 readings');
  assert.match(tr('سجل القراءات – الرصاص Pb'), /^Readings log – /);
  assert.match(tr('هواء محيط؛ ساعة / 24 ساعة / سنوي بحسب المرجع'), /^Ambient air; /);
});

test('نص مجهول لا يُحوَّل بالخطأ', () => {
  assert.equal(tr('نص غير موجود في القاموس إطلاقًا 12345'), null);
});

test('كل عناوين التشريعات (121) لها ترجمة إنجليزية', () => {
  const items = JSON.parse(read('data/laws-catalog.json')).items;
  const missing = items.filter(c => !tr(c.title));
  assert.equal(missing.length, 0, 'بلا ترجمة: ' + missing.slice(0, 5).map(c => c.title));
  for (const c of items) assert.ok(!AR.test(tr(c.title).replace(/[\u061B\u060C]/g, '')), 'ترجمة ما زالت تحوي عربيًا: ' + c.title);
});

test('أنواع المراجع وأزرار بطاقات التشريعات مترجمة (دون محتوى القوانين نفسه)', () => {
  const items = JSON.parse(read('data/laws-catalog.json')).items;
  for (const c of items) {
    assert.ok(tr(c.kind), 'نوع المرجع: ' + c.kind);
    assert.ok(tr(c.summary), 'عنوان التفاصيل: ' + c.summary);
    const a = c.action;
    assert.ok(tr(a.type === 'pdf' ? a.button : a.text), 'زر الإجراء في: ' + c.title);
  }
});

test('قاموس الواجهة: لا قيم فارغة ولا قيم عربية', () => {
  const d = dictOf();
  assert.ok(Object.keys(d).length > 1000);
  for (const [k, v] of Object.entries(d)) {
    assert.ok(String(v).trim(), 'قيمة فارغة: ' + k);
    assert.ok(!AR.test(String(v).replace(/[\u061B\u060C]/g, '')), `ترجمة تحوي عربيًا: ${k} => ${v}`);
  }
});

test('كل صفحة تحمّل قاموس الترجمة قبل المحرك', () => {
  for (const f of fs.readdirSync(ROOT).filter(f => f.endsWith('.html'))) {
    const h = read(f);
    if (!/assets\/i18n\.js/.test(h)) continue;
    assert.ok(h.indexOf('i18n-data3.js') > -1 && h.indexOf('i18n-data3.js') < h.indexOf('assets/i18n.js'), f);
  }
});

test('محاضرة البصمة الكربونية الإنجليزية: اتجاه LTR وبلا نص عربي مرئي', () => {
  const en = read('lectures/carbon-footprint-lecture-en.html');
  const ar = read('lectures/carbon-footprint-lecture.html');
  assert.match(en, /<html[^>]*dir="ltr"[^>]*lang="en"|<html[^>]*lang="en"[^>]*dir="ltr"/);
  assert.doesNotMatch(en, /dir="rtl"/);
  assert.doesNotMatch(en, /assets\/i18n/, 'سكربت الترجمة يفرض RTL ويجب ألا يُحمَّل هنا');
  const visible = en.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, '').replace(/<[^>]+>/g, ' ');
  const arabic = visible.match(/[\u0600-\u06FF]+/g) || [];
  assert.deepEqual([...new Set(arabic)], ['العربية'], 'النص العربي الوحيد المسموح هو رابط التبديل');
  const count = (h, re) => (h.match(re) || []).length;
  assert.equal(count(en, /<table/g), count(ar, /<table/g), 'عدد الجداول');
  assert.equal(count(en, /<img /g), count(ar, /<img /g), 'عدد الصور');
});

test('تبديل اللغة بين المنصة والمحاضرة', () => {
  assert.match(read('lectures.html'), /data-href-en="lectures\/carbon-footprint-lecture-en\.html"/);
  assert.match(read('lectures/carbon-footprint-lecture.html'), /hreflang="en"/);
  assert.match(read('lectures/carbon-footprint-lecture-en.html'), /href="carbon-footprint-lecture\.html\?lang=ar"/);
});

test('نماذج المراجع وشروحها وأزرار مرجع المؤسسة مترجمة', () => {
  const vmw = { window: {} }; vmw.window = vmw;
  vm.runInContext(read('assets/environmental-matrix.js'), vm.createContext(vmw));
  const M = vmw.ENVIRONMENTAL_MATRIX;
  for (const label of Object.values(M.models)) assert.ok(tr(label), 'تسمية نموذج: ' + label);
  for (const note of new Set(M.indicators.map(i => i.modelNote).filter(Boolean))) assert.ok(tr(note), 'شرح نموذج: ' + note);
  for (const b of ['◎ هدف المؤسسة', '◎ خط أساس الموقع', '◎ حد من تصريح المؤسسة']) assert.ok(tr(b), b);
});

test('عنوان حوار مرجع المؤسسة وتنبيه المؤسسة يُترجمان مع الأرقام والأسماء', () => {
  assert.equal(tr('هدف المؤسسة: الكمية'), 'Institution target: Quantity');
  assert.match(tr('آخر قراءة 150 kg/day مقابل 100 kg/day في مرجع أدخلته المؤسسة. هذا مرجع داخلي وليس حدًا قانونيًا ولا حكم امتثال.'), /^Latest reading 150 kg\/day against 100 kg\/day .* not a legal limit/);
});
