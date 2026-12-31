'use strict';
// مساعد ISO 14001: المنطق النقي + تدفقات الصفحات على قاعدة IndexedDB معزولة.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { ROOT, loadBrowserScript, optionalDeps } = require('./helpers');

const w1 = loadBrowserScript('assets/iso/engine.js');
const w2 = loadBrowserScript('assets/iso/logic.js', { AtharIso: w1.AtharIso });
const I = w1.AtharIso, X = w2.AtharIsoLogic;
const deps = optionalDeps(), skip = deps ? false : 'يتطلب npm install';
const T0 = '2026-12-23';

test('الأرقام: أرقام عربية وفواصل، والقيم الفارغة تصبح null', () => {
  assert.equal(X.num('٩٠٫٥'), 90.5); assert.equal(X.num('1,250'), 1250); assert.equal(X.num(''), null); assert.equal(X.num('abc'), null);
});

test('الأهداف: التقدم الحسابي يعمل للخفض والزيادة ويُحصر 0–100 ويرجع لخطة الإجراءات', () => {
  const o = x => X.objNormalize(Object.assign({ title: 'هدف' }, x));
  assert.equal(X.objProgress(o({ baseline: 100, target: 90, current: 96 })), 40);
  assert.equal(X.objProgress(o({ baseline: 10, target: 20, current: 15 })), 50);
  assert.equal(X.objProgress(o({ baseline: 100, target: 90, current: 120 })), 0);
  assert.equal(X.objProgress(o({ baseline: 100, target: 90, current: 70 })), 100);
  assert.equal(X.objProgress(o({ actions: [{ what: 'أ', done: true }, { what: 'ب' }] })), 50);
  assert.equal(X.objProgress(o({})), null);
});

test('الأهداف: التأخر والإبلاغ والتحقق من العنوان', () => {
  const r = X.objNormalize({ title: 'هدف', deadline: '2026-01-01', status: 'in-progress' });
  const d = X.objDerive(r, T0); assert.equal(d.due, 'overdue'); assert.ok(d.badges.some(b => b.text.includes('لم يُبلَّغ')));
  assert.equal(X.objDerive(X.objNormalize({ title: 'هدف', deadline: '2026-01-01', status: 'achieved', communicated: true }), T0).due, 'none');
  assert.equal(X.objValidate(X.objNormalize({})).length, 1);
});

test('عدم المطابقة: الترقيم التلقائي بالسنة، وشروط الإغلاق، وتحويل نتيجة التدقيق', () => {
  assert.equal(X.nextNcRef([], '2026-05-01'), 'NC-2026-001');
  assert.equal(X.nextNcRef([{ ref: 'NC-2026-007' }, { ref: 'NC-2025-020' }], '2026-12-01'), 'NC-2026-008');
  const open = X.ncNormalize({ title: 'ن', status: 'closed' }); assert.ok(X.ncValidate(open).length >= 1);
  const okClose = X.ncNormalize({ title: 'ن', status: 'closed', effResult: 'effective', effDate: '2026-12-01', actions: [{ what: 'أ', done: true }] }); assert.equal(X.ncValidate(okClose).length, 0);
  assert.ok(X.ncValidate(X.ncNormalize({ title: 'ن', status: 'closed', effResult: 'effective', effDate: '2026-12-01', actions: [{ what: 'أ' }] })).length >= 1);
  const nc = X.ncFromFinding({ ref: 'AUD-2026-01' }, { clause: '8.2', type: 'major', statement: 'خطة الطوارئ لم تُختبر' }, []);
  assert.equal(nc.significance, 'high'); assert.equal(nc.source, 'audit-finding'); assert.equal(nc.ref, 'NC-' + I.todayStr().slice(0, 4) + '-001'); assert.ok(nc.requirement.includes('8.2'));
  const late = X.ncDerive(X.ncNormalize({ title: 'ن', actions: [{ what: 'أ', due: '2026-01-01' }] }), T0); assert.equal(late.late, true);
});

test('التدقيق: العدّادات والتحقق وبلا إجراء تصحيحي', () => {
  const a = X.audNormalize({ title: 'تدقيق', plannedDate: '2026-12-10', status: 'done', conclusion: 'ج', findings: [{ clause: '8.2', type: 'major', statement: 'أ' }, { clause: '4.1', type: 'ofi', statement: 'ب' }, { clause: 'غير', type: 'x', statement: 'ج' }] });
  const d = X.audDerive(a, T0); assert.deepEqual(JSON.parse(JSON.stringify(d.counts)), { conformity: 1, ofi: 1, minor: 0, major: 1 }); assert.equal(a.findings[2].clause, '4.1');
  assert.equal(X.audStats([a], T0)[4][0], 1);
  assert.ok(X.audValidate(X.audNormalize({ title: 'ت', plannedDate: '2026-12-10', status: 'done' })).length >= 1);
  assert.equal(X.nextAudRef([{ ref: 'AUD-2026-02' }], '2026-03-01'), 'AUD-2026-03');
});

