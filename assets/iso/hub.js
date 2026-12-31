/* صفحة «مساعد ISO 14001»: خريطة PDCA بعدّادات حيّة (قراءة فقط) وخطوات مقترحة ونسخة احتياطية لسجلات المساعد. */
(() => {
  'use strict';
  const I = window.AtharIso, X = window.AtharIsoLogic, { T, el, api, todayStr } = I, root = document.getElementById('isoHub'); if (!root) return;
  async function compliance() {
    try { if (!indexedDB.databases || !window.AtharCompliance) return null; const dbs = await indexedDB.databases(); if (!dbs.some(d => d.name === 'athar-green-compliance')) return null;
      const db = await new Promise((res, rej) => { const q = indexedDB.open('athar-green-compliance', 1); q.onsuccess = () => res(q.result); q.onerror = () => rej(q.error); }); if (!db.objectStoreNames.contains('obligations')) { db.close(); return null; }
      const rows = await new Promise((res, rej) => { const t = db.transaction('obligations', 'readonly'), r = t.objectStore('obligations').getAll(); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); }); db.close(); return rows.map(window.AtharCompliance.normalize);
    } catch (e) { return null; }
  }
  const PHASES = [
    ['P', ['تخطيط', 'Plan'], 'iso-plan', ['البند 6', 'Clause 6'], [['6.1.2', ['الجوانب البيئية', 'Environmental aspects'], 'activities-aspects.html', ['حدّد جوانبك وتأثيراتها وأهمّها', 'Identify aspects, impacts and the significant ones']], ['6.1.3', ['الالتزامات القانونية', 'Compliance obligations'], 'compliance-register.html', ['سجل الالتزامات وتقييم الامتثال', 'Obligations register and evaluation'], 'comp'], ['6.2', ['الأهداف والبرامج', 'Objectives and programmes'], 'objectives.html', ['أهداف قابلة للقياس وخطط تنفيذ', 'Measurable objectives and action plans'], 'obj']]],
    ['D', ['تنفيذ', 'Do'], 'iso-do', ['البندان 7 و8', 'Clauses 7 and 8'], [['7.2–7.3', ['الكفاءة والتوعية', 'Competence and awareness'], 'lectures.html', ['محاضرات ISO 14001:2026 للتدريب', 'ISO 14001:2026 lectures for training']], ['8.1', ['تنفيذ خطط الأهداف', 'Executing objective plans'], 'objectives.html', ['نفّذ إجراءات الخطة وتابع مواعيدها', 'Carry out plan actions and track their dates']]]],
    ['C', ['تحقق', 'Check'], 'iso-check', ['البند 9', 'Clause 9'], [['9.1', ['المراقبة والقياس', 'Monitoring and measurement'], 'readings.html', ['سجّل القراءات وقارنها بمراجعها', 'Log readings and compare with references']], ['9.2', ['التدقيق الداخلي', 'Internal audit'], 'internal-audit.html', ['برنامج التدقيق ونتائجه', 'Audit programme and findings'], 'aud'], ['9.3', ['مراجعة الإدارة', 'Management review'], 'management-review.html', ['محضر المراجعة ومتابعة الإجراءات', 'Review minutes and follow-up'], 'rev']]],
    ['A', ['تحسين', 'Act'], 'iso-act', ['البند 10', 'Clause 10'], [['10.1', ['التحسين المستمر', 'Continual improvement'], 'continual-improvement.html', ['فرص التحسين وما تحقق منها', 'Improvement opportunities and results']], ['10.2', ['عدم المطابقة والإجراء التصحيحي', 'Nonconformity and corrective action'], 'corrective-actions.html', ['من الاكتشاف إلى إغلاق الفاعلية', 'From detection to effectiveness check'], 'nc']]],
  ];
  function line(key, d) {
    const t = todayStr();
    if (key === 'obj') return d.obj ? T(`${d.obj.length} هدف · ${d.obj.filter(r => r.status === 'achieved').length} تحقق`, `${d.obj.length} objectives · ${d.obj.filter(r => r.status === 'achieved').length} achieved`) : '';
    if (key === 'nc') return d.nc ? T(`${d.nc.filter(r => r.status !== 'closed').length} مفتوحة من ${d.nc.length}`, `${d.nc.filter(r => r.status !== 'closed').length} open of ${d.nc.length}`) : '';
    if (key === 'aud') return d.aud ? T(`${d.aud.length} تدقيق · ${d.aud.filter(r => r.status === 'done').length} اكتمل`, `${d.aud.length} audits · ${d.aud.filter(r => r.status === 'done').length} completed`) : '';
    if (key === 'rev') return d.rev ? T(`${d.rev.length} مراجعة`, `${d.rev.length} reviews`) : '';
    if (key === 'comp') return d.comp ? T(`${d.comp.length} التزام · ${d.comp.filter(r => ['overdue', 'unevaluated'].includes(window.AtharCompliance.dueInfo(r, t).state)).length} متأخر أو غير مقيَّم`, `${d.comp.length} obligations · ${d.comp.filter(r => ['overdue', 'unevaluated'].includes(window.AtharCompliance.dueInfo(r, t).state)).length} overdue/unevaluated`) : '';
    return '';
  }
  function hints(d) {
    const t = todayStr(), h = [], add = (txt, href) => h.push([txt, href]);
    const lateNc = (d.nc || []).filter(r => X.ncDerive(r, t).late).length; if (lateNc) add(T(`${lateNc} من الإجراءات التصحيحية فيها بند متأخر`, `${lateNc} corrective actions have an overdue item`), 'corrective-actions.html');
    const lateObj = (d.obj || []).filter(r => X.objDerive(r, t).due === 'overdue').length; if (lateObj) add(T(`${lateObj} هدف تجاوز موعده`, `${lateObj} objectives are past their date`), 'objectives.html');
    const compDue = (d.comp || []).filter(r => ['overdue', 'unevaluated'].includes(window.AtharCompliance.dueInfo(r, t).state)).length; if (compDue) add(T(`${compDue} التزام متأخر أو لم يُقيَّم`, `${compDue} obligations overdue or not evaluated`), 'compliance-register.html');
    const unlinked = (d.aud || []).reduce((a, r) => a + r.findings.filter(f => (f.type === 'major' || f.type === 'minor') && !f.ncId).length, 0); if (unlinked) add(T(`${unlinked} عدم مطابقة من التدقيق بلا إجراء تصحيحي`, `${unlinked} audit nonconformities have no corrective action`), 'internal-audit.html');
    if (!(d.obj || []).length) add(T('لم تسجّل أي هدف بيئي بعد (6.2)', 'No environmental objective recorded yet (6.2)'), 'objectives.html');
    if (!(d.aud || []).length) add(T('لا يوجد برنامج تدقيق داخلي مسجّل (9.2)', 'No internal audit programme recorded (9.2)'), 'internal-audit.html');
    if (!(d.rev || []).length) add(T('لم تُسجَّل مراجعة إدارة (9.3)', 'No management review recorded (9.3)'), 'management-review.html'); return h.slice(0, 6);
  }
  async function exportAll() {
    const out = {}; for (const s of I.STORES) out[s] = await api.all(s); const blob = new Blob([JSON.stringify({ app: 'athar-green', kind: 'iso-assistant-all', format: 1, exportedAt: new Date().toISOString(), stores: out }, null, 2)], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `athar-iso-assistant-${todayStr()}.json`; document.body.append(a); a.click(); a.remove(); return Object.values(out).reduce((n, x) => n + x.length, 0);
  }
  async function importAll(file, say) {
    let d; try { d = JSON.parse(await file.text()); } catch (e) { return say(T('الملف ليس JSON صالحًا.', 'Not valid JSON.'), true); }
    if (!d || d.app !== 'athar-green' || d.kind !== 'iso-assistant-all' || !d.stores) return say(T('هذا الملف ليس نسخة المساعد الشاملة.', 'This is not a full assistant backup.'), true);
    let n = 0; for (const s of I.STORES) { const incoming = Array.isArray(d.stores[s]) ? d.stores[s].filter(r => r && typeof r.id === 'string') : []; const cur = await api.all(s), m = I.mergeImport(cur, incoming); if (m.write.length) await api.putMany(s, m.write); n += m.added + m.updated; }
    say(T(`تم دمج ${n} سجلًا.`, `${n} records merged.`));
  }
  async function build() {
    const d = {}; try { d.obj = (await api.all('objectives')).map(X.objNormalize); d.nc = (await api.all('ncs')).map(X.ncNormalize); d.aud = (await api.all('audits')).map(X.audNormalize); d.rev = (await api.all('reviews')).map(X.revNormalize); } catch (e) { root.textContent = (e && e.message) || ''; return; }
    d.comp = await compliance(); root.textContent = '';
    const hs = hints(d), box = el('section', 'iso-next'); box.append(el('h2', null, T('ما يحتاج انتباهك الآن', 'What needs your attention'))); if (hs.length) { const ul = el('ul'); hs.forEach(([txt, href]) => { const li = el('li'), a = el('a', null, txt); a.href = href; li.append(a); ul.append(li); }); box.append(ul); } else box.append(el('p', 'iso-ok', T('لا توجد بنود متأخرة في سجلاتك الحالية.', 'Nothing overdue in your current registers.')));
    const grid = el('div', 'iso-pdca'); PHASES.forEach(([k, name, img, cl, items]) => { const col = el('div', 'iso-phase'); const cover = el('div', 'iso-phase-cover'); const im = el('img'); im.src = `assets/photos/${img}.webp`; im.alt = ''; im.loading = 'lazy'; im.width = 900; im.height = 520; im.decoding = 'async'; const lab = el('div', 'iso-phase-label'); lab.append(el('b', null, k), el('span', null, T(...name)), el('small', null, T(...cl))); cover.append(im, lab); col.append(cover);
      items.forEach(([cl2, title, href, desc, key]) => { const a = el('a', 'iso-tool'); a.href = href; a.append(el('span', 'iso-clause', cl2), el('strong', null, T(...title)), el('small', null, T(...desc))); const cnt = key ? line(key, d) : ''; if (cnt) a.append(el('em', null, cnt)); col.append(a); }); grid.append(col); });
    const guide = el('section', 'iso-guide'); const gi = el('img'); gi.src = 'assets/photos/iso-pdca.webp'; gi.alt = T('إنفوجرافيك دورة PDCA: تخطيط، تنفيذ، تحقق، تحسين', 'PDCA cycle infographic: Plan, Do, Check, Act'); gi.width = 1597; gi.height = 608; gi.loading = 'lazy'; gi.decoding = 'async';
    const gt = el('div', 'iso-guide-text'); gt.append(el('h2', null, T('دورة PDCA في ISO 14001:2026', 'The PDCA cycle in ISO 14001:2026')), el('p', null, T('تُبنى المواصفة على دورة «خطّط ← نفّذ ← تحقّق ← حسّن». وفي قلب الدورة القيادة (البند 5)، ويحيط بها سياق المنظمة (البند 4).', 'The standard is built on the Plan–Do–Check–Act cycle. Leadership (clause 5) sits at the centre, surrounded by the context of the organization (clause 4).')));
    const ul = el('ul'); [[T('خطّط (Plan)', 'Plan'), T('البند 6: الجوانب والالتزامات والمخاطر والفرص والأهداف وتخطيط التغييرات.', 'Clause 6: aspects, obligations, risks and opportunities, objectives and planning of changes.')], [T('نفّذ (Do)', 'Do'), T('البندان 7 و8: الدعم (الكفاءة والاتصال والمعلومات الموثقة) والتشغيل والطوارئ.', 'Clauses 7 and 8: support (competence, communication, documented information), operation and emergency response.')], [T('تحقّق (Check)', 'Check'), T('البند 9: المراقبة والقياس وتقييم الامتثال والتدقيق الداخلي ومراجعة الإدارة.', 'Clause 9: monitoring, measurement, compliance evaluation, internal audit and management review.')], [T('حسّن (Act)', 'Act'), T('البند 10: التحسين المستمر وعدم المطابقة والإجراء التصحيحي.', 'Clause 10: continual improvement, nonconformity and corrective action.')]].forEach(([h, p2]) => { const li = el('li'); li.append(el('b', null, h), document.createTextNode(' — ' + p2)); ul.append(li); }); gt.append(ul, el('small', null, T('الإنفوجرافيك بالإنجليزية؛ والربط بالبنود حسب الشكل 1 في نص المواصفة.', 'Infographic in English; the clause mapping follows Figure 1 of the standard.'))); guide.append(gi, gt);
    const bar = el('div', 'iso-backup'), st = el('p', 'cr-status'); st.setAttribute('role', 'status'); const say = (m, bad) => { st.textContent = m; st.className = 'cr-status' + (bad ? ' bad' : ''); };
    const b1 = el('button', 'action-button action-light', T('نسخة احتياطية لكل سجلات المساعد', 'Backup of all assistant registers')); b1.type = 'button'; b1.addEventListener('click', async () => { try { say(T(`تم حفظ ${await exportAll()} سجلًا.`, `${await exportAll()} records saved.`)); } catch (e) { say(e.message, true); } });
    const inp = el('input'); inp.type = 'file'; inp.accept = 'application/json,.json'; inp.hidden = true; inp.addEventListener('change', async () => { const f = inp.files && inp.files[0]; inp.value = ''; if (f) { try { await importAll(f, say); await build(); } catch (e) { say(e.message, true); } } });
    const b2 = el('button', 'action-button action-light', T('استيراد نسخة شاملة', 'Import full backup')); b2.type = 'button'; b2.addEventListener('click', () => inp.click());
    bar.append(b1, b2, inp, st, el('p', 'cr-note', T('النسخة الشاملة تغطي الأهداف والإجراءات التصحيحية والتدقيق ومراجعة الإدارة. سجل الالتزامات له نسخته الخاصة من صفحته. المنصة لا تحكم بالمطابقة؛ ما يظهر هنا يعتمد على ما سجّلته.', 'The full backup covers objectives, corrective actions, audits and management reviews. The obligations register has its own backup on its page. The platform does not judge conformity; what you see depends on what you recorded.')));
    [box, grid, guide, bar].forEach(n => n.setAttribute('data-noi18n', '')); root.append(box, grid, guide, bar);
  }
  build(); window.addEventListener('athar-lang', build);
})();
