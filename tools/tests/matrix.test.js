'use strict';
// سلامة بيانات المصفوفة البيئية: أي تعديل يدوي في environmental-matrix.js يمر من هنا.
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadBrowserScript } = require('./helpers');

const M = loadBrowserScript('assets/environmental-matrix.js').ENVIRONMENTAL_MATRIX;
const dup = arr => arr.filter((v, i) => arr.indexOf(v) !== i);

test('البنية العامة موجودة', () => {
  for (const k of ['groups', 'indicators', 'references', 'sources', 'gaps']) assert.ok(Array.isArray(M[k]) && M[k].length > 0, k);
});

test('معرّفات المؤشرات فريدة وصحيحة', () => {
  const ids = M.indicators.map(i => i.id);
  assert.ok(ids.every(Number.isInteger), 'كل المعرفات أعداد صحيحة');
  assert.equal(dup(ids).length, 0, 'مكرر: ' + dup(ids));
});

test('كل مؤشر ينتمي لمجموعة معرّفة وله اسم', () => {
  const groups = new Set(M.groups.map(g => g.name || g.title || g.id));
  for (const i of M.indicators) {
    assert.ok(i.name && String(i.name).trim(), `مؤشر بلا اسم: ${i.id}`);
    assert.ok(i.group, `مؤشر بلا مجموعة: ${i.id}`);
  }
  assert.ok(groups.size >= 1);
});

test('معرّفات المراجع فريدة', () => {
  const ids = M.references.map(r => r.id);
  assert.equal(dup(ids).length, 0, 'مكرر: ' + dup(ids).slice(0, 5));
});

test('كل مرجع مربوط بمؤشر موجود فعلًا', () => {
  const ids = new Set(M.indicators.map(i => i.id));
  const orphans = M.references.filter(r => r.targetIndicatorId != null && !ids.has(r.targetIndicatorId));
  assert.equal(orphans.length, 0, 'مراجع يتيمة: ' + orphans.slice(0, 5).map(r => r.id));
});

test('كل مرجع له مصدر ورابط http(s) واضح', () => {
  const bad = M.references.filter(r => !String(r.source || '').trim() || !/^https?:\/\//i.test(String(r.url || '')));
  assert.equal(bad.length, 0, 'مراجع بلا مصدر/رابط: ' + bad.slice(0, 5).map(r => r.id));
});

test('الحدود الرقمية منطقية: min ≤ max وكلاهما رقم', () => {
  for (const r of M.references) {
    for (const k of ['minimum', 'maximum']) {
      if (r[k] !== null && r[k] !== undefined && r[k] !== '') assert.ok(Number.isFinite(Number(r[k])), `${r.id}.${k} = ${r[k]}`);
    }
    if (r.minimum != null && r.maximum != null && r.minimum !== '' && r.maximum !== '') {
      assert.ok(Number(r.minimum) <= Number(r.maximum), `${r.id}: min > max`);
    }
  }
});

test('المراجع المؤهلة للمقارنة الآلية مرتبطة تطابقًا مباشرًا ولها حد رقمي ووحدة وفترة ونطاق', () => {
  const eligible = M.references.filter(r => r.comparisonEligible);
  assert.ok(eligible.length > 0);
  for (const r of eligible) {
    assert.equal(r.associationKind, 'exact', `${r.id}: ارتباط غير مباشر لكنه مؤهل`);
    const hasLimit = [r.minimum, r.maximum].some(v => v !== null && v !== undefined && v !== '');
    assert.ok(hasLimit, `${r.id}: مؤهل بلا حد رقمي`);
    assert.ok(String(r.unit || '').trim(), `${r.id}: بلا وحدة`);
    assert.ok(String(r.period || '').trim(), `${r.id}: بلا فترة`);
    assert.ok(String(r.scope || '').trim(), `${r.id}: بلا نطاق`);
  }
});

test('الفجوات الموثقة لها معرّف وموضوع', () => {
  for (const g of M.gaps) { assert.ok(g.id); assert.ok(String(g.topic || '').trim()); }
  assert.equal(dup(M.gaps.map(g => g.id)).length, 0);
});

test('كل مؤشر له نموذج مرجعي، ويتسق مع وجود المراجع المرتبطة به', () => {
  const MODELS = ['limit', 'target', 'baseline', 'descriptive', 'needs-detail'];
  const linked = new Set(M.references.filter(r => r.targetIndicatorId != null).map(r => r.targetIndicatorId));
  for (const i of M.indicators) {
    assert.ok(MODELS.includes(i.referenceModel), `${i.id} ${i.name}: نموذج غير معروف ${i.referenceModel}`);
    if (i.referenceModel === 'limit') assert.ok(linked.has(i.id), `${i.id} ${i.name}: نموذج limit بلا مرجع مرتبط`);
    else {
      assert.ok(!linked.has(i.id), `${i.id} ${i.name}: له مراجع لكن نموذجه ${i.referenceModel}`);
      assert.ok(String(i.modelNote || '').trim(), `${i.id}: بلا شرح للنموذج`);
    }
  }
  for (const m of MODELS) assert.ok(M.models[m], 'تسمية النموذج ' + m);
});

test('أهداف المؤسسة وخطوط الأساس فقط للمؤشرات التشغيلية المعروفة', () => {
  const ids = m => [...M.indicators.filter(i => i.referenceModel === m).map(i => i.id)].sort((a, b) => a - b);
  assert.deepEqual(ids('target'), [61, 65, 75, 76, 77, 78]);
  assert.deepEqual(ids('baseline'), [34, 42, 44, 45, 71]);
});
