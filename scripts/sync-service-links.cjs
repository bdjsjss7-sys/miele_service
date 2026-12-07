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
  const source = ['svg', 'webp', 'png'].map(extension => `/assets/brands/${brand}.${extension}`)
    .find(url => existsSync(join(root, url.slice(1))));
  return source ? `<img${className ? ` class="${className}"` : ''} src="${source}" alt="${esc(brands[brand].label)}" width="118" height="42" loading="lazy">` : '';
}

const preferred = ["delonghi","philips","saeco","bosch","samsung","lg","electrolux","indesit","beko","gorenje","polaris","xiaomi","dreame","roborock","krups","whirlpool","haier","candy","tefal","rowenta","siemens","aeg","hotpoint","hansa","panasonic","sharp"];
const rank = id => preferred.includes(id) ? preferred.indexOf(id) : 100;
const ordered = ids => [...ids].sort((a,b) => rank(a)-rank(b));
const headings = {
  coffee: 'Ремонт кофемашин популярных марок', dish: 'Производители посудомоечных машин',
  wash: 'Ремонтируем стиральные машины разных производителей', dryer: 'Производители сушильных машин',
  oven: 'Ремонт духовок разных марок', induction: 'Производители индукционных панелей',
  vacuum: 'Производители пылесосов', ironing: 'Марки гладильных систем', microwave: 'Производители микроволновых печей',
  hood: 'С какими вытяжками работаем', board: 'Производители техники для ремонта модулей',
};
function identity(id) {
  return logo(id, 'brand-overview-logo') || `<span class="brand-wordmark">${esc(brands[id].label)}</span>`;
}

for (const [id, category] of Object.entries(categories)) {
  const file = join(root, category.url.slice(1));
  const html = readFileSync(file, 'utf8').replace(/<section\b[^>]*>\s*<div class="container">\s*<div class="section__head">\s*<div class="section__label">По производителям<\/div>[\s\S]*?<\/section>/g, '').replace(/<section\b[^>]*>\s*<!-- brand-landing-links:[^>]*-->[\s\S]*?<\/section>/g, '');
  const relevant = ordered(category.brands).map(brand => {
    const url = category.services[brand];
    const label = logo(brand);
    return `<a class="related-card kw-manufacturer-card" href="${url && url !== category.url ? esc(url) : '#contacts'}"${url && url !== category.url ? '' : ` data-enquiry-brand="${esc(brands[brand].label)}"`}><div class="kw-manufacturer-identity">${label}<span>${esc(brands[brand].label)}</span></div><div class="related-card__link">${url && url !== category.url ? 'Подробнее о ремонте' : 'Уточнить ремонт по модели'} →</div></a>`;
  }).join('');
  const candidates = Object.values(pending[id] || {}).map(esc);
  const requests = candidates.length ? `
<details class="service-matrix-pending"><summary>Марки, по которым нужно уточнить обслуживание (${candidates.length})</summary>
<p>${candidates.join(', ')}.</p><p>Назовите модель и опишите неисправность, чтобы уточнить возможность ремонта.</p></details>` : '';
  const content = `<!-- start:service-matrix -->
<section class="section section--alt kw-manufacturer-directory" id="service-brands"><div class="container">
<h2 class="section__title">${headings[id]}</h2>
<div class="related-grid">${relevant}</div>${requests}
<p>Принимаем обращения по перечисленным маркам. Возможность ремонта конкретной модели и наличие деталей уточняем до начала работ. <a href="/#calculator">Подготовить обращение</a> · <a href="/repair-guides.html">Найти симптом</a></p>
</div></section>
<!-- end:service-matrix -->`;
  const marker = /<!-- start:service-matrix -->[\s\S]*?<!-- end:service-matrix -->/;
  const anchor = html.includes('</main>') ? '</main>' : '<footer';
  if (!marker.test(html) && !html.includes(anchor)) throw new Error(`Missing service block anchor: ${file}`);
  writeFileSync(file, marker.test(html) ? html.replace(marker, () => content) : html.replace(anchor, content + '\n' + anchor));
}

const brandCards = Object.entries(brands).sort(([a],[b]) => rank(a)-rank(b)).map(([id, brand]) => {
  const services = Object.entries(categories).flatMap(([categoryId, category]) => {
    const service = getService(categoryId, id);
    return service.status === 'listed' ? [{ label: category.label, url: service.url, dedicated: service.url !== category.url }] : [];
  }).sort((a, b) => Number(b.dedicated) - Number(a.dedicated));
  if (!services.length) return '';
  const links = services.map(({ label, url }) => `<li><a href="${esc(url)}">${esc(label)}</a></li>`);
  const first = `<ul class="brand-overview-services">${links.slice(0, 3).join('')}</ul>`;
  const more = links.length > 3
    ? `<details class="brand-overview-more"><summary>Ещё ${links.length - 3}</summary><ul class="brand-overview-services">${links.slice(3).join('')}</ul></details>`
    : '';
  const label = identity(id);
  const target = brand.url ? `<a href="${esc(brand.url)}">${label}</a>` : label;
  return `<li class="brand-overview-card"><h3 class="brand-overview-identity">${target}</h3><div class="brand-overview-body">${first}${more}</div></li>`;
}).join('\n');

const homeBlock = `<!-- start:home-service-matrix -->
<section class="section home-brand-overview" aria-labelledby="brand-directions-title"><div class="container">
<div class="section__head"><h2 class="section__title" id="brand-directions-title">Ремонт по производителям</h2>
<p class="section__lead">Выберите марку и вид техники. Возможность ремонта конкретной модели и наличие комплектующих уточняем при обращении.</p></div>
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


const serviceFile = join(root, 'services.html');
const servicePage = readFileSync(serviceFile, 'utf8');
const serviceMarker = /<!-- start:service-brand-index -->[\s\S]*?<!-- end:service-brand-index -->\n*|<!-- =+ БРЕНДЫ =+ -->[\s\S]*?(?=<!-- =+ ПОПУЛЯРНЫЕ)/;
const serviceBlock = `<!-- start:service-brand-index -->
<section class="section section--alt"><div class="container">
<h2 class="section__title">Ремонт по производителям</h2>
<p class="section__lead">Выберите категорию техники для своей марки. Возможность ремонта уточняется по модели.</p>
<ul class="brand-overview-grid">${brandCards}</ul>
</div></section>
<!-- end:service-brand-index -->
`;
if (!serviceMarker.test(servicePage)) throw new Error('Missing manufacturer section in services.html');
writeFileSync(serviceFile, servicePage.replace(serviceMarker, () => serviceBlock));
