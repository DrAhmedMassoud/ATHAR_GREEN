(() => {
  'use strict';

  const DATA = window.ENVIRONMENTAL_MATRIX;
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const ACTIVE_INSTITUTION_KEY = 'athar-green-active-institution';
  const state = { db: null, institutions: [], readings: [], activeInstitutionId: '', search: '', toastTimer: null };
  const els = {
    institutionSelect: $('#institutionSelect'), addInstitutionBtn: $('#addInstitutionBtn'), editInstitutionBtn: $('#editInstitutionBtn'), institutionDialog: $('#institutionDialog'), institutionForm: $('#institutionForm'), institutionHint: $('#institutionHint'),
    kpiReadings: $('#readingCount'), groupGrid: $('#groupGrid'), indicatorSearch: $('#indicatorSearch'),
    tabs: $$('.workspace-tab'), panels: $$('[data-panel]'), sourceList: $('#sourceList'), sourceSearch: $('#sourceSearch'), gapList: $('#gapList'),
    toastRegion: $('#toastRegion')
  };

  if (!DATA || !Array.isArray(DATA.groups) || !Array.isArray(DATA.indicators)) {
    document.querySelector('.readings-workspace .container')?.insertAdjacentHTML('afterbegin', '<div class="empty-state">تعذر تحميل بيانات المصفوفة الفنية. تأكد من وجود الملف assets/environmental-matrix.js ثم حدّث الصفحة.</div>');
    return;
  }

  const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
  const groupNumber = value => Number((String(value || '').match(/^\s*(\d+)/) || [])[1] || 0);
  const getSavedInstitutionId = () => { try { return localStorage.getItem(ACTIVE_INSTITUTION_KEY) || ''; } catch { return ''; } };
  const saveActiveInstitutionId = id => { try { localStorage.setItem(ACTIVE_INSTITUTION_KEY, id || ''); } catch { /* localStorage may be disabled */ } };
  const groupCardVisuals = {
    1: { image: 'assets/photos/air-meter.webp', accent: '#138DB6', short: 'جودة الهواء الخارجي' },
    2: { image: 'assets/group-emissions.jpg', accent: '#C8792C', short: 'مصادر الاحتراق والانبعاث' },
    3: { image: 'assets/group-industrial-water.jpg', accent: '#168A9A', short: 'خصائص مياه الصرف الصناعي' },
    4: { image: 'assets/group-wastewater.jpg', accent: '#347FC4', short: 'مياه الصرف والمعالجة' },
    5: { image: 'assets/photos/lake-turquoise.webp', accent: '#298DBB', short: 'مصادر المياه وجودتها' },
    6: { image: 'assets/card-marine-coastal-20261124.jpg', accent: '#237AA9', short: 'المياه البحرية والساحلية', photoAlt: 'صورة البحر والساحل' },
    7: { image: 'assets/card-environmental-noise-20261124.jpg', accent: '#7B62B9', short: 'مستويات الصوت والضوضاء', photoAlt: 'عامل يرتدي واقيات السمع لحماية الأذن من الضوضاء' },
    8: { image: 'assets/card-work-environment-20261124.jpg', accent: '#B67A28', short: 'ظروف التعرض داخل العمل', photoAlt: 'عامل يرتدي معدات الوقاية والقفازات أثناء العمل' },
    9: { image: 'assets/waste.jpg', accent: '#31966B', short: 'الجمع والفرز والتدوير' },
    10: { image: 'assets/card-hazardous-waste-20261124.jpg', accent: '#B64E43', short: 'خصائص المخلفات الخطرة', photoAlt: 'عامل يرتدي بدلة وقاية ويحمل عبوة صفراء للمخلفات الخطرة' },
    11: { image: 'assets/photos/sampling-contaminated-land.webp', accent: '#8B713B', short: 'حالة التربة والتلوث الأرضي' },
    12: { image: 'assets/solar.jpg', accent: '#B28B25', short: 'الطاقة والانبعاثات المناخية' }
  };
  const iconPaths = {
    wind: '<path d="M3 8h13a3 3 0 1 0-3-3M2 12h17a3 3 0 1 1-3 3M4 16h7"/>',
    factory: '<path d="M3 21V9l6 3V8l6 4V4h4v17H3ZM7 17h2m3 0h2m3 0h1"/>',
    droplets: '<path d="M12 3s-6 7-6 11a6 6 0 0 0 12 0c0-4-6-11-6-11Z"/><path d="M9 15a3 3 0 0 0 3 3"/>',
    waves: '<path d="M2 8c2.5-2 4.5-2 7 0s4.5 2 7 0 4.5-2 6 0M2 13c2.5-2 4.5-2 7 0s4.5 2 7 0 4.5-2 6 0M2 18c2.5-2 4.5-2 7 0s4.5 2 7 0 4.5-2 6 0"/>',
    water: '<path d="M12 3s-7 8-7 12a7 7 0 0 0 14 0c0-4-7-12-7-12Z"/><path d="M8 16c.5 1.8 1.8 2.7 4 3"/>',
    'volume-2': '<path d="M4 10v4h4l5 4V6l-5 4H4Z"/><path d="M17 9a5 5 0 0 1 0 6m2-9a9 9 0 0 1 0 12"/>',
    'hard-hat': '<path d="M3 16a9 9 0 0 1 18 0H3Z"/><path d="M12 7v9m-6-6-2-2m14 2 2-2M2 18h20"/>',
    recycle: '<path d="m7 7 3-4 3 4M10 3v5m7 2 4 1-2 5m2-5-5 1M7 17l-3 3-2-5m2 5 3-4"/><path d="m8 8 4 0 3 5-2 3H8l-3-5 3-3Z"/>',
    'flask-conical': '<path d="M9 3h6m-5 0v6L4 19a2 2 0 0 0 2 3h12a2 2 0 0 0 2-3l-6-10V3"/><path d="M7 16h10m-8-4h6"/>',
    sprout: '<path d="M12 21v-9m0 4c-5 0-8-3-8-8 5 0 8 3 8 8Zm0-4c0-5 3-8 8-8 0 5-3 8-8 8Z"/>',
    zap: '<path d="m13 2-9 12h7l-1 8 10-13h-7l0-7Z"/>'
  };
  const iconSvg = name => `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${iconPaths[name] || iconPaths.sprout}</g></svg>`;
  const groupIndicators = id => DATA.indicators.filter(item => groupNumber(item.group) === Number(id));
  const currentInstitution = () => state.institutions.find(item => item.id === state.activeInstitutionId) || null;
  Object.defineProperty(state, 'activeInstitution', { get: currentInstitution });

  function showToast(message, type = 'success') {
    const node = document.createElement('div');
    node.className = `toast-message${type === 'error' ? ' error' : ''}`;
    node.textContent = message;
    els.toastRegion.append(node);
    window.setTimeout(() => node.remove(), 3600);
  }

  function openDatabase() {
    return new Promise((resolve, reject) => {
      if (!('indexedDB' in window)) return reject(new Error('المتصفح لا يدعم التخزين المحلي IndexedDB.'));
      const request = indexedDB.open('athar-green-monitoring', 1);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains('institutions')) db.createObjectStore('institutions', { keyPath: 'id' });
        if (!db.objectStoreNames.contains('readings')) {
          const store = db.createObjectStore('readings', { keyPath: 'id' });
          store.createIndex('institutionId', 'institutionId', { unique: false });
          store.createIndex('indicatorId', 'indicatorId', { unique: false });
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error('تعذر فتح قاعدة البيانات المحلية.'));
    });
  }

  function storeRequest(storeName, mode, action) {
    return new Promise((resolve, reject) => {
      const tx = state.db.transaction(storeName, mode);
      const request = action(tx.objectStore(storeName));
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error('فشلت عملية التخزين.'));
      tx.onabort = () => reject(tx.error || new Error('تم إلغاء عملية التخزين.'));
    });
  }

  const getAll = storeName => storeRequest(storeName, 'readonly', store => store.getAll());
  const putItem = (storeName, item) => storeRequest(storeName, 'readwrite', store => store.put(item));
  const makeId = prefix => `${prefix}-${window.crypto?.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`}`;

  function renderInstitutionSelect() {
    const current = state.activeInstitutionId;
    els.institutionSelect.innerHTML = '<option value="">اختر المؤسسة…</option>' + state.institutions.map(item => `<option value="${esc(item.id)}">${esc(item.name)}${item.location ? ` – ${esc(item.location)}` : ''}</option>`).join('');
    els.institutionSelect.value = state.institutions.some(item => item.id === current) ? current : '';
    const active = currentInstitution();
    if (els.editInstitutionBtn) els.editInstitutionBtn.disabled = !active;
    els.institutionHint.textContent = active
      ? `${active.type || 'منشأة أخرى'}${active.location ? ` · ${active.location}` : ''} — بيانات هذه المؤسسة مستقلة عن بقية الملفات.`
      : 'أنشئ ملفًا مستقلًا لكل مؤسسة أو منشأة لربط القراءات بها.';
  }

  const FAMILIES = [
    { id: 'air', label: 'هواء وضوضاء', groups: [1, 2, 7] },
    { id: 'water', label: 'مياه', groups: [3, 4, 5, 6] },
    { id: 'waste', label: 'مخلفات وتربة', groups: [9, 10, 11] },
    { id: 'work', label: 'بيئة العمل والطاقة', groups: [8, 12] }
  ];
  const ui = { family: (new URLSearchParams(location.search).get('family') || 'all'), view: 'cards' };
  if (!['all', 'air', 'water', 'waste', 'work'].includes(ui.family)) ui.family = 'all';
  const todayISO = () => new Date().toISOString().slice(0, 10);
  const activeReadings = () => { const a = currentInstitution(); return a ? state.readings.filter(r => r.institutionId === a.id && !r.archivedAt) : []; };
  const indicatorIdsOf = gid => groupIndicators(gid).map(i => Number(i.id));
  function overdueOf(ids, gid) {
    const a = currentInstitution(); if (!a || !a.monitoringPlan) return 0;
    const rows = activeReadings(); const today = todayISO(); let n = 0;
    ids.forEach(id => { const plan = a.monitoringPlan[`${gid}:${id}`]; if (plan && plan.dueDate && plan.dueDate < today && !rows.some(r => Number(r.indicatorId) === id && String(r.date || '') >= plan.dueDate)) n++; });
    return n;
  }
  function groupStats(gid) {
    const ids = indicatorIdsOf(gid), rows = activeReadings().filter(r => ids.includes(Number(r.indicatorId)));
    const done = new Set(rows.map(r => Number(r.indicatorId)));
    const last = rows.map(r => String(r.date || '')).sort().pop() || '';
    return { total: ids.length, done: done.size, readings: rows.length, last, overdue: overdueOf(ids, gid), doneSet: done };
  }

  function renderKpis() {
    const a = currentInstitution(), rows = activeReadings();
    els.kpiReadings.textContent = String(rows.length);
    const total = DATA.indicators.length, done = new Set(rows.map(r => Number(r.indicatorId))).size;
    let overdue = 0; if (a) DATA.groups.forEach(g => { overdue += groupStats(g.id).overdue; });
    const last = rows.slice().sort((x, y) => String(y.date).localeCompare(String(x.date)))[0];
    const lastInd = last ? DATA.indicators.find(i => Number(i.id) === Number(last.indicatorId)) : null;
    $('#kpiCompletion').textContent = a ? `${Math.round(done / total * 100)}%` : '—';
    $('#kpiCompletionNote').textContent = a ? `${done} من ${total} مؤشرًا بقراءات` : `من ${total} مؤشرًا`;
    $('#kpiOverdue').textContent = a ? String(overdue) : '—';
    $('#kpiLast').textContent = last ? last.date : '—';
    $('#kpiLastNote').textContent = lastInd ? lastInd.name : 'لا توجد قراءات بعد';
    $('#statusHint').textContent = a ? `${a.name}` : 'اختر أو أضف مؤسسة لعرض تقدمها.';
  }

  const STATUS = { ok: ['على المتابعة', 'ok'], late: ['موعد متأخر', 'late'], none: ['لا قراءات بعد', 'none'], idle: ['اختر مؤسسة', 'none'] };
  function matchedGroup(group, query) {
    if (!query) return true;
    return `${group.name} ${groupIndicators(group.id).map(i => `${i.name} ${i.meaning} ${i.context}`).join(' ')}`.toLocaleLowerCase('ar').includes(query);
  }
  function groupCardHtml(group) {
    const indicators = groupIndicators(group.id), visual = groupCardVisuals[group.id] || groupCardVisuals[1];
    const photoAlt = visual.photoAlt || `${group.label} – صورة توضيحية للمجال البيئي`;
    const st = groupStats(group.id), has = Boolean(currentInstitution());
    const pct = st.total ? Math.round(st.done / st.total * 100) : 0;
    const key = !has ? 'idle' : st.overdue ? 'late' : st.readings ? 'ok' : 'none';
    const [label, cls] = STATUS[key];
    return `<a class="group-card group-card-${group.id}" href="group.html?group=${group.id}" style="--group-accent:${visual.accent};--group-image:url('${visual.image}')" aria-label="فتح صفحة مجموعة ${esc(group.label)}">
      <span class="group-card-photo" role="img" aria-label="${esc(photoAlt)}"></span><span class="group-card-photo-shade" aria-hidden="true"></span>
      <span class="group-card-icon">${iconSvg(group.icon)}</span>
      <span class="group-card-content">
        <span class="group-card-top"><span class="group-number">المجموعة ${String(group.id).padStart(2, '0')}</span><span class="group-open-hint">استعراض المجموعة <b aria-hidden="true">←</b></span></span>
        <span class="group-card-title">${esc(group.label)}</span>
        <span class="group-card-description">${esc(visual.short)}</span>
        <span class="gc-status"><span class="gc-ring" style="--p:${pct}"><b>${has ? pct + '%' : '—'}</b></span><span class="gc-info"><span>${indicators.length} مؤشرًا${has ? ` · ${st.readings} قراءة` : ''}</span><span>${has ? (st.last ? 'آخر قراءة: ' + esc(st.last) : 'لم تُسجل قراءات') : 'اختر مؤسسة لعرض التقدم'}</span><span class="gc-badge ${cls}">${label}${st.overdue ? ` (${st.overdue})` : ''}</span></span></span>
      </span></a>`;
  }

  function renderFamilyChips() {
    const counts = { all: DATA.groups.length }; FAMILIES.forEach(f => counts[f.id] = f.groups.length);
    $('#familyChips').innerHTML = [{ id: 'all', label: 'الكل' }, ...FAMILIES].map(f => `<button type="button" data-family="${f.id}" class="${ui.family === f.id ? 'on' : ''}">${f.label} (${counts[f.id]})</button>`).join('');
  }

  function renderGroups() {
    const query = (state.search || '').trim().toLocaleLowerCase('ar');
    renderFamilyChips();
    const fams = FAMILIES.filter(f => ui.family === 'all' || f.id === ui.family);
    if (ui.view === 'coverage') { els.groupGrid.hidden = true; $('#coverageGrid').hidden = false; renderCoverage(fams, query); return; }
    els.groupGrid.hidden = false; $('#coverageGrid').hidden = true;
    const html = fams.map(f => {
      const cards = f.groups.map(id => DATA.groups.find(g => Number(g.id) === id)).filter(g => g && matchedGroup(g, query)).map(groupCardHtml).join('');
      return cards ? `<section class="family-section"><div class="family-head"><h3>${f.label}</h3><i></i><span>${f.groups.length} مجموعات</span></div><div class="group-grid">${cards}</div></section>` : '';
    }).join('');
    els.groupGrid.innerHTML = html || '<div class="empty-state">لا توجد مجموعات مطابقة لخيارات البحث والتصفية.</div>';
  }

  function renderCoverage(fams, query) {
    const today = todayISO(), a = currentInstitution();
    const html = fams.map(f => {
      const rowsHtml = f.groups.map(id => DATA.groups.find(g => Number(g.id) === id)).filter(g => g && matchedGroup(g, query)).map(g => {
        const st = groupStats(g.id);
        const chips = groupIndicators(g.id).map(i => {
          const plan = a?.monitoringPlan?.[`${g.id}:${i.id}`];
          const late = plan?.dueDate && plan.dueDate < today && !activeReadings().some(r => Number(r.indicatorId) === Number(i.id) && String(r.date || '') >= plan.dueDate);
          const cls = late ? 'late' : st.doneSet.has(Number(i.id)) ? 'done' : 'none';
          return `<a class="cov-chip ${cls}" dir="auto" href="group.html?group=${g.id}&ind=${i.id}" title="${esc(i.meaning || i.name)}">${esc(i.name)}</a>`;
        }).join('');
        return `<div class="cov-row"><a class="cov-name" href="group.html?group=${g.id}">${esc(g.label)}<small>${a ? `${st.done}/${st.total}` : `${st.total} مؤشرًا`}</small></a><div class="cov-chips">${chips}</div></div>`;
      }).join('');
      return rowsHtml ? `<section class="family-section"><div class="family-head"><h3>${f.label}</h3><i></i></div>${rowsHtml}</section>` : '';
    }).join('');
    $('#coverageGrid').innerHTML = `<div class="cov-legend"><span><i class="done"></i> بقراءات</span><span><i class="late"></i> موعد متأخر</span><span><i class="none"></i> بدون قراءات</span><small>اضغط أي مؤشر لفتحه داخل مجموعته.</small></div>` + (html || '<div class="empty-state">لا توجد مجموعات مطابقة.</div>');
  }

  function renderQuickResults() {
    const q = ($('#quickSearch').value || '').trim().toLocaleLowerCase('ar'), a = currentInstitution();
    $('#quickNote').textContent = a ? `سيُسجَّل في: ${a.name}` : 'اختر مؤسسة من أعلى الصفحة أولًا لتتمكن من تسجيل القراءة.';
    const list = DATA.indicators.filter(i => !q || `${i.name} ${i.meaning} ${i.group}`.toLocaleLowerCase('ar').includes(q)).slice(0, 14);
    $('#quickResults').innerHTML = list.map(i => `<li><a href="group.html?group=${groupNumber(i.group)}&add=${i.id}"><b dir="auto">${esc(i.name)}</b><span>${esc(i.meaning || '')}</span><small>${esc(String(i.group).replace(/^\s*\d+\.\s*/, ''))} · ${esc(i.unit || '')}</small></a></li>`).join('') || '<li class="none">لا توجد مؤشرات مطابقة.</li>';
  }

  function attachV2() {
    $('#familyChips').addEventListener('click', e => { const b = e.target.closest('[data-family]'); if (!b) return; ui.family = b.dataset.family; renderGroups(); });
    document.querySelector('.view-toggle').addEventListener('click', e => { const b = e.target.closest('[data-view]'); if (!b) return; ui.view = b.dataset.view; document.querySelectorAll('.view-toggle button').forEach(x => x.classList.toggle('on', x === b)); renderGroups(); });
    $('#quickEntryBtn').addEventListener('click', () => { $('#quickSearch').value = ''; renderQuickResults(); const d = $('#quickDialog'); if (d.showModal) d.showModal(); else d.setAttribute('open', ''); $('#quickSearch').focus(); });
    $('#quickSearch').addEventListener('input', renderQuickResults);
    $('#quickClose').addEventListener('click', () => $('#quickDialog').close());
    $('#quickDialog').addEventListener('click', e => { if (e.target === $('#quickDialog')) $('#quickDialog').close(); });
  }

  function renderSources(query = '') {
    const q = query.trim().toLocaleLowerCase('ar');
    const rows = DATA.sources.filter(item => !q || `${item.id} ${item.name} ${item.entity} ${item.field} ${item.supports} ${item.limits}`.toLocaleLowerCase('ar').includes(q));
    if (!els.sourceList) return;
    els.sourceList.innerHTML = rows.length ? rows.map(source => `<article class="source-card"><div class="source-card-head"><h3>${esc(source.name)}</h3><span class="source-code">${esc(source.id)}</span></div><p>${esc(source.supports)}</p><div class="source-grid"><div class="source-field"><b>الجهة / الدولة</b>${esc(source.entity)}</div><div class="source-field"><b>المجال</b>${esc(source.field)}</div><div class="source-field"><b>الإصدار / التاريخ</b>${esc(source.edition)}</div><div class="source-field"><b>حدود الاعتماد</b>${esc(source.limits)}</div></div>${source.url && /^https?:\/\//i.test(source.url) ? `<a class="source-link" href="${esc(source.url)}" target="_blank" rel="noopener noreferrer">فتح المصدر ↗</a>` : ''}</article>`).join('') : '<div class="empty-state">لا توجد مصادر مطابقة.</div>';
  }

  function renderGaps() {
    if (!els.gapList) return;
    els.gapList.innerHTML = DATA.gaps.map(gap => `<article class="gap-card"><div class="gap-card-head"><h3>${esc(gap.group)} · ${esc(gap.topic)}</h3><span class="gap-code">${esc(gap.id)}</span></div><p>${esc(gap.openIssue)}</p><div class="gap-action"><b>خطوة الإغلاق:</b> ${esc(gap.action)}</div><div class="gap-warning"><b>تنبيه:</b> ${esc(gap.warning)}</div></article>`).join('');
  }

  function setTab(tabName) {
    els.tabs.forEach(button => {
      const selected = button.dataset.tab === tabName;
      button.classList.toggle('active', selected);
      button.setAttribute('aria-selected', String(selected));
    });
    els.panels.forEach(panel => {
      const selected = panel.dataset.panel === tabName;
      panel.hidden = !selected;
      panel.classList.toggle('active', selected);
    });
    if (tabName === 'reports') window.dispatchEvent(new CustomEvent('athar:reports-opened', {detail:{institutionId:state.activeInstitutionId}}));
  }

  const PROFILE_FIELDS = ['laboratories','workshops','kitchens','clinic','generators','boilers','fuelStorage','chemicalStorage','wastewaterPlant','wells','pool','refrigeration','fleet','greenAreas','coastal','wasteStorage'];
  function institutionProfileFromForm(formData) {
    const activities = {};
    PROFILE_FIELDS.forEach(key => activities[key] = String(formData.get(`activity_${key}`) || 'unknown'));
    return {activities, activityDetails:String(formData.get('activityDetails') || '').trim()};
  }
  function openDialog(dialog) {
    if (!dialog) throw new Error('نافذة النموذج غير موجودة في الصفحة.');
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
  }
  function closeDialog(dialog) {
    if (!dialog) return;
    if (typeof dialog.close === 'function' && dialog.open) dialog.close();
    else dialog.removeAttribute('open');
  }

  function prepareInstitutionForm(institution = null) {
    els.institutionForm.reset();
    els.institutionForm.elements.institutionId.value = institution?.id || '';
    els.institutionForm.elements.name.value = institution?.name || '';
    els.institutionForm.elements.type.value = institution?.type || 'منشأة أخرى';
    els.institutionForm.elements.location.value = institution?.location || '';
    els.institutionForm.elements.notes.value = institution?.notes || '';
    PROFILE_FIELDS.forEach(key => { els.institutionForm.elements[`activity_${key}`].value = institution?.environmentalProfile?.activities?.[key] || 'unknown'; });
    els.institutionForm.elements.activityDetails.value = institution?.environmentalProfile?.activityDetails || '';
    $('#institutionDialogTitle').textContent = institution ? 'تعديل بيانات المؤسسة' : 'إضافة مؤسسة';
    $('#institutionFormStatus').textContent = state.db
      ? ''
      : 'التخزين المحلي غير متاح حاليًا. يمكنك مراجعة البيانات، لكن الحفظ لن يتم قبل تشغيل الموقع من OPEN_ATHAR_GREEN.bat وظهور اتصال التخزين.';
    openDialog(els.institutionDialog);
  }
  async function saveInstitution(formData) {
    if (!state.db) throw new Error('لم يتم الاتصال بقاعدة البيانات المحلية؛ لم تُحفظ أي بيانات. شغّل OPEN_ATHAR_GREEN.bat من مجلد المشروع ثم أعد فتح الصفحة.');
    const name = String(formData.get('name') || '').trim();
    if (!name) throw new Error('اكتب الاسم الرسمي للمؤسسة.');
    const editingId = String(formData.get('institutionId') || '').trim();
    const existing = editingId ? state.institutions.find(item => item.id === editingId) : null;
    if (editingId && !existing) throw new Error('ملف المؤسسة المطلوب تعديله غير موجود.');
    const institution = {
      ...(existing || {}), id:existing?.id || makeId('inst'), name,
      type:String(formData.get('type') || 'منشأة أخرى'), location:String(formData.get('location') || '').trim(),
      notes:String(formData.get('notes') || '').trim(), environmentalProfile:institutionProfileFromForm(formData),
      monitoringPlan:existing?.monitoringPlan || {}, createdAt:existing?.createdAt || new Date().toISOString(), updatedAt:new Date().toISOString()
    };
    await putItem('institutions', institution);
    if (existing) state.institutions = state.institutions.map(item => item.id === institution.id ? institution : item);
    else state.institutions.push(institution);
    state.activeInstitutionId = institution.id; saveActiveInstitutionId(institution.id);
    renderInstitutionSelect(); renderGroups(); renderKpis();
    window.dispatchEvent(new CustomEvent('athar:institution-changed', {detail:{institutionId:institution.id}}));
    showToast(existing ? 'تم تحديث بيانات المؤسسة دون حذف سجلاتها.' : 'تم إنشاء المؤسسة وحفظ ملف المرافق والأنشطة.');
  }

  function attachEvents() {
    els.addInstitutionBtn.addEventListener('click', () => prepareInstitutionForm(null));
    els.editInstitutionBtn?.addEventListener('click', () => { const active=currentInstitution(); if(active) prepareInstitutionForm(active); });
    els.institutionSelect.addEventListener('change', () => {
      state.activeInstitutionId = els.institutionSelect.value;
      saveActiveInstitutionId(state.activeInstitutionId);
      renderInstitutionSelect(); renderKpis(); renderGroups();
      window.dispatchEvent(new CustomEvent('athar:institution-changed', {detail:{institutionId:state.activeInstitutionId}}));
    });
    els.institutionForm.addEventListener('submit', async event => {
      event.preventDefault();
      const status = $('#institutionFormStatus'); status.textContent = 'جارٍ حفظ ملف المؤسسة…';
      try { await saveInstitution(new FormData(els.institutionForm)); closeDialog(els.institutionDialog); }
      catch (error) { status.textContent = error.message || 'تعذر حفظ المؤسسة.'; }
    });
    $$('[data-close-dialog]').forEach(button => button.addEventListener('click', () => closeDialog(document.getElementById(button.dataset.closeDialog))));
    els.tabs.forEach(button => button.addEventListener('click', () => setTab(button.dataset.tab)));
    els.indicatorSearch.addEventListener('input', () => { state.search = els.indicatorSearch.value; renderGroups(); });
    els.sourceSearch?.addEventListener('input', () => renderSources(els.sourceSearch.value));
  }

  async function init() {
    renderGroups(); renderSources(); renderGaps(); attachEvents(); attachV2();
    try {
      state.db = await openDatabase();
      const [institutions, readings] = await Promise.all([getAll('institutions'), getAll('readings')]);
      state.institutions = institutions || [];
      state.readings = readings || [];
      if (state.institutions.length) {
        const preferred = getSavedInstitutionId();
        state.activeInstitutionId = state.institutions.some(item => item.id === preferred) ? preferred : state.institutions.slice().sort((a, b) => String(a.name).localeCompare(String(b.name), 'ar'))[0].id;
        saveActiveInstitutionId(state.activeInstitutionId);
      }
      renderInstitutionSelect(); renderKpis(); renderGroups();
    } catch (error) {
      showToast(error.message || 'تعذر تشغيل التخزين المحلي. افتح الصفحة من السيرفر المحلي وليس بالنقر المزدوج على الملف.', 'error');
      // Keep the dialog button available so the user can see the form and the actual storage status.
      if (els.addInstitutionBtn) els.addInstitutionBtn.disabled = false;
      if (els.institutionHint) els.institutionHint.textContent = 'التخزين المحلي غير متصل؛ شغّل OPEN_ATHAR_GREEN.bat قبل حفظ ملف المؤسسة.';
    }
    const requestedView = new URLSearchParams(window.location.search).get('view');
    if (requestedView === 'reports' || window.location.hash === '#reportsPanel') setTab('reports');
  }

  init();
})();
