# اختبارات «اللقطة الذهبية» لإعادة الهيكلة

قبل أي تقسيم أو تعديل كبير في `group.js` أو `carbon-advanced.js`:

1. احفظ نسخة من الموقع كما هو: `cp -r . /tmp/before`
2. شغّل على النسخة القديمة: `python tools/golden/group_golden.py /tmp/before /tmp/group_before.json`
3. أجرِ التعديل، ثم شغّل على المجلد الجديد: `python tools/golden/group_golden.py . /tmp/group_after.json`
4. قارن الملفين (`diff` أو `python -c "import json;print(json.load(open('/tmp/group_before.json'))==json.load(open('/tmp/group_after.json')))"`). التطابق = السلوك لم يتغير.

كل سكربت يشغّل الصفحة الحقيقية في Chromium ويمر بسيناريو كامل (إضافة مؤسسة، قراءات، موعد متابعة، تعديل، أرشفة، رسوم؛ وفي الكربون: جرد، وقود، تبريد، كهرباء، تعديل، حذف، حاسبة) ثم يلتقط محتوى الصفحة بعد كل خطوة.
المتطلبات: `pip install playwright` ثم `playwright install chromium`.
(أُجري هذا الفحص عند تقسيم الملفين في الإصدار 1.12.0 وجاء مطابقًا: 72 لقطة لصفحة المجموعة و36 لصفحة الكربون.)
