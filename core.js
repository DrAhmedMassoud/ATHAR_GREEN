/* أثر أخضر — سجل وحدات صفحة المجموعة.
   كل وحدة تُسجَّل بـ define(اسم، مصنع). يستدعي group.js الدالة boot(ctx) مرة واحدة بعد تحميل كل الوحدات،
   فتُنشأ الوحدات بالترتيب ويُجمع ما تصدّره في ctx.fn ليبقى الربط بين الوحدات متأخرًا (وقت الاستدعاء). */
window.AtharGroup = window.AtharGroup || (() => {
  const factories = [];
  return {
    define(name, factory) { factories.push({ name, factory }); },
    boot(ctx) {
      ctx.fn = {};
      factories.forEach(({ name, factory }) => Object.assign(ctx.fn, factory(ctx)));
      return ctx.fn;
    }
  };
})();

/* أثر أخضر — صفحة المجموعة: وحدة «core» (مقتطعة من group.js دون تغيير في المنطق). */
window.AtharGroup.define('core', function (ctx) {
  'use strict';
  const { DATA, $, state, group } = ctx;

  const iconPaths = {
    wind:'<path d="M3 8h13a3 3 0 1 0-3-3M2 12h17a3 3 0 1 1-3 3M4 16h7"/>',
    factory:'<path d="M3 21V9l6 3V8l6 4V4h4v17H3ZM7 17h2m3 0h2m3 0h1"/>',
    droplets:'<path d="M12 3s-6 7-6 11a6 6 0 0 0 12 0c0-4-6-11-6-11Z"/><path d="M9 15a3 3 0 0 0 3 3"/>',
    waves:'<path d="M2 8c2.5-2 4.5-2 7 0s4.5 2 7 0 4.5-2 6 0M2 13c2.5-2 4.5-2 7 0s4.5 2 7 0 4.5-2 6 0M2 18c2.5-2 4.5-2 7 0s4.5 2 7 0 4.5-2 6 0"/>',
    water:'<path d="M12 3s-7 8-7 12a7 7 0 0 0 14 0c0-4-7-12-7-12Z"/><path d="M8 16c.5 1.8 1.8 2.7 4 3"/>',
    'volume-2':'<path d="M4 10v4h4l5 4V6l-5 4H4Z"/><path d="M17 9a5 5 0 0 1 0 6m2-9a9 9 0 0 1 0 12"/>',
    'hard-hat':'<path d="M3 16a9 9 0 0 1 18 0H3Z"/><path d="M12 7v9m-6-6-2-2m14 2 2-2M2 18h20"/>',
    recycle:'<path d="m7 7 3-4 3 4M10 3v5m7 2 4 1-2 5m2-5-5 1M7 17l-3 3-2-5m2 5 3-4"/><path d="m8 8 4 0 3 5-2 3H8l-3-5 3-3Z"/>',
    'flask-conical':'<path d="M9 3h6m-5 0v6L4 19a2 2 0 0 0 2 3h12a2 2 0 0 0 2-3l-6-10V3"/><path d="M7 16h10m-8-4h6"/>',
    sprout:'<path d="M12 21v-9m0 4c-5 0-8-3-8-8 5 0 8 3 8 8Zm0-4c0-5 3-8 8-8 0 5-3 8-8 8Z"/>',
    zap:'<path d="m13 2-9 12h7l-1 8 10-13h-7l0-7Z"/>'
  };
  const iconSvg = name => `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${iconPaths[name] || iconPaths.sprout}</g></svg>`;
  const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const renderBidiText = value => esc(value).replace(/(\d{1,2}:\d{2}\s*[–-]\s*\d{1,2}:\d{2})/g, '<bdi class="ltr-fragment" dir="ltr">$1</bdi>');
  const groupNumber = value => {
    if (typeof value === 'number' && Number.isFinite(value)) return value;
    const match = String(value ?? '').match(/^\s*(\d+)/);
    return match ? Number(match[1]) : 0;
  };
  const belongsToCurrentGroup = item => {
    const explicitId = Number(item.groupId ?? item.group_id ?? 0);
    if (explicitId) return explicitId === Number(group.id);
    const rawGroup = item.group ?? item.groupName ?? item.group_name ?? '';
    const numericGroup = groupNumber(rawGroup);
    if (numericGroup) return numericGroup === Number(group.id);
    const normalized = String(rawGroup).replace(/^\s*\d+\s*[.٫-]?\s*/, '').trim();
    return normalized && normalized === String(group.label || group.name || '').replace(/^\s*\d+\s*[.٫-]?\s*/, '').trim();
  };
  const groupIndicators = () => DATA.indicators.filter(belongsToCurrentGroup);
  const groupReferences = () => DATA.references.filter(belongsToCurrentGroup);
  const currentInstitution = () => state.institutions.find(item => item.id === state.activeInstitutionId) || null;
  const planKey = indicatorId => `${group.id}:${Number(indicatorId)}`;
  const getPlan = indicatorId => currentInstitution()?.monitoringPlan?.[planKey(indicatorId)] || null;
  const safeStorageGet = key => { try { return localStorage.getItem(key) || ''; } catch { return ''; } };
  const safeStorageSet = (key,value) => { try { localStorage.setItem(key,value); } catch { /* local storage may be disabled */ } };

  function showToast(message, type='success') {
    const node = document.createElement('div');
    node.className = `toast-message${type === 'error' ? ' error' : type === 'warning' ? ' warning' : ''}`;
    node.textContent = message;
    $('#toastRegion').append(node);
    window.setTimeout(() => node.remove(), 3800);
  }

  const makeId = prefix => `${prefix}-${window.crypto?.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`}`;

  function openDialog(dialog) { if (typeof dialog.showModal === 'function') dialog.showModal(); else dialog.setAttribute('open',''); }
  function closeDialog(dialog) { if (typeof dialog.close === 'function') dialog.close(); else dialog.removeAttribute('open'); }


  return { iconPaths, iconSvg, esc, renderBidiText, groupNumber, belongsToCurrentGroup, groupIndicators, groupReferences, currentInstitution, planKey, getPlan, safeStorageGet, safeStorageSet, showToast, makeId, openDialog, closeDialog };
});
