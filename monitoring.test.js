'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadBrowserScript } = require('./helpers');

const M = loadBrowserScript('monitoring-tools.js').AtharMonitoring;

// قراءة ومرجع صالحان تمامًا للمقارنة الآلية؛ كل اختبار يكسر شرطًا واحدًا فقط.
function fixture(over = {}, refOver = {}) {
  const institution = { id: 'inst-1', name: 'مؤسسة' };
  const reading = {
    id: 'r-1', institutionId: 'inst-1', indicatorId: 5, group: '1. الهواء المحيط', indicator: 'PM10',
    value: '120', unit: 'µg/m³', measurementBasis: '24 ساعة', date: '2026-12-01',
    referenceScopeConfirmed: true, measurementMethodConfirmed: true, testMethod: 'EPA 40 CFR 50',
    referenceSnapshot: {
      id: 'ref-1', indicatorId: 5, targetIndicatorId: 5, associationKind: 'exact', comparisonEligible: true,
      source: 'قانون 4 لسنة 1994', url: 'https://example.org/law', scope: 'هواء محيط', period: '24 ساعة',
      unit: 'µg/m³', minimum: null, maximum: 150, type: 'حد قانوني مصري',
      verification: 'متحقق من نص الجريدة المنشور', automationEligible: true,
      ...refOver,
    },
    ...over,
  };
  return { institution, reading };
}

test('toNumber يقرأ الأرقام العربية والإنجليزية ويرفض غير الرقمي', () => {
  assert.equal(M.toNumber('١٢٫٥'), 12.5);
  assert.equal(M.toNumber('1,250.5'), 1250.5);
  assert.equal(M.toNumber(' 3e2 '), 300);
  assert.equal(M.toNumber(''), null);
  assert.equal(M.toNumber('abc'), null);
  assert.equal(M.toNumber(null), null);
  assert.equal(M.toNumber('12abc'), null);
});

test('قراءة مكتملة الشروط مؤهلة للمقارنة', () => {
  const { institution, reading } = fixture();
  const v = M.validateReferenceComparison(reading, institution);
  assert.equal(v.reasons.length, 0, v.reasons.join(' | '));
  assert.equal(v.eligible, true);
});

test('بدون مرجع: غير مؤهلة', () => {
  const { institution, reading } = fixture({ referenceSnapshot: undefined });
  assert.equal(M.validateReferenceComparison(reading, institution).eligible, false);
});

const BREAKERS = [
  ['وحدة مختلفة', { unit: 'mg/L' }, {}],
  ['أساس قياس مختلف', { measurementBasis: 'ساعة واحدة' }, {}],
  ['نطاق المرجع غير مؤكد', { referenceScopeConfirmed: false }, {}],
  ['طريقة القياس غير مؤكدة', { measurementMethodConfirmed: false }, {}],
  ['طريقة الاختبار غير مسجلة', { testMethod: '' }, {}],
  ['قيمة غير رقمية', { value: 'غير مقاس' }, {}],
  ['مؤشر مختلف', { indicatorId: 6 }, {}],
  ['مؤسسة مختلفة', { institutionId: 'other' }, {}],
  ['رابط المصدر غير صالح', {}, { url: 'ftp://x' }],
  ['مرجع معلوماتي فقط', {}, { comparisonEligible: false }],
  ['ارتباط غير مباشر', {}, { associationKind: 'related' }],
  ['بدون حد رقمي', {}, { maximum: null, minimum: null }],
];
for (const [name, readingOver, refOver] of BREAKERS) {
  test(`المقارنة الآلية تتعطل: ${name}`, () => {
    const { institution, reading } = fixture(readingOver, refOver);
    const v = M.validateReferenceComparison(reading, institution);
    assert.equal(v.eligible, false);
    assert.ok(v.reasons.length >= 1);
  });
}

test('لا تحويل تلقائي للوحدات: µg/m³ مقابل ug/m3 يُعدّ اختلافًا', () => {
  const { institution, reading } = fixture({ unit: 'ug/m3' });
  assert.equal(M.validateReferenceComparison(reading, institution).eligible, false);
});

test('الأرقام العربية في القيمة تُقبل', () => {
  const { institution, reading } = fixture({ value: '١٦٠' });
  const alert = M.referenceExceedanceAlert(reading, institution);
  assert.ok(alert, 'يجب أن ينتج تنبيهًا لأن 160 > 150');
});

test('تنبيه التجاوز: أعلى من الحد القانوني الموثق', () => {
  const { institution, reading } = fixture({ value: '151' });
  const a = M.referenceExceedanceAlert(reading, institution);
  assert.equal(a.level, 'legal');
  assert.match(a.direction, /أعلى/);
  assert.match(a.comparisonStatus, /ليست حكم امتثال/);
});

