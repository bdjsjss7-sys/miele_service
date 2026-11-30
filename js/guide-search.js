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
  const entries = Array.from(results.querySelectorAll('[data-guide]'), (card) => {
    const { category, brand, keywords } = card.dataset;
    const name = matrix.categories[category]?.label || '';
    const manufacturer = matrix.brands[brand]?.label || '';
    const text = normalize(`${card.querySelector('.related-card__title').textContent} ${name} ${manufacturer} ${keywords}`);
    return { card, category, brand, text };
  });

  function addOptions(select, field, catalogue) {
    const ids = [...new Set(entries.map((entry) => entry[field]))].filter((id) => Object.hasOwn(catalogue, id));
    ids.sort((a, b) => catalogue[a].label.localeCompare(catalogue[b].label, 'ru'));
    for (const id of ids) select.add(new Option(catalogue[id].label, id));
  }

  function render() {
    const terms = normalize(query.value).split(' ').filter(Boolean);
    let matches = 0;
    for (const entry of entries) {
      const visible = (!category.value || entry.category === category.value)
        && (!brand.value || entry.brand === brand.value)
        && terms.every((term) => entry.text.includes(term));
      entry.card.hidden = !visible;
      if (visible) matches++;
    }
    status.textContent = `Материалы: ${matches} из ${entries.length}`;
    empty.hidden = matches !== 0;
    reset.disabled = !query.value && !category.value && !brand.value;
  }

  addOptions(category, 'category', matrix.categories);
  addOptions(brand, 'brand', matrix.brands);
  query.addEventListener('input', render);
  category.addEventListener('change', render);
  brand.addEventListener('change', render);
  reset.addEventListener('click', () => {
    query.value = '';
    category.value = '';
    brand.value = '';
    render();
    query.focus();
  });
  controls.hidden = false;
  render();
})();