test('مراجعة الإدارة: ملخصات المدخلات من السجلات', () => {
  const objs = [X.objNormalize({ title: 'أ', status: 'achieved' }), X.objNormalize({ title: 'ب', status: 'not-achieved' })];
  const ncs = [X.ncNormalize({ title: 'ن', status: 'open' }), X.ncNormalize({ title: 'م', status: 'closed', effResult: 'effective', effDate: '2026-11-01' })];
  const auds = [X.audNormalize({ title: 'ت', plannedDate: '2026-11-01', status: 'done', conclusion: 'ج', findings: [{ clause: '8.1', type: 'minor', statement: 'ك' }] })];
  const s = X.summarize(objs, ncs, auds, null, T0);
  assert.match(s.objectivesSummary, /2.*1 تحققت.*1 لم تتحقق/); assert.match(s.perfNC, /2.*1 مفتوحة.*1 مغلقة/); assert.match(s.perfAudit, /1 ثانوية/); assert.match(s.actionsUnmet, /ب/); assert.equal(s.perfCompliance, undefined);
  const r = X.revNormalize({ date: '2026-12-01', suitability: 'yes', adequacy: 'yes', effectiveness: 'partly', actions: [{ what: 'متابعة', due: '2026-01-01' }] }); assert.equal(X.revDerive(r, T0).late, true);
});

test('الاستيراد والتصدير: نوع الملف مطابق، يرفض التالف، يدمج دون حذف، وCSV آمن', () => {
  assert.equal(I.parseImport('iso-objectives', '{x').ok, false);
  assert.equal(I.parseImport('iso-objectives', JSON.stringify(I.exportPayload('iso-audits', []))).ok, false);
  assert.equal(I.parseImport('iso-objectives', JSON.stringify({ app: 'athar-green', kind: 'iso-objectives', records: [{ title: 'بلا id' }] })).ok, false);
  const m = I.mergeImport([{ id: 'a', updatedAt: '2026-01-01' }, { id: 'b', updatedAt: '2026-05-01' }], [{ id: 'a', updatedAt: '2026-06-01' }, { id: 'b', updatedAt: '2026-01-01' }, { id: 'c' }]);
  assert.deepEqual([m.added, m.updated, m.kept, m.merged.length], [1, 1, 1, 3]);
  const csv = I.toCSV(['ع'], [['=cmd()'], ['قال "نعم"']]); assert.equal(csv.charCodeAt(0), 0xfeff); assert.ok(csv.includes('"\'=cmd()"') && csv.includes('"قال ""نعم"""'));
});

test('الصفحات: إضافة هدف ثم تدقيق ← إجراء تصحيحي في قاعدة مستقلة، وبقاء البيانات', { skip }, async () => {
  const { JSDOM } = deps, idb = deps.fakeIDB; const wait = ms => new Promise(r => setTimeout(r, ms));
  const boot = async page => {
    const html = fs.readFileSync(path.join(ROOT, page), 'utf8'), dom = new JSDOM(html, { url: 'http://localhost/' + page, runScripts: 'outside-only', pretendToBeVisual: true }), w = dom.window;
    w.indexedDB = idb.indexedDB; w.IDBKeyRange = idb.IDBKeyRange; w.HTMLDialogElement.prototype.showModal = function () { this.setAttribute('open', ''); }; w.HTMLDialogElement.prototype.close = function () { this.removeAttribute('open'); }; w.confirm = () => true;
    for (const f of ['assets/iso/engine.js', 'assets/iso/logic.js', 'assets/iso/pages.js']) w.eval(fs.readFileSync(path.join(ROOT, f), 'utf8'));
    for (let i = 0; i < 60 && !w.document.querySelector('.cr-toolbar'); i++) await wait(25); return w;
  };
  let w = await boot('objectives.html'); assert.ok(w.document.getElementById('isoEmpty').textContent.includes('لا توجد أهداف'));
  [...w.document.querySelectorAll('.cr-actions button')].find(b => b.textContent === 'إضافة هدف').click();
  const f = w.document.querySelector('.cr-form'); f.querySelector('[data-f=title]').value = 'خفض الكهرباء'; f.querySelector('[data-f=baseline]').value = '100'; f.querySelector('[data-f=target]').value = '90'; f.querySelector('[data-f=current]').value = '95';
  f.dispatchEvent(new w.Event('submit', { cancelable: true })); await wait(150);
  assert.equal(w.document.querySelectorAll('.cr-card').length, 1); assert.equal(w.document.querySelector('.iso-progress b').textContent, '50%');
  w = await boot('internal-audit.html');
  [...w.document.querySelectorAll('.cr-actions button')].find(b => b.textContent === 'تخطيط تدقيق').click();
  const g = w.document.querySelector('.cr-form'); g.querySelector('[data-f=title]').value = 'تدقيق سنوي'; [...g.querySelectorAll('button')].find(b => b.textContent.startsWith('+')).click();
  const row = g.querySelector('.iso-list-row'); row.querySelector('[data-col=clause]').value = '8.2'; row.querySelector('[data-col=type]').value = 'major'; row.querySelector('[data-col=statement]').value = 'لم تُختبر خطة الطوارئ';
  g.dispatchEvent(new w.Event('submit', { cancelable: true })); await wait(150);
  [...w.document.querySelectorAll('.iso-finding button')].find(b => b.textContent.includes('إنشاء إجراء')).click(); await wait(250);
  assert.ok(w.document.querySelector('.iso-finding a'), 'صار الربط ظاهرًا');
  w = await boot('corrective-actions.html'); assert.equal(w.document.querySelectorAll('.cr-card').length, 1); assert.match(w.document.querySelector('.cr-card h3').textContent, /^NC-\d{4}-001/);
  const names = (await idb.indexedDB.databases()).map(d => d.name); assert.ok(names.includes('athar-green-iso') && !names.includes('athar-green-monitoring') && !names.includes('athar-green-compliance'));
});
