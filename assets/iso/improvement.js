/* التحسين المستمر (10.1): تجميع للقراءة فقط من سجلات المساعد. لا يكتب أي بيانات. */
(() => {
  'use strict';
  const I = window.AtharIso, X = window.AtharIsoLogic, root = document.getElementById('ciApp'); if (!root) return;
  const { T, el, api } = I;
  async function build() {
    document.getElementById('ciHero').querySelector('h1').textContent = T('التحسين المستمر', 'Continual improvement');
    document.querySelector('#ciHero p').textContent = T('ملخص لفرص التحسين وما تحقق منها، مجمّع من سجلاتك للقراءة فقط.', 'A read-only summary of improvement opportunities and results from your registers.');
    let aud, rev, nc, obj;
    try { [aud, rev, nc, obj] = await Promise.all([['audits', X.audNormalize], ['reviews', X.revNormalize], ['ncs', X.ncNormalize], ['objectives', X.objNormalize]].map(async ([s, n]) => (await api.all(s)).map(n))); } catch (e) { root.textContent = e.message; return; }
    const groups = [
      [T('فرص التحسين من التدقيق الداخلي', 'Opportunities from internal audits'), 'internal-audit.html', aud.flatMap(a => a.findings.filter(f => f.type === 'ofi').map(f => [f.statement, `${a.title || a.ref} · ${f.clause}`]))],
      [T('فرص وقرارات التحسين من مراجعة الإدارة', 'Opportunities and decisions from management reviews'), 'management-review.html', rev.flatMap(r => [r.opportunities, r.decisionsImprovement].filter(Boolean).map(t => [t, r.title || I.dateLabel(r.date)]))],
      [T('إجراءات تصحيحية أُغلقت بفاعلية', 'Corrective actions closed as effective'), 'corrective-actions.html', nc.filter(r => r.status === 'closed' && r.effResult === 'effective').map(r => [r.title, r.ref])],
      [T('أهداف تحققت (حسب المسؤول)', 'Objectives achieved (per owner)'), 'objectives.html', obj.filter(r => r.status === 'achieved').map(r => [r.title, r.indicator])]
    ];
    root.textContent = '';
    groups.forEach(([title, href, items]) => {
      const box = el('section', 'ci-box'), link = el('a', null, T('فتح السجل', 'Open register')); link.href = href;
      box.append(el('h2', null, `${title} (${items.length})`), link);
      if (items.length) { const ul = el('ul'); items.forEach(([text, from]) => { const li = el('li'); li.append(el('strong', null, text), el('small', null, from || '')); ul.append(li); }); box.append(ul); }
      else box.append(el('p', 'cr-empty', T('لا يوجد شيء مسجل بعد.', 'Nothing recorded yet.')));
      root.append(box);
    });
  }
  build(); addEventListener('athar-lang', build);
})();
