/*
 * Athar Green – Phase 1 carbon accounting factors.
 * Fuel factors: IPCC 2006 Guidelines, Vol. 2, Tables 2.4 and 3.2.1–3.2.2.
 * GWP100: IPCC AR6 WGIII Annex II, Table 9; methane from fossil fuel combustion = 27.0.
 * Egypt electricity: AFEX 2023 / RCREEE–UNDP Table 19 (449.9 gCO2/kWh).
 * Factor records are intentionally explicit about scope, basis, source and limitations.
 */
window.ATHAR_CARBON_FACTORS = {
  version: '1.0.0',
  methodology: 'GHG Protocol Corporate Standard; IPCC 2006 Tier 1; IPCC AR6 GWP100',
  gwp100: {
    CO2: { value: 1, source: 'IPCC AR6 WGI / WGIII Annex II, Table 9' },
    CH4: { value: 27.0, source: 'IPCC AR6 WGIII Annex II, Table 9 – CH₄ fossil combustion' },
    N2O: { value: 273, source: 'IPCC AR6, GWP100' },
    'HFC-32': { value: 770, source: 'IPCC AR6 WGIII Annex II, Table 9' },
    'HFC-125': { value: 3744, source: 'IPCC AR6 WGIII Annex II, Table 9' },
    'HFC-134a': { value: 1526, source: 'IPCC AR6 WGIII Annex II, Table 9' },
    'HFC-143a': { value: 5807, source: 'IPCC AR6 WGIII Annex II, Table 9' },
    'HFC-227ea': { value: 3602, source: 'IPCC AR6 WGIII Annex II, Table 9' },
    'HFC-245fa': { value: 962, source: 'IPCC AR6, GWP100' }
  },
  stationary: [
    { id: 'stationary-natural-gas', label: 'غاز طبيعي', unit: 'GJ', co2: 56100, ch4: 5, n2o: 0.1, source: 'IPCC 2006 Guidelines, Vol. 2, Ch. 2, Table 2.4', category: 'Commercial / Institutional', limitation: 'معامل افتراضي Tier 1 على أساس القيمة الحرارية الصافية؛ الأفضل استخدام قيمة حرارية خاصة بالمورد عند توافرها.' },
    { id: 'stationary-diesel', label: 'سولار / ديزل (Gas/Diesel Oil)', unit: 'GJ', co2: 74100, ch4: 10, n2o: 0.6, source: 'IPCC 2006 Guidelines, Vol. 2, Ch. 2, Table 2.4', category: 'Commercial / Institutional', limitation: 'معامل افتراضي Tier 1 على أساس القيمة الحرارية الصافية.' },
    { id: 'stationary-gasoline', label: 'بنزين (Motor Gasoline)', unit: 'GJ', co2: 69300, ch4: 10, n2o: 0.6, source: 'IPCC 2006 Guidelines, Vol. 2, Ch. 2, Table 2.4', category: 'Commercial / Institutional', limitation: 'معامل افتراضي Tier 1 على أساس القيمة الحرارية الصافية.' },
    { id: 'stationary-lpg', label: 'غاز بترولي مسال LPG', unit: 'GJ', co2: 63100, ch4: 5, n2o: 0.1, source: 'IPCC 2006 Guidelines, Vol. 2, Ch. 2, Table 2.4', category: 'Commercial / Institutional', limitation: 'معامل افتراضي Tier 1 على أساس القيمة الحرارية الصافية؛ لا يفترض النظام تركيب خليط البروبان/البيوتان.' },
    { id: 'stationary-fuel-oil', label: 'مازوت / زيت وقود (Residual Fuel Oil)', unit: 'GJ', co2: 77400, ch4: 10, n2o: 0.6, source: 'IPCC 2006 Guidelines, Vol. 2, Ch. 2, Table 2.4', category: 'Commercial / Institutional', limitation: 'معامل افتراضي Tier 1 على أساس القيمة الحرارية الصافية.' }
  ],
  mobile: [
    { id: 'mobile-gasoline-uncontrolled', label: 'بنزين – مركبة خفيفة غير مزودة بمحول أكسدة', fuel: 'بنزين', unit: 'GJ', co2: 69300, ch4: 33, n2o: 3.2, source: 'IPCC 2006 Guidelines, Vol. 2, Ch. 3, Tables 3.2.1–3.2.2', limitation: 'فئة تمثيلية من الجدول؛ لا تستخدم إلا عند تطابق تقنية المركبة.' },
    { id: 'mobile-gasoline-catalyst', label: 'بنزين – مركبة خفيفة بمحول أكسدة', fuel: 'بنزين', unit: 'GJ', co2: 69300, ch4: 25, n2o: 8, source: 'IPCC 2006 Guidelines, Vol. 2, Ch. 3, Tables 3.2.1–3.2.2', limitation: 'فئة تمثيلية من الجدول؛ لا تستخدم إلا عند تطابق تقنية المركبة.' },
    { id: 'mobile-gasoline-post1995', label: 'بنزين – مركبة خفيفة قليلة الاستخدام (موديل 1995 أو أحدث)', fuel: 'بنزين', unit: 'GJ', co2: 69300, ch4: 3.8, n2o: 5.7, source: 'IPCC 2006 Guidelines, Vol. 2, Ch. 3, Tables 3.2.1–3.2.2', limitation: 'قيمة تمثيلية لمركبات خفيفة وفق افتراضات IPCC؛ يلزم التحقق من ملاءمتها لأسطول المؤسسة.' },
    { id: 'mobile-diesel-heavy', label: 'ديزل – شاحنة ثقيلة أوروبية (قيمة تمثيلية)', fuel: 'ديزل', unit: 'GJ', co2: 74100, ch4: 3.9, n2o: 3.9, source: 'IPCC 2006 Guidelines, Vol. 2, Ch. 3, Tables 3.2.1–3.2.2', limitation: 'قيمة CH4 وN2O في الجدول مبنية على شاحنة ديزل ثقيلة أوروبية؛ لا تعمم على كل المركبات.' },
    { id: 'mobile-natural-gas', label: 'غاز طبيعي – مركبة تعمل بالغاز', fuel: 'غاز طبيعي', unit: 'GJ', co2: 56100, ch4: 92, n2o: 3, source: 'IPCC 2006 Guidelines, Vol. 2, Ch. 3, Tables 3.2.1–3.2.2', limitation: 'قيمة تمثيلية عالية عدم اليقين؛ استخدمها فقط عند عدم توفر بيانات محلية/تقنية أدق.' },
    { id: 'mobile-lpg', label: 'LPG – مركبة تعمل بالغاز المسال', fuel: 'LPG', unit: 'GJ', co2: 63100, ch4: 62, n2o: 0.2, source: 'IPCC 2006 Guidelines, Vol. 2, Ch. 3, Tables 3.2.1–3.2.2', limitation: 'معامل افتراضي عام مع عدم يقين؛ لا يفترض النظام حجم استهلاك الوقود أو كفاءته.' }
  ],
  refrigerants: [
    { id: 'HFC-32', label: 'HFC-32 (R-32)', gwp: 770 },
    { id: 'HFC-125', label: 'HFC-125', gwp: 3744 },
    { id: 'HFC-134a', label: 'HFC-134a (R-134a)', gwp: 1526 },
    { id: 'HFC-143a', label: 'HFC-143a', gwp: 5807 },
    { id: 'HFC-227ea', label: 'HFC-227ea', gwp: 3602 },
    { id: 'HFC-245fa', label: 'HFC-245fa', gwp: 962 }
  ],
  electricity: {
    egyptAfex2023: {
      id: 'EG-AFEX-2023', country: 'مصر', value: 0.4499, unit: 'kg CO2/kWh', year: 2023,
      source: 'AFEX 2023 – Regional Center for Renewable Energy and Energy Efficiency (RCREEE), with UNDP support, Table 19',
      url: 'https://www.undp.org/sites/g/files/zskgke326/files/2023-09/final_afex_2023-_18-9-2023.pdf',
      method: 'Combined margin grid emission factor (reference proxy)',
      limitation: 'مرجع إقليمي منشور في AFEX 2023، بقيمة Combined Margin؛ ليس معاملًا وطنيًا مصريًا رسميًا حديثًا، ولا يطابق بالضرورة متوسط انبعاثات الشبكة المطلوب لكل تطبيق Location-based. يستخدم هنا كمرجع استرشادي مؤقت فقط، ويجب استبداله بمعامل شبكة مناسب وموثق قبل اعتماد تقرير رسمي.'
    }
  },
  sources: [
    { id: 'GHG-CORP', name: 'GHG Protocol Corporate Accounting and Reporting Standard', organization: 'WRI / WBCSD', version: 'Corporate Standard; Scope 2 Guidance', url: 'https://ghgprotocol.org/corporate-standard', role: 'حدود الجرد وتقسيم الانبعاثات إلى Scope 1 وScope 2 وScope 3.' },
    { id: 'IPCC-STATIONARY-2006', name: '2006 IPCC Guidelines – Stationary Combustion', organization: 'IPCC NGGIP', version: 'Volume 2, Chapter 2, Table 2.4', url: 'https://archive.ipcc-nggip.iges.or.jp/public/2006gl/pdf/2_Volume2/V2_2_Ch2_Stationary_Combustion.pdf', role: 'معاملات CO2 وCH4 وN2O لاحتراق الوقود الثابت في القطاع التجاري/المؤسسي.' },
    { id: 'IPCC-MOBILE-2006', name: '2006 IPCC Guidelines – Mobile Combustion', organization: 'IPCC NGGIP', version: 'Volume 2, Chapter 3, Tables 3.2.1 and 3.2.2', url: 'https://www.ipcc-nggip.iges.or.jp/public/2006gl/pdf/2_Volume2/V2_3_Ch3_Mobile_Combustion.pdf', role: 'معاملات احتراق وقود المركبات، مع فئات تمثيلية وتقنيات محددة.' },
    { id: 'IPCC-AR6-GWP', name: 'IPCC AR6 – GWP100', organization: 'IPCC', version: 'AR6 WGIII Annex II, Table 9 (2022)', url: 'https://www.ipcc.ch/report/ar6/wg3/downloads/report/IPCC_AR6_WGIII_Annex-II.pdf', role: 'قيم الاحترار العالمي لمدة 100 سنة لتحويل الغازات إلى CO2e.' },
    { id: 'AFEX-EG-2023', name: 'Arab Future Energy Index (AFEX) 2023', organization: 'RCREEE / UNDP', version: '2023, Table 19', url: 'https://www.undp.org/sites/g/files/zskgke326/files/2023-09/final_afex_2023-_18-9-2023.pdf', role: 'معامل شبكة الكهرباء لمصر 449.9 gCO2/kWh؛ مرجع إقليمي منشور وليس رقمًا رسميًا وطنيًا حديثًا.' },
    { id: 'GHG-SCOPE2', name: 'GHG Protocol Scope 2 Guidance', organization: 'WRI / WBCSD', version: 'Scope 2 Guidance', url: 'https://ghgprotocol.org/scope-2-guidance', role: 'احتساب الكهرباء المشتراة والتمييز بين Location-based وMarket-based.' }
  ]
};
