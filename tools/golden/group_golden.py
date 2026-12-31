import asyncio, json, re, sys, datetime
from playwright.async_api import async_playwright
ROOT=sys.argv[1].rstrip('/'); OUT=sys.argv[2]
TODAY=datetime.date.today().isoformat()
def norm(s):
    s=re.sub(r'(inst|reading)-[0-9a-f]{8}-[0-9a-f-]{20,}',r'\1-ID',s)
    s=re.sub(r'\d{4}-\d{2}-\d{2}T[\d:.]+Z','TS',s)
    s=s.replace(TODAY,'TODAY')
    return s
async def snap(pg,label,store):
    d=await pg.evaluate("""()=>{const g=id=>{const e=document.getElementById(id);return e?e.innerHTML:null};
      const t=id=>{const e=document.getElementById(id);return e?e.textContent.trim():null};
      return {title:document.title,hero:t('groupTitle')+'|'+t('groupHeroNumber')+'|'+t('groupDescription'),
        counts:t('groupIndicatorCount')+'/'+t('groupReferenceCount'),instSelect:g('institutionSelect'),hint:t('institutionHint'),
        summary:g('indicatorSummary'),list:g('indicatorList'),chartSummary:g('groupChartSummary'),chart:g('groupChart'),
        chartSel:[g('chartIndicatorSelect'),g('chartBasisSelect'),g('chartLocationSelect')],alerts:g('groupAlerts'),
        unmapped:g('unmappedReferenceList')+'|'+t('unmappedReferenceCount'),
        refDialog:g('referenceDialogContent'),refTitle:t('referenceDialogTitle'),infoDialog:g('indicatorInfoContent'),infoTitle:t('indicatorInfoTitle'),
        readingCtx:t('readingDialogContext')+'|'+t('readingDialogTitle')+'|'+t('readingFormStatus')+'|'+g('readingReferenceSelect'),
        planCtx:t('planDialogTitle')+'|'+t('planDialogContext')+'|'+t('planFormStatus'),
        instForm:t('institutionDialogTitle')+'|'+t('institutionFormStatus')}}""")
    store[label]={k:(norm(v) if isinstance(v,str) else [norm(x) if isinstance(x,str) else x for x in v]) for k,v in d.items()}