test('لا تنبيه عند القيمة تحت الحد أو عند الحد بالضبط (الحد غير شامل)', () => {
  assert.equal(M.referenceExceedanceAlert(fixture({ value: '149.9' }).reading, fixture().institution), null);
  assert.equal(M.referenceExceedanceAlert(fixture({ value: '150' }).reading, fixture().institution), null);
});

test('الحد شامل: القيمة المساوية تُنبّه', () => {
  const { institution, reading } = fixture({ value: '150' }, { maximumInclusive: true });
  assert.ok(M.referenceExceedanceAlert(reading, institution));
});

test('الحد الأدنى: قيمة أقل تنبّه', () => {
  const { institution, reading } = fixture({ value: '5' }, { minimum: 6.5, maximum: 8.5 });
  const a = M.referenceExceedanceAlert(reading, institution);
  assert.match(a.direction, /أقل/);
});

test('مرجع إرشادي (WHO) يعطي مستوى guidance وليس legal', () => {
  const { institution, reading } = fixture({ value: '200' }, { type: 'قيمة إرشادية WHO', verification: 'يلزم مطابقة', automationEligible: false });
  assert.equal(M.referenceExceedanceAlert(reading, institution).level, 'guidance');
});

test('حد قانوني غير متحقق منه يعطي review وليس legal', () => {
  const { institution, reading } = fixture({ value: '200' }, { verification: 'يلزم مطابقة النسخة الرسمية', automationEligible: false });
  assert.equal(M.referenceExceedanceAlert(reading, institution).level, 'review');
});

test('مرجع تصنيف RCRA لا يُعرض كحكم امتثال محلي', () => {
  const { institution, reading } = fixture({ value: '200' }, { alertMode: 'hazard-classification', type: 'مرجع دولي' });
  const a = M.referenceExceedanceAlert(reading, institution);
  assert.match(a.comparisonStatus, /وليس حكم امتثال محليًا/);
});

test('buildAlerts: بدون مؤسسة تعيد قائمة فارغة', () => {
  assert.equal(M.buildAlerts(null, []).length, 0);
});

const plan = (dueDate, over = {}) => ({ id: 'inst-1', monitoringPlan: { '1:5': { groupId: 1, indicatorId: 5, dueDate, ...over } } });
const iso = offset => { const d = new Date(); d.setDate(d.getDate() + offset); return d.toISOString().slice(0, 10); };
const levelOf = (inst, readings = []) => M.buildAlerts(inst, readings).map(a => a.level);

test('buildAlerts: موعد ماضٍ بلا قراءة = overdue', () => {
  assert.deepEqual([...levelOf(plan('2020-01-01'))], ['overdue']);
});

test('buildAlerts: موعد اليوم = today، وموعد قادم = upcoming', () => {
  assert.deepEqual([...levelOf(plan(iso(0)))], ['today']);
  assert.deepEqual([...levelOf(plan(iso(30)))], ['upcoming']);
});

test('buildAlerts: قراءة في تاريخ الموعد أو بعده = done', () => {
  const r = [{ id: 'a', institutionId: 'inst-1', indicatorId: 5, date: '2020-01-01', value: '1' }];
  assert.deepEqual([...levelOf(plan('2020-01-01'), r)], ['done']);
});

test('buildAlerts: القراءة المؤرشفة أو قبل الموعد أو لمؤسسة أخرى لا تُلغي التأخر', () => {
  const base = { id: 'a', institutionId: 'inst-1', indicatorId: 5, date: '2020-02-01', value: '1' };
  assert.deepEqual([...levelOf(plan('2020-01-01'), [{ ...base, archivedAt: '2020-03-01' }])], ['overdue']);
  assert.deepEqual([...levelOf(plan('2020-03-01'), [base])], ['overdue']);
  assert.deepEqual([...levelOf(plan('2020-01-01'), [{ ...base, institutionId: 'other' }])], ['overdue']);
});

test('buildAlerts: خطة بلا تاريخ أو بلا مؤشر تُتجاهل', () => {
  assert.equal(M.buildAlerts(plan(''), []).length, 0);
  assert.equal(M.buildAlerts(plan('2020-01-01', { indicatorId: 0 }), []).length, 0);
});

test('buildAlerts: فلتر المجموعة يستبعد خطط المجموعات الأخرى', () => {
  assert.equal(M.buildAlerts(plan('2020-01-01'), [], 1).length, 1);
  assert.equal(M.buildAlerts(plan('2020-01-01'), [], 2).length, 0);
});

test('buildAlerts: الترتيب overdue ثم legal', () => {
  const { reading } = fixture({ value: '999' });
  const inst = plan('2020-01-01', { indicatorId: 9 });
  const levels = [...M.buildAlerts(inst, [reading]).map(a => a.level)];
  assert.deepEqual(levels, ['overdue', 'legal']);
});
