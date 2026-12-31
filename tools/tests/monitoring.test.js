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

// ===== مرجع المؤسسة (هدف / خط أساس / حد من تصريح) =====
const instWith = (ref, extra = {}) => ({ id: 'inst-1', institutionRefs: { 61: { indicatorId: 61, groupId: 9, group: 'المخلفات الصلبة', indicator: 'الكمية', unit: 'kg/day', ...ref } }, ...extra });
const rd = (value, over = {}) => ({ id: 'r' + value, institutionId: 'inst-1', indicatorId: 61, value: String(value), unit: 'kg/day', measurementBasis: 'يومي', date: '2026-12-01', ...over });
const ev = (ref, readings) => M.evaluateInstitutionRef(instWith(ref), 61, readings);

test('حدود المرجع: هدف أقل = max، هدف أعلى = min', () => {
  assert.deepEqual({ ...M.institutionRefBounds({ kind: 'target', direction: 'lower', targetValue: '100' }) }, { min: null, max: 100 });
  assert.deepEqual({ ...M.institutionRefBounds({ kind: 'target', direction: 'higher', targetValue: '60' }) }, { min: 60, max: null });
});

test('حدود المرجع: خط الأساس ± هامش، والحد من التصريح', () => {
  assert.deepEqual({ ...M.institutionRefBounds({ kind: 'baseline', baselineValue: 7.5, tolerance: 0.5 }) }, { min: 7, max: 8 });
  assert.deepEqual({ ...M.institutionRefBounds({ kind: 'limit', minimum: '6', maximum: '9' }) }, { min: 6, max: 9 });
  assert.deepEqual({ ...M.institutionRefBounds({ kind: 'limit', maximum: '50' }) }, { min: null, max: 50 });
});

test('مدخلات ناقصة أو غير منطقية = لا حدود', () => {
  assert.equal(M.institutionRefBounds({ kind: 'target', targetValue: '' }), null);
  assert.equal(M.institutionRefBounds({ kind: 'baseline', baselineValue: 7 }), null);
  assert.equal(M.institutionRefBounds({ kind: 'baseline', baselineValue: 7, tolerance: -1 }), null);
  assert.equal(M.institutionRefBounds({ kind: 'limit' }), null);
  assert.equal(M.institutionRefBounds({ kind: 'limit', minimum: 9, maximum: 6 }), null);
  assert.equal(M.institutionRefBounds({ kind: 'other', maximum: 1 }), null);
  assert.equal(M.institutionRefBounds(null), null);
});

test('التقييم: ضمن / أعلى / أقل (الحد المساوي ضمن النطاق)', () => {
  const t = { kind: 'target', direction: 'lower', targetValue: 100, unit: 'kg/day', basis: 'يومي' };
  assert.equal(ev(t, [rd(100)]).status, 'within');
  assert.equal(ev(t, [rd(90)]).status, 'within');
  assert.equal(ev(t, [rd(100.5)]).status, 'above');
  const hi = { kind: 'target', direction: 'higher', targetValue: 60, unit: '%', basis: '' };
  assert.equal(ev(hi, [rd(55, { unit: '%' })]).status, 'below');
  assert.equal(ev(hi, [rd(60, { unit: '%' })]).status, 'within');
});

test('التقييم يأخذ آخر قراءة غير مؤرشفة فقط', () => {
  const t = { kind: 'target', direction: 'lower', targetValue: 100, unit: 'kg/day' };
  const rows = [rd(150, { date: '2026-12-05', archivedAt: '2026-12-06' }), rd(90, { date: '2026-12-02' }), rd(500, { date: '2026-11-01' })];
  assert.equal(ev(t, rows).status, 'within');
  assert.equal(ev(t, rows).value, 90);
});

test('لا مقارنة عند اختلاف الوحدة أو أساس القياس أو عدم رقمية القيمة أو غياب القراءات', () => {
  const t = { kind: 'target', direction: 'lower', targetValue: 100, unit: 'kg/day', basis: 'يومي' };
  assert.equal(ev(t, [rd(500, { unit: 'kg/month' })]).status, 'unit-mismatch');
  assert.equal(ev(t, [rd(500, { measurementBasis: 'شهري' })]).status, 'basis-mismatch');
  assert.equal(ev(t, [rd('غير مقاس')]).status, 'not-numeric');
  assert.equal(ev(t, []).status, 'no-reading');
  assert.equal(ev(t, [rd(5, { institutionId: 'other' })]).status, 'no-reading');
});

test('أساس القياس غير مطلوب إن لم يُدخل في المرجع', () => {
  const t = { kind: 'limit', maximum: 10, unit: 'kg/day', basis: '' };
  assert.equal(ev(t, [rd(50, { measurementBasis: 'أي شيء' })]).status, 'above');
});

