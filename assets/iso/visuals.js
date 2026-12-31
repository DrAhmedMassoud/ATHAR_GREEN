/* صور صفحات أدوات المساعد، مع تكبير الإنفوجرافيك عند النقر. */
(() => {
  'use strict';
  const P = {
    'internal-audit': [['tool-audit', 'التدقيق الداخلي (9.2)', 'Internal audit (9.2)'], ['info-audit', 'مراحل التدقيق الداخلي — اضغط للتكبير', 'Internal audit stages (Arabic) — click to enlarge', 1]],
    'corrective-actions': [['tool-action', 'الإجراء التصحيحي (10.2)', 'Corrective action (10.2)'], ['info-corrective', 'خطوات الإجراء التصحيحي — اضغط للتكبير', 'Corrective action steps (Arabic) — click to enlarge', 1]],
    'management-review': [['info-review', 'رسم توضيحي عام. تشمل مدخلات 9.3.2 أيضًا: حالة إجراءات المراجعات السابقة، والتغيرات في الجوانب البيئية الهامة والالتزامات والمخاطر والفرص.', 'General illustration (Arabic). 9.3.2 inputs also include the status of earlier review actions and changes in significant aspects, obligations, risks and opportunities.', 1]],
    'objectives': [['tool-earth', 'أهداف وبرامج بيئية (6.2)', 'Environmental objectives (6.2)']],
    'compliance-register': [['tool-scales', 'الالتزامات القانونية (6.1.3)', 'Compliance obligations (6.1.3)'], ['tool-law', 'المرجع القانوني', 'Legal reference'], ['tool-stamps', 'التصاريح والاعتمادات', 'Permits and approvals']],
    'activities-aspects': [['tool-aerial', 'أثر الأنشطة على الأرض', 'Activities and their land impact'], ['tool-child', 'فرز المخلفات من المصدر', 'Sorting waste at source']]
  };
  const items = P[location.pathname.split('/').pop().replace('.html', '')]; if (!items) return;
  const hero = document.querySelector('main > section'); if (!hero) return;
  const box = document.createElement('div'); box.className = 'container iso-visuals'; box.setAttribute('data-noi18n', ''); hero.after(box);
  const make = (t, props) => Object.assign(document.createElement(t), props);
  const draw = () => {
    const en = document.documentElement.lang === 'en'; box.textContent = '';
    items.forEach(([name, ar, eng, zoom]) => {
      const fig = make('figure'), text = en ? eng : ar, img = make('img', { src: `assets/photos/${name}.webp`, alt: text });
      if (zoom) {
        const b = make('button', { type: 'button' }); b.append(img);
        b.addEventListener('click', () => {
          const d = make('dialog', { className: 'iso-zoom' }), x = make('button', { type: 'button', textContent: en ? 'Close' : 'إغلاق' });
          x.addEventListener('click', () => d.close()); d.addEventListener('close', () => d.remove()); d.append(x, make('img', { src: img.src, alt: text })); document.body.append(d); d.showModal();
        });
        fig.append(b);
      } else fig.append(img);
      fig.append(make('figcaption', { textContent: text })); box.append(fig);
    });
  };
  draw(); addEventListener('athar-lang', draw);
})();
