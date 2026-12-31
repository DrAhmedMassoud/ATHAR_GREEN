/* حالة الهيدر عند التمرير. يُثبَّت ارتفاع الهيدر قبل تصغيره حتى لا يعدّل المتصفح موضع التمرير فتتبدل الحالة بلا توقف (الرعشة). */
(() => {
  'use strict';
  const h = document.querySelector('.site-header'); if (!h) return;
  const wide = matchMedia('(min-width: 761px)');
  let on = false, queued = false;
  const set = v => {
    on = v;
    if (v && wide.matches) h.style.height = h.getBoundingClientRect().height + 'px';
    h.classList.toggle('is-scrolled', v);
    if (!v) h.style.height = '';
  };
  const update = () => { queued = false; const y = window.scrollY || document.documentElement.scrollTop || 0; if (!on && y > 48) set(true); else if (on && y < 16) set(false); };
  const remeasure = () => { if (on) { set(false); set(true); } };
  addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener('resize', remeasure);
  addEventListener('athar-lang', remeasure);
  if (document.fonts) document.fonts.ready.then(remeasure);
  update();
})();