async def run_group(b,gid,store,full=True):
    ctx=await b.new_context(viewport={'width':1280,'height':900}); pg=await ctx.new_page(); errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)[:120]))
    pg.on('dialog',lambda d:asyncio.ensure_future(d.accept()))
    url=f'file://{ROOT}/group.html?group={gid}'
    await pg.goto(url); await pg.wait_for_timeout(1200)
    await snap(pg,f'g{gid}:initial',store)
    if not full: store[f'g{gid}:errs']=errs; await ctx.close(); return
    await pg.click('#addInstitutionBtn'); await pg.wait_for_timeout(200)
    await snap(pg,f'g{gid}:instFormOpen',store)
    await pg.fill('#institutionForm [name=name]','مؤسسة اختبار ذهبية'); await pg.fill('#institutionForm [name=location]','القاهرة')
    await pg.click('#institutionForm button[type=submit]'); await pg.wait_for_timeout(700)
    await snap(pg,f'g{gid}:afterInstitution',store)
    # مرجع + معلومات المؤشر
    if await pg.locator('[data-open-reference]').count():
        await pg.locator('[data-open-reference]').first.click(); await pg.wait_for_timeout(300)
        for i,tab in enumerate(await pg.locator('.reference-tab').all()):
            await tab.click(); await pg.wait_for_timeout(150); await snap(pg,f'g{gid}:refTab{i}',store)
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(150)
    if await pg.locator('[data-open-indicator-info]').count():
        await pg.locator('[data-open-indicator-info]').first.click(); await pg.wait_for_timeout(300)
        await snap(pg,f'g{gid}:info',store)
        await pg.click('[data-close-dialog="indicatorInfoDialog"]'); await pg.wait_for_timeout(150)
    if await pg.locator('[data-open-unmapped-reference]').count():
        await pg.locator('[data-open-unmapped-reference]').first.click(); await pg.wait_for_timeout(300)
        await snap(pg,f'g{gid}:unmappedRef',store)
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(150)
    # قراءة بمرجع
    await pg.locator('[data-add-reading]').first.click(); await pg.wait_for_timeout(300)
    await snap(pg,f'g{gid}:readingOpen',store)
    opts=await pg.locator('#readingReferenceSelect option').count()
    if opts>1: await pg.select_option('#readingReferenceSelect',index=1); await pg.wait_for_timeout(150)
    f=lambda n,v:pg.fill(f'#readingForm [name={n}]',v)
    await f('value','500'); await f('location','نقطة 1'); 
    if not await pg.input_value('#readingForm [name=measurementBasis]'): await f('measurementBasis','24 ساعة')
    await f('testMethod','طريقة اختبار'); await pg.check('#readingForm [name=referenceScopeConfirmed]') if opts>1 else None
    await pg.click('#readingForm button[type=submit]'); await pg.wait_for_timeout(700)
    await snap(pg,f'g{gid}:reading1',store)
    # قراءة ثانية بدون مرجع + قراءة ناقصة (خطأ تحقق)
    await pg.locator('[data-add-reading]').first.click(); await pg.wait_for_timeout(250)
    await pg.click('#readingForm button[type=submit]'); await pg.wait_for_timeout(300)
    await snap(pg,f'g{gid}:readingInvalid',store)
    await f('value','5'); await f('location','نقطة 2'); await f('measurementBasis','عينة لحظية'); await f('date','2025-01-01')
    await pg.click('#readingForm button[type=submit]'); await pg.wait_for_timeout(700)
    await snap(pg,f'g{gid}:reading2',store)
    # خطة متابعة
    await pg.locator('[data-set-plan]').first.click(); await pg.wait_for_timeout(250)
    await snap(pg,f'g{gid}:planOpen',store)
    await pg.fill('#planForm [name=dueDate]','2020-01-01'); await pg.fill('#planForm [name=responsible]','مسؤول'); 
    await pg.click('#planForm button[type=submit]'); await pg.wait_for_timeout(600)
    await snap(pg,f'g{gid}:planSaved',store)
    await pg.locator('[data-show-history]').first.click(); await pg.wait_for_timeout(200)
    await snap(pg,f'g{gid}:history',store)
    # تعديل قراءة
    if await pg.locator('[data-edit-reading]').count():
        await pg.locator('[data-edit-reading]').first.click(); await pg.wait_for_timeout(300)
        await snap(pg,f'g{gid}:editOpen',store)
        await pg.fill('#readingForm [name=value]','7'); await pg.fill('#readingForm [name=editReason]','تصحيح')
        await pg.click('#readingForm button[type=submit]'); await pg.wait_for_timeout(700)
        await snap(pg,f'g{gid}:edited',store)
    # أرشفة واستعادة
    if await pg.locator('[data-archive-reading]').count():
        await pg.locator('[data-show-history]').first.click(); await pg.wait_for_timeout(150)
        await pg.locator('[data-archive-reading]').first.click(); await pg.wait_for_timeout(500)
        await snap(pg,f'g{gid}:archived',store)
        if await pg.locator('[data-restore-reading]').count():
            await pg.locator('[data-show-history]').first.click(); await pg.wait_for_timeout(150)
            await pg.locator('[data-restore-reading]').first.click(); await pg.wait_for_timeout(500)
            await snap(pg,f'g{gid}:restored',store)
    # إلغاء الموعد
    await pg.locator('[data-set-plan]').first.click(); await pg.wait_for_timeout(250)
    await pg.click('#clearPlanBtn'); await pg.wait_for_timeout(500)
    await snap(pg,f'g{gid}:planCleared',store)
    # الرسم التحليلي
    n=await pg.locator('#chartIndicatorSelect option').count()
    for i in range(min(n,3)):
        await pg.select_option('#chartIndicatorSelect',index=i); await pg.wait_for_timeout(250); await snap(pg,f'g{gid}:chartInd{i}',store)
        nb=await pg.locator('#chartBasisSelect option').count()
        if nb>1: await pg.select_option('#chartBasisSelect',index=1); await pg.wait_for_timeout(250); await snap(pg,f'g{gid}:chartBasis{i}',store)
    # التصفية بالبحث إن وُجدت
    sf=pg.locator('#indicatorFilter, [data-indicator-filter], input[type=search]').first
    if await sf.count():
        await sf.fill('pm'); await pg.wait_for_timeout(300); await snap(pg,f'g{gid}:filter',store); await sf.fill('')
    # إعادة تحميل: قراءة من IndexedDB
    await pg.reload(); await pg.wait_for_timeout(1200)
    await snap(pg,f'g{gid}:reloaded',store)
    # رابط عميق ?add=
    first_id=await pg.evaluate("document.querySelector('[data-add-reading]').dataset.addReading")
    await pg.goto(f'{url}&add={first_id}'); await pg.wait_for_timeout(1500)
    await snap(pg,f'g{gid}:deeplink',store)
    store[f'g{gid}:errs']=errs
    await ctx.close()
async def main():
    store={}
    async with async_playwright() as p:
        b=await p.chromium.launch()
        for gid in (1,3): await run_group(b,gid,store,full=True)
        for gid in (2,4,5,6,7,8,9,10,11,12): await run_group(b,gid,store,full=False)
        await b.close()
    json.dump(store,open(OUT,'w',encoding='utf-8'),ensure_ascii=False,indent=0)
    print('snapshots:',len([k for k in store if 'errs' not in k]),'| js errors:',{k:v for k,v in store.items() if k.endswith(':errs') and v})
asyncio.run(main())
