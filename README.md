# أثر أخضر | Athar Green

## 1.24.0
إصلاحات الموبايل.

## 1.23.0
إصلاح أزرار التابلت، صفحة 404، robots وsitemap، وسوم المشاركة.

## 1.22.0
صفحة التحسين المستمر (10.1).

## 1.21.0
إصلاح رعشة الهيدر، رفرفة الشعار، صور PDCA وصفحات الأدوات، كارت 10.1.

**الإصدار 1.9.1 — واجهة عربية / English**

منصة ثابتة لإدارة ومتابعة الأداء البيئي، تضم خريطة القراءات البيئية، القيم المرجعية ومصادرها، التقارير، التشريعات، المحاضرات، الأنشطة والجوانب البيئية، وحاسبة البصمة الكربونية.

## أهم ما في المشروع

- 12 مجموعة بيئية و109 مؤشرات في المصفوفة الفنية الحالية.
- تسجيل القراءات ومواعيد المتابعة والتقارير والتنبيهات المرجعية.
- صفحة مستقلة لكل مجموعة ومؤشر.
- سجل التشريعات والملفات المرفقة والمصادر.
- صفحات المحاضرات والأنشطة والجوانب البيئية.
- حاسبة البصمة الكربونية.
- تبديل الواجهة بين العربية والإنجليزية.

## النشر على GitHub Pages

المشروع واجهة HTML/CSS/JavaScript ثابتة؛ لا يحتاج إلى PHP أو خادم تطبيق لتشغيل نسخة GitHub Pages.

1. أنشئ مستودع GitHub جديدًا. اجعل اسمه مثل `athar-green`.
2. ارفع **محتويات هذا المجلد مباشرة إلى جذر المستودع**؛ لا ترفع مجلدًا أبًا يحتوي المشروع بداخله.
3. استخدم الفرع `main`.
4. افتح **Settings → Pages**.
5. من **Build and deployment → Source** اختر **GitHub Actions**.
6. بعد وصول الملفات إلى `main`، يعمل ملف `.github/workflows/deploy-pages.yml` تلقائيًا: يفحص الروابط وملفات JavaScript ثم ينشر الموقع.
7. افتح رابط الموقع الذي يظهر في **Settings → Pages** أو في نتيجة النشر داخل تبويب **Actions**.

كل تحديث ترفعه إلى `main` يعيد تشغيل الفحص والنشر. ويمكن تشغيل النشر يدويًا من **Actions → Validate and deploy Athar Green to GitHub Pages → Run workflow**.

التعليمات المصورة والخطوات التفصيلية: [GITHUB_DEPLOYMENT_AR_EN.md](GITHUB_DEPLOYMENT_AR_EN.md).

## تشغيل محلي على Windows

1. فك ضغط المشروع.
2. افتح مجلد المشروع.
3. شغّل `OPEN_ATHAR_GREEN.bat`.
4. يفتح المتصفح الافتراضي العنوان `http://127.0.0.1:7070/index.html`.
5. اترك نافذة التشغيل مفتوحة؛ `Ctrl+C` يوقف الخادم المحلي.

يحتاج هذا المسار إلى Python 3 فقط. لا يغيّر ملف hosts ولا يحتاج صلاحيات مسؤول Windows.

## تعدد المؤسسات والبيانات — اقرأ قبل الاستخدام

**يمكن لعدة مؤسسات فتح نسخة GitHub Pages واستخدامها كلٌ في مساحة المتصفح الخاصة بها، لكن الإصدار الحالي ليس نظامًا سحابيًا متعدد المستخدمين.**

- ملفات المؤسسات والقراءات الرئيسية تُحفظ في `IndexedDB` داخل المتصفح على الجهاز المستخدم.
- تفضيلات اللغة والمؤسسة وبعض البيانات المساعدة تُحفظ في `LocalStorage`.
- بيانات متصفّح مؤسسة لا تُرفع إلى مستودع GitHub ولا تنتقل تلقائيًا إلى متصفح أو جهاز آخر.
- لا توجد حاليًا حسابات دخول أو صلاحيات مستخدمين أو قاعدة بيانات مركزية أو مزامنة بين موظفي المؤسسة.
- إذا استخدم موظفان الموقع من جهازين مختلفين، فلن يريا تلقائيًا القراءات التي أدخلها الموظف الآخر.
- على الجهاز/ملف المتصفح المشترك، قد يستطيع مستخدمو ملف المتصفح نفسه الوصول إلى ملفات المؤسسات المحفوظة فيه؛ لا توجد طبقة دخول لعزلهم.

