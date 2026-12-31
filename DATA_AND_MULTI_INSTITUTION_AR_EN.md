# نموذج البيانات وتعدد المؤسسات | Data model and multiple institutions

## الوضع الفعلي في الإصدار 1.9.1

هذا الإصدار تطبيق متصفح ثابت (Static Web App)، وليس خدمة SaaS متصلة بخادم.

| الجزء | مكان الحفظ الحالي | هل ينتقل تلقائيًا إلى جهاز آخر؟ |
|---|---|---|
| ملفات المؤسسات | IndexedDB داخل المتصفح (`athar-green-monitoring`) | لا |
| القراءات البيئية | IndexedDB داخل المتصفح (`athar-green-monitoring`) | لا |
| سجلات البصمة الكربونية المتقدمة | IndexedDB داخل المتصفح (`athar-green-carbon`) | لا |
| اختيار المؤسسة واللغة وبعض التفضيلات | LocalStorage | لا |
| التشريعات التي يضيفها المستخدم | LocalStorage | لا |
| لعبة الجوانب وبعض تفضيلات الحاسبة المبسطة | LocalStorage | لا |
| المصفوفة الفنية والقيم المرجعية المرفقة | ملفات JavaScript ثابتة ضمن المشروع | نعم، لأنها جزء من نسخة التطبيق المنشورة وليست بيانات مؤسسة خاصة |

## ما المقصود باستخدام عدة مؤسسات؟

يمكن لمؤسسات مختلفة فتح نفس عنوان GitHub Pages. كل متصفح/جهاز يحتفظ بقاعدة بياناته المحلية المنفصلة عن قواعد بيانات المتصفحات الأخرى؛ لذلك لا تختلط البيانات تلقائيًا بين أجهزة المؤسسات المختلفة.

لكن توجد حدود مهمة:

1. لا يوجد تسجيل دخول باسم المؤسسة أو حسابات للموظفين.
2. لا توجد صلاحيات (مدير، مراقب، قارئ) أو دعوات مستخدمين.
3. لا توجد قاعدة بيانات مركزية تجمع بيانات المؤسسة على الخادم.
4. لا تتزامن القراءات بين جهازين تابعين للمؤسسة نفسها.
5. إذا اشترك أكثر من شخص في نفس ملف المتصفح، فلا توجد حماية داخل التطبيق تمنعهم من رؤية ملفات المؤسسات المحفوظة في ذلك المتصفح.
6. مسح بيانات الموقع أو تغيير المتصفح أو الجهاز قد يجعل البيانات المحلية غير متاحة؛ لذلك لا تعتبر GitHub نسخة احتياطية لبيانات التشغيل.

## هل بيانات المؤسسات تُرفع إلى GitHub؟

لا. ملفات تعريف المؤسسات والقراءات التشغيلية محفوظة في المتصفح ولا يرفعها الموقع تلقائيًا إلى المستودع. المستودع يحتوي على شفرة التطبيق والبيانات المرجعية والوثائق والملفات المرفقة فقط. لا تضع صادرات أو نسخًا احتياطية تحتوي على بيانات مؤسسة داخل مستودع عام.

## ما المطلوب لنظام مؤسسي مشترك فعلًا؟

إذا كان المطلوب أن تسجل كل مؤسسة دخولها، وتضيف موظفيها، وأن يرى الموظفون المصرح لهم القراءات نفسها من أجهزة مختلفة، فذلك يحتاج مرحلة تطوير منفصلة تشمل:

- خدمة مصادقة وتسجيل دخول.
- قاعدة بيانات مركزية.
- هوية مؤسسة (Tenant / Organization ID) تربط كل سجل بمؤسسته.
- صلاحيات وصول على مستوى قاعدة البيانات، وليس مجرد إخفاء عناصر في الواجهة.
- عزل صارم بين المؤسسات واختبارات تثبت أن مستخدم مؤسسة لا يمكنه قراءة أو تعديل بيانات مؤسسة أخرى.
- نسخ احتياطية واستعادة ومراجعة عمليات التعديل.
- سياسة خصوصية وشروط استخدام مناسبة قبل إدخال بيانات حقيقية.

هذه المكونات **غير منفذة في الحزمة الحالية**. لم أضع مفاتيح خدمة افتراضية أو قاعدة بيانات وهمية، ولم أغيّر طريقة التخزين الحالية حتى لا أعرّض سجلات المتصفح الموجودة للفقد أو التلف.

## توصية التشغيل الحالية

- استخدم لكل مؤسسة جهازًا أو ملف متصفح مخصصًا عند الحاجة إلى فصل محلي بين المؤسسات.
- احتفظ بتصدير التقارير والملفات الاحتياطية الموجودة في الصفحات التي توفرها، في مكان آمن خارج مستودع GitHub.
- لا تعتمد على الإصدار الحالي لتبادل بيانات فريق واحد بين عدة أجهزة أو لإدارة بيانات سرية عالية الحساسية.

---

# English

Athar Green 1.9.1 is a static browser application, not a hosted SaaS backend.

- Institution profiles and environmental readings are stored in browser IndexedDB.
- Advanced carbon records use a separate browser IndexedDB database.
- Language preferences, user-added legislation, and several small settings use LocalStorage.
- These records do not synchronize to another browser or device and are not uploaded to GitHub.

Different institutions can independently open the same GitHub Pages URL; their browser storage is separate across devices. However, the current release has no login, staff accounts, roles, server-side tenant isolation, central database, or cross-device synchronization. People sharing the same browser profile may access the locally stored institution profiles in that profile.

A true shared multi-tenant service requires a separate backend phase: authentication, a central database, tenant identifiers, database-enforced row-level access policies, isolation tests, backups, and a privacy policy. Those features are not included in this package. The existing browser storage implementation has intentionally been preserved.


## مرجع المؤسسة / Institution references

تُحفظ الأهداف وخطوط الأساس وحدود التصاريح التي تدخلها المؤسسة داخل سجلها (الحقل `institutionRefs`) في المتصفح نفسه، وتدخل في النسخة الاحتياطية. هي مراجع داخلية وليست حدودًا قانونية.

Targets, baselines and permit limits entered by an institution are stored inside its record (`institutionRefs`) in the same browser and are included in backups. They are internal references, not legal limits.
