import asyncio, json, re, sys, datetime
from playwright.async_api import async_playwright
ROOT=sys.argv[1].rstrip('/'); OUT=sys.argv[2]
TODAY=datetime.date.today().isoformat()
def norm(s):
    s=re.sub(r'[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}','UUID',s)
    s=re.sub(r'(inv|act|inst|rec)-[0-9a-z-]{12,}',r'\1-ID',s)
    s=re.sub(r'\d{4}-\d{2}-\d{2}T[\d:.]+Z','TS',s)
    return s.replace(TODAY,'TODAY')
IDS=['carbonInstitution','periodStart','periodEnd','boundaryApproach','inventoryStatus','totalEmissions','scope1Total','scope2Total','activityCount','overviewScope1','overviewScope2','recordCountLabel','activityRecords','combustionType','fuelFactor','fuelFactorHint','fuelFormStatus','refrigerantSelect','refrigerantFactorHint','refrigerantFormStatus','scope2EnergyType','scope2QuantityLabel','electricityFactorMode','customFactorLabel','electricityFactorHint','scope2FormStatus','carbonCalculatorTitle','demoFactorSelect','demoQuantityLabel','demoCalculatorResult','carbonFactorLibrary','carbonSourcesList']
async def snap(pg,label,store):
    d=await pg.evaluate("""(ids)=>{const o={};ids.forEach(i=>{const e=document.getElementById(i);o[i]=e?(e.tagName==='INPUT'?e.value:e.innerHTML):null});
      o.tabs=[...document.querySelectorAll('[data-carbon-tab],[role=tab]')].map(t=>t.className+'|'+t.getAttribute('aria-selected')).join(';');
      o.panels=[...document.querySelectorAll('[id^=carbon][id$=Panel]')].map(p=>p.id+':'+p.hidden).join(';');
      o.entryDisabled=[...document.querySelectorAll('form button[type=submit]')].map(b=>b.disabled).join(',');return o}""",IDS)
    store[label]={k:norm(v) if isinstance(v,str) else v for k,v in d.items()}
