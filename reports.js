(() => {
  'use strict';
  const DATA = window.ENVIRONMENTAL_MATRIX;
  const Tools = window.AtharMonitoring;
  const $ = selector => document.querySelector(selector);
  const esc = value => Tools.esc(value);
  const state = {db:null,institutions:[],readings:[],institutionId:'',groupId:'all',from:'',to:'',indicatorId:'',basis:'',location:''};
  const els = {institution:$('#reportInstitution'),group:$('#reportGroup'),from:$('#reportFrom'),to:$('#reportTo'),refresh:$('#refreshReport'),print:$('#printReport'),excel:$('#exportExcel'),indicator:$('#reportIndicator'),basis:$('#reportBasis'),location:$('#reportLocation'),kpis:$('#reportsKpis'),alerts:$('#reportAlerts'),chart:$('#reportChart'),chartSummary:$('#reportChartSummary'),table:$('#reportReadingsTable'),rowCount:$('#reportRowCount'),printName:$('#printInstitutionName'),printRange:$('#printDateRange')};
  const groupId = group => Number((String(group||'').match(/^\s*(\d+)/)||[])[1]||0);
  const activeInstitution = () => state.institutions.find(item=>item.id===state.institutionId)||null;
  const allInstitutionReadings = () => state.readings.filter(row=>row.institutionId===state.institutionId);
  function filteredReadings(){return allInstitutionReadings().filter(row=>!row.archivedAt&&(state.groupId==='all'||groupId(row.group)===Number(state.groupId))&&(!state.from||String(row.date)>=state.from)&&(!state.to||String(row.date)<=state.to)).sort((a,b)=>String(a.date).localeCompare(String(b.date)));}
  function populate(){
    els.institution.innerHTML='<option value="">اختر المؤسسة…</option>'+state.institutions.map(item=>`<option value="${esc(item.id)}">${esc(item.name)}${item.location?` – ${esc(item.location)}`:''}</option>`).join('');
    els.institution.value=state.institutionId;
    els.group.innerHTML='<option value="all">كل المجموعات</option>'+DATA.groups.map(group=>`<option value="${group.id}">${esc(group.label)}</option>`).join('');
    els.group.value=state.groupId;
  }
  function renderKpis(rows,alerts){
    const measured=new Set(rows.map(row=>row.indicatorId)).size;
    const due=alerts.filter(a=>['overdue','today'].includes(a.level)).length;
    const ref=alerts.filter(a=>['legal','guidance','review','institution'].includes(a.level)).length;
    els.kpis.innerHTML=[['القراءات المسجلة',rows.length],['المؤشرات التي لها قراءات',measured],['مواعيد متأخرة / اليوم',due],['تنبيهات مرجعية',ref]].map(([label,value])=>`<article><small>${label}</small><b>${value}</b></article>`).join('');
  }
  function alertLabel(level){return ({overdue:'متأخر',today:'موعد اليوم',upcoming:'موعد قادم',done:'تم تسجيل القراءة',legal:'تنبيه حد قانوني مسجل',guidance:'تنبيه قيمة إرشادية',review:'مراجعة مرجعية',institution:'مراجعة مرجع المؤسسة'})[level]||'تنبيه';}
  function renderAlerts(alerts){
    if(!activeInstitution()){els.alerts.innerHTML='<div class="report-empty">اختر مؤسسة لعرض التنبيهات والمواعيد.</div>';return;}
    if(!alerts.length){els.alerts.innerHTML='<div class="report-empty">لا توجد مواعيد متابعة أو تنبيهات مرجعية مسجلة للمؤسسة حاليًا. أضف موعدًا يدويًا من صفحة المؤشر عند الحاجة.</div>';return;}
    els.alerts.innerHTML=alerts.map(alert=>`<article class="report-alert-card ${esc(alert.level)}"><div class="report-alert-main"><span class="report-alert-badge">${esc(alertLabel(alert.level))}</span><strong>${esc(alert.title)}</strong><small>${esc(alert.group||'')} · ${esc(alert.indicator||'')} · <bdi dir="ltr">${esc(alert.dueDate||alert.date||'')}</bdi>${alert.responsible?` · المسؤول: ${esc(alert.responsible)}`:''}</small><p>${esc(alert.description||'')}</p>${alert.source?`<small>المصدر: ${esc(alert.source)}</small>`:''}${alert.evidence?`<small>الإثبات: ${esc(alert.evidence)}</small>`:''}</div>${alert.url?`<a href="${esc(alert.url)}" target="_blank" rel="noopener">فتح المصدر ↗</a>`:''}</article>`).join('');
  }
  function populateIndicator(){
    const rows=filteredReadings();
    const ids=[...new Set(rows.map(row=>Number(row.indicatorId)))];
    const indicators=DATA.indicators.filter(item=>ids.includes(Number(item.id)));
    if(!state.indicatorId||!indicators.some(item=>String(item.id)===String(state.indicatorId))) state.indicatorId=String(indicators[0]?.id||'');
    els.indicator.innerHTML=indicators.length?indicators.map(item=>`<option value="${item.id}">${esc(item.name)} · ${esc(item.group)}</option>`).join(''):'<option value="">لا توجد مؤشرات لها قراءات</option>';
    els.indicator.value=state.indicatorId;
    const series=rows.filter(row=>Number(row.indicatorId)===Number(state.indicatorId));
    const bases=[...new Set(series.map(row=>String(row.measurementBasis||'').trim()).filter(Boolean))];
    if(!state.basis||!bases.includes(state.basis)) state.basis=bases[0]||'';
    els.basis.innerHTML=bases.length?bases.map(basis=>`<option value="${esc(basis)}">${esc(basis)}</option>`).join(''):'<option value="">لا توجد فترات مسجلة</option>';
    els.basis.value=state.basis;
    const basisRows=series.filter(row=>String(row.measurementBasis||'').trim()===state.basis);
    const locations=[...new Set(basisRows.map(row=>String(row.location||'').trim()).filter(Boolean))];
    if(!state.location||!locations.includes(state.location)) state.location=locations[0]||'';
    els.location.innerHTML=locations.length?locations.map(location=>`<option value="${esc(location)}">${esc(location)}</option>`).join(''):'<option value="">لا توجد نقاط قياس</option>';
    els.location.value=state.location;
  }
  function renderChart(rows){
    const indicator=DATA.indicators.find(item=>String(item.id)===String(state.indicatorId));
    if(!indicator){els.chart.innerHTML='<div class="report-empty">لا توجد بيانات كافية لرسم اتجاه القراءات.</div>';els.chartSummary.innerHTML='';return;}
    const series=rows.filter(row=>Number(row.indicatorId)===Number(indicator.id)&&String(row.measurementBasis||'').trim()===state.basis&&String(row.location||'').trim()===state.location);
    const chart=Tools.svgLineChart(series);
    if(chart.reason){els.chart.innerHTML=`<div class="report-empty">${esc(chart.reason)}</div>`;els.chartSummary.innerHTML='';return;}
    els.chart.innerHTML=chart.svg;
    els.chartSummary.innerHTML=`<span>المؤشر: <b>${esc(indicator.name)}</b></span><span>عدد القراءات: <b>${chart.count}</b></span><span>أقل قراءة: <b>${chart.min.toLocaleString('en',{maximumFractionDigits:3})} ${esc(chart.unit)}</b></span><span>أعلى قراءة: <b>${chart.max.toLocaleString('en',{maximumFractionDigits:3})} ${esc(chart.unit)}</b></span><span>أساس القياس: <b>${esc(chart.basis)}</b></span><span>نقطة القياس: <b>${esc(chart.location)}</b></span>`;
  }
  function renderTable(rows){
    els.rowCount.textContent=`${rows.length} سجل`;
    if(!rows.length){els.table.innerHTML='<div class="report-empty">لا توجد قراءات في نطاق التقرير المحدد.</div>';return;}
    els.table.innerHTML=`<table class="report-table"><thead><tr><th>التاريخ</th><th>المجموعة</th><th>المؤشر</th><th>القراءة</th><th>الوحدة</th><th>فترة القياس</th><th>موقع القياس</th><th>المعمل</th><th>طريقة القياس</th><th>العينة / الجهاز</th><th>الاعتماد</th><th>المرجع</th><th>المصدر</th><th>حالة المقارنة</th><th>التعديلات</th></tr></thead><tbody>${rows.map(row=>{const ref=row.referenceSnapshot||{};return `<tr><td><bdi dir="ltr">${esc(row.date)}</bdi></td><td>${esc(row.group)}</td><td>${esc(row.indicator)}</td><td><bdi dir="ltr">${esc(row.value)}</bdi></td><td><bdi dir="ltr">${esc(row.unit)}</bdi></td><td>${esc(row.measurementBasis||'غير مسجلة في السجل القديم')}</td><td>${esc(row.location)}</td><td>${esc(row.lab||'—')}</td><td>${esc(row.testMethod||row.samplingMethod||'—')}</td><td>${esc(row.sampleId||'—')} / ${esc(row.device||'—')}</td><td>${esc(row.labAccreditation||'—')}<br>${esc(row.labScope||'')}</td><td>${esc(ref.id||'—')}<br>${esc(ref.type||'')}</td><td>${ref.url?`<a href="${esc(ref.url)}" target="_blank" rel="noopener">${esc(ref.source||'فتح المصدر')}</a>`:esc(ref.source||'—')}</td><td>${esc(row.referenceAssessment?.eligible ? 'مؤهل لمقارنة أولية' : (row.referenceAssessment?.reasons?.join('؛ ') || 'لم تُجر مقارنة آلية'))}</td><td>${(row.revisionHistory||[]).length}</td></tr>`;}).join('')}</tbody></table>`;
  }
  function render(){
    const rows=filteredReadings();
    const fullAlerts=Tools.buildAlerts(activeInstitution(),state.readings);
    const alerts=fullAlerts.filter(alert=>state.groupId==='all'||!alert.groupId||Number(alert.groupId)===Number(state.groupId));
    renderKpis(rows,alerts);renderAlerts(alerts);populateIndicator();renderChart(rows);renderTable(rows);
    const institution=activeInstitution();els.printName.textContent=institution?`${institution.name}${institution.location?` – ${institution.location}`:''}`:'لم يتم اختيار مؤسسة';
    els.printRange.textContent=`نطاق التقرير: ${state.from||'من البداية'} – ${state.to||'حتى اليوم'} · تاريخ الإصدار ${Tools.todayISO()}`;
  }
  function getExportReferences(rows){
    if(state.groupId==='all') return DATA.references.slice();
    const groupNums=new Set([Number(state.groupId)]);
    return DATA.references.filter(ref=>groupNums.has(groupId(ref.group)));
  }

  async function syncFromReadingsContext(event){
    if(!state.db) return;
    try{
      const [institutions,readings]=await Promise.all([Tools.getAll(state.db,'institutions'),Tools.getAll(state.db,'readings')]);
      state.institutions=institutions||[];
      state.readings=readings||[];
      let preferred=event?.detail?.institutionId||'';
      if(!preferred){try{preferred=localStorage.getItem('athar-green-active-institution')||'';}catch{}}
      state.institutionId=state.institutions.some(item=>item.id===preferred)?preferred:(state.institutions[0]?.id||'');
      if(state.institutionId){try{localStorage.setItem('athar-green-active-institution',state.institutionId);}catch{}}
      populate();
      render();
    }catch(error){
      console.error('تعذر مزامنة التقارير مع المؤسسة المحددة',error);
    }
  }

  function attach(){
    els.institution.addEventListener('change',()=>{state.institutionId=els.institution.value;try{localStorage.setItem('athar-green-active-institution',state.institutionId);}catch{}render();});
    els.group.addEventListener('change',()=>{state.groupId=els.group.value;render();});
    els.from.addEventListener('change',()=>{state.from=els.from.value;render();});
    els.to.addEventListener('change',()=>{state.to=els.to.value;render();});
    els.refresh.addEventListener('click',render);
    els.indicator.addEventListener('change',()=>{state.indicatorId=els.indicator.value;state.basis='';state.location='';populateIndicator();renderChart(filteredReadings());});
    els.basis.addEventListener('change',()=>{state.basis=els.basis.value;state.location='';populateIndicator();renderChart(filteredReadings());});
    els.location.addEventListener('change',()=>{state.location=els.location.value;renderChart(filteredReadings());});
    els.print.addEventListener('click',()=>{document.body.classList.add('printing-reports');const cleanup=()=>document.body.classList.remove('printing-reports');window.addEventListener('afterprint',cleanup,{once:true});window.print();window.setTimeout(cleanup,1800);});
    els.excel.addEventListener('click',()=>{
      const institution=activeInstitution();if(!institution)return alert('اختر المؤسسة أولًا.');
      const rows=filteredReadings();
      const alerts=Tools.buildAlerts(institution,state.readings).filter(alert=>state.groupId==='all'||!alert.groupId||Number(alert.groupId)===Number(state.groupId));
      const indicators=DATA.indicators.filter(ind=>state.groupId==='all'||groupId(ind.group)===Number(state.groupId));
      const refs=getExportReferences(rows);
      Tools.exportXlsx({institution,readings:rows,alerts,references:refs,groups:DATA.groups,indicators,filename:`تقرير-بيئي-${institution.name.replace(/[\/:*?"<>|]/g,'-')}.xlsx`});
    });
    window.addEventListener('athar:reports-opened',syncFromReadingsContext);
    window.addEventListener('athar:institution-changed',syncFromReadingsContext);
  }
  async function init(){
    if(!DATA||!Tools){document.querySelector('.reports-workspace .container').innerHTML='<div class="report-empty">تعذر تحميل المصفوفة أو أدوات التقارير. تحقق من الملفات المحلية ثم أعد المحاولة.</div>';return;}
    document.querySelector('#currentYear').textContent=new Date().getFullYear();
    try{
      state.db=await Tools.openDatabase();
      const [institutions,readings]=await Promise.all([Tools.getAll(state.db,'institutions'),Tools.getAll(state.db,'readings')]);
      state.institutions=institutions||[];state.readings=readings||[];
      let preferred='';try{preferred=localStorage.getItem('athar-green-active-institution')||'';}catch{}
      state.institutionId=state.institutions.some(item=>item.id===preferred)?preferred:(state.institutions[0]?.id||'');
      if(state.institutionId){try{localStorage.setItem('athar-green-active-institution',state.institutionId);}catch{}}
      populate();attach();render();
    }catch(error){document.querySelector('.reports-workspace .container').insertAdjacentHTML('afterbegin',`<div class="report-empty">تعذر فتح بيانات المؤسسة والقراءات: ${esc(error.message||'خطأ غير معروف')}<br>افتح الموقع من OPEN_ATHAR_GREEN.bat وبنفس عنوان التشغيل المستخدم عند حفظ البيانات.</div>`);}
  }
  init();
})();
