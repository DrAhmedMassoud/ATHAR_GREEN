(() => {
  'use strict';

  const DB_NAME = 'athar-green-monitoring';
  const DB_VERSION = 1;
  const digitsMap = {'٠':'0','١':'1','٢':'2','٣':'3','٤':'4','٥':'5','٦':'6','٧':'7','٨':'8','٩':'9','٫':'.','٬':','};
  const normalizeDigits = value => String(value ?? '').replace(/[٠-٩٫٬]/g, ch => digitsMap[ch] ?? ch).replace(/\u066b/g, '.');
  const toNumber = value => {
    const cleaned = normalizeDigits(value).replace(/,/g, '').trim();
    if (!cleaned || !/^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(cleaned)) return null;
    const number = Number(cleaned);
    return Number.isFinite(number) ? number : null;
  };
  const todayISO = () => {
    const now = new Date();
    return new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  };
  const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));

  function openDatabase() {
    return new Promise((resolve, reject) => {
      if (!('indexedDB' in window)) return reject(new Error('المتصفح لا يدعم التخزين المحلي IndexedDB.'));
      const request = indexedDB.open(DB_NAME, DB_VERSION);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains('institutions')) db.createObjectStore('institutions', {keyPath:'id'});
        if (!db.objectStoreNames.contains('readings')) {
          const store = db.createObjectStore('readings', {keyPath:'id'});
          store.createIndex('institutionId','institutionId',{unique:false});
          store.createIndex('indicatorId','indicatorId',{unique:false});
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error('تعذر فتح قاعدة البيانات المحلية.'));
    });
  }

  function requestStore(db, storeName, mode, action) {
    return new Promise((resolve, reject) => {
      if (!db.objectStoreNames.contains(storeName)) return reject(new Error(`مخزن البيانات ${storeName} غير موجود.`));
      const tx = db.transaction(storeName, mode);
      const request = action(tx.objectStore(storeName));
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error('فشلت عملية قاعدة البيانات.'));
      tx.onabort = () => reject(tx.error || new Error('أُلغيت عملية قاعدة البيانات.'));
    });
  }

  const getAll = (db, storeName) => requestStore(db, storeName, 'readonly', store => store.getAll());
  const put = (db, storeName, item) => requestStore(db, storeName, 'readwrite', store => store.put(item));

  function normalizeComparisonText(value) {
    return normalizeDigits(String(value ?? ''))
      .toLocaleLowerCase('ar')
      .replace(/[\u064B-\u065F\u0670]/g, '')
      .replace(/[ـ]/g, '')
      .replace(/[،,؛;]+/g, ' ')
      .replace(/[–—-]/g, '-')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function validateReferenceComparison(reading, institution) {
    const reasons = [];
    const ref = reading?.referenceSnapshot;
    if (!ref) return {eligible:false, reasons:['لم يتم اختيار مرجع لهذه القراءة.']};
    if (!institution || reading.institutionId !== institution.id) reasons.push('المؤسسة المرتبطة بالقراءة غير متطابقة.');
    if (ref.comparisonEligible === false) reasons.push('هذا القيد مرجع معلوماتي/منهجي فقط؛ المقارنة الآلية معطلة لأنه يتطلب تجميعًا إحصائيًا أو تقييمًا لا تدعمه القراءة المفردة.');
    if (ref.associationKind !== 'exact') reasons.push('المرجع ليس مرتبطًا تطابقًا مباشرًا بمعرف المؤشر؛ يلزم مراجعة الربط الفني قبل المقارنة.');
    if (Number(ref.indicatorId) !== Number(reading.indicatorId) || (ref.targetIndicatorId != null && Number(ref.targetIndicatorId) !== Number(reading.indicatorId))) reasons.push('معرّف المؤشر في المرجع لا يطابق مؤشر القراءة.');
    if (!String(ref.source || '').trim() || !/^https?:\/\//i.test(String(ref.url || ''))) reasons.push('المصدر أو رابطه المباشر غير مكتمل؛ لا يمكن تتبع القيد المرجعي.');
    if (!reading.referenceScopeConfirmed) reasons.push('لم يتم تأكيد انطباق نطاق المرجع ونقطة القياس.');
    if (!String(reading.testMethod || '').trim()) reasons.push('طريقة الاختبار أو كود المواصفة غير مسجل؛ لا يمكن تأكيد تكافؤ طريقة القياس.');
    if (!reading.measurementMethodConfirmed) reasons.push('لم يتم تأكيد توافق طريقة القياس مع المرجع.');
    if (!ref.scope || !String(ref.scope).trim()) reasons.push('نطاق تطبيق المرجع غير موثق بما يكفي.');
    if (!ref.period || !String(ref.period).trim()) reasons.push('فترة المتوسط أو شرط القياس غير محدد في المرجع.');
    if (normalizeComparisonText(reading.unit) !== normalizeComparisonText(ref.unit)) reasons.push('وحدة القراءة لا تطابق وحدة المرجع حرفيًا بعد توحيد تنسيق النص؛ لا يجري تحويل وحدات تلقائيًا.');
    if (normalizeComparisonText(reading.measurementBasis) !== normalizeComparisonText(ref.period)) reasons.push('فترة/أساس القياس لا يطابق وصف الفترة في المرجع.');
    const rawMin = ref.minimum === null || ref.minimum === undefined || ref.minimum === '' ? null : toNumber(ref.minimum);
    const rawMax = ref.maximum === null || ref.maximum === undefined || ref.maximum === '' ? null : toNumber(ref.maximum);
    if (rawMin === null && rawMax === null) reasons.push('القيد لا يحتوي حدًا رقميًا مباشرًا قابلًا للمقارنة؛ قد يكون شرطًا نسبيًا أو وصفيًا.');
    if (toNumber(reading.value) === null) reasons.push('قيمة القراءة ليست رقمًا قابلًا للمقارنة الآلية.');
    if (/نسبة مقارنة|فرق نسبي|شرط مرجعي|نطاق|درجة حرارة|فرق حراري/i.test(`${ref.unit || ''} ${ref.period || ''}`)) reasons.push('القيد يتضمن شرطًا أو علاقة حسابية خاصة لا تدعمها المقارنة الرقمية المباشرة الحالية.');
    return {eligible:reasons.length === 0, reasons, checkedAt:new Date().toISOString()};
  }

  function referenceExceedanceAlert(reading, institution) {
    const ref = reading?.referenceSnapshot;
    const validation = validateReferenceComparison(reading, institution);
    if (!validation.eligible) return null;
    const value = toNumber(reading.value);
    const min = ref.minimum === null || ref.minimum === undefined || ref.minimum === '' ? null : toNumber(ref.minimum);
    const max = ref.maximum === null || ref.maximum === undefined || ref.maximum === '' ? null : toNumber(ref.maximum);
    if (value === null) return null;
    const below = min !== null && (ref.minimumInclusive === true ? value <= min : value < min);
    const above = max !== null && (ref.maximumInclusive === true ? value >= max : value > max);
    if (!below && !above) return null;

    const type = String(ref.type || '');
    const verification = String(ref.verification || '');
    const hasOfficialVerification = verification.includes('متحقق من نص الجريدة المنشور') && !verification.includes('يلزم') && !verification.includes('يحتاج');
    const legalVerified = type.includes('حد قانوني مصري') && (ref.automationEligible === true || hasOfficialVerification);
    const guidance = /إرشاد|WHO|إرشادي|توصية/i.test(type);
    const classification = ref.alertMode === 'hazard-classification';
    let level = 'review', title = 'قراءة خارج قيمة مرجعية مسجلة', description = 'مقارنة أولية مع القيد الذي اختاره المستخدم. راجع المصدر ونطاق القياس قبل اتخاذ أي إجراء.';
    if (classification) {
      title = 'نتيجة تحقق خاصية تصنيف مخلفات وفق مرجع دولي';
      description = 'تشير النتيجة إلى استيفاء عتبة تصنيف فني في نظام RCRA الأمريكي فقط. هذا ليس حكمًا قانونيًا مصريًا ولا يغني عن تطبيق التعريف المحلي وتقييم المختص.';
    } else if (legalVerified) {
      level = 'legal';
      title = 'قراءة تتجاوز حدًا قانونيًا موثقًا في المصفوفة';
      description = 'تنبيه مراجعة وليس حكم مخالفة نهائيًا. راجع التصريح ونقطة القياس وطريقة الاختبار وشروط التطبيق قبل تقرير الحالة القانونية.';
    } else if (guidance) {
      level = 'guidance';
      title = 'قراءة تتجاوز قيمة إرشادية';
      description = 'القيمة الإرشادية ليست حدًا قانونيًا مصريًا ولا تثبت مخالفة. استخدمها للمراجعة الفنية والصحية فقط.';
    }
    return {
      id:`reference-${reading.id}`, kind:'reference', level, title, description,
      groupId:Number((String(reading.group || '').match(/^\s*(\d+)/) || [])[1] || 0),
      group:reading.group || '', indicator:reading.indicator || ref.indicator || '', date:reading.date || '',
      value:reading.value, unit:reading.unit, direction:classification ? (below ? 'أقل من عتبة التصنيف' : 'عند/أعلى من عتبة التصنيف') : (above ? 'أعلى من الحد الأعلى' : 'أقل من الحد الأدنى'),
      referenceId:ref.id || '', source:ref.source || '', url:ref.url || '', scope:ref.scope || '',
      verification:ref.verification || '', evidence:reading.evidence || '',
      comparisonStatus:classification ? 'فحص خاصية تصنيف – مرجع RCRA أمريكي وليس حكم امتثال محليًا' : 'مقارنة فنية أولية – ليست حكم امتثال نهائيًا'
    };
  }

  // ===== مرجع المؤسسة: هدف / خط أساس / حد من تصريح المؤسسة (يدخله المستخدم، وليس حدًا قانونيًا) =====
  const INST_KINDS = ['target', 'baseline', 'limit'];
  const numOrNull = v => (v === null || v === undefined || v === '' ? null : toNumber(v));

  // يحوّل مدخلات المرجع إلى حدود min/max موحدة؛ يعيد null إذا كانت المدخلات ناقصة
  function institutionRefBounds(ref) {
    if (!ref || !INST_KINDS.includes(ref.kind)) return null;
    if (ref.kind === 'target') {
      const t = numOrNull(ref.targetValue);
      if (t === null) return null;
      return ref.direction === 'higher' ? { min: t, max: null } : { min: null, max: t };
    }
    if (ref.kind === 'baseline') {
      const b = numOrNull(ref.baselineValue), tol = numOrNull(ref.tolerance);
      if (b === null || tol === null || tol < 0) return null;
      return { min: b - tol, max: b + tol };
    }
    const min = numOrNull(ref.minimum), max = numOrNull(ref.maximum);
    if (min === null && max === null) return null;
    if (min !== null && max !== null && min > max) return null;
    return { min, max };
  }

  // يقارن آخر قراءة صالحة بمرجع المؤسسة. لا مقارنة عند اختلاف الوحدة أو أساس القياس (كالمراجع المنشورة)
  function evaluateInstitutionRef(institution, indicatorId, readings) {
    const ref = institution?.institutionRefs?.[String(indicatorId)];
    const bounds = institutionRefBounds(ref);
    if (!ref || !bounds) return null;
    const rows = (readings || [])
      .filter(r => r.institutionId === institution.id && !r.archivedAt && Number(r.indicatorId) === Number(indicatorId))
      .sort((a, b) => String(b.date).localeCompare(String(a.date)));
    const base = { ref, bounds, kind: ref.kind };
    if (!rows.length) return { ...base, status: 'no-reading' };
    const last = rows[0];
    const value = toNumber(last.value);
    if (value === null) return { ...base, status: 'not-numeric', reading: last };
    if (normalizeComparisonText(last.unit) !== normalizeComparisonText(ref.unit)) return { ...base, status: 'unit-mismatch', reading: last };
    if (ref.basis && normalizeComparisonText(last.measurementBasis) !== normalizeComparisonText(ref.basis)) return { ...base, status: 'basis-mismatch', reading: last };
    if (bounds.max !== null && value > bounds.max) return { ...base, status: 'above', reading: last, value };
    if (bounds.min !== null && value < bounds.min) return { ...base, status: 'below', reading: last, value };
    return { ...base, status: 'within', reading: last, value };
  }

  function institutionRefAlert(institution, entry, readings) {
    const result = evaluateInstitutionRef(institution, entry.indicatorId, readings);
    if (!result || (result.status !== 'above' && result.status !== 'below')) return null;
    const { ref, reading, bounds, status } = result;
    const limitText = status === 'above' ? bounds.max : bounds.min;
    const words = {
      target: status === 'above' ? 'لم تبلغ هدف المؤسسة (الهدف أقل)' : 'لم تبلغ هدف المؤسسة (الهدف أعلى)',
      baseline: status === 'above' ? 'أعلى من نطاق خط الأساس' : 'أقل من نطاق خط الأساس',
      limit: status === 'above' ? 'أعلى من حد المؤسسة' : 'أقل من حد المؤسسة'
    };
    return {
      id: `inst-ref-${entry.groupId}-${entry.indicatorId}`,
      kind: 'institution-reference',
      level: 'institution',
      groupId: Number(entry.groupId),
      group: entry.group || '',
      indicatorId: Number(entry.indicatorId),
      indicator: entry.indicator || '',
      date: reading.date || '',
      title: words[ref.kind],
      description: `آخر قراءة ${reading.value} ${reading.unit || ref.unit || ''} مقابل ${limitText} ${ref.unit || ''} في مرجع أدخلته المؤسسة. هذا مرجع داخلي وليس حدًا قانونيًا ولا حكم امتثال.`,
      source: ref.source || ''
    };
  }

  function buildAlerts(institution, readings, groupFilter = null) {
    if (!institution) return [];
    const today = todayISO();
    const alerts = [];
    const plans = institution.monitoringPlan && typeof institution.monitoringPlan === 'object' ? institution.monitoringPlan : {};
    const planEntries = Object.values(plans);
    const scopedPlans = planEntries.filter(plan => !groupFilter || Number(plan.groupId) === Number(groupFilter));
    for (const plan of scopedPlans) {
      if (!plan?.dueDate || !plan.indicatorId) continue;
      const latest = readings
        .filter(row => row.institutionId === institution.id && !row.archivedAt && Number(row.indicatorId) === Number(plan.indicatorId) && String(row.date || '') >= String(plan.dueDate))
        .sort((a,b) => String(b.date).localeCompare(String(a.date)))[0];
      const base = {
        id: `plan-${plan.groupId}-${plan.indicatorId}`,
        kind: 'schedule',
        groupId: Number(plan.groupId),
        group: plan.group || '',
        indicatorId: Number(plan.indicatorId),
        indicator: plan.indicator || '',
        dueDate: plan.dueDate,
        responsible: plan.responsible || '',
        note: plan.note || ''
      };
      if (latest) {
        alerts.push({...base, level: 'done', title: 'تم تسجيل قراءة بعد موعد المتابعة', description: `آخر قراءة بتاريخ ${latest.date}. حدّث موعد المتابعة التالي يدويًا وفق خطة المؤسسة.`});
      } else if (plan.dueDate < today) {
        alerts.push({...base, level: 'overdue', title: 'موعد قياس متأخر', description: 'انقضى الموعد الذي أدخلته المؤسسة ولم تُسجل قراءة بتاريخ الموعد أو بعده.'});
      } else if (plan.dueDate === today) {
        alerts.push({...base, level: 'today', title: 'موعد القياس اليوم', description: 'هذا الموعد أدخلته المؤسسة يدويًا؛ لا يمثل دورية مفروضة من النظام.'});
      } else {
        alerts.push({...base, level: 'upcoming', title: 'موعد قياس قادم', description: 'تذكير تشغيلي وفق الموعد الذي حددته المؤسسة.'});
      }
    }

    const scopedReadings = readings.filter(row => row.institutionId === institution.id && !row.archivedAt && (!groupFilter || Number(String(row.group || '').match(/^\s*(\d+)/)?.[1] || 0) === Number(groupFilter)));
    for (const row of scopedReadings) {
      const alert = referenceExceedanceAlert(row, institution);
      if (alert) alerts.push(alert);
    }

    const instRefs = institution.institutionRefs && typeof institution.institutionRefs === 'object' ? Object.values(institution.institutionRefs) : [];
    for (const entry of instRefs) {
      if (!entry?.indicatorId || (groupFilter && Number(entry.groupId) !== Number(groupFilter))) continue;
      const alert = institutionRefAlert(institution, entry, readings);
      if (alert) alerts.push(alert);
    }

    const sortOrder = {overdue:0, legal:1, guidance:2, review:3, institution:4, today:5, upcoming:6, done:7};
    return alerts.sort((a,b) => (sortOrder[a.level] ?? 9) - (sortOrder[b.level] ?? 9) || String(a.dueDate || a.date || '').localeCompare(String(b.dueDate || b.date || '')));
  }

  function svgLineChart(records, options = {}) {
    const width = Number(options.width || 760), height = Number(options.height || 290);
    const pad = {top:22,right:34,bottom:52,left:66};
    const numeric = records.map(row => ({...row, numeric:toNumber(row.value)})).filter(row => row.numeric !== null && row.date);
    if (numeric.length < 2) return {svg:'', reason:numeric.length ? 'يلزم تسجيل قراءتين رقميتين على الأقل لعرض اتجاه زمني.' : 'لا توجد قراءات رقمية كافية لهذا المؤشر بعد.'};
    const units = [...new Set(numeric.map(row => String(row.unit || '').trim()))];
    const bases = [...new Set(numeric.map(row => String(row.measurementBasis || '').trim()))];
    if (units.length !== 1) return {svg:'', reason:'توجد وحدات قياس مختلفة. لن نخلط بينها في رسم واحد.'};
    if (bases.length !== 1 || !bases[0]) return {svg:'', reason:'فترات أو أسس القياس مختلفة أو غير مسجلة. اختر سجلات متجانسة قبل المقارنة.'};
    const locations = [...new Set(numeric.map(row => String(row.location || '').trim()))];
    if (locations.length !== 1 || !locations[0]) return {svg:'', reason:'نقاط القياس مختلفة أو غير محددة. اختر نقطة قياس واحدة قبل مقارنة الاتجاه.'};
    numeric.sort((a,b) => String(a.date).localeCompare(String(b.date)));
    const values = numeric.map(row => row.numeric);
    const rawMin = Math.min(...values), rawMax = Math.max(...values);
    // خط/نطاق مرجع المؤسسة يُرسم فقط إذا طابقت وحدته وأساس قياسه الرسم (قاعدة عدم الخلط نفسها)
    const instRef = options.institutionRef;
    let refDraw = null, refSkipped = false;
    if (instRef && instRef.bounds && instRef.ref) {
      const unitOk = normalizeComparisonText(instRef.ref.unit) === normalizeComparisonText(units[0]);
      const basisOk = !instRef.ref.basis || normalizeComparisonText(instRef.ref.basis) === normalizeComparisonText(bases[0]);
      if (unitOk && basisOk) refDraw = instRef; else refSkipped = true;
    }
    const refValues = refDraw ? [refDraw.bounds.min, refDraw.bounds.max].filter(v => v !== null) : [];
    const scaleLo = Math.min(rawMin, ...refValues), scaleHi = Math.max(rawMax, ...refValues);
    const spread = scaleHi - scaleLo;
    const margin = spread === 0 ? Math.max(Math.abs(scaleHi) * 0.1, 1) : spread * 0.18;
    const min = scaleLo - margin, max = scaleHi + margin;
    const x0 = pad.left, x1 = width - pad.right, y0 = pad.top, y1 = height - pad.bottom;
    const x = i => x0 + (numeric.length === 1 ? 0 : i * (x1-x0)/(numeric.length-1));
    const y = v => y1 - ((v-min)/(max-min || 1))*(y1-y0);
    const ticks = 4;
    const grid = Array.from({length:ticks+1},(_,i)=>{
      const value = min + (max-min)*i/ticks, yy = y(value);
      return `<line x1="${x0}" y1="${yy}" x2="${x1}" y2="${yy}" class="chart-gridline"/><text x="${x0-10}" y="${yy+4}" text-anchor="end" class="chart-axis-label">${value.toLocaleString('en',{maximumFractionDigits:2})}</text>`;
    }).join('');
    const points = numeric.map((row,i)=>`${x(i)},${y(row.numeric)}`).join(' ');
    const circles = numeric.map((row,i)=>`<circle cx="${x(i)}" cy="${y(row.numeric)}" r="5" class="chart-point"><title>${esc(row.date)}: ${esc(row.value)} ${esc(row.unit)}</title></circle>`).join('');
    const labels = numeric.map((row,i)=>`<text x="${x(i)}" y="${height-20}" text-anchor="middle" class="chart-axis-label">${esc(row.date)}</text>`).join('');
    let refMarkup = '';
    if (refDraw) {
      const { ref, bounds } = refDraw;
      const kindLabel = { target: 'هدف المؤسسة', baseline: 'خط أساس الموقع', limit: 'حد من تصريح المؤسسة' }[ref.kind] || 'مرجع المؤسسة';
      const fmtV = v => v.toLocaleString('en', { maximumFractionDigits: 3 });
      if (bounds.min !== null && bounds.max !== null) refMarkup += `<rect x="${x0}" y="${y(bounds.max)}" width="${x1 - x0}" height="${Math.max(y(bounds.min) - y(bounds.max), 0)}" class="chart-ref-band"/>`;
      for (const [value, sign] of [[bounds.max, '≤'], [bounds.min, '≥']]) {
        if (value === null) continue;
        const yy = y(value);
        const valueText = `${sign} ${fmtV(value)}`, labelX = x1 - (valueText.length * 7 + 10);
        refMarkup += `<line x1="${x0}" y1="${yy}" x2="${x1}" y2="${yy}" class="chart-ref-line"/><text x="${x1}" y="${yy - 6}" text-anchor="end" direction="ltr" class="chart-ref-label">${valueText}</text><text x="${labelX}" y="${yy - 6}" text-anchor="start" direction="rtl" class="chart-ref-label">${kindLabel}</text>`;
      }
    }
    const svg = `<svg class="trend-chart-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="رسم اتجاه القراءات عبر الزمن">${grid}${refMarkup}<line x1="${x0}" y1="${y1}" x2="${x1}" y2="${y1}" class="chart-axis"/><polyline points="${points}" class="chart-line"/>${circles}${labels}<text x="${width/2}" y="${height-2}" text-anchor="middle" class="chart-unit-label">${esc(units[0])} · ${esc(bases[0])}</text></svg>`;
    return {svg, reason:'', count:numeric.length, min:rawMin, max:rawMax, latest:numeric[numeric.length-1].numeric, first:numeric[0].numeric, unit:units[0], basis:bases[0], location:locations[0], refShown:Boolean(refDraw), refSkipped};
  }

  function xmlEscape(value) {
    return String(value ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&apos;');
  }
  function columnName(index) {
    let name = '';
    let n = index + 1;
    while (n) { const r = (n - 1) % 26; name = String.fromCharCode(65+r) + name; n = Math.floor((n-1)/26); }
    return name;
  }
  function worksheetXml(rows, widths = []) {
    const rowXml = rows.map((row, rIndex) => {
      const cells = row.map((raw, cIndex) => {
        const ref = `${columnName(cIndex)}${rIndex+1}`;
        if (typeof raw === 'number' && Number.isFinite(raw)) return `<c r="${ref}"${rIndex===0?' s="1"':''}><v>${raw}</v></c>`;
        if (raw === null || raw === undefined || raw === '') return `<c r="${ref}"/>`;
        return `<c r="${ref}" t="inlineStr"${rIndex===0?' s="1"':''}><is><t xml:space="preserve">${xmlEscape(raw)}</t></is></c>`;
      }).join('');
      return `<row r="${rIndex+1}">${cells}</row>`;
    }).join('');
    const cols = widths.length ? `<cols>${widths.map((width,index)=>`<col min="${index+1}" max="${index+1}" width="${Math.min(60,Math.max(10,width))}" customWidth="1"/>`).join('')}</cols>` : '';
    const dimension = `<dimension ref="A1:${columnName(Math.max(0,(rows.reduce((max,row)=>Math.max(max,row.length),1))-1))}${Math.max(1,rows.length)}"/>`;
    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">${dimension}<sheetViews><sheetView workbookViewId="0" rightToLeft="1"/></sheetViews><sheetFormatPr defaultRowHeight="20"/>${cols}<sheetData>${rowXml}</sheetData><autoFilter ref="A1:${columnName(Math.max(0,(rows[0]?.length||1)-1))}${Math.max(1,rows.length)}"/></worksheet>`;
  }
  const crcTable = (() => {
    const table = new Uint32Array(256);
    for (let n=0;n<256;n++) { let c=n; for(let k=0;k<8;k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; table[n]=c>>>0; }
    return table;
  })();
  function crc32(bytes) { let crc=0xFFFFFFFF; for(const byte of bytes) crc=crcTable[(crc^byte)&0xFF]^(crc>>>8); return (crc^0xFFFFFFFF)>>>0; }
  function u16(value) { const arr=new Uint8Array(2); new DataView(arr.buffer).setUint16(0,value,true); return arr; }
  function u32(value) { const arr=new Uint8Array(4); new DataView(arr.buffer).setUint32(0,value>>>0,true); return arr; }
  function concatBytes(parts) { const length=parts.reduce((sum,p)=>sum+p.length,0); const out=new Uint8Array(length); let offset=0; for(const part of parts){out.set(part,offset);offset+=part.length;} return out; }
  function makeZip(files) {
    const encoder = new TextEncoder();
    const localParts = [], centralParts = [];
    let offset = 0;
    for (const [name, content] of Object.entries(files)) {
      const filename = encoder.encode(name), data = encoder.encode(content), crc = crc32(data);
      const local = concatBytes([u32(0x04034b50),u16(20),u16(0x0800),u16(0),u16(0),u16(0),u32(crc),u32(data.length),u32(data.length),u16(filename.length),u16(0),filename,data]);
      localParts.push(local);
      const central = concatBytes([u32(0x02014b50),u16(20),u16(20),u16(0x0800),u16(0),u16(0),u16(0),u32(crc),u32(data.length),u32(data.length),u16(filename.length),u16(0),u16(0),u16(0),u16(0),u32(0),u32(offset),filename]);
      centralParts.push(central);
      offset += local.length;
    }
    const centralDirectory = concatBytes(centralParts);
    const end = concatBytes([u32(0x06054b50),u16(0),u16(0),u16(centralParts.length),u16(centralParts.length),u32(centralDirectory.length),u32(offset),u16(0)]);
    return new Blob([...localParts,centralDirectory,end],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});
  }

  function exportXlsx({institution, readings, alerts, references, groups, indicators, filename = 'تقرير-القراءات-البيئية.xlsx'}) {
    const summary = [
      ['تقرير القراءات البيئية الشاملة'],
      ['المؤسسة',institution?.name || 'لم يتم اختيار مؤسسة'],
      ['نوع المؤسسة',institution?.type || ''],
      ['الموقع',institution?.location || ''],
      ['تاريخ إنشاء التقرير',todayISO()],
      ['عدد القراءات',readings.length],
      ['عدد المؤشرات التي لها قراءات',new Set(readings.map(row=>row.indicatorId)).size],
      ['عدد التنبيهات النشطة',alerts.filter(a=>['overdue','today','legal','guidance','review'].includes(a.level)).length],
      ...Object.entries(institution?.environmentalProfile?.activities || {}).map(([key,value]) => [`نشاط / مرفق ${key}`,value]),
      ['تفاصيل الأنشطة والمرافق',institution?.environmentalProfile?.activityDetails || ''],
      ['تنبيه منهجي','المقارنات المرجعية لا تمثل حكم مطابقة قانونية نهائيًا. تحقق من النطاق والوحدة وفترة القياس والمصدر.']
    ];
    const readingRows = [['التاريخ','المجموعة','المؤشر','القيمة','الوحدة','فترة / أساس القياس','الموقع / نقطة القياس','المعمل / الجهة','طريقة أخذ العينة','طريقة الاختبار / المواصفة','رقم العينة','الجهاز','تاريخ المعايرة','رقم اعتماد المعمل','نطاق اعتماد المعمل','معرف المرجع','نوع المرجع','المصدر','الإصدار','تأكيد النطاق','تأكيد طريقة القياس','مؤهل للمقارنة','أسباب عدم الأهلية','رقم الإثبات','ملاحظات','تاريخ الأرشفة','عدد التعديلات','آخر تعديل']];
    readings.forEach(row => { const ref=row.referenceSnapshot||{}; const assessment=validateReferenceComparison(row,institution)||row.referenceAssessment||{}; readingRows.push([row.date,row.group,row.indicator,toNumber(row.value) ?? row.value,row.unit,row.measurementBasis,row.location,row.lab,row.samplingMethod,row.testMethod,row.sampleId,row.device,row.calibrationDate,row.labAccreditation,row.labScope,ref.id,ref.type,ref.source,ref.edition,row.referenceScopeConfirmed?'نعم':'لا',row.measurementMethodConfirmed?'نعم':'لا',assessment.eligible?'نعم':'لا',(assessment.reasons||[]).join('؛ '),row.evidence,row.notes,row.archivedAt||'',(row.revisionHistory||[]).length,row.updatedAt||'']); });
    const alertRows = [['النوع','الحالة','المجموعة','المؤشر','التاريخ / الموعد','التفاصيل','المسؤول','المرجع','المصدر','الرابط']];
    alerts.forEach(a => alertRows.push([a.kind,a.title,a.group||'',a.indicator||'',a.dueDate||a.date||'',a.description||'',a.responsible||'',a.referenceId||'',a.source||'',a.url||'']));
    const refRows = [['المعرف','المجموعة','المؤشر في المرجع','الحد الأدنى','الحد الأقصى','الوحدة','الفترة / الشرط','نوع المرجع','النطاق','المصدر','الإصدار','حالة التحقق','الرابط','ملاحظة']];
    references.forEach(ref => refRows.push([ref.id,ref.group,ref.indicator,ref.minimum,ref.maximum,ref.unit,ref.period,ref.type,ref.scope,ref.source,ref.edition,ref.verification,ref.url,ref.note]));
    const indicatorRows = [['معرف المؤشر','المجموعة','المؤشر','الوصف','الوحدة الأساسية','سياق القياس','عدد القراءات النشطة']];
    indicators.forEach(ind => { indicatorRows.push([ind.id,ind.group,ind.name,ind.meaning,ind.unit,ind.context,readings.filter(r=>Number(r.indicatorId)===Number(ind.id)&&!r.archivedAt).length]); });
    const sheets = [
      ['ملخص',summary,[24,48]],
      ['القراءات',readingRows,[14,28,22,14,14,22,28,24,22,34,18,24,18,26,38,14,26,44,24,16,18,18,50,24,40,20,16,24]],
      ['التنبيهات',alertRows,[18,28,28,22,16,55,22,14,44,48]],
      ['المراجع',refRows,[14,28,24,14,14,14,26,28,55,48,24,50,55,50]],
      ['المؤشرات',indicatorRows,[14,30,24,46,20,48,18]]
    ];
    const contentTypes = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>${sheets.map((_,i)=>`<Override PartName="/xl/worksheets/sheet${i+1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join('')}</Types>`;
    const rootRels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>`;
    const workbook = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><bookViews><workbookView/></bookViews><sheets>${sheets.map((sheet,i)=>`<sheet name="${xmlEscape(sheet[0])}" sheetId="${i+1}" r:id="rId${i+1}"/>`).join('')}</sheets></workbook>`;
    const workbookRels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${sheets.map((_,i)=>`<Relationship Id="rId${i+1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${i+1}.xml"/>`).join('')}<Relationship Id="rId${sheets.length+1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`;
    const styles = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="2"><font><sz val="11"/><name val="Arial"/></font><font><b/><color rgb="FFFFFFFF"/><sz val="11"/><name val="Arial"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF176B4D"/><bgColor indexed="64"/></patternFill></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="2"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/><xf numFmtId="0" fontId="1" fillId="2" borderId="0" applyFont="1" applyFill="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`;
    const files = {'[Content_Types].xml':contentTypes,'_rels/.rels':rootRels,'xl/workbook.xml':workbook,'xl/_rels/workbook.xml.rels':workbookRels,'xl/styles.xml':styles};
    sheets.forEach((sheet,i)=>{files[`xl/worksheets/sheet${i+1}.xml`]=worksheetXml(sheet[1],sheet[2]);});
    const blob = makeZip(files);
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a'); anchor.href=url; anchor.download=filename; document.body.append(anchor); anchor.click(); anchor.remove();
    setTimeout(()=>URL.revokeObjectURL(url),30000);
  }

  window.AtharMonitoring = {DB_NAME,DB_VERSION,openDatabase,getAll,put,toNumber,normalizeDigits,todayISO,esc,buildAlerts,evaluateInstitutionRef,institutionRefBounds,referenceExceedanceAlert,validateReferenceComparison,svgLineChart,exportXlsx};
})();
