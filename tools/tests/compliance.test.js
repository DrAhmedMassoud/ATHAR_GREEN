'use strict';
// سجل الالتزامات القانونية (6.1.3): المنطق النقي + التدفق الكامل على قاعدة IndexedDB معزولة.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { ROOT, loadBrowserScript, optionalDeps } = require('./helpers');

const C = loadBrowserScript('assets/compliance-register.js').AtharCompliance;
const deps = optionalDeps();
const skip = deps ? false : 'يتطلب npm install (jsdom)';

test('addMonths يحافظ على آخر يوم في الشهر ويعبر السنة', () => {
  assert.equal(C.addMonths('2026-01-31', 1), '2026-02-28');
  assert.equal(C.addMonths('2028-01-31', 1), '2028-02-29');
  assert.equal(C.addMonths('2026-11-15', 3), '2027-02-15');
  assert.equal(C.addMonths('غير-تاريخ', 3), null);
});

test('dueInfo: كل الحالات الخمس', () => {
  const t = '2026-12-17';
  assert.equal(C.dueInfo({ frequency: '' }, t).state, 'none');
  assert.equal(C.dueInfo({ frequency: 'annual', lastEvaluated: '' }, t).state, 'unevaluated');
  assert.equal(C.dueInfo({ frequency: 'quarterly', lastEvaluated: '2026-06-01' }, t).state, 'overdue');
  assert.equal(C.dueInfo({ frequency: 'quarterly', lastEvaluated: '2026-09-20' }, t).state, 'soon');
  assert.equal(C.dueInfo({ frequency: 'annual', lastEvaluated: '2026-12-01' }, t).state, 'ok');
  assert.equal(C.dueInfo({ frequency: 'quarterly', lastEvaluated: '2026-09-17' }, t).days, 0);
});

test('normalize يضبط المجموعة من النوع ويرفض القيم الغريبة ويقصّ النصوص', () => {
  const r = C.normalize({ title: '  قانون 4  ', kind: 'permit', frequency: 'weekly', evaluation: 'x', lastEvaluated: '2026-02-30' });
  assert.equal(r.title, 'قانون 4'); assert.equal(r.group, 'mandatory');
  assert.equal(r.frequency, ''); assert.equal(r.evaluation, 'not-evaluated'); assert.equal(r.lastEvaluated, '');
  assert.equal(C.normalize({ title: 'x', kind: 'contract' }).group, 'voluntary');
  assert.match(r.id, /^cr-/);
});

test('validate: العنوان مطلوب، والنتيجة تحتاج تاريخ تقييم', () => {
  assert.equal(C.validate({ title: '' }).length, 1);
  assert.equal(C.validate({ title: 'س', evaluation: 'meets', lastEvaluated: '' }).length, 1);
  assert.equal(C.validate({ title: 'س', evaluation: 'meets', lastEvaluated: '2026-05-01' }).length, 0);
});

test('الترتيب: المتأخر أولًا ثم غير المقيَّم ثم القريب', () => {
  const t = '2026-12-17';
  const mk = (title, o) => C.normalize({ title, ...o });
  const out = C.sortRecords([mk('د', { frequency: 'annual', lastEvaluated: '2026-12-01' }), mk('ج', { frequency: 'annual' }), mk('ب', { frequency: 'quarterly', lastEvaluated: '2026-09-20' }), mk('أ', { frequency: 'monthly', lastEvaluated: '2026-01-01' })], t);
  assert.deepEqual(out.map(r => r.title), ['أ', 'ج', 'ب', 'د']);
});

test('CSV: BOM وتهريب علامات الاقتباس ومنع حقن الصيغ', () => {
  const csv = C.toCSV([C.normalize({ title: '=HYPERLINK("x")', reference: 'قرار "5"' })], '2026-12-17');
  assert.equal(csv.charCodeAt(0), 0xfeff);
  assert.ok(csv.includes('"\'=HYPERLINK(""x"")"'));
  assert.ok(csv.includes('"قرار ""5"""'));
});

