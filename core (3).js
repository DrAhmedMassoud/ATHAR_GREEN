/* أثر أخضر — سجل وحدات الصفحة.
   كل وحدة تُسجَّل بـ define(اسم، مصنع)، ثم يستدعي الملف الرئيسي boot(ctx) مرة واحدة بعد تحميل كل الوحدات،
   فتُنشأ الوحدات ويُجمع ما تصدّره في ctx.fn ليبقى الربط بين الوحدات متأخرًا (وقت الاستدعاء). */
window.AtharCarbon = window.AtharCarbon || (() => {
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

/* أثر أخضر — البصمة الكربونية المتقدمة: وحدة «core» (مقتطعة دون تغيير في المنطق). */
window.AtharCarbon.define('core', function (ctx) {
  'use strict';
  const { FACTORS, $, ACTIVE_INSTITUTION_KEY, ACTIVE_CARBON_INSTITUTION_KEY, ACTIVE_INVENTORY_KEY, state, els } = ctx;

  const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
  const makeId = prefix => `${prefix}-${window.crypto?.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`}`;
  const fmt = (value, digits = 3) => Number(value || 0).toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: digits });
  const fmtArabic = (value, digits = 3) => Number(value || 0).toLocaleString('ar-EG', { minimumFractionDigits: 0, maximumFractionDigits: digits });
  const currentInstitution = () => state.institutions.find(item => item.id === state.currentInstitutionId) || null;
  const monthLabel = value => {
    if (!value) return '—';
    const [year, month] = value.split('-').map(Number);
    return new Intl.DateTimeFormat('ar-EG', { month: 'long', year: 'numeric' }).format(new Date(year, month - 1, 1));
  };
  const getSavedInstitutionId = () => { try { return localStorage.getItem(ACTIVE_INSTITUTION_KEY) || ''; } catch { return ''; } };
  const getSavedCarbonInstitutionId = () => { try { return localStorage.getItem(ACTIVE_CARBON_INSTITUTION_KEY) || ''; } catch { return ''; } };
  const saveCarbonInstitutionId = id => { try { localStorage.setItem(ACTIVE_CARBON_INSTITUTION_KEY, id || ''); } catch { /* storage may be restricted */ } };
  const getSavedInventoryId = () => { try { return localStorage.getItem(ACTIVE_INVENTORY_KEY) || ''; } catch { return ''; } };
  const saveSavedInventoryId = id => { try { localStorage.setItem(ACTIVE_INVENTORY_KEY, id || ''); } catch { /* storage may be restricted */ } };

  function toast(message, kind = 'success') {
    if (!els.toast) return;
    clearTimeout(state.toastTimer);
    els.toast.innerHTML = `<div class="carbon-toast ${kind === 'error' ? 'is-error' : ''}">${esc(message)}</div>`;
    state.toastTimer = setTimeout(() => { els.toast.innerHTML = ''; }, 4200);
  }

  function validateActivityMonth(month) {
    if (!state.currentInventory) throw new Error('احفظ حدود الجرد أولًا.');
    if (!month) throw new Error('حدد شهر النشاط.');
    const monthStart = `${month}-01`;
    const [year, monthNum] = month.split('-').map(Number);
    const monthEndDate = new Date(year, monthNum, 0);
    const monthEnd = `${year}-${String(monthNum).padStart(2, '0')}-${String(monthEndDate.getDate()).padStart(2, '0')}`;
    if (monthEnd < state.currentInventory.startDate || monthStart > state.currentInventory.endDate) {
      throw new Error('شهر النشاط خارج فترة الجرد المحددة.');
    }
  }

  function getGwp(gas) { return Number(FACTORS.gwp100[gas]?.value || 0); }

  function demoNumber(value, digits = 6) {
    return Number(value || 0).toLocaleString('en-US', { maximumFractionDigits: digits });
  }


  return { esc, makeId, fmt, fmtArabic, currentInstitution, monthLabel, getSavedInstitutionId, getSavedCarbonInstitutionId, saveCarbonInstitutionId, getSavedInventoryId, saveSavedInventoryId, toast, validateActivityMonth, getGwp, demoNumber };
});
