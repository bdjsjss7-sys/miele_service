(function () {
  'use strict';

  const controls = document.getElementById('guideSearch');
  const results = document.getElementById('guideResults');
  const matrix = window.KLARWERK_SERVICE_MATRIX;
  if (!controls || !results || !matrix) return;

  const query = document.getElementById('guideQuery');
  const category = document.getElementById('guideCategory');
  const brand = document.getElementById('guideBrand');
  const status = document.getElementById('guideCount');
  const empty = document.getElementById('guideEmpty');
  const reset = document.getElementById('guideReset');
  const normalize = (value) => value.normalize('NFKC').toLowerCase()
    .replace(/ё/g, 'е')
    .replace(/\b([ef])[-\s]+(?=\d)/g, '$1')
    .replace(/ф[-\s]*(?=\d)/g, 'f')
    .replace(/е[-\s]*(?=\d)/g, 'e')
    .replace(/(?<![а-яa-z])е(?![а-яa-z])/g, 'e')
    .replace(/миеле|миле/g, 'miele')
    .replace(/нефф?/g, 'neff')
    .replace(/гаггенау|гагенау/g, 'gaggenau')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();
  const records = [...(window.KLARWERK_GUIDES_BATCH_1 || []), ...(window.KLARWERK_GUIDES_BATCH_2 || [])];
  const dialog = document.createElement('dialog');
  dialog.className = 'guide-detail';
  dialog.setAttribute('aria-labelledby', 'guideDetailTitle');
  document.body.append(dialog);
  const seen = new Set();
  for (const record of records) {
    const {id, category: cat, brand: b, details} = record;
    const categoryInfo = matrix.categories[cat];
    const applicable = (record.brands || [b]).filter(brandId => categoryInfo?.brands.includes(brandId));
    if (seen.has(id) || !applicable.length) continue;
    seen.add(id);
    const [device, symptom, causes, check] = details;
    const maker = b === 'all' ? '' : matrix.brands[b].label;
    const title = [device, maker, symptom].filter(Boolean).join(' ');
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'related-card guide-entry';
    Object.assign(card.dataset, {guide:'',category:cat,brand:b,brands:applicable.join(' '),keywords: symptom+' '+causes+' '+check+' '+applicable.map(id=>matrix.brands[id].label).join(' ')});
    const label = document.createElement('span');
    label.className = 'guide-entry__tag';
    label.textContent = maker ? maker + ' · ' + categoryInfo.label : categoryInfo.label + ' · Диагностика';
    const heading = document.createElement('span');
    heading.className = 'related-card__title';
    heading.textContent = title;
    const link = document.createElement('span');
    link.className = 'related-card__link';
    link.textContent = 'Причины и диагностика →';
    card.append(label,heading,link);
    card.addEventListener('click', () => {
      dialog.replaceChildren();
      const close = document.createElement('button');
      close.type = 'button'; close.className = 'btn btn--ghost'; close.textContent = 'Закрыть';
      close.addEventListener('click', () => dialog.close());
      const h = document.createElement('h2'); h.id = 'guideDetailTitle'; h.textContent = title;
      dialog.append(close,h);
      for (const [name, value] of [['Применимость', b === 'all' ? 'Общие рекомендации для совместимых моделей: '+applicable.map(id=>matrix.brands[id].label).join(', ')+'. Наличие отдельных функций зависит от модели.' : maker],['Возможные причины',causes],['Что можно проверить самостоятельно',check],['Диагностика инженером','Для точного определения неисправности необходимо знать модель и обстоятельства появления симптома. Проверка узлов и электрических цепей выполняется специалистом.'],['Важно','Это общая памятка по симптому, а не подтверждённая инструкция для конкретной модели. При запахе гари, протечке или срабатывании защиты прекратите эксплуатацию.']]) {
        const section = document.createElement('section'); const heading = document.createElement('h3'); heading.textContent = name;
        const p = document.createElement('p'); p.textContent = value; section.append(heading,p); dialog.append(section);
      }
      const a = document.createElement('a'); a.className = 'btn btn--primary'; a.href = matrix.categories[cat].services[b] || matrix.categories[cat].url; a.textContent = 'Подробнее об услуге'; dialog.append(a);
      dialog.showModal();
    });
    results.append(card);
  }
  let page = 1;
  const pageSize = 24;
  const pager = document.createElement('nav');
  pager.className = 'guide-pagination';
  pager.setAttribute('aria-label','Страницы справочника');
  results.after(pager);
  const entries = Array.from(results.querySelectorAll('[data-guide]'), (card) => {
    const { category, brand, keywords } = card.dataset;
    const brands = card.dataset.brands ? card.dataset.brands.split(' ') : [brand];
    const name = matrix.categories[category]?.label || '';
    const manufacturer = matrix.brands[brand]?.label || '';
    const text = normalize(`${card.querySelector('.related-card__title').textContent} ${name} ${manufacturer} ${keywords}`);
    return { card, category, brand, brands, text };
  });

  function addOptions(select, field, catalogue) {
    const ids = [...new Set(entries.flatMap((entry) => field === 'brand' ? entry.brands : [entry[field]]))].filter((id) => Object.hasOwn(catalogue, id));
    ids.sort((a, b) => catalogue[a].label.localeCompare(catalogue[b].label, 'ru'));
    for (const id of ids) select.add(new Option(catalogue[id].label, id));
  }

  function render() {
    const terms = normalize(query.value).split(' ').filter(Boolean);
    const filtered = entries.filter((entry) => {
      const visible = (!category.value || entry.category === category.value)
        && (!brand.value || entry.brands.includes(brand.value))
        && terms.every((term) => entry.text.includes(term));
      return visible;
    });
    const matches = filtered.length;
    const pages = Math.max(1, Math.ceil(matches / pageSize));
    page = Math.min(page,pages);
    const shown = new Set(filtered.slice((page-1)*pageSize,page*pageSize));
    for (const entry of entries) entry.card.hidden = !shown.has(entry);
    pager.replaceChildren();
    if (pages > 1) {
      const make = (label, target, disabled) => { const b = document.createElement('button'); b.type='button'; b.className='btn btn--ghost'; b.textContent=label; b.disabled=disabled; b.addEventListener('click',()=>{page=target; render(); controls.scrollIntoView({block:'start'});}); return b; };
      const indicator=document.createElement('span'); indicator.textContent='Страница '+page+' из '+pages;
      pager.append(make('Назад',page-1,page===1),indicator,make('Далее',page+1,page===pages));
    }
    status.textContent = `Материалы: ${matches} из ${entries.length}`;
    empty.hidden = matches !== 0;
    reset.disabled = !query.value && !category.value && !brand.value;
  }

  addOptions(category, 'category', matrix.categories);
  addOptions(brand, 'brand', matrix.brands);
  const resetPage = () => { page=1; render(); };
  query.addEventListener('input', resetPage);
  category.addEventListener('change', resetPage);
  brand.addEventListener('change', resetPage);
  reset.addEventListener('click', () => {
    page = 1;
    query.value = '';
    category.value = '';
    brand.value = '';
    render();
    query.focus();
  });
  controls.hidden = false;
  render();
})();