test('الاستيراد: يرفض الملفات الغريبة والتالفة ويدمج دون حذف', () => {
  assert.equal(C.parseImport('{oops').ok, false);
  assert.equal(C.parseImport(JSON.stringify({ app: 'x', kind: 'compliance-register', obligations: [] })).ok, false);
  assert.equal(C.parseImport(JSON.stringify({ app: 'athar-green', kind: 'compliance-register', obligations: [{ id: 'a' }] })).ok, false);
  const cur = [C.normalize({ id: 'a', title: 'قديم' }, '2026-01-01T00:00:00Z'), C.normalize({ id: 'b', title: 'ب' }, '2026-05-01T00:00:00Z')];
  const inc = [{ id: 'a', title: 'محدّث', updatedAt: '2026-06-01T00:00:00Z' }, { id: 'b', title: 'أقدم', updatedAt: '2026-01-01T00:00:00Z' }, { id: 'c', title: 'جديد', updatedAt: '2026-02-01T00:00:00Z' }];
  const m = C.mergeImport(cur, inc);
  assert.deepEqual([m.added, m.updated, m.kept], [1, 1, 1]);
  assert.equal(m.merged.length, 3);
  assert.equal(m.merged.find(r => r.id === 'a').title, 'محدّث');
  assert.equal(m.merged.find(r => r.id === 'b').title, 'ب');
});

test('الصفحة: إضافة ← تقييم ← بقاء البيانات بعد إعادة التحميل، في قاعدة مستقلة عن قاعدة المراقبة', { skip }, async () => {
  const { JSDOM } = deps; const idb = deps.fakeIDB;
  const html = fs.readFileSync(path.join(ROOT, 'compliance-register.html'), 'utf8');
  const boot = async () => {
    const dom = new JSDOM(html, { url: 'http://localhost/compliance-register.html', runScripts: 'outside-only', pretendToBeVisual: true });
    const w = dom.window; w.indexedDB = idb.indexedDB; w.IDBKeyRange = idb.IDBKeyRange;
    w.HTMLDialogElement.prototype.showModal = function () { this.setAttribute('open', ''); };
    w.HTMLDialogElement.prototype.close = function () { this.removeAttribute('open'); };
    w.confirm = () => true;
    w.eval(fs.readFileSync(path.join(ROOT, 'assets/law-changes-data.js'), 'utf8'));
    w.eval(fs.readFileSync(path.join(ROOT, 'assets/compliance-register.js'), 'utf8'));
    for (let i = 0; i < 40 && !w.document.querySelector('.cr-toolbar'); i++) await new Promise(r => setTimeout(r, 25));
    return w;
  };
  const wait = ms => new Promise(r => setTimeout(r, ms));
  let w = await boot();
  assert.equal(w.document.querySelectorAll('.cr-card').length, 0);
  assert.ok(w.document.getElementById('crEmpty').textContent.includes('السجل فارغ'));
  [...w.document.querySelectorAll('.cr-actions button')].find(b => b.textContent === 'إضافة التزام').click();
  const f = w.document.querySelector('.cr-form');
  f.elements.title.value = 'ترخيص صرف صناعي'; f.elements.kind.value = 'permit'; f.elements.frequency.value = 'quarterly';
  f.dispatchEvent(new w.Event('submit', { cancelable: true })); await wait(150);
  assert.equal(w.document.querySelectorAll('.cr-card').length, 1);
  assert.ok(w.document.querySelector('.cr-badge.b-warn').textContent.includes('بانتظار'));
  [...w.document.querySelectorAll('.cr-link')].find(b => b.textContent === 'تسجيل تقييم').click();
  const e = w.document.querySelector('.cr-form-small');
  w.document.getElementById('crEvalRes').value = 'meets'; w.document.getElementById('crEvalDate').value = C.todayStr();
  e.dispatchEvent(new w.Event('submit', { cancelable: true })); await wait(150);
  assert.ok(w.document.querySelector('.cr-badge.b-eval-meets'));
  assert.ok(w.document.querySelector('.cr-badge.b-ok'));
  const dbs = await idb.indexedDB.databases(); const names = dbs.map(d => d.name);
  assert.ok(names.includes('athar-green-compliance')); assert.ok(!names.includes('athar-green-monitoring'));
  w = await boot();
  assert.equal(w.document.querySelectorAll('.cr-card').length, 1);
  assert.equal(w.document.querySelector('.cr-card h3').textContent, 'ترخيص صرف صناعي');
});
