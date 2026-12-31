'use strict';
// تثبيت قيم معاملات الانبعاث المنشورة: أي تغيير فيها يجب أن يكون مقصودًا وموثقًا بمصدر.
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadBrowserScript } = require('./helpers');

const F = loadBrowserScript('assets/carbon-factors.js').ATHAR_CARBON_FACTORS;

test('GWP100 حسب IPCC AR6', () => {
  assert.equal(F.gwp100.CO2.value, 1);
  assert.equal(F.gwp100.CH4.value, 27);
  assert.equal(F.gwp100.N2O.value, 273);
});

test('معامل شبكة الكهرباء المصرية AFEX 2023 = 0.4499 kg CO2/kWh', () => {
  assert.equal(F.electricity.egyptAfex2023.value, 0.4499);
  assert.equal(F.electricity.egyptAfex2023.year, 2023);
});

test('معاملات الوقود الثابت (IPCC 2006 جدول 2.4)', () => {
  const by = Object.fromEntries(F.stationary.map(x => [x.id, x]));
  assert.deepEqual([by['stationary-diesel'].co2, by['stationary-diesel'].ch4, by['stationary-diesel'].n2o], [74100, 10, 0.6]);
  assert.deepEqual([by['stationary-natural-gas'].co2, by['stationary-natural-gas'].ch4, by['stationary-natural-gas'].n2o], [56100, 5, 0.1]);
});

test('كل معامل وقود له مصدر وحدود موثقة', () => {
  for (const f of F.stationary.concat(F.mobile)) {
    assert.ok(f.id && f.source && f.limitation, `معامل ناقص التوثيق: ${f.id}`);
    for (const k of ['co2', 'ch4', 'n2o']) assert.ok(Number.isFinite(f[k]) && f[k] >= 0, `${f.id}.${k}`);
  }
});

test('غازات التبريد لها GWP موجب ومعرّف فريد', () => {
  const ids = F.refrigerants.map(r => r.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const r of F.refrigerants) assert.ok(r.gwp > 0, r.id);
});
