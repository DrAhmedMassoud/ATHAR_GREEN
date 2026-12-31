/* يحوّل الجداول العريضة إلى بطاقات على الموبايل: يضع اسم العمود على كل خانة. */
(() => {
  'use strict';
  const mark = () => document.querySelectorAll('main table').forEach(t => {
    const heads = [...t.querySelectorAll('thead tr:last-child > *')].map(h => h.textContent.trim());
    if (heads.length < 2) return;
    t.classList.add('m-cards');
    /* مراعاة الخلايا المدمجة رأسيًا حتى لا تنزاح أسماء الأعمدة */
    const busy = [];
    t.querySelectorAll('tbody tr').forEach(tr => {
      let col = 0;
      [...tr.children].forEach(c => {
        while (busy[col] > 0) { busy[col]--; col++; }
        if (heads[col] && c.dataset.label !== heads[col]) c.dataset.label = heads[col];
        for (let k = 0; k < c.colSpan; k++) busy[col + k] = c.rowSpan - 1;
        col += c.colSpan;
      });
      for (; col < heads.length; col++) if (busy[col] > 0) busy[col]--;
    });
  });
  let queued = false;
  new MutationObserver(() => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; mark(); }); } })
    .observe(document.body, { childList: true, subtree: true, characterData: true });
  mark();
})();
