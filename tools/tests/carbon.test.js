'use strict';
// حسابات البصمة الكربونية المبسطة: تُشغَّل الصفحة الحقيقية ثم تُقارن النتيجة بحساب مستقل
// مبني على ثوابت IPCC المنشورة (وليس على نسخة من كود الموقع).
const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { ROOT, optionalDeps } = require('./helpers');

const deps = optionalDeps();
const skip = deps ? false : 'يتطلب npm install (jsdom)';
const KEY = 'athar_carbon_simple_v1';
const wait = ms => new Promise(r => setTimeout(r, ms));

// ثوابت مرجعية (IPCC 2006 جدول 1.2 و2.4، AR6 للـ GWP، AFEX 2023 لمعامل الشبكة المصرية)
const GWP = { CH4: 27, N2O: 273 };
const FUEL = {
  diesel:   { ncv: 43.0, co2: 74100, ch4: 10, n2o: 0.6 },
  natgas:   { ncv: 48.0, co2: 56100, ch4: 5,  n2o: 0.1 },
};
const GRID = 0.4499; // kg CO2/kWh
const tonnesFromGJ = (gj, f) => (gj * f.co2 + gj * f.ch4 * GWP.CH4 + gj * f.n2o * GWP.N2O) / 1e6;

async function run(items, extra = {}) {
  const { JSDOM } = deps;
  const fs = require('node:fs');
  const html = fs.readFileSync(path.join(ROOT, 'carbon-footprint.html'), 'utf8');
  // لا نحمّل الموارد الخارجية؛ ننفّذ سكربتات الصفحة المحلية بالترتيب نفسه (defer) على DOM حقيقي.
  const dom = new JSDOM(html, { url: 'http://localhost/carbon-footprint.html', runScripts: 'outside-only', pretendToBeVisual: true });
  dom.window.localStorage.setItem(KEY, JSON.stringify({ items, gridValue: null, gridSource: '', ...extra }));
  const srcs = [...html.matchAll(/<script[^>]*\ssrc="([^"?]+)[^"]*"/g)].map(m => m[1]).filter(f => !/^https?:/.test(f));
  for (const f of srcs) {
    const file = path.join(ROOT, f);
    if (fs.existsSync(file)) { try { dom.window.eval(fs.readFileSync(file, 'utf8')); } catch (e) { if (/carbon/.test(f)) throw e; } }
  }
  dom.window.document.dispatchEvent(new dom.window.Event('DOMContentLoaded'));
  const w = dom.window;
  for (let i = 0; i < 40 && !w.document.getElementById('csTotal')?.textContent.trim(); i++) await wait(100);
  const out = {
    total: w.document.getElementById('csTotal').textContent, s1: w.document.getElementById('csS1').textContent, s2: w.document.getElementById('csS2').textContent,
  };
  w.close(); return out;
}
const num = s => Number(String(s).replace(/,/g, ''));
const close = (actual, expected, tol = 0.0006) => assert.ok(Math.abs(num(actual) - expected) <= tol, `المعروض ${actual} والمتوقع ${expected.toFixed(4)}`);
const item = o => ({ id: 'i' + Math.random(), month: '2026-01', note: '', ...o });

test('كهرباء: 1000 kWh × معامل الشبكة = 0.4499 طن (نطاق 2)', { skip }, async () => {
  const r = await run([item({ type: 'electricity', qty: 1000, unit: 'kWh' })]);
  close(r.total, 1000 * GRID / 1000); close(r.s2, 0.4499); assert.equal(num(r.s1), 0);
});

test('معامل شبكة مخصص يحل محل المعامل الافتراضي', { skip }, async () => {
  const r = await run([item({ type: 'electricity', qty: 1000, unit: 'kWh' })], { gridValue: 0.6, gridSource: 'فاتورة' });
  close(r.s2, 0.6);
});

test('سولار ثابت: 10000 لتر (كثافة 0.8439، NCV 43) = حساب IPCC المستقل', { skip }, async () => {
  const gj = 10000 * 0.8439 * 43.0 / 1000; // كمية كبيرة ليظهر أثر CH4 وN2O في الخانات المعروضة
  const r = await run([item({ type: 'diesel', qty: 10000, unit: 'L', use: 'stat' })]);
  close(r.total, tonnesFromGJ(gj, FUEL.diesel)); close(r.s1, tonnesFromGJ(gj, FUEL.diesel)); assert.equal(num(r.s2), 0);
});

test('غاز طبيعي: إدخال الطاقة مباشرة بالـ GJ', { skip }, async () => {
  const r = await run([item({ type: 'gas', qty: 5000, unit: 'GJ', use: 'stat' })]);
  close(r.total, tonnesFromGJ(5000, FUEL.natgas));
});

test('غاز تبريد: كمية متسربة × GWP', { skip }, async () => {
  const { JSDOM } = deps; // GWP من ملف المعاملات نفسه ليُختبر الربط بين الكمية والمعامل
  const w0 = new JSDOM('', { runScripts: 'outside-only' }).window;
  w0.eval(require('node:fs').readFileSync(path.join(ROOT, 'assets/carbon-factors.js'), 'utf8'));
  const gas = w0.ATHAR_CARBON_FACTORS.refrigerants[0];
  const r = await run([item({ type: 'refrigerant', qty: 2, unit: 'kg', gas: gas.id })]);
  close(r.total, 2 * gas.gwp / 1000);
});

test('الإجمالي = نطاق 1 + نطاق 2 عند خلط عدة مصادر', { skip }, async () => {
  const r = await run([
    item({ type: 'electricity', qty: 2000, unit: 'kWh' }),
    item({ type: 'diesel', qty: 1000, unit: 'L', use: 'stat' }),
    item({ type: 'gas', qty: 100, unit: 'GJ', use: 'stat' }),
  ]);
  close(r.total, num(r.s1) + num(r.s2), 0.002);
  close(r.s2, 2000 * GRID / 1000);
});

test('بلا بيانات: كل الأرقام صفر', { skip }, async () => {
  const r = await run([]);
  assert.equal(num(r.total), 0);
});
