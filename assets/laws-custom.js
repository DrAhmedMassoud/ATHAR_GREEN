/* أثر أخضر – إضافة تشريع يدويًا (تُحفظ في متصفحك فقط) */
(function () {
  'use strict';
  var KEY = 'athar_custom_laws_v1';
  var grid = document.getElementById('lawGrid');
  var tools = document.querySelector('.law-tools');
  if (!grid || !tools) return;

  var KINDS = {
    'egypt-law': 'قانون مصري', 'egypt-reg': 'لائحة تنفيذية', 'egypt-decision': 'قرار',
    'international': 'اتفاقية / مرجع دولي', 'standard': 'معيار فني', 'egypt-source': 'بوابة رسمية'
  };
  var STATUS = ['غير محدد', 'ساري', 'معدّل', 'ملغى'];
  var items = [];
  try { items = JSON.parse(localStorage.getItem(KEY) || '[]'); if (!Array.isArray(items)) items = []; } catch (e) { items = []; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(items)); } catch (e) { alert('تعذر الحفظ في المتصفح.'); } }

  function esc(v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function safeUrl(u) { try { var x = new URL(String(u || '').trim()); return /^https?:$/.test(x.protocol) ? x.href : ''; } catch (e) { return ''; } }
  function arDate(d) { if (!d) return ''; var t = new Date(d + 'T00:00:00'); return isNaN(t) ? esc(d) : t.toLocaleDateString('ar-EG', { year: 'numeric', month: 'long', day: 'numeric' }); }

  /* ---------- البطاقات ---------- */
  function cardHtml(it) {
    var url = safeUrl(it.url);
    var rows = [
      ['نوع الوثيقة', KINDS[it.kind] || 'غير محدد'], ['الرقم / السنة', it.number], ['الجهة المصدرة', it.body],
      ['تاريخ الإصدار', arDate(it.issued)], ['الحالة', it.status], ['ملاحظات', it.notes]
    ].filter(function (r) { return r[1]; }).map(function (r) { return '<div><dt>' + r[0] + '</dt><dd>' + esc(r[1]) + '</dd></div>'; }).join('');
    var search = [it.title, it.number, it.body, it.summary, it.notes, KINDS[it.kind], 'مضاف'].join(' ');
    return '<article class="law-card law-card-custom" data-category="' + esc(it.kind) + '" data-custom-id="' + esc(it.id) + '" data-search="' + esc(search) + '">' +
      '<div class="law-card-top"><span class="law-kind">' + esc(KINDS[it.kind] || 'تشريع') + '</span><span class="law-year">' + esc(it.year || '') + '</span></div>' +
      '<div aria-hidden="true" class="law-card-icon icon-env">✎</div>' +
      '<h3>' + esc(it.title) + '</h3>' +
      (it.summary ? '<p>' + esc(it.summary) + '</p>' : '') +
      '<div class="law-card-meta"><span class="custom-badge">أضفته أنت</span>' + (it.status && it.status !== 'غير محدد' ? '<span>' + esc(it.status) + '</span>' : '') + '</div>' +
      (rows ? '<details class="law-meta-details"><summary>البيانات التي أدخلتها</summary><dl class="law-meta-grid">' + rows + '</dl><p class="law-meta-note">هذا السجل أضفته أنت ويُحفظ في متصفحك فقط ولم تراجعه المنصة؛ تحقق من المصدر الرسمي قبل الاعتماد عليه.</p></details>' : '') +
      '<div class="law-card-actions">' +
      (url ? '<a class="button button-primary" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">فتح المصدر ↗</a>' : '') +
      '<button class="resource-text-link" type="button" data-law-edit="' + esc(it.id) + '">تعديل</button>' +
      '<button class="resource-text-link danger" type="button" data-law-del="' + esc(it.id) + '">حذف</button></div></article>';
  }

  function render() {
    grid.querySelectorAll('.law-card-custom').forEach(function (n) { n.remove(); });
    var html = items.slice().reverse().map(cardHtml).join('');
    if (html) grid.insertAdjacentHTML('afterbegin', html);
    var line = document.getElementById('lawMine');
    line.hidden = !items.length;
    line.querySelector('b').textContent = String(items.length);
    if (window.AtharLaws) window.AtharLaws.refresh();
  }

  /* ---------- الواجهة ---------- */
  var addBtn = document.createElement('button');
  addBtn.type = 'button'; addBtn.className = 'law-add-btn'; addBtn.id = 'lawAddBtn'; addBtn.textContent = '＋ إضافة تشريع';
  var searchLabel = tools.querySelector('.law-search-wrap');
  var row = document.createElement('div'); row.className = 'law-search-row';
  if (searchLabel) { searchLabel.parentNode.insertBefore(row, searchLabel); row.appendChild(searchLabel); }
  else tools.insertBefore(row, tools.firstChild);
  row.appendChild(addBtn);

  var mine = document.createElement('div');
  mine.id = 'lawMine'; mine.className = 'law-mine'; mine.hidden = true;
  mine.innerHTML = '<span>تشريعاتك المضافة: <b>0</b></span><button type="button" data-act="export">تصدير نسخة</button><button type="button" data-act="import">استيراد نسخة</button><input type="file" accept="application/json,.json" hidden id="lawImportFile"/>';
  row.insertAdjacentElement('afterend', mine);

  var dlg = document.createElement('dialog');
  dlg.className = 'law-add-dialog'; dlg.id = 'lawAddDialog';
  dlg.innerHTML = '<form method="dialog" id="lawAddForm" novalidate><header><h3 id="lawAddTitle">إضافة تشريع</h3><button type="button" class="x" data-close aria-label="إغلاق">✕</button></header>' +
    '<div class="grid">' +
    '<label class="full">عنوان التشريع *<input name="title" required maxlength="220" placeholder="مثال: قانون رقم 4 لسنة 1994 في شأن البيئة"/></label>' +
    '<label>نوع الوثيقة *<select name="kind">' + Object.keys(KINDS).map(function (k) { return '<option value="' + k + '">' + KINDS[k] + '</option>'; }).join('') + '</select></label>' +
    '<label>الحالة<select name="status">' + STATUS.map(function (s) { return '<option>' + s + '</option>'; }).join('') + '</select></label>' +
    '<label>الرقم / السنة<input name="number" maxlength="80" placeholder="مثال: 4 لسنة 1994"/></label>' +
    '<label>السنة (للعرض)<input name="year" inputmode="numeric" maxlength="4" placeholder="1994"/></label>' +
    '<label>الجهة المصدرة<input name="body" maxlength="120" placeholder="مثال: رئيس الجمهورية"/></label>' +
    '<label>تاريخ الإصدار<input name="issued" type="date"/></label>' +
    '<label class="full">رابط المصدر الرسمي<input name="url" type="url" dir="ltr" placeholder="https://"/></label>' +
    '<label class="full">ملخص قصير<textarea name="summary" rows="3" maxlength="500" placeholder="ما موضوع هذا التشريع؟"></textarea></label>' +
    '<label class="full">ملاحظات (تعديلات، ارتباطات…)<textarea name="notes" rows="2" maxlength="500"></textarea></label>' +
    '</div><p class="law-add-note">يُحفظ التشريع في متصفحك على هذا الجهاز فقط، ولا تراجعه المنصة؛ أضف رابط المصدر الرسمي للتحقق.</p>' +
    '<p class="law-add-err" id="lawAddErr" role="alert" hidden></p>' +
    '<footer><button type="button" class="ghost" data-close>إلغاء</button><button type="submit" class="primary">حفظ التشريع</button></footer></form>';
  document.body.appendChild(dlg);
  var form = dlg.querySelector('form'), editId = null;

  function open(it) {
    editId = it ? it.id : null;
    form.reset();
    document.getElementById('lawAddTitle').textContent = it ? 'تعديل التشريع' : 'إضافة تشريع';
    document.getElementById('lawAddErr').hidden = true;
    if (it) ['title', 'kind', 'status', 'number', 'year', 'body', 'issued', 'url', 'summary', 'notes'].forEach(function (k) { if (form.elements[k]) form.elements[k].value = it[k] || ''; });
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
    form.elements.title.focus();
  }
  function close() { if (dlg.close) dlg.close(); else dlg.removeAttribute('open'); }

  addBtn.addEventListener('click', function () { open(null); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg || e.target.closest('[data-close]')) close(); });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var v = {}; ['title', 'kind', 'status', 'number', 'year', 'body', 'issued', 'url', 'summary', 'notes'].forEach(function (k) { v[k] = (form.elements[k].value || '').trim(); });
    var err = document.getElementById('lawAddErr'), msg = '';
    if (!v.title) msg = 'اكتب عنوان التشريع.';
    else if (v.url && !safeUrl(v.url)) msg = 'الرابط غير صالح؛ يجب أن يبدأ بـ http:// أو https://';
    else if (v.year && !/^\d{4}$/.test(v.year)) msg = 'السنة يجب أن تكون 4 أرقام.';
    if (msg) { err.textContent = msg; err.hidden = false; return; }
    if (!v.year) { var m = (v.number + ' ' + v.issued).match(/(19|20)\d{2}/); if (m) v.year = m[0]; }
    if (editId) { items = items.map(function (x) { return x.id === editId ? Object.assign({}, x, v) : x; }); }
    else { v.id = 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); items.push(v); }
    save(); render(); close();
  });

  grid.addEventListener('click', function (e) {
    var ed = e.target.closest('[data-law-edit]'), del = e.target.closest('[data-law-del]');
    if (ed) { var it = items.find(function (x) { return x.id === ed.dataset.lawEdit; }); if (it) open(it); }
    if (del && confirm('حذف هذا التشريع من قائمتك؟')) { items = items.filter(function (x) { return x.id !== del.dataset.lawDel; }); save(); render(); }
  });

  mine.addEventListener('click', function (e) {
    var b = e.target.closest('[data-act]'); if (!b) return;
    if (b.dataset.act === 'export') {
      var a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([JSON.stringify({ app: 'athar-custom-laws', version: 1, items: items }, null, 2)], { type: 'application/json' }));
      a.download = 'athar-my-laws-' + new Date().toISOString().slice(0, 10) + '.json';
      document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
    } else document.getElementById('lawImportFile').click();
  });
  document.getElementById('lawImportFile').addEventListener('change', function (e) {
    var f = e.target.files[0]; e.target.value = ''; if (!f) return;
    var rd = new FileReader();
    rd.onload = function () {
      try {
        var d = JSON.parse(rd.result); if (!d || d.app !== 'athar-custom-laws' || !Array.isArray(d.items)) throw 0;
        var have = {}; items.forEach(function (x) { have[x.id] = 1; });
        var ok = d.items.filter(function (x) { return x && x.title && KINDS[x.kind] && x.id && !have[x.id]; }).map(function (x) {
          var o = {}; ['id', 'title', 'kind', 'status', 'number', 'year', 'body', 'issued', 'url', 'summary', 'notes'].forEach(function (k) { o[k] = String(x[k] == null ? '' : x[k]).slice(0, 500); }); return o; });
        if (!ok.length) { alert('لا توجد تشريعات جديدة في الملف.'); return; }
        items = items.concat(ok); save(); render(); alert('تم استيراد ' + ok.length + ' تشريعًا.');
      } catch (err) { alert('الملف غير صالح: اختر نسخة صادرة من هذه الصفحة.'); }
    };
    rd.readAsText(f);
  });

  render();
})();