التفاصيل والحدود وخيارات التطوير السحابي: [DATA_AND_MULTI_INSTITUTION_AR_EN.md](DATA_AND_MULTI_INSTITUTION_AR_EN.md).

**تنبيه:** لا تضع بيانات شخصية أو سرية أو مستندات داخل مستودع عام. ملفات بيانات المؤسسات المحلية ليست جزءًا من ملفات النشر، لكن أي ملف تضيفه إلى GitHub يصبح ضمن محتوى المستودع.

## فحص قبل النشر

شغّل محليًا:

```bash
python tools/check_site.py
```

يفحص السكربت الملفات الأساسية، وروابط الملفات المحلية في HTML وCSS، وصحة صياغة ملفات JavaScript عند توفر Node.js. يقوم GitHub Actions بتشغيل الفحص نفسه قبل النشر.

### تعديل التشريعات

بطاقات صفحة التشريعات تُولَّد من `data/laws-catalog.json`. أضف أو عدّل السجل هناك ثم شغّل:

```bash
python tools/build_laws.py
```

ولا تعدّل البطاقات داخل `laws.html` مباشرة (التوليد التالي يستبدلها). `check_site.py` ينبّهك إن نسيت إعادة التوليد.

### الصور والأيقونات

الصور في `assets/photos` (WebP) والأيقونات في `assets/icons`، وهي مرتبطة بصفحات المجموعات والمحاضرات والرئيسية وقسم «الجوانب البيئية في الواقع». لإضافة صورة جديدة: ضعها مضغوطة (نحو 1400 بكسل عرضًا) في `assets/photos` ثم اربطها من الصفحة المناسبة. الأصول الأصلية عالية الدقة غير مرفوعة على المستودع.

### نموذج المرجع ومرجع المؤسسة

كل مؤشر في المصفوفة له `referenceModel`: `limit` (مرجع منشور) أو `target` (هدف مؤسسة) أو `baseline` (خط أساس موقع) أو `descriptive` (وصفي) أو `needs-detail` (يحتاج تحديد المادة أو مصدر الحد). لا يوجد حد عام لغير `limit`، لذلك تتيح بطاقة المؤشر للمؤسسة تسجيل مرجعها الداخلي (هدف أو خط أساس أو حد من تصريحها)، وتُقارَن به آخر قراءة بشرط تطابق الوحدة وأساس القياس. هذا المرجع داخلي وليس حدًا قانونيًا ولا حكم امتثال.

### اللغة الإنجليزية

زر «EN» يبدّل واجهة المنصة. الترجمة قاموس عربي→إنجليزي في `assets/i18n-data3.js` (وقواميس أقدم)، ولإضافة نص جديد أضف مفتاحه العربي كما يظهر في الصفحة وقيمته الإنجليزية. محتوى التشريعات والوثائق بقي بالعربية عمدًا، وتُترجم عناوين التشريعات فقط. محاضرة البصمة الكربونية لها نسخة إنجليزية مستقلة في `lectures/carbon-footprint-lecture-en.html`.

### الاختبارات التلقائية

```bash
npm install   # مرة واحدة
npm test      # 134 اختبارًا للمنطق الحرج والترجمة
```

تغطي مقارنة القراءات بالمراجع والتنبيهات، وسلامة المصفوفة، ومعاملات الانبعاث وحسابات البصمة الكربونية، والنسخ الاحتياطي والاستعادة. التفاصيل في `tools/tests/README_AR.md`.

## الملفات الرئيسية

