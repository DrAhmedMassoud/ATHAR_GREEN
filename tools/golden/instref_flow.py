import asyncio, json
from playwright.async_api import async_playwright
R='file:///home/claude/p/ATHAR_GREEN-main/group.html'
async def new(b,gid):
    ctx=await b.new_context(viewport={'width':1280,'height':900}); pg=await ctx.new_page(); pg.errs=[]; pg.viol=[]
    pg.on('pageerror',lambda e:pg.errs.append(str(e)[:150]))
    pg.on('console',lambda m:pg.viol.append(m.text[:140]) if ('Content Security' in m.text or 'Refused' in m.text) else None)
    await pg.goto(f'{R}?group={gid}'); await pg.wait_for_timeout(1200)
    await pg.click('#addInstitutionBtn'); await pg.fill('#institutionForm [name=name]','مؤسسة'); await pg.click('#institutionForm button[type=submit]'); await pg.wait_for_timeout(700)
    return pg
async def txt(pg,sel): return (await pg.inner_text(sel)).replace('\n',' | ')[:230]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        # --- المخلفات الصلبة (9): هدف ---
        pg=await new(b,9)
        card='#ind-61'
        print('1) before:',await txt(pg,card+' .indicator-model'))
        await pg.click(card+' [data-set-inst-ref]'); await pg.wait_for_timeout(300)
        print('   dialog title:',await txt(pg,'#instRefTitle'),'| visible fieldsets:',await pg.evaluate("[...document.querySelectorAll('#instRefForm fieldset')].filter(f=>!f.hidden).map(f=>f.dataset.kind)"),'| unit prefill:',await pg.input_value('#instRefForm [name=unit]'))
        # حفظ بدون هدف -> خطأ
        await pg.click('#instRefForm button[type=submit]'); await pg.wait_for_timeout(300); print('   empty save ->',await txt(pg,'#instRefStatus'))
        await pg.fill('#instRefForm [name=unit]','kg/day'); await pg.fill('#instRefForm [name=basis]','يومي'); await pg.click('#instRefForm button[type=submit]'); await pg.wait_for_timeout(300); print('   no target value ->',await txt(pg,'#instRefStatus'))
        await pg.fill('#instRefForm [name=targetValue]','١٠٠'); await pg.fill('#instRefForm fieldset:not([disabled]) [name=baselineValue]','130'); await pg.fill('#instRefForm [name=source]','خطة الأداء البيئي 2027')
        await pg.click('#instRefForm button[type=submit]'); await pg.wait_for_timeout(700)
        print('2) after save:',await txt(pg,card+' .inst-ref-line'),'| cell:',await txt(pg,card+' .ind-refcell'))
        # قراءة أعلى من الهدف
        await pg.click(card+' [data-add-reading]'); await pg.wait_for_timeout(300)
        await pg.fill('#readingForm [name=value]','150'); await pg.fill('#readingForm [name=location]','المخزن')
        await pg.fill('#readingForm [name=measurementBasis]','يومي'); await pg.fill('#readingForm [name=unit]','kg/day')
        print('   reading unit field:',await pg.input_value('#readingForm [name=unit]') if await pg.locator('#readingForm [name=unit]').count() else 'n/a')
        await pg.click('#readingForm button[type=submit]'); await pg.wait_for_timeout(800)
        print('3) after reading 150:',await txt(pg,card+' .inst-ref-line'))
        print('   alerts:',await txt(pg,'#groupAlerts'))
        # إعادة تحميل (IndexedDB)
        await pg.reload(); await pg.wait_for_timeout(1200); print('4) after reload:',await txt(pg,card+' .inst-ref-line'))
        # حذف المرجع
        await pg.click(card+' [data-set-inst-ref]'); await pg.wait_for_timeout(200); await pg.click('#clearInstRefBtn'); await pg.wait_for_timeout(600)
        print('5) after clear:',await txt(pg,card+' .inst-ref-line'),'| alerts:',(await txt(pg,'#groupAlerts'))[:80])
        print('   errs',pg.errs,'CSP',pg.viol); await pg.context.close()
        # --- البحرية (6): خط أساس ---
        pg=await new(b,6); card='#ind-44'
        await pg.click(card+' [data-set-inst-ref]'); await pg.wait_for_timeout(250)
        print('6) baseline dialog fieldsets:',await pg.evaluate("[...document.querySelectorAll('#instRefForm fieldset')].filter(f=>!f.hidden).map(f=>f.dataset.kind)"))
        await pg.fill('#instRefForm [name=unit]','pH'); await pg.fill('#instRefForm fieldset:not([disabled]) [name=baselineValue]','8.1'); await pg.fill('#instRefForm [name=tolerance]','-1')
        await pg.click('#instRefForm button[type=submit]'); await pg.wait_for_timeout(300); print('   negative tolerance ->',await txt(pg,'#instRefStatus'))
        await pg.fill('#instRefForm [name=tolerance]','0.3'); await pg.click('#instRefForm button[type=submit]'); await pg.wait_for_timeout(600)
        print('   saved:',await txt(pg,card+' .inst-ref-line'))
        await pg.context.close()
        # --- المداخن (2): حد من تصريح (مصدر إلزامي) ---
        pg=await new(b,2); card='#ind-12'
        await pg.click(card+' [data-set-inst-ref]'); await pg.wait_for_timeout(250)
        await pg.fill('#instRefForm [name=unit]','mg/Nm³'); await pg.fill('#instRefForm [name=maximum]','500')
        await pg.click('#instRefForm button[type=submit]'); await pg.wait_for_timeout(300); print('7) limit without source ->',await txt(pg,'#instRefStatus'))
        await pg.fill('#instRefForm [name=source]','تصريح رقم 123'); await pg.click('#instRefForm button[type=submit]'); await pg.wait_for_timeout(600)
        print('   saved:',await txt(pg,card+' .inst-ref-line'))
        await pg.context.close()
        # --- مؤشر وصفي لا يحمل زر مرجع ---
        pg=await new(b,10); print('8) descriptive buttons:',await pg.locator('#ind-66 [data-set-inst-ref]').count(),'| model note:',await txt(pg,'#ind-66 .indicator-model'))
        await pg.screenshot(path='/tmp/g10.png',full_page=False)
        await b.close()
asyncio.run(main())
