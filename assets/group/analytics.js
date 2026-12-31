/* أثر أخضر — صفحة المجموعة: وحدة «analytics» (مقتطعة من group.js دون تغيير في المنطق). */
window.AtharGroup.define('analytics', function (ctx) {
  'use strict';
  const { $, state, group, els } = ctx;
  // دوال من وحدات أخرى (ربط متأخر وقت الاستدعاء)
  const esc = (...args) => ctx.fn.esc(...args);
  const groupIndicators = (...args) => ctx.fn.groupIndicators(...args);
  const currentInstitution = (...args) => ctx.fn.currentInstitution(...args);
  const recordsForIndicator = (...args) => ctx.fn.recordsForIndicator(...args);

  function renderGroupAnalytics() {
    if (!els.chartIndicatorSelect || !els.chartBasisSelect || !els.groupChart) return;
    const indicators = groupIndicators();
    if (!state.chartIndicatorId || !indicators.some(item => String(item.id) === String(state.chartIndicatorId))) {
      const firstWithReadings = indicators.find(item => recordsForIndicator(item.id).length);
      state.chartIndicatorId = String(firstWithReadings?.id || indicators[0]?.id || '');
    }
    els.chartIndicatorSelect.innerHTML = indicators.map(item => `<option value="${item.id}">${esc(item.name)}</option>`).join('');
    els.chartIndicatorSelect.value = state.chartIndicatorId;
    const rows = recordsForIndicator(state.chartIndicatorId);
    const bases = [...new Set(rows.map(row => String(row.measurementBasis || '').trim()).filter(Boolean))];
    if (!state.chartBasis || !bases.includes(state.chartBasis)) state.chartBasis = bases[0] || '';
    els.chartBasisSelect.innerHTML = bases.length ? bases.map(basis => `<option value="${esc(basis)}">${esc(basis)}</option>`).join('') : '<option value="">لا توجد فترات مسجلة</option>';
    els.chartBasisSelect.value = state.chartBasis;
    const basisRows = rows.filter(row => String(row.measurementBasis || '').trim() === state.chartBasis);
    const locations = [...new Set(basisRows.map(row => String(row.location || '').trim()).filter(Boolean))];
    if (!state.chartLocation || !locations.includes(state.chartLocation)) state.chartLocation = locations[0] || '';
    els.chartLocationSelect.innerHTML = locations.length ? locations.map(location => `<option value="${esc(location)}">${esc(location)}</option>`).join('') : '<option value="">لا توجد نقاط قياس</option>';
    els.chartLocationSelect.value = state.chartLocation;
    const filtered = basisRows.filter(row => String(row.location || '').trim() === state.chartLocation);
    const activeInst = currentInstitution();
    const instRefEntry = activeInst?.institutionRefs?.[String(state.chartIndicatorId)];
    const instBounds = instRefEntry ? window.AtharMonitoring?.institutionRefBounds(instRefEntry) : null;
    const chart = window.AtharMonitoring?.svgLineChart(filtered, { institutionRef: instBounds ? { ref: instRefEntry, bounds: instBounds } : null }) || {svg:'',reason:'تعذر تحميل أدوات الرسم البياني.'};
    if (!currentInstitution()) {
      els.groupChart.innerHTML = '<div class="chart-empty">اختر المؤسسة لعرض الرسوم البيانية.</div>';
      els.groupChartSummary.innerHTML = '';
    } else if (!filtered.length) {
      els.groupChart.innerHTML = `<div class="chart-empty">لا توجد قراءات مسجلة لهذا المؤشر بهذه الفترة. ${esc(chart.reason || '')}</div>`;
      els.groupChartSummary.innerHTML = '';
    } else if (chart.reason) {
      els.groupChart.innerHTML = `<div class="chart-empty">${esc(chart.reason)}</div>`;
      els.groupChartSummary.innerHTML = '';
    } else {
      els.groupChart.innerHTML = chart.svg;
      els.groupChartSummary.innerHTML = `<span>عدد القراءات: <b>${chart.count}</b></span><span>أقل قراءة: <b>${chart.min.toLocaleString('en',{maximumFractionDigits:3})} ${esc(chart.unit)}</b></span><span>أعلى قراءة: <b>${chart.max.toLocaleString('en',{maximumFractionDigits:3})} ${esc(chart.unit)}</b></span><span>أحدث قراءة: <b>${chart.latest.toLocaleString('en',{maximumFractionDigits:3})} ${esc(chart.unit)}</b></span><span>نقطة القياس: <b>${esc(chart.location)}</b></span>${chart.refSkipped ? '<span class="chart-ref-note">لا يظهر مرجع المؤسسة في الرسم لاختلاف الوحدة أو أساس القياس.</span>' : ''}`;
    }
  }

  function renderGroupAlerts() {
    if (!els.groupAlerts) return;
    const active = currentInstitution();
    if (!active) { els.groupAlerts.innerHTML = '<div class="chart-empty">اختر مؤسسة لعرض مواعيد القياس والتنبيهات المسجلة.</div>'; return; }
    const alerts = window.AtharMonitoring?.buildAlerts(active,state.readings,group.id) || [];
    if (!alerts.length) { els.groupAlerts.innerHTML = '<div class="chart-empty">لا توجد تنبيهات أو مواعيد متابعة مسجلة لهذه المجموعة حاليًا. يمكنك تحديد موعد يدويًا من بطاقة المؤشر.</div>'; return; }
    const labels = {overdue:'متأخر',today:'اليوم',upcoming:'قادم',done:'تمت القراءة',legal:'مراجعة حد قانوني',guidance:'مراجعة إرشادية',review:'مراجعة مرجعية',institution:'مراجعة مرجع المؤسسة'};
    els.groupAlerts.innerHTML = alerts.map(alert => `<article class="group-alert-card ${esc(alert.level)}"><div class="group-alert-main"><span class="group-alert-badge">${esc(labels[alert.level] || 'تنبيه')}</span><b>${esc(alert.title)}</b><small>${esc(alert.group || group.label)} · ${esc(alert.indicator || '')} · <bdi dir="ltr">${esc(alert.dueDate || alert.date || '')}</bdi></small><p>${esc(alert.description || '')}</p>${alert.source ? `<small>المصدر: ${esc(alert.source)}</small>` : ''}</div>${alert.url ? `<a href="${esc(alert.url)}" target="_blank" rel="noopener">فتح المصدر ↗</a>` : ''}</article>`).join('');
  }



  return { renderGroupAnalytics, renderGroupAlerts };
});
