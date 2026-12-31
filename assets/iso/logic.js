/* أثر أخضر — منطق نقي لمساعد ISO 14001 (يُختبر بدون واجهة). يعتمد على window.AtharIso من engine.js. */
(() => {
  'use strict';
  const I = window.AtharIso, T = I.T, parseDate = I.parseDate;
  const AD = '٠١٢٣٤٥٦٧٨٩';
  const num = v => { if (v === '' || v == null) return null; const s = String(v).replace(/[٠-٩]/g, d => AD.indexOf(d)).replace(/[٫]/g, '.').replace(/[٬,]/g, '').trim(); const n = Number(s); return s !== '' && Number.isFinite(n) ? n : null; };
  const str = v => String(v == null ? '' : v).trim();
  const oneOf = (v, list, d) => (list.includes(v) ? v : d);
  const stamp = () => new Date().toISOString();
  const rows = (arr, keys) => (Array.isArray(arr) ? arr : []).map(r => { const o = {}; keys.forEach(k => { o[k] = k === 'done' ? !!r[k] : str(r[k]); }); return o; }).filter(r => keys.some(k => k !== 'done' && r[k]));
  const dueState = (date, done, today) => { if (done || !parseDate(date)) return { state: 'none' }; const d = I.diffDays(today, date); return { state: d < 0 ? 'overdue' : d <= 30 ? 'soon' : 'ok', days: d }; };
  const base = (raw, prefix) => ({ id: str(raw.id) || I.uid(prefix), createdAt: raw.createdAt || stamp(), updatedAt: raw.updatedAt || stamp() });
  const touch = r => { r.updatedAt = stamp(); return r; };

  /* ───────── الأهداف والبرامج (6.2) ───────── */
  const OBJ_STATUS = { planned: ['مخطط', 'Planned'], 'in-progress': ['قيد التنفيذ', 'In progress'], achieved: ['تحقق (حسب المسؤول)', 'Achieved (per owner)'], 'not-achieved': ['لم يتحقق', 'Not achieved'], cancelled: ['أُلغي', 'Cancelled'] };
  const OBJ_LEVEL = { strategic: ['استراتيجي', 'Strategic'], tactical: ['تكتيكي', 'Tactical'], operational: ['تشغيلي', 'Operational'] };
  const COMMIT = { pollution: ['منع التلوث', 'Prevention of pollution'], protection: ['حماية البيئة (التزام محدد)', 'Environmental protection (specific commitment)'], compliance: ['الوفاء بالالتزامات', 'Meeting compliance obligations'], improvement: ['التحسين المستمر', 'Continual improvement'], other: ['أخرى', 'Other'] };
  function objNormalize(raw) {
    const r = Object.assign({}, raw, base(raw, 'obj'));
    ['title', 'aspect', 'indicator', 'unit', 'owner', 'resources', 'communicatedTo', 'notes'].forEach(k => { r[k] = str(raw[k]); });
    r.level = oneOf(raw.level, Object.keys(OBJ_LEVEL), 'operational'); r.commitment = oneOf(raw.commitment, Object.keys(COMMIT), 'improvement'); r.status = oneOf(raw.status, Object.keys(OBJ_STATUS), 'planned');
    ['baseline', 'target', 'current'].forEach(k => { r[k] = num(raw[k]); }); r.deadline = parseDate(raw.deadline) ? raw.deadline : ''; r.lastMeasured = parseDate(raw.lastMeasured) ? raw.lastMeasured : '';
    r.communicated = !!raw.communicated; r.actions = rows(raw.actions, ['what', 'resources', 'who', 'due', 'done', 'evaluation']); return r;
  }
  function objProgress(r) {
    if (r.baseline != null && r.target != null && r.current != null && r.target !== r.baseline) return Math.round(Math.max(0, Math.min(100, ((r.current - r.baseline) / (r.target - r.baseline)) * 100)));
    if (r.actions.length) return Math.round((r.actions.filter(a => a.done).length / r.actions.length) * 100); return null;
  }
  function objDerive(r, today) {
    const open = r.status === 'planned' || r.status === 'in-progress', dv = dueState(r.deadline, !open, today), badges = [];
    badges.push({ text: T(...OBJ_LEVEL[r.level]), cls: 'b-kind' }, { text: T(...OBJ_STATUS[r.status]), cls: r.status === 'achieved' ? 'b-ok' : r.status === 'not-achieved' ? 'b-bad' : 'b-muted' });
    if (dv.state === 'overdue') badges.push({ text: T(`متأخر ${Math.abs(dv.days)} يومًا`, `Overdue by ${Math.abs(dv.days)} days`), cls: 'b-bad' }); else if (dv.state === 'soon') badges.push({ text: T(`ينتهي بعد ${dv.days} يومًا`, `Ends in ${dv.days} days`), cls: 'b-warn' });
    if (open && !r.communicated) badges.push({ text: T('لم يُبلَّغ بعد (6.2.1 د)', 'Not yet communicated (6.2.1 d)'), cls: 'b-warn' });
    return { badges, progress: objProgress(r), due: dv.state, open };
  }
  const objStats = (list, today) => { const d = list.map(r => objDerive(r, today)); return [[list.length, T('إجمالي الأهداف', 'Total objectives')], [list.filter(r => r.status === 'in-progress').length, T('قيد التنفيذ', 'In progress')], [list.filter(r => r.status === 'achieved').length, T('تحققت', 'Achieved')], [d.filter(x => x.due === 'overdue').length, T('متأخرة', 'Overdue'), d.some(x => x.due === 'overdue') ? 'bad' : ''], [list.filter((r, i) => d[i].open && !r.communicated).length, T('لم تُبلَّغ بعد', 'Not communicated'), 'warn']]; };
  function objValidate(r) { const e = []; if (!r.title) e.push(T('اكتب عنوان الهدف.', 'Enter the objective title.')); if (r.actions.some(a => a.due && !parseDate(a.due))) e.push(T('تاريخ غير صالح في خطة الإجراءات.', 'Invalid date in the action plan.')); return e; }

  /* ───────── عدم المطابقة والإجراء التصحيحي (10.2) ───────── */
  const NC_SOURCE = { 'reading-alert': ['تنبيه من القراءات', 'Reading alert'], 'audit-finding': ['نتيجة تدقيق', 'Audit finding'], 'compliance-eval': ['تقييم امتثال', 'Compliance evaluation'], complaint: ['شكوى', 'Complaint'], 'management-review': ['مراجعة الإدارة', 'Management review'], emergency: ['حادث أو طوارئ', 'Incident or emergency'], other: ['أخرى', 'Other'] };
  const NC_SIG = { low: ['منخفضة', 'Low'], medium: ['متوسطة', 'Medium'], high: ['عالية', 'High'] };
  const NC_STATUS = { open: ['مفتوحة', 'Open'], correction: ['تصحيح فوري', 'Correcting'], action: ['إجراء تصحيحي', 'Corrective action'], review: ['مراجعة الفاعلية', 'Effectiveness review'], closed: ['مغلقة', 'Closed'] };
  const EFF = { pending: ['بانتظار المراجعة', 'Pending'], effective: ['فعّال', 'Effective'], 'not-effective': ['غير فعّال', 'Not effective'] };
  const nextNcRef = (list, date) => { const y = (date || I.todayStr()).slice(0, 4), n = list.filter(r => (r.ref || '').startsWith('NC-' + y)).map(r => Number((r.ref.split('-')[2]) || 0)).reduce((a, b) => Math.max(a, b), 0) + 1; return `NC-${y}-${String(n).padStart(3, '0')}`; };
  function ncNormalize(raw) {
    const r = Object.assign({}, raw, base(raw, 'nc'));
    ['ref', 'sourceRef', 'title', 'requirement', 'description', 'correction', 'mitigation', 'rootCause', 'similarCheck', 'effNotes', 'emsChange'].forEach(k => { r[k] = str(raw[k]); });
    r.date = parseDate(raw.date) ? raw.date : I.todayStr(); r.source = oneOf(raw.source, Object.keys(NC_SOURCE), 'other'); r.significance = oneOf(raw.significance, Object.keys(NC_SIG), 'medium');
    r.status = oneOf(raw.status, Object.keys(NC_STATUS), 'open'); r.effResult = oneOf(raw.effResult, Object.keys(EFF), 'pending'); r.effDate = parseDate(raw.effDate) ? raw.effDate : ''; r.actions = rows(raw.actions, ['what', 'who', 'due', 'done']); return r;
  }
  function ncDerive(r, today) {
    const badges = [{ text: T(...NC_SOURCE[r.source]), cls: 'b-kind' }, { text: T('الأهمية: ', 'Significance: ') + T(...NC_SIG[r.significance]), cls: r.significance === 'high' ? 'b-bad' : r.significance === 'medium' ? 'b-warn' : 'b-muted' }, { text: T(...NC_STATUS[r.status]), cls: r.status === 'closed' ? 'b-ok' : 'b-eval-partial' }];
    const late = r.status !== 'closed' && (r.actions.some(a => !a.done && parseDate(a.due) && I.diffDays(today, a.due) < 0) || (r.effResult === 'pending' && parseDate(r.effDate) && I.diffDays(today, r.effDate) < 0));
    if (late) badges.push({ text: T('فيه بند متأخر', 'Has an overdue item'), cls: 'b-bad' });
    return { badges, progress: r.actions.length ? Math.round(r.actions.filter(a => a.done).length / r.actions.length * 100) : null, late, open: r.status !== 'closed', age: r.status !== 'closed' && parseDate(r.date) ? I.diffDays(r.date, today) : null };
  }
  function ncValidate(r) {
    const e = []; if (!r.title) e.push(T('اكتب عنوان عدم المطابقة.', 'Enter the nonconformity title.'));
    if (r.status === 'closed') { if (r.effResult !== 'effective' || !r.effDate) e.push(T('لا تُغلق إلا بعد تسجيل مراجعة فاعلية الإجراء (النتيجة «فعّال» وتاريخها) — البند 10.2 (د).', 'Close only after recording the effectiveness review (result “Effective” and its date) — clause 10.2 (d).')); if (r.actions.some(a => !a.done)) e.push(T('فيه إجراءات غير منفذة؛ أنهها أو احذفها قبل الإغلاق.', 'There are actions not yet done; complete or remove them before closing.')); }
    if (r.actions.some(a => a.due && !parseDate(a.due))) e.push(T('تاريخ غير صالح في الإجراءات.', 'Invalid date in the actions.')); return e;
  }
  const ncStats = (list, today) => { const d = list.map(r => ncDerive(r, today)); return [[list.length, T('إجمالي', 'Total')], [d.filter(x => x.open).length, T('مفتوحة', 'Open')], [d.filter(x => x.late).length, T('فيها بند متأخر', 'With overdue item'), d.some(x => x.late) ? 'bad' : ''], [list.filter((r, i) => d[i].open && r.significance === 'high').length, T('عالية الأهمية ومفتوحة', 'High significance, open'), 'warn'], [list.filter(r => r.status === 'closed').length, T('مغلقة', 'Closed')]]; };
  function ncFromFinding(audit, f, existing) { return ncNormalize({ ref: nextNcRef(existing, I.todayStr()), date: I.todayStr(), source: 'audit-finding', sourceRef: `${audit.ref || audit.title} · ${f.clause}`, title: `${f.clause}: ${str(f.statement).slice(0, 90)}`, description: f.statement, requirement: `ISO 14001:2026 ${f.clause}`, significance: f.type === 'major' ? 'high' : 'medium', status: 'open' }); }

  /* ───────── التدقيق الداخلي (9.2) ───────── */
  const CLAUSES = ['4.1', '4.2', '4.3', '4.4', '5.1', '5.2', '5.3', '6.1.1', '6.1.2', '6.1.3', '6.1.4', '6.1.5', '6.2', '6.3', '7.1', '7.2', '7.3', '7.4', '7.5', '8.1', '8.2', '9.1', '9.1.2', '9.2', '9.3', '10.1', '10.2'];
  const AUD_STATUS = { planned: ['مخطط', 'Planned'], 'in-progress': ['جارٍ', 'In progress'], done: ['اكتمل', 'Completed'], cancelled: ['أُلغي', 'Cancelled'] };
  const F_TYPE = { conformity: ['مطابقة', 'Conformity'], ofi: ['فرصة تحسين', 'Opportunity for improvement'], minor: ['عدم مطابقة ثانوية', 'Minor nonconformity'], major: ['عدم مطابقة رئيسية', 'Major nonconformity'] };
  function audNormalize(raw) {
    const r = Object.assign({}, raw, base(raw, 'aud'));
    ['ref', 'title', 'scope', 'criteria', 'programmeBasis', 'auditors', 'auditees', 'conclusion', 'reportedTo'].forEach(k => { r[k] = str(raw[k]); });
    r.plannedDate = parseDate(raw.plannedDate) ? raw.plannedDate : ''; r.endDate = parseDate(raw.endDate) ? raw.endDate : ''; r.reportDate = parseDate(raw.reportDate) ? raw.reportDate : '';
    r.status = oneOf(raw.status, Object.keys(AUD_STATUS), 'planned'); r.independence = !!raw.independence;
    r.findings = (Array.isArray(raw.findings) ? raw.findings : []).map(f => ({ clause: oneOf(str(f.clause), CLAUSES, CLAUSES[0]), type: oneOf(f.type, Object.keys(F_TYPE), 'conformity'), statement: str(f.statement), ncId: str(f.ncId) })).filter(f => f.statement); return r;
  }
  function audDerive(r, today) {
    const c = t => r.findings.filter(f => f.type === t).length, open = r.status === 'planned' || r.status === 'in-progress', dv = dueState(r.plannedDate, !open, today), badges = [{ text: T(...AUD_STATUS[r.status]), cls: r.status === 'done' ? 'b-ok' : 'b-kind' }];
    if (dv.state === 'overdue') badges.push({ text: T(`موعده فات بـ ${Math.abs(dv.days)} يومًا`, `Date passed ${Math.abs(dv.days)} days ago`), cls: 'b-bad' }); else if (dv.state === 'soon') badges.push({ text: T(`بعد ${dv.days} يومًا`, `In ${dv.days} days`), cls: 'b-warn' });
    if (c('major')) badges.push({ text: T(`${c('major')} رئيسية`, `${c('major')} major`), cls: 'b-bad' }); if (c('minor')) badges.push({ text: T(`${c('minor')} ثانوية`, `${c('minor')} minor`), cls: 'b-warn' }); if (c('ofi')) badges.push({ text: T(`${c('ofi')} فرصة تحسين`, `${c('ofi')} OFI`), cls: 'b-muted' });
    if (!r.independence && open) badges.push({ text: T('لم يُؤكَّد الحياد', 'Impartiality not confirmed'), cls: 'b-warn' });
    return { badges, progress: null, due: dv.state, counts: { conformity: c('conformity'), ofi: c('ofi'), minor: c('minor'), major: c('major') }, open };
  }
  const audStats = (list, today) => { const d = list.map(r => audDerive(r, today)); return [[list.length, T('إجمالي التدقيقات', 'Total audits')], [list.filter(r => r.status === 'done').length, T('مكتملة', 'Completed')], [d.filter(x => x.due === 'overdue').length, T('موعدها فات', 'Past due'), d.some(x => x.due === 'overdue') ? 'bad' : ''], [d.reduce((a, x) => a + x.counts.major + x.counts.minor, 0), T('عدم مطابقة مسجّلة', 'Nonconformities recorded'), 'warn'], [list.reduce((a, r) => a + r.findings.filter(f => (f.type === 'major' || f.type === 'minor') && !f.ncId).length, 0), T('بلا إجراء تصحيحي', 'Without corrective action'), 'warn']]; };
  function audValidate(r) { const e = []; if (!r.title) e.push(T('اكتب عنوان التدقيق.', 'Enter the audit title.')); if (!r.plannedDate) e.push(T('حدّد التاريخ المخطط للتدقيق.', 'Set the planned audit date.')); if (r.endDate && r.plannedDate && r.endDate < r.plannedDate) e.push(T('تاريخ الانتهاء قبل البداية.', 'End date is before the start date.')); if (r.status === 'done' && !r.conclusion) e.push(T('اكتب خلاصة التدقيق قبل تسجيله «اكتمل».', 'Write the audit conclusion before marking it completed.')); return e; }
  const nextAudRef = (list, date) => { const y = (date || I.todayStr()).slice(0, 4), n = list.filter(r => (r.ref || '').startsWith('AUD-' + y)).map(r => Number((r.ref.split('-')[2]) || 0)).reduce((a, b) => Math.max(a, b), 0) + 1; return `AUD-${y}-${String(n).padStart(2, '0')}`; };

  /* ───────── مراجعة الإدارة (9.3) ───────── */
  const R3 = { yes: ['نعم', 'Yes'], partly: ['جزئيًا', 'Partly'], no: ['لا', 'No'], '': ['لم يُحدَّد', 'Not set'] };
  const REV_TEXT = ['chair', 'attendees', 'prevActions', 'changesIssues', 'changesParties', 'changesAspects', 'changesRisks', 'objectivesSummary', 'perfNC', 'perfMonitoring', 'perfCompliance', 'perfAudit', 'resources', 'comms', 'opportunities', 'conclusionNotes', 'decisionsImprovement', 'decisionsChanges', 'actionsUnmet', 'integration', 'strategic'];
  function revNormalize(raw) {
    const r = Object.assign({}, raw, base(raw, 'rev')); REV_TEXT.forEach(k => { r[k] = str(raw[k]); });
    r.date = parseDate(raw.date) ? raw.date : I.todayStr(); r.periodFrom = parseDate(raw.periodFrom) ? raw.periodFrom : ''; r.periodTo = parseDate(raw.periodTo) ? raw.periodTo : '';
    ['suitability', 'adequacy', 'effectiveness'].forEach(k => { r[k] = oneOf(raw[k], ['yes', 'partly', 'no'], ''); }); r.actions = rows(raw.actions, ['what', 'who', 'due', 'done']); r.title = r.title ? str(r.title) : ''; return r;
  }
  function revDerive(r, today) {
    const badges = [{ text: I.dateLabel(r.date), cls: 'b-kind' }], open = r.actions.filter(a => !a.done).length, late = r.actions.some(a => !a.done && parseDate(a.due) && I.diffDays(today, a.due) < 0);
    const sets = ['suitability', 'adequacy', 'effectiveness'].map(k => r[k]); if (sets.every(Boolean)) badges.push({ text: sets.every(x => x === 'yes') ? T('الاستنتاجات الثلاثة: نعم', 'All three conclusions: yes') : T('فيها استنتاج غير مكتمل', 'Has a partial/negative conclusion'), cls: sets.every(x => x === 'yes') ? 'b-ok' : 'b-warn' }); else badges.push({ text: T('الاستنتاجات لم تكتمل', 'Conclusions incomplete'), cls: 'b-muted' });
    if (open) badges.push({ text: T(`${open} إجراء مفتوح`, `${open} open actions`), cls: late ? 'b-bad' : 'b-warn' });
    return { badges, progress: r.actions.length ? Math.round((r.actions.length - open) / r.actions.length * 100) : null, late };
  }
  const revStats = (list, today) => [[list.length, T('إجمالي المراجعات', 'Total reviews')], [list.length ? list.slice().sort((a, b) => b.date.localeCompare(a.date))[0].date : '—', T('آخر مراجعة', 'Latest review')], [list.reduce((a, r) => a + r.actions.filter(x => !x.done).length, 0), T('إجراءات مفتوحة', 'Open actions'), 'warn'], [list.filter(r => revDerive(r, today).late).length, T('مراجعات فيها إجراء متأخر', 'With overdue action'), 'bad']];
  function revValidate(r) { const e = []; if (!parseDate(r.date)) e.push(T('تاريخ المراجعة غير صالح.', 'Invalid review date.')); if (r.periodFrom && r.periodTo && r.periodTo < r.periodFrom) e.push(T('فترة المراجعة معكوسة.', 'The review period is reversed.')); return e; }
  /* ملخصات تُملأ من السجلات (مدخلات 9.3.2): تُرجع نصوصًا يعدّلها المستخدم */
  function summarize(objs, ncs, auds, compliance, today) {
    const out = {}, by = (list, k) => list.reduce((m, r) => (m[r[k]] = (m[r[k]] || 0) + 1, m), {});
    if (objs.length) { const b = by(objs, 'status'), late = objs.filter(r => objDerive(r, today).due === 'overdue'); out.objectivesSummary = T(`الأهداف المسجلة ${objs.length}: ${b.achieved || 0} تحققت، ${b['in-progress'] || 0} قيد التنفيذ، ${b['not-achieved'] || 0} لم تتحقق، ${b.planned || 0} مخططة.` + (late.length ? ` متأخر منها: ${late.map(r => r.title).join('، ')}.` : ''), `Objectives recorded: ${objs.length} — ${b.achieved || 0} achieved, ${b['in-progress'] || 0} in progress, ${b['not-achieved'] || 0} not achieved, ${b.planned || 0} planned.` + (late.length ? ` Overdue: ${late.map(r => r.title).join(', ')}.` : '')); out.actionsUnmet = objs.filter(r => r.status === 'not-achieved').map(r => r.title).join('، ') ? T('أهداف لم تتحقق وتحتاج إجراءً: ', 'Objectives not achieved needing action: ') + objs.filter(r => r.status === 'not-achieved').map(r => r.title).join('، ') : ''; }
    if (ncs.length) { const d = ncs.map(r => ncDerive(r, today)), open = d.filter(x => x.open).length, closed = ncs.length - open; out.perfNC = T(`عدم المطابقة المسجلة ${ncs.length}: ${open} مفتوحة (${d.filter(x => x.late).length} فيها بند متأخر)، ${closed} مغلقة.`, `Nonconformities recorded: ${ncs.length} — ${open} open (${d.filter(x => x.late).length} with an overdue item), ${closed} closed.`); }
    if (auds.length) { const done = auds.filter(r => r.status === 'done'), last = done.sort((a, b) => b.plannedDate.localeCompare(a.plannedDate))[0], f = (done.length ? done : auds).flatMap(r => r.findings), c = t => f.filter(x => x.type === t).length; out.perfAudit = T(`التدقيقات المسجلة ${auds.length} (${done.length} مكتملة)` + (last ? `، آخرها «${last.title}» بتاريخ ${last.plannedDate}` : '') + `. النتائج: ${c('major')} عدم مطابقة رئيسية، ${c('minor')} ثانوية، ${c('ofi')} فرصة تحسين.`, `Audits recorded: ${auds.length} (${done.length} completed)` + (last ? `, latest “${last.title}” on ${last.plannedDate}` : '') + `. Findings: ${c('major')} major, ${c('minor')} minor, ${c('ofi')} OFI.`); }
    if (compliance && compliance.length) { const A = window.AtharCompliance; const st = compliance.map(r => A.dueInfo(r, today).state), bad = compliance.filter(r => r.evaluation === 'partial' || r.evaluation === 'not-meets').length; out.perfCompliance = T(`الالتزامات المسجلة ${compliance.length}: ${st.filter(x => x === 'overdue' || x === 'unevaluated').length} متأخر أو لم يُقيَّم، ${bad} مستوفى جزئيًا أو غير مستوفى (حسب تقييم المسؤول).`, `Obligations recorded: ${compliance.length} — ${st.filter(x => x === 'overdue' || x === 'unevaluated').length} overdue or not evaluated, ${bad} partly met or not met (per owner’s evaluation).`); }
    return out;
  }

  /* ───────── أسئلة مقترحة للتدقيق (بصياغتنا) ───────── */
  const PROMPTS = [
    ['4', ['هل حددت المنظمة قضاياها الداخلية والخارجية، وأطرافها المهتمة، ونطاق النظام، وهل النطاق متاح كمعلومة موثقة؟', 'Has the organization identified its issues, interested parties and scope, and is the scope documented?']],
    ['5', ['هل توجد سياسة بيئية معتمدة ومعلنة، وهل الأدوار والمسؤوليات محددة ومبلّغة؟', 'Is there an approved, communicated environmental policy, and are roles and responsibilities assigned and communicated?']],
    ['6.1', ['هل الجوانب البيئية وتأثيراتها ومعايير الأهمية والالتزامات والمخاطر والفرص موثقة ومحدّثة؟', 'Are aspects, impacts, significance criteria, obligations, risks and opportunities documented and current?']],
    ['6.2 / 6.3', ['هل الأهداف قابلة للقياس ومتسقة مع السياسة ولها خطط ومسؤول وموعد؟ وهل تُخطَّط التغييرات قبل تنفيذها؟', 'Are objectives measurable, consistent with the policy and planned with owner and date? Are changes planned before they happen?']],
    ['7', ['هل الكفاءة والتوعية والاتصال الداخلي والخارجي والمعلومات الموثقة مثبتة بأدلة؟', 'Is competence, awareness, communication and documented information evidenced?']],
    ['8', ['هل الضوابط التشغيلية تغطي الجوانب الهامة وموردي الخدمات الخارجيين؟ وهل خطط الطوارئ مُختبرة؟', 'Do operational controls cover significant aspects and external providers? Are emergency plans tested?']],
    ['9.1', ['هل ما يُقاس ووسائل القياس وتوقيته معرّف، والأجهزة معايرة، وتقييم الامتثال دوري وموثّق؟', 'Is what is measured, how and when defined, equipment calibrated, and compliance evaluated periodically with records?']],
    ['9.2 / 9.3', ['هل لبرنامج التدقيق ترددات وتغطية مبنية على الأهمية البيئية، وهل تتضمن مراجعة الإدارة كل المدخلات؟', 'Does the audit programme cover frequencies based on environmental importance, and does management review include all inputs?']],
    ['10', ['هل عدم المطابقة تُعالَج بتصحيح وتحليل سبب وإجراء وفحص فاعلية، وهل التحسين مستمر؟', 'Are nonconformities handled with correction, root cause, action and effectiveness review, and is improvement continual?']],
  ];

  window.AtharIsoLogic = { num, dueState, OBJ_STATUS, OBJ_LEVEL, COMMIT, objNormalize, objDerive, objProgress, objStats, objValidate, NC_SOURCE, NC_SIG, NC_STATUS, EFF, nextNcRef, ncNormalize, ncDerive, ncValidate, ncStats, ncFromFinding, CLAUSES, AUD_STATUS, F_TYPE, audNormalize, audDerive, audStats, audValidate, nextAudRef, R3, revNormalize, revDerive, revStats, revValidate, summarize, PROMPTS, touch };
})();