| المسار | المحتوى |
|---|---|
| `index.html` | الصفحة الرئيسية |
| `readings.html` | خريطة القراءات البيئية |
| `group.html` | صفحة تفاصيل المجموعة والمؤشرات |
| `carbon-footprint.html` | حاسبة البصمة الكربونية المبسطة |
| `carbon-footprint-advanced.html` | مساحة البصمة الكربونية المتقدمة |
| `laws.html` | التشريعات والمراجع |
| `lectures.html` و`lectures/` | المحاضرات |
| `activities-aspects.html` | الأنشطة والجوانب البيئية |
| `assets/environmental-matrix.js` | بيانات المصفوفة الفنية |
| `docs/` | ملف مصفوفة المراقبة وملاحظات التوثيق |

## الترخيص

لم يُرفق ملف ترخيص في هذه الحزمة؛ لذلك لا تفترض أن إتاحة المستودع للعامة تمنح تلقائيًا إذنًا بإعادة استخدام البرنامج أو تعديله أو توزيعه. راجع [LICENSE_STATUS_AR_EN.md](LICENSE_STATUS_AR_EN.md) وحدد الترخيص قبل دعوة مؤسسات أخرى إلى إعادة استخدام الشفرة.

---

# English

Athar Green is a static Arabic/English environmental monitoring and management interface. It includes the environmental readings map, reference values and sources, reports, legislation, lectures, environmental aspects, and a carbon-footprint calculator.

## Deploy to GitHub Pages

This is a static HTML/CSS/JavaScript project. Upload the **contents of this folder** to the root of a GitHub repository on the `main` branch. Then open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**. The included workflow validates local HTML/CSS references and JavaScript syntax, then deploys the site automatically on every push to `main`.

See [GITHUB_DEPLOYMENT_AR_EN.md](GITHUB_DEPLOYMENT_AR_EN.md) for the complete steps.

## Local Windows run

Run `OPEN_ATHAR_GREEN.bat`. It starts the local Python server at `http://127.0.0.1:7070/index.html` and opens the default browser.

## Multi-institution data model

Multiple institutions can independently open the hosted site, with data stored in each user's own browser. **This release does not provide shared cloud storage, user accounts, role-based access, or cross-device synchronization.** Main institution profiles and monitoring readings are stored in browser IndexedDB, not in GitHub. Users on different devices will not share the same records automatically. See [DATA_AND_MULTI_INSTITUTION_AR_EN.md](DATA_AND_MULTI_INSTITUTION_AR_EN.md).

## License

No software license is included yet. Public visibility on GitHub does not by itself grant general rights to reuse, modify, or redistribute the software. See [LICENSE_STATUS_AR_EN.md](LICENSE_STATUS_AR_EN.md).

## الإصدار 1.15.0
هيدر في صفين مع إصلاح اختفاء تبويب الأنشطة، ونافذة بيانات التشريعات، وإصلاح صورة البصمة وعناوين المحاضرات، وقسم مواصفة ISO 14001:2026، وصفحة **سجل الالتزامات القانونية** (البند 6.1.3). التفاصيل في `VERSION_AR.txt`. الاختبارات: `npm install` ثم `npm test` (jsdom ^31).

## الإصدار 1.16.0
هيرو ثلاثي الأبعاد في الرئيسية (three.js مضمّن محليًا، انظر `tools/hero3d/README.txt`)، وبطاقة «نص المواصفة» التي تحفظ نسختك من ISO 14001:2026 على جهازك فقط. التفاصيل في `VERSION_AR.txt`.

## الإصدار 1.17.0
قصة سكرول تفاعلية في الرئيسية (كرة أرضية من نقاط تقترب من مصر؛ three.js وGSAP وLenis مضمّنة محليًا، انظر `tools/story/README.txt`). التفاصيل في `VERSION_AR.txt`.

## الإصدار 1.19.0
مساعد ISO 14001: الأهداف (6.2) والإجراءات التصحيحية (10.2) والتدقيق الداخلي (9.2) ومراجعة الإدارة (9.3) في `iso-assistant.html`، وهيدر يحتفظ بالشعار عند التمرير. التفاصيل في `VERSION_AR.txt`.

## الإصدار 1.20.0
صفحة «عن المنصة»، وأيقونة موقع متحركة، وصور وإنفوجرافيك PDCA في مساعد ISO 14001، وتبسيط تبويبات الهيدر. التفاصيل في `VERSION_AR.txt`.
