(function () {
  'use strict';
  // عدّاد الأرقام
  var els = document.querySelectorAll('[data-count]');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function run(el) {
    var end = Number(el.dataset.count), t0 = null, dur = 1100;
    function step(t) { if (!t0) t0 = t; var p = Math.min((t - t0) / dur, 1); el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); }
    requestAnimationFrame(step);
  }
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { run(e.target); io.unobserve(e.target); } }); }, { threshold: .6 });
    els.forEach(function (el) { el.textContent = '0'; io.observe(el); });
  }
  // مثال المرجع التفاعلي
  var btn = document.getElementById('lpRefBtn'), box = document.getElementById('lpRef');
  if (btn && box) btn.addEventListener('click', function () { var open = box.hidden; box.hidden = !open; btn.setAttribute('aria-expanded', String(open)); });
})();
