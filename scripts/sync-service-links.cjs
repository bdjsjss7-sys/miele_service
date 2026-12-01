/* Generate the home and category service links from the calculator matrix. */
const { existsSync, readFileSync, writeFileSync } = require('node:fs');
const { join, resolve } = require('node:path');
const vm = require('node:vm');
const root = process.argv[2] ? resolve(process.argv[2]) : join(__dirname, '..');
const sandbox = { window: {} };
vm.runInNewContext(readFileSync(join(root, 'js/service-matrix.js'), 'utf8'), sandbox);
const { categories, brands, pending, getService } = sandbox.window.KLARWERK_SERVICE_MATRIX;
const esc = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));

function logo(brand, className = '') {
  const source = ['svg', 'webp'].map(extension => `/assets/brands/${brand}.${extension}`)
    .find(url => existsSync(join(root, url.slice(1))));
  return source ? `<img${className ? ` class="${className}"` : ''} src="${source}" alt="" width="90" height="22" loading="lazy">` : '';
}

for (const [id, category] of Object.entries(categories)) {
  const file = join(root, category.url.slice(1));
  const html = readFileSync(file, 'utf8');
  const relevant = category.brands.map(brand => {
    const url = category.services[brand];
    const label = `${logo(brand)}${esc(brands[brand].label)}`;
    return url && url !== category.url ? `<a href="${esc(url)}">${label}</a>` : `<span>${label}</span>`;
  }).join('');
  const candidates = Object.values(pending[id] || {}).map(esc);
  const requests = candidates.length ? `
<details class="service-matrix-pending"><summary>Марки, по которым нужно уточнить обслуживание (${candidates.length})</summary>
<p>${candidates.join(', ')}.</p><p>Назовите модель и опишите неисправность, чтобы уточнить возможность ремонта.</p></details>` : '';
  const content = `<!-- start:service-matrix -->
<section class="section section--no-top" id="service-brands"><div class="container">
<h2 class="section__title">Марки для этой категории</h2>
<div class="service-matrix-brands">${relevant}</div>${requests}
<p>Для проверки применимости назовите полный индекс модели. <a href="/#calculator">Подготовить обращение</a> · <a href="/repair-guides.html">Найти симптом</a></p>
</div></section>
<!-- end:service-matrix -->`;
  const marker = /<!-- start:service-matrix -->[\s\S]*?<!-- end:service-matrix -->/;
  const anchor = html.includes('</main>') ? '</main>' : '<footer';
  if (!marker.test(html) && !html.includes(anchor)) throw new Error(`Missing service block anchor: ${file}`);
  writeFileSync(file, marker.test(html) ? html.replace(marker, () => content) : html.replace(anchor, content + '\n' + anchor));
}

const brandCards = Object.entries(brands).map(([id, brand]) => {
  const services = Object.entries(categories).flatMap(([categoryId, category]) => {
    const service = getService(categoryId, id);
    return service.status === 'listed' ? [{ label: category.label, url: service.url, dedicated: service.url !== category.url }] : [];
  }).sort((a, b) => Number(b.dedicated) - Number(a.dedicated));
  if (!services.length) return '';
  const shownServices = brand.url ? services.slice(0, 3) : services;
  const links = shownServices.map(({ label, url }) => `<li><a href="${esc(url)}">${esc(label)}</a></li>`).join('');
  const label = esc(brand.label);
  const identity = brand.url ? `<a href="${esc(brand.url)}">${label}</a>` : label;
  return `<li class="brand-overview-card"><div class="brand-overview-identity">${logo(id, 'brand-overview-logo')}<h3>${identity}</h3></div><ul class="brand-overview-services">${links}</ul></li>`;
}).join('\n');

const homeBlock = `<!-- start:home-service-matrix -->
<section class="section home-brand-overview" aria-labelledby="brand-directions-title"><div class="container">
<div class="section__head"><h2 class="section__title" id="brand-directions-title">Ремонт по производителям</h2>
<p class="section__lead">Выберите нужную услугу для своей марки. Если марки нет в списке, уточните ремонт по модели.</p></div>
<ul class="brand-overview-grid">${brandCards}</ul>
</div></section>
<section class="section section--no-top home-guide-link" aria-labelledby="home-guide-title"><div class="container">
<h2 class="section__title" id="home-guide-title">Коды ошибок и неисправности</h2>
<p>Найдите материал по симптому, коду или типу техники.</p><a class="btn btn--ghost" href="/repair-guides.html">Открыть справочник</a>
</div></section>
<!-- end:home-service-matrix -->`;
const homeFile = join(root, 'index.html');
const home = readFileSync(homeFile, 'utf8');
const homeMarker = /<!-- start:home-service-matrix -->[\s\S]*?<!-- end:home-service-matrix -->/;
const priorHomeBlock = /<section\b[^>]*\baria-labelledby="brand-directions-title"[^>]*>[\s\S]*?<\/section>/;
const homeAnchor = homeMarker.test(home) ? homeMarker : priorHomeBlock;
if (!homeAnchor.test(home)) throw new Error('Missing manufacturer overview in index.html');
writeFileSync(homeFile, home.replace(homeAnchor, () => homeBlock));