test('تنبيهات المؤسسة: تظهر عند التجاوز فقط وبمستوى institution وبصياغة غير قانونية', () => {
  const inst = instWith({ kind: 'target', direction: 'lower', targetValue: 100, unit: 'kg/day', source: 'خطة 2027' });
  const bad = M.buildAlerts(inst, [rd(150)]);
  assert.equal(bad.length, 1);
  assert.equal(bad[0].level, 'institution');
  assert.match(bad[0].description, /ليس حدًا قانونيًا/);
  assert.equal(bad[0].source, 'خطة 2027');
  assert.equal(M.buildAlerts(inst, [rd(80)]).length, 0);
  assert.equal(M.buildAlerts(inst, [rd(150, { unit: 'kg/month' })]).length, 0, 'وحدة مختلفة لا تنتج تنبيهًا');
});

test('تنبيهات المؤسسة تحترم فلتر المجموعة وترتيب العرض', () => {
  const inst = instWith({ kind: 'limit', maximum: 10, unit: 'kg/day' }, { monitoringPlan: { '9:61': { groupId: 9, indicatorId: 61, dueDate: '2020-01-01', group: 'x', indicator: 'y' } } });
  assert.equal(M.buildAlerts(inst, [rd(50)], 1).length, 0);
  const all = M.buildAlerts(inst, [], 9);
  assert.deepEqual([...all.map(a => a.level)], ['overdue']);
  const levels = [...M.buildAlerts(inst, [rd(50, { date: '2019-01-01' })], 9).map(a => a.level)];
  assert.deepEqual(levels, ['overdue', 'institution'], 'المتأخر يسبق تنبيه المؤسسة');
});

// ===== خط/نطاق مرجع المؤسسة في الرسم البياني =====
const chartRows = (vals, over = {}) => vals.map((v, i) => ({ value: String(v), unit: 'kg/day', measurementBasis: 'يومي', location: 'نقطة 1', date: `2026-12-0${i + 1}`, ...over }));
const refOpt = (ref) => ({ institutionRef: { ref: { unit: 'kg/day', basis: 'يومي', ...ref }, bounds: M.institutionRefBounds({ unit: 'kg/day', ...ref }) } });

test('الرسم بدون مرجع كما كان (لا خطوط مرجعية)', () => {
  const c = M.svgLineChart(chartRows([10, 20, 30]));
  assert.ok(c.svg);
  assert.doesNotMatch(c.svg, /chart-ref-/);
  assert.equal(c.refShown, false);
  assert.equal(c.refSkipped, false);
});

test('هدف أقل: خط واحد بعلامة ≤ ويُوسّع المقياس ليشمله', () => {
  const plain = M.svgLineChart(chartRows([10, 20, 30]));
  const c = M.svgLineChart(chartRows([10, 20, 30]), refOpt({ kind: 'target', direction: 'lower', targetValue: 100 }));
  assert.equal(c.refShown, true);
  assert.equal((c.svg.match(/class="chart-ref-line"/g) || []).length, 1);
  assert.match(c.svg, /≤ 100/);
  assert.match(c.svg, /هدف المؤسسة/);
  assert.doesNotMatch(c.svg, /chart-ref-band/);
  assert.notEqual(c.svg, plain.svg);
  assert.equal(c.max, 30, 'ملخص القراءات لا يتأثر بقيمة المرجع');
});

test('خط الأساس ± هامش: نطاق مظلل وخطان', () => {
  const c = M.svgLineChart(chartRows([7.5, 7.9, 8.2]), refOpt({ kind: 'baseline', baselineValue: 8, tolerance: 0.5 }));
  assert.match(c.svg, /chart-ref-band/);
  assert.equal((c.svg.match(/class="chart-ref-line"/g) || []).length, 2);
  assert.match(c.svg, /≥ 7\.5/);
  assert.match(c.svg, /≤ 8\.5/);
});

test('لا يُرسم المرجع عند اختلاف الوحدة أو أساس القياس، ويُبلَّغ بذلك', () => {
  const a = M.svgLineChart(chartRows([10, 20, 30]), refOpt({ kind: 'target', direction: 'lower', targetValue: 100, unit: 'kg/month' }));
  assert.equal(a.refShown, false); assert.equal(a.refSkipped, true); assert.doesNotMatch(a.svg, /chart-ref-/);
  const b = M.svgLineChart(chartRows([10, 20, 30]), refOpt({ kind: 'target', direction: 'lower', targetValue: 100, basis: 'شهري' }));
  assert.equal(b.refSkipped, true);
});

test('أساس القياس الفارغ في المرجع لا يمنع الرسم', () => {
  const c = M.svgLineChart(chartRows([10, 20, 30]), refOpt({ kind: 'limit', maximum: 50, basis: '' }));
  assert.equal(c.refShown, true);
});
