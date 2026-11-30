/* Generate static category links from the same matrix the calculator reads. */
const {existsSync, readFileSync, writeFileSync} = require('node:fs');
const {join} = require('node:path');
const vm = require('node:vm');
const root = join(__dirname, '..');
const sandbox = {window:{}};
vm.runInNewContext(readFileSync(join(root,'js/service-matrix.js'),'utf8'), sandbox);
const {categories, brands, pending} = sandbox.window.KLARWERK_SERVICE_MATRIX;
const esc = value => String(value).replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
for(const [id,category] of Object.entries(categories)){
  const file=join(root,category.url.slice(1));
  const html=readFileSync(file,'utf8');
  const relevant=category.brands.map(brand=>{
    const url=category.services[brand];
    const label=esc(brands[brand].label);
    const logo = `/assets/brands/${brand}.svg`;
    const image = existsSync(join(root, logo.slice(1))) ? `<img src="${logo}" alt="" width="90" height="22" loading="lazy"> ` : '';
    return url && url!==category.url ? `<a href="${esc(url)}">${image}${label}</a>` : `<span>${image}${label}</span>`;
  }).join('');
  const candidates=Object.values(pending[id]||{}).map(esc).join(', ');
  const content=`<!-- start:service-matrix -->
<section class="section section--no-top"><div class="container">
<h2 class="section__title">Марки для этой категории</h2>
<div class="service-matrix-brands">${relevant}</div>${candidates ? `<p><strong>Возможность обслуживания уточняется:</strong> ${candidates}.</p>` : ''}
<p>Для проверки применимости назовите полный индекс модели. <a href="/#calculator">Подготовить обращение</a> · <a href="/repair-guides.html">Найти симптом</a></p>
</div></section>
<!-- end:service-matrix -->`;
  writeFileSync(file,html.includes('<!-- start:service-matrix -->')
    ? html.replace(/<!-- start:service-matrix -->[\s\S]*?<!-- end:service-matrix -->/,content)
    : html.replace(html.includes('</main>') ? '</main>' : '<footer', match => content + '\n' + match));
}
