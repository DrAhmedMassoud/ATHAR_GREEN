/* أثر أخضر — البصمة الكربونية المتقدمة: وحدة «ui» (مقتطعة دون تغيير في المنطق). */
window.AtharCarbon.define('ui', function (ctx) {
  'use strict';
  const { FACTORS, $, $$, state, els } = ctx;
  // دوال من وحدات أخرى (ربط متأخر وقت الاستدعاء)
  const esc = (...args) => ctx.fn.esc(...args);
  const fmt = (...args) => ctx.fn.fmt(...args);
  const demoNumber = (...args) => ctx.fn.demoNumber(...args);
  const calculateDemo = (...args) => ctx.fn.calculateDemo(...args);

  function renderInstitutionOptions() {
    const current = state.currentInstitutionId;
    els.institution.innerHTML = '<option value="">اختر المؤسسة…</option>' + state.institutions
      .slice().sort((a, b) => String(a.name).localeCompare(String(b.name), 'ar'))
      .map(item => `<option value="${esc(item.id)}">${esc(item.name)}${item.location ? ` – ${esc(item.location)}` : ''}</option>`).join('');
    els.institution.value = state.institutions.some(item => item.id === current) ? current : '';
  }

  function setEntryFormsEnabled(enabled) {
    [els.fuelForm, els.refrigerantForm, els.scope2Form].forEach(form => {
      if (!form) return;
      $$('input,select,textarea,button', form).forEach(control => { control.disabled = !enabled; });
    });
  }

  function showInventoryStatus(message, type = 'info') {
    els.inventoryStatus.textContent = message;
    els.inventoryStatus.className = `carbon-status ${type}`;
  }

  function renderFuelOptions() {
    const type = els.combustionType.value;
    const items = type === 'mobile' ? FACTORS.mobile : FACTORS.stationary;
    const current = els.fuelFactor.value;
    els.fuelFactor.innerHTML = items.map(item => `<option value="${esc(item.id)}">${esc(item.label)}</option>`).join('');
    if (items.some(item => item.id === current)) els.fuelFactor.value = current;
    renderFuelFactorHint();
  }

  function findFuelFactor(id) {
    return [...FACTORS.stationary, ...FACTORS.mobile].find(item => item.id === id) || null;
  }

  function renderFuelFactorHint() {
    const factor = findFuelFactor(els.fuelFactor.value);
    const type = els.combustionType.value;
    $('#fuelFactorHint').innerHTML = factor ? `<b>${type === 'mobile' ? 'مرجع احتراق المركبات' : 'مرجع الاحتراق الثابت'}:</b> ${esc(factor.source)}.<br><span>${esc(factor.limitation)}</span><br><small>المعاملات بوحدة kg gas/TJ على أساس القيمة الحرارية الصافية، وقيم GWP100 من IPCC AR6.</small>` : '';
  }

  function renderRefrigerantOptions() {
    els.refrigerant.innerHTML = FACTORS.refrigerants.map(item => `<option value="${esc(item.id)}">${esc(item.label)} — GWP100: ${fmt(item.gwp, 0)}</option>`).join('');
    renderRefrigerantHint();
  }

  function renderRefrigerantHint() {
    const item = FACTORS.refrigerants.find(row => row.id === els.refrigerant.value);
    $('#refrigerantFactorHint').innerHTML = item ? `<b>معامل الاحترار العالمي GWP100:</b> ${fmt(item.gwp, 0)} kg CO₂e/kg.<br><small>المصدر: IPCC AR6. أدخل كتلة الغاز التي تسربت فعليًا، وليس الشحنة الاسمية الكاملة للجهاز.</small>` : '';
  }

  function renderElectricityFactorHint() {
    const energyType = els.scope2EnergyType.value;
    const isElectricity = energyType === 'electricity';
    if (!isElectricity) els.electricityFactorMode.value = 'custom';
    const isCustom = !isElectricity || els.electricityFactorMode.value !== 'regional-reference';
    const unitLabel = isElectricity ? 'kg CO₂e/kWh' : 'kg CO₂e/GJ';
    const quantityLabel = {
      electricity: 'استهلاك الكهرباء (kWh)',
      steam: 'كمية البخار المشتَرى (GJ)',
      heat: 'كمية التدفئة / الحرارة المشتراة (GJ)',
      cooling: 'كمية التبريد المشتَرى (GJ)'
    }[energyType] || 'كمية الطاقة المشتراة';
    $('#scope2QuantityLabel').textContent = quantityLabel;
    els.scope2FactorModeWrap.hidden = !isElectricity;
    els.customElectricity.hidden = !isCustom;
    $('#customFactorLabel').textContent = `المعامل (${unitLabel})`;
    $('#scope2Form [name="quantity"]').placeholder = isElectricity ? 'من فاتورة الكهرباء أو قراءة العداد' : 'من فاتورة المورد أو سجل الطاقة';
    const factor = FACTORS.electricity.egyptAfex2023;
    if (!isElectricity) {
      const energyNames = { steam: 'البخار المشتَرى', heat: 'التدفئة / الحرارة المشتراة', cooling: 'التبريد المشتَرى' };
      $('#electricityFactorHint').innerHTML = `<b>لا يوجد معامل افتراضي مُدرج لـ${esc(energyNames[energyType])}.</b> أدخل معاملًا موثقًا من المورد أو مرجع مناسب بوحدة kg CO₂e/GJ، مع اسم المصدر وسنته. لن يحسب النظام قيمة افتراضية لهذه الطاقة.`;
      return;
    }
    $('#electricityFactorHint').innerHTML = isCustom
      ? '<b>معامل كهرباء بديل:</b> أدخل القيمة ومصدرها وسنتها. راجع وحدة المعامل ومنهجه ونطاقه قبل استخدامه في جرد مؤسسي.'
      : `<b>المعامل الحالي:</b> ${factor.value.toFixed(4)} kg CO₂/kWh · ${esc(factor.source)}.<br><span class="factor-caution">${esc(factor.limitation)}</span><br><small>تصنيف المصدر: Combined Margin كما ورد في AFEX؛ لا يصنفه النظام تلقائيًا كمتوسط Location-based.</small>`;
  }

  function switchTab(name) {
    const validNames = new Set(['overview', 'scope1', 'scope2', 'factors']);
    if (!validNames.has(name)) return false;
    els.tabs.forEach(tab => {
      const active = tab.dataset.carbonTab === name;
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-selected', String(active));
    });
    els.panels.forEach(panel => {
      const active = panel.dataset.carbonPanel === name;
      panel.hidden = false;
      panel.classList.toggle('active', active);
    });
    const activePanel = els.panels.find(panel => panel.dataset.carbonPanel === name);
    if (activePanel && window.history?.replaceState) {
      window.history.replaceState(null, '', `#${activePanel.id}`);
    }
    return true;
  }
  // Public click target keeps tab switching independent from asynchronous database initialization.
  window.atharCarbonSwitchTab = switchTab;

  function renderFactorSnapshotDetails(row) {
    const factor = row.factorSnapshot || {};
    const lines = [];
    if (factor.value !== undefined && factor.value !== null) lines.push(`معامل الانبعاث: ${fmt(factor.value, 6)} ${factor.unit || ''}`.trim());
    if (factor.sourceYear) lines.push(`سنة المعامل: ${factor.sourceYear}`);
    if (factor.method) lines.push(`المنهج / الأساس: ${factor.method}`);
    if (factor.gwp100 !== undefined) lines.push(`GWP100: ${fmt(factor.gwp100, 0)} kg CO₂e/kg`);
    if (factor.gwp) lines.push(`قيم GWP100 المستخدمة: CH₄ ${fmt(factor.gwp.CH4, 2)} · N₂O ${fmt(factor.gwp.N2O, 2)}`);
    if (factor.co2 !== undefined) lines.push(`معاملات IPCC: CO₂ ${fmt(factor.co2, 2)} · CH₄ ${fmt(factor.ch4, 2)} · N₂O ${fmt(factor.n2o, 2)} kg/TJ`);
    if (factor.combinedFactorKgPerGJ !== undefined) lines.push(`المعامل المجمع المحسوب: ${fmt(factor.combinedFactorKgPerGJ, 6)} kg CO₂e/GJ`);
    const source = factor.source || factor.sourceUrl || 'غير متاح';
    const sourceLine = `<p>${esc(source)}</p>`;
    const sourceLink = factor.sourceUrl ? `<p><a href="${esc(factor.sourceUrl)}" target="_blank" rel="noopener noreferrer">فتح المرجع ↗</a></p>` : '';
    return `${lines.map(line => `<p>${esc(line)}</p>`).join('')}${sourceLine}${sourceLink}${factor.limitation ? `<p>${esc(factor.limitation)}</p>` : ''}`;
  }

  function renderDemoFactorOptions() {
    const type = $('#demoCalculationType').value;
    const select = $('#demoFactorSelect');
    const factorWrap = $('#demoFactorWrap');
    const electricityWrap = $('#demoElectricityFactorWrap');
    const quantityLabel = $('#demoQuantityLabel');
    const quantity = $('#demoQuantity');
    const groups = {
      stationary: FACTORS.stationary,
      mobile: FACTORS.mobile,
      refrigerant: FACTORS.refrigerants
    };
    const isElectricity = type === 'electricity';
    factorWrap.hidden = isElectricity;
    electricityWrap.hidden = !isElectricity;
    select.innerHTML = '';
    if (!isElectricity) {
      const items = groups[type] || [];
      select.innerHTML = items.map(item => `<option value="${esc(item.id)}">${esc(item.label)}</option>`).join('');
    }
    if (type === 'refrigerant') {
      quantityLabel.textContent = 'كتلة الغاز المتسرب (kg)';
      quantity.value = '1';
    } else if (type === 'electricity') {
      quantityLabel.textContent = 'استهلاك الكهرباء (kWh)';
      quantity.value = '1000';
    } else {
      quantityLabel.textContent = 'كمية الطاقة الحرارية الصافية (GJ)';
      quantity.value = type === 'stationary' ? '2' : '1';
    }
    calculateDemo();
  }

  function renderFactorLibrary() {
    const fuelCards = (items, group, mobile = false) => items.map(item => {
      const source = mobile
        ? 'CO₂: IPCC 2006 Vol. 2, Ch. 3, Table 3.2.1؛ CH₄/N₂O: Table 3.2.2.'
        : item.source;
      return `<article class="carbon-factor-card">
        <span>${esc(group)}</span><h3>${esc(item.label)}</h3>
        <strong>معاملات الانبعاث · kg gas/TJ</strong>
        <div class="carbon-factor-values compact-values">
          <div><span>CO₂</span><b>${demoNumber(item.co2, 2)}</b><small>kg/TJ</small></div>
          <div><span>CH₄</span><b>${demoNumber(item.ch4, 3)}</b><small>kg/TJ</small></div>
          <div><span>N₂O</span><b>${demoNumber(item.n2o, 4)}</b><small>kg/TJ</small></div>
        </div>
        <p>${esc(source)}</p><small>${esc(item.limitation)}</small>
      </article>`;
    });
    const rows = [
      ...fuelCards(FACTORS.stationary, 'وقود ثابت · Table 2.4'),
      ...fuelCards(FACTORS.mobile, 'وقود مركبات · Tables 3.2.1–3.2.2', true),
      ...FACTORS.refrigerants.map(item => `<article class="carbon-factor-card"><span>غازات تبريد · IPCC AR6</span><h3>${esc(item.label)}</h3><strong>GWP100 = ${demoNumber(item.gwp, 0)} kg CO₂e/kg</strong><p>IPCC AR6 WGIII Annex II, Table 9.</p><small>الانبعاثات المكافئة = كتلة الغاز المتسربة بالكيلوجرام × GWP100.</small></article>`),
      `<article class="carbon-factor-card"><span>كهرباء مشتراة · مرجع استرشادي</span><h3>شبكة الكهرباء المصرية – AFEX 2023</h3><strong>${demoNumber(FACTORS.electricity.egyptAfex2023.value, 4)} kg CO₂/kWh</strong><p>${esc(FACTORS.electricity.egyptAfex2023.source)}</p><small>${esc(FACTORS.electricity.egyptAfex2023.limitation)}</small></article>`,
      `<article class="carbon-factor-card"><span>بخار / تدفئة / تبريد مشتراة</span><h3>لا يوجد معامل افتراضي في هذه النسخة</h3><strong>يلزم معامل موثق من المورد أو مرجع مناسب</strong><p>وحدة المعامل المطلوبة: kg CO₂e/GJ.</p><small>أدخل قيمة المعامل ومصدره وسنته. لا يفترض النظام قيمة تقديرية لهذه الأنواع.</small></article>`
    ];
    $('#carbonFactorLibrary').innerHTML = rows.join('');
    $('#carbonSourcesList').innerHTML = FACTORS.sources.map(source => `<article class="carbon-source-row"><div><b>${esc(source.name)}</b><small>${esc(source.organization)} · ${esc(source.version)}</small><p>${esc(source.role)}</p></div><a href="${esc(source.url)}" target="_blank" rel="noopener noreferrer">فتح المصدر ↗</a></article>`).join('');
    renderDemoFactorOptions();
  }

  return { renderInstitutionOptions, setEntryFormsEnabled, showInventoryStatus, renderFuelOptions, findFuelFactor, renderFuelFactorHint, renderRefrigerantOptions, renderRefrigerantHint, renderElectricityFactorHint, switchTab, renderFactorSnapshotDetails, renderDemoFactorOptions, renderFactorLibrary };
});
