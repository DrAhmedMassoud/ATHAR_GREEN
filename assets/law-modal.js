/* أثر أخضر — نافذة بيانات الإصدار والسريان والتعديلات لكل قانون.
   تقرأ محتوى <details class="law-meta-details"> الموجود في البطاقة (المولَّد من data/laws-catalog.json
   أو من التشريعات المخصصة) وتعرضه في نافذة منبثقة بحركة. لا تعدّل البيانات ولا تضيف سكربتًا مضمّنًا. */
(() => {
  'use strict';
  const isEn = () => localStorage.getItem('athar_lang') === 'en';
  const T = (ar, en) => (isEn() ? en : ar);
  const KEYS = [
    { re: /إصدار|issue/i, ar: 'الإصدار', en: 'Issued' },
    { re: /نشر|publi/i, ar: 'النشر', en: 'Published' },
    { re: /سريان|effect|force/i, ar: 'السريان', en: 'In force' },
  ];
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };

  /* تقسيم قيمة مثل «04 فبراير 1994 – اليوم التالي للنشر…» إلى التاريخ والملاحظة */
  function splitDate(v) {
    const m = String(v).split(/\s+[–-]\s+/);
    return { main: (m.shift() || '').trim(), rest: m.join(' – ').trim() };
  }

  function parse(details) {
    const card = details.closest('.law-card');
    const rows = [...details.querySelectorAll('.law-meta-grid > div')].map(d => ({
      label: (d.querySelector('dt') || {}).textContent || '',
      value: (d.querySelector('dd') || {}).textContent || '',
    }));
    const keys = [], rest = [];
    rows.forEach(r => {
      const k = KEYS.find(x => /تاريخ|date/i.test(r.label) && x.re.test(r.label));
      if (k && !keys.some(x => x.k === k)) keys.push({ k, r }); else rest.push(r);
    });
    return {
      title: card ? (card.querySelector('h3') || {}).textContent || '' : '',
      kind: card ? (card.querySelector('.law-kind') || {}).textContent || '' : '',
      year: card ? (card.querySelector('.law-year') || {}).textContent || '' : '',
      keys, rest,
      note: (details.querySelector('.law-meta-note') || {}).textContent || '',
      links: [...details.querySelectorAll('.law-meta-links a')].map(a => ({ href: a.getAttribute('href'), text: a.textContent, rel: a.rel })),
    };
  }

  let dlg = null, opener = null;

  function build(data) {
    const d = el('dialog', 'law-modal');
    d.setAttribute('aria-labelledby', 'lawModalTitle');
    const head = el('header', 'law-modal-head');
    const tags = el('div', 'law-modal-tags');
    if (data.kind) tags.append(el('span', 'law-modal-kind', data.kind));
    if (data.year) tags.append(el('span', 'law-modal-year', data.year));
    const close = el('button', 'law-modal-close', '×');
    close.type = 'button'; close.setAttribute('aria-label', T('إغلاق', 'Close'));
    const h = el('h2', null, data.title); h.id = 'lawModalTitle';
    head.append(tags, close, h, el('p', 'law-modal-sub', T('بيانات الإصدار والسريان والتعديلات', 'Issue, effect and amendment details')));
    const body = el('div', 'law-modal-body');
    if (data.keys.length) {
      const tl = el('ol', 'law-modal-timeline');
      data.keys.forEach(({ k, r }) => {
        const s = splitDate(r.value);
        const li = el('li');
        li.append(el('span', 'lm-dot'), el('small', null, T(k.ar, k.en)), el('strong', null, s.main || '—'));
        if (s.rest) li.append(el('em', null, s.rest));
        tl.append(li);
      });
      body.append(tl);
    }
    if (data.rest.length) {
      const dl = el('dl', 'law-modal-rows');
      data.rest.forEach(r => { const row = el('div'); row.append(el('dt', null, r.label), el('dd', null, r.value)); dl.append(row); });
      body.append(dl);
    }
    if (data.note) { const n = el('p', 'law-modal-note'); n.append(el('b', null, T('ملاحظة التحقق', 'Verification note')), document.createTextNode(' ' + data.note)); body.append(n); }
    if (data.links.length) {
      const l = el('div', 'law-modal-links');
      data.links.forEach(x => { const a = el('a', null, x.text); a.href = x.href; a.target = '_blank'; a.rel = 'noopener'; l.append(a); });
      body.append(l);
    }
    d.append(head, body);
    close.addEventListener('click', () => shut());
    d.addEventListener('click', e => { if (e.target === d) shut(); });
    d.addEventListener('cancel', e => { e.preventDefault(); shut(); });
    return d;
  }

  function shut() {
    if (!dlg) return;
    const d = dlg; dlg = null;
    const done = () => { if (d.open) d.close(); d.remove(); if (opener && opener.focus) opener.focus(); opener = null; };
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return done();
    d.classList.add('is-closing');
    let fired = false; const once = () => { if (!fired) { fired = true; done(); } };
    d.addEventListener('animationend', once, { once: true });
    setTimeout(once, 400);
  }

  function open(details, trigger) {
    if (dlg) shut();
    opener = trigger;
    dlg = build(parse(details));
    document.body.append(dlg);
    if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
  }

  document.addEventListener('click', e => {
    const s = e.target.closest && e.target.closest('.law-meta-details > summary');
    if (!s) return;
    e.preventDefault();
    open(s.parentElement, s);
  });
  window.AtharLawModal = { parse, open, close: shut };
})();