async def main():
    store={}; errs=[]
    async with async_playwright() as p:
        b=await p.chromium.launch(); ctx=await b.new_context(viewport={'width':1280,'height':900}); pg=await ctx.new_page()
        pg.on('pageerror',lambda e:errs.append(str(e)[:120])); pg.on('dialog',lambda d:asyncio.ensure_future(d.accept()))
        url=f'file://{ROOT}/carbon-footprint-advanced.html'
        await pg.goto(url); await pg.wait_for_timeout(1200); await snap(pg,'initial',store)
        await pg.evaluate("""()=>new Promise((res,rej)=>{const q=indexedDB.open('athar-green-monitoring');q.onupgradeneeded=()=>{const d=q.result;if(!d.objectStoreNames.contains('institutions'))d.createObjectStore('institutions',{keyPath:'id'});if(!d.objectStoreNames.contains('readings')){const s=d.createObjectStore('readings',{keyPath:'id'});s.createIndex('institutionId','institutionId');s.createIndex('indicatorId','indicatorId')}};q.onsuccess=()=>{const d=q.result;const t=d.transaction('institutions','readwrite');t.objectStore('institutions').put({id:'inst-c1',name:'مؤسسة كربون',location:'القاهرة',createdAt:'2026-01-01T00:00:00.000Z',updatedAt:'2026-01-01T00:00:00.000Z'});t.oncomplete=()=>{d.close();res()}}})""")
        await pg.reload(); await pg.wait_for_timeout(1200); await snap(pg,'afterSeed',store)
        await pg.select_option('#carbonInstitution',index=1); await pg.wait_for_timeout(500); await snap(pg,'instSelected',store)
        await pg.fill('#periodStart','2026-01-01'); await pg.fill('#periodEnd','2026-12-31')
        for i,v in enumerate(['operational-control','financial-control']):
            await pg.select_option('#boundaryApproach',v); await pg.wait_for_timeout(100)
        await pg.click('#saveInventoryBtn'); await pg.wait_for_timeout(700); await snap(pg,'inventorySaved',store)
        # النطاق الأول: وقود
        await pg.evaluate("window.atharCarbonSwitchTab('scope1')"); await pg.wait_for_timeout(300); await snap(pg,'tabScope1',store)
        for ct in ['stationary','mobile']:
            await pg.select_option('#combustionType',ct); await pg.wait_for_timeout(200); await snap(pg,f'combustion-{ct}',store)
        await pg.select_option('#combustionType','stationary')
        n=await pg.locator('#fuelFactor option').count()
        for i in range(min(n,4)):
            await pg.select_option('#fuelFactor',index=i); await pg.wait_for_timeout(150); await snap(pg,f'fuelFactor{i}',store)
        await pg.select_option('#fuelFactor',index=1)
        async def F(f,n_,v):
            sel=f'#{f} [name={n_}]'; tag=await pg.evaluate("s=>document.querySelector(s).tagName",sel)
            if tag=='SELECT': await pg.select_option(sel,index=1)
            else: await pg.fill(sel,v)
        await F('scope1FuelForm','activityMonth','2026-03'); await F('scope1FuelForm','quantity','1000'); await F('scope1FuelForm','sourceName','مولد'); await F('scope1FuelForm','evidence','فاتورة 1')
        await pg.click('#scope1FuelForm button[type=submit]'); await pg.wait_for_timeout(800); await snap(pg,'fuelSaved',store)
        # تبريد
        n=await pg.locator('#refrigerantSelect option').count()
        for i in range(min(n,3)): await pg.select_option('#refrigerantSelect',index=i); await pg.wait_for_timeout(120); await snap(pg,f'refrig{i}',store)
        await pg.select_option('#refrigerantSelect',index=1)
        await F('refrigerantForm','activityMonth','2026-04'); await F('refrigerantForm','quantity','2.5'); await F('refrigerantForm','sourceName','مكيف'); await F('refrigerantForm','leakageMethod','قياس')
        await pg.click('#refrigerantForm button[type=submit]'); await pg.wait_for_timeout(800); await snap(pg,'refrigSaved',store)
        # النطاق الثاني: كهرباء بالمعامل المرجعي ثم المخصص
        await pg.evaluate("window.atharCarbonSwitchTab('scope2')"); await pg.wait_for_timeout(300); await snap(pg,'tabScope2',store)
        for et in ['electricity','steam','heat','cooling']:
            await pg.select_option('#scope2EnergyType',et); await pg.wait_for_timeout(200); await snap(pg,f's2type-{et}',store)
        await pg.select_option('#scope2EnergyType','electricity')
        for fm in ['regional-reference','custom']:
            await pg.select_option('#electricityFactorMode',fm); await pg.wait_for_timeout(200); await snap(pg,f's2mode-{fm}',store)
        await pg.select_option('#electricityFactorMode','regional-reference')
        await F('scope2Form','activityMonth','2026-05'); await F('scope2Form','quantity','5000'); await pg.click('#scope2Form button[type=submit]'); await pg.wait_for_timeout(800); await snap(pg,'s2SavedRegional',store)
        await pg.select_option('#electricityFactorMode','custom')
        await F('scope2Form','activityMonth','2026-06'); await F('scope2Form','quantity','3000'); await F('scope2Form','customFactor','0.5'); await F('scope2Form','customFactorSource','فاتورة المورّد'); await F('scope2Form','customFactorYear','2026'); await F('scope2Form','customFactorMethod','location-based')
        await pg.click('#scope2Form button[type=submit]'); await pg.wait_for_timeout(800); await snap(pg,'s2SavedCustom',store)
        # تحقق: شهر خارج الفترة
        await F('scope2Form','activityMonth','2030-01'); await F('scope2Form','quantity','1'); await pg.click('#scope2Form button[type=submit]'); await pg.wait_for_timeout(500); await snap(pg,'s2InvalidMonth',store)
        # تعديل وحذف
        await pg.evaluate("window.atharCarbonSwitchTab('overview')"); await pg.wait_for_timeout(300)
        await pg.locator('[data-edit-record]').first.click(); await pg.wait_for_timeout(500); await snap(pg,'editOpen',store)
        await pg.locator('form:visible button[type=submit]').first.click(); await pg.wait_for_timeout(700); await snap(pg,'editSaved',store)
        await pg.evaluate("window.atharCarbonSwitchTab('overview')"); await pg.wait_for_timeout(300)
        await pg.locator('[data-delete-record]').first.click(); await pg.wait_for_timeout(700); await snap(pg,'deleted',store)
        # المكتبة والحاسبة
        await pg.evaluate("window.atharCarbonSwitchTab('factors')"); await pg.wait_for_timeout(300); await snap(pg,'tabFactors',store)
        for ct in ['stationary','mobile','refrigerant','electricity']:
            await pg.select_option('#demoCalculationType',ct); await pg.wait_for_timeout(200)
            if ct!='electricity':
                n=await pg.locator('#demoFactorSelect option').count()
                if n>1: await pg.select_option('#demoFactorSelect',index=1); await pg.wait_for_timeout(100)
            await pg.fill('#demoQuantity','250'); 
            if ct=='electricity': await pg.fill('#demoElectricityFactor','0.45')
            await pg.wait_for_timeout(300); await snap(pg,f'demo-{ct}',store)
        # إعادة تحميل (من IndexedDB)
        await pg.reload(); await pg.wait_for_timeout(1500); await snap(pg,'reloaded',store)
        await b.close()
    store['errs']=errs
    json.dump(store,open(OUT,'w',encoding='utf-8'),ensure_ascii=False,indent=0)
    print('snapshots:',len(store)-1,'| js errors:',errs[:3])
asyncio.run(main())
