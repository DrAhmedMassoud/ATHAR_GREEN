/* أثر أخضر — البصمة الكربونية المتقدمة: وحدة «calculator» (مقتطعة دون تغيير في المنطق). */
window.AtharCarbon.define('calculator', function (ctx) {
  'use strict';
  const { FACTORS, $ } = ctx;
  // دوال من وحدات أخرى (ربط متأخر وقت الاستدعاء)
  const esc = (...args) => ctx.fn.esc(...args);
  const getGwp = (...args) => ctx.fn.getGwp(...args);
  const demoNumber = (...args) => ctx.fn.demoNumber(...args);

  function calculateDemo() {
    const type = $('#demoCalculationType').value;
    const quantity = Number($('#demoQuantity').value);
    const result = $('#demoCalculatorResult');
    if (!Number.isFinite(quantity) || quantity <= 0) {
      result.innerHTML = '<p class="carbon-calculator-error">أدخل كمية أكبر من صفر لعرض المثال.</p>';
      return;
    }
    if (type === 'stationary' || type === 'mobile') {
      const factor = (type === 'stationary' ? FACTORS.stationary : FACTORS.mobile).find(item => item.id === $('#demoFactorSelect').value);
      if (!factor) return;
      const co2 = quantity * factor.co2 / 1000;
      const ch4 = quantity * factor.ch4 / 1000;
      const n2o = quantity * factor.n2o / 1000;
      const ch4Co2e = ch4 * getGwp('CH4');
      const n2oCo2e = n2o * getGwp('N2O');
      const totalKg = co2 + ch4Co2e + n2oCo2e;
      const totalTonnes = totalKg / 1000;
      const mobileNote = type === 'mobile' ? 'CO₂ من جدول IPCC 3.2.1، وCH₄/N₂O من الفئة التمثيلية في جدول 3.2.2.' : 'قيم Tier 1 لفئة Commercial / Institutional من جدول IPCC 2.4.';
      result.innerHTML = `
        <div class="carbon-calculator-result-top"><div><span>النتيجة المحسوبة في المثال</span><strong>${demoNumber(totalTonnes, 8)} <small>tCO₂e</small></strong></div><b>${type === 'stationary' ? 'وقود ثابت' : 'وقود مركبات'}</b></div>
        <div class="carbon-calculator-math">${demoNumber(quantity, 4)} GJ × معامل الغاز (kg/TJ) ÷ 1,000 = كتلة الغاز (kg)</div>
        <div class="carbon-factor-values">
          <div><span>معامل CO₂</span><strong>${demoNumber(factor.co2, 2)}</strong><small>kg/TJ</small></div>
          <div><span>معامل CH₄</span><strong>${demoNumber(factor.ch4, 3)}</strong><small>kg/TJ</small></div>
          <div><span>معامل N₂O</span><strong>${demoNumber(factor.n2o, 4)}</strong><small>kg/TJ</small></div>
        </div>
        <div class="carbon-calculator-breakdown">
          <div><span>CO₂ الناتج</span><b>${demoNumber(co2, 6)} kg CO₂e</b></div>
          <div><span>CH₄ الناتج</span><b>${demoNumber(ch4, 8)} kg × 27 = ${demoNumber(ch4Co2e, 6)} kg CO₂e</b></div>
          <div><span>N₂O الناتج</span><b>${demoNumber(n2o, 8)} kg × 273 = ${demoNumber(n2oCo2e, 6)} kg CO₂e</b></div>
          <div class="is-total"><span>الإجمالي</span><b>${demoNumber(totalKg, 6)} kg CO₂e = ${demoNumber(totalTonnes, 8)} tCO₂e</b></div>
        </div>
        <p class="carbon-calculator-source">${esc(factor.source)}. ${esc(factor.limitation)} ${esc(mobileNote)}</p>`;
      return;
    }
    if (type === 'refrigerant') {
      const gas = FACTORS.refrigerants.find(item => item.id === $('#demoFactorSelect').value);
      if (!gas) return;
      const kgCo2e = quantity * gas.gwp;
      result.innerHTML = `
        <div class="carbon-calculator-result-top"><div><span>النتيجة المحسوبة في المثال</span><strong>${demoNumber(kgCo2e / 1000, 8)} <small>tCO₂e</small></strong></div><b>غاز تبريد</b></div>
        <div class="carbon-calculator-math">${demoNumber(quantity, 4)} kg × GWP100 (${demoNumber(gas.gwp, 0)}) = ${demoNumber(kgCo2e, 6)} kg CO₂e</div>
        <div class="carbon-calculator-breakdown"><div><span>الغاز</span><b>${esc(gas.label)}</b></div><div><span>GWP100</span><b>${demoNumber(gas.gwp, 0)} kg CO₂e/kg</b></div><div class="is-total"><span>الإجمالي</span><b>${demoNumber(kgCo2e, 6)} kg CO₂e = ${demoNumber(kgCo2e / 1000, 8)} tCO₂e</b></div></div>
        <p class="carbon-calculator-source">المصدر: IPCC AR6 WGIII Annex II, Table 9. أدخل كتلة التسرب الفعلية، وليس شحنة الجهاز الاسمية.</p>`;
      return;
    }
    const factor = Number($('#demoElectricityFactor').value);
    if (!Number.isFinite(factor) || factor <= 0) {
      result.innerHTML = '<p class="carbon-calculator-error">أدخل معامل كهرباء أكبر من صفر.</p>';
      return;
    }
    const kgCo2e = quantity * factor;
    result.innerHTML = `
      <div class="carbon-calculator-result-top"><div><span>النتيجة المحسوبة في المثال</span><strong>${demoNumber(kgCo2e / 1000, 8)} <small>tCO₂e</small></strong></div><b>كهرباء مشتراة</b></div>
      <div class="carbon-calculator-math">${demoNumber(quantity, 4)} kWh × ${demoNumber(factor, 6)} kg CO₂e/kWh = ${demoNumber(kgCo2e, 6)} kg CO₂e</div>
      <div class="carbon-calculator-breakdown"><div><span>كمية النشاط</span><b>${demoNumber(quantity, 4)} kWh</b></div><div><span>معامل المثال</span><b>${demoNumber(factor, 6)} kg CO₂e/kWh</b></div><div class="is-total"><span>الإجمالي</span><b>${demoNumber(kgCo2e, 6)} kg CO₂e = ${demoNumber(kgCo2e / 1000, 8)} tCO₂e</b></div></div>
      <p class="carbon-calculator-source">معامل ${demoNumber(factor, 4)} المعروض افتراضيًا مأخوذ من AFEX 2023 (Combined Margin) كمثال تعليمي فقط. لا يملأ أو يعتمد تلقائيًا في سجلات المؤسسة.</p>`;
  }


  return { calculateDemo };
});
