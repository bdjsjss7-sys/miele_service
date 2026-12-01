/* Render the editorial and illustration blocks on the eleven category pages. */
const { existsSync, readFileSync, writeFileSync } = require('node:fs');
const { join, resolve } = require('node:path');
const content = require('./service-technical-content.cjs');
const root = process.argv[2] ? resolve(process.argv[2]) : join(__dirname, '..');
const esc = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
const marker = /<!-- start:service-technical -->[\s\S]*?<!-- end:service-technical -->/;
const matrixMarker = '<!-- start:service-matrix -->';
const heroTag = /<section\b[^>]*\bclass="page-hero(?: [^"]*)?"[^>]*>/;

function attachHero(html, source) {
  return html.replace(heroTag, tag => {
    const withClass = tag.replace(/class="([^"]*)"/, (_, classNames) => {
      const classes = new Set([...classNames.split(/\s+/), 'page-hero--photo', 'service-hero-photo']);
      return `class="${[...classes].join(' ')}"`;
    });
    const declaration = `--page-hero-image: url('${source}')`;
    return withClass.includes('style="')
      ? withClass.replace(/style="([^"]*)"/, (_, style) => {
        const preserved = style.replace(/--page-hero-image:[^;]+;?/g, '').trim();
        return `style="${preserved ? `${preserved.replace(/;$/, '')}; ` : ''}${declaration}"`;
      })
      : withClass.slice(0, -1) + ` style="${declaration}">`;
  });
}

function updateVacuumCopy(html) {
  const business = JSON.parse(readFileSync(join(root, 'data/business.json'), 'utf8'));
  const tariffs = JSON.parse(readFileSync(join(root, "data/tariffs.json"), "utf8"));
  const introduction = `<div class="content-text">
        <div class="section__label">О направлении</div>
        <h2 class="content-text__title">Ремонт пылесосов на дому в Гродно</h2>
        <p>Принимаем обращения по сетевым, вертикальным и беспроводным пылесосам среднего и премиального класса. Слабая тяга, отключение, отказ зарядки и остановка щётки требуют разных проверок.</p>
        <p>Для заявки подготовьте полный индекс прибора. Если не работает насадка, база или батарея, пригодится и её маркировка. По моющим и роботизированным моделям возможность обслуживания уточняем по марке и индексу.</p>
      </div>`;
  html = html.replace(/<div class="content-text">[\s\S]*?<\/div>(?=\s*<aside class="content-aside">)/, introduction);
  html = html.replace('Основные неисправности премиальных пылесосов и разбор причин.', 'Уточните, когда возникает симптом: при запуске, под нагрузкой или на зарядной базе.');
  html = html.replace('Не заряжается на базе (Dyson)', 'Не заряжается на базе');
  const explanations = [
    'Для сетевой модели проверяют питание, органы управления и двигатель. У беспроводной отдельно оценивают батарею, состояние контактов и выходной сигнал контроллера.',
    'Падение тяги может быть связано с заполнением сборника, утечкой воздуха, фильтрацией или мотором. Для диагностики важно, падает ли тяга без насадки и меняется ли звук.',
    'Причина короткой автономности может быть в состоянии батареи, нагрузке на двигатель или температурном ограничении. Для выбора замены нужна маркировка аккумулятора.',
    'Если шум меняется при снятии насадки, это помогает отделить её неисправность от проблемы моторного узла. При резком запахе или перегреве прекратите эксплуатацию.',
    'Инженер проверяет состояние валика, передачу вращения и, если у насадки собственный мотор, контакты и его управление.',
    'При отказе зарядки оценивают базу, зарядное устройство, контакты и батарею. Сообщите, появляется ли сигнал при подключении.'
  ];
  let explanation = 0;
  html = html.replace(/(<p class="breakdown__article">)[\s\S]*?(<\/p>)/g, (original, open, close) =>
    explanation < explanations.length ? `${open}${esc(explanations[explanation++])}${close}` : original);

  const faq = {
    'Сколько стоит ремонт пылесоса?': `Устранение засора — от ${tariffs.categories.vacuum.works.find(work => work.id === "work-1").start} ${tariffs.currency}. Тарифы на остальные работы приведены в таблице категории. Комплектующие учитываются отдельно.`,
    'Можно ли заменить аккумулятор у Dyson?': 'Возможность замены зависит от полного индекса пылесоса и маркировки батареи. Инженер проверяет батарею и цепь заряда до подбора совместимого узла.',
    'Ремонтируете ли вы пылесосы Miele на дому?': 'Уточняем модель и характер неисправности. Возможность выезда и объём работ согласуем при обращении. Для проверки отдельного узла может потребоваться стенд.',
    'Какая гарантия на ремонт пылесоса?': business.warranty,
    'Ремонтируете ли вы роботы-пылесосы?': 'В опубликованном перечне обслуживаемых линеек — iRobot Roomba, Dyson 360 и Miele Scout RX. Назовите полный индекс робота и базы, чтобы уточнить работы и доступность деталей.'
  };
  html = html.replace(/(<summary>([^<]+)<\/summary>\s*<p>)[\s\S]*?(<\/p>)/g, (original, open, question, close) =>
    Object.hasOwn(faq, question) ? `${open}${esc(faq[question])}${close}` : original);
  return html.replace(/(<script type="application\/ld\+json"[^>]*>)([\s\S]*?)(<\/script>)/g, (original, open, content, close) => {
    const schema = JSON.parse(content);
    if (schema['@type'] !== 'FAQPage') return original;
    schema.mainEntity = schema.mainEntity.map(entry => Object.hasOwn(faq, entry.name)
      ? { ...entry, acceptedAnswer: { ...entry.acceptedAnswer, text: faq[entry.name] } } : entry);
    return `${open}${JSON.stringify(schema)}${close}`;
  });
}

for (const [route, section] of Object.entries(content)) {
  const file = join(root, `${route}.html`);
  let html = readFileSync(file, 'utf8');
  if (!heroTag.test(html)) throw new Error(`Missing service hero: ${file}`);
  if (route === 'vacuum-cleaners') html = updateVacuumCopy(html);
  const hero = `/assets/editorial/${route}-hero.webp`;
  const detail = `/assets/editorial/${route}-detail.webp`;
  if (existsSync(join(root, hero.slice(1)))) html = attachHero(html, hero);
  const illustration = existsSync(join(root, detail.slice(1)))
    ? `<figure class="service-editorial-media"><img src="${detail}" width="768" height="512" alt="" decoding="async" loading="lazy"><figcaption>Иллюстрация профессиональной диагностики</figcaption></figure>` : '';
  const groups = section.groups.map(([title, text]) => `
<article class="related-card"><h3 class="related-card__title">${esc(title)}</h3><p>${esc(text)}</p></article>`).join('');
  const faq = section.faq.map(([question, answer]) => `
<details class="faq__item"><summary>${esc(question)}</summary><p>${esc(answer)}</p></details>`).join('');
  const references = section.links.map(([label, url]) => `<li><a href="${esc(url)}">${esc(label)}</a></li>`).join('');
  const block = `<!-- start:service-technical -->
<section class="section service-technical-details" aria-labelledby="service-technical-title"><div class="container">
<div class="section__head"><h2 class="section__title" id="service-technical-title">${esc(section.title)}</h2></div>
${illustration}<div class="related-grid">${groups}</div>
<div class="faq">${faq}</div>
<ul class="service-technical-links">${references}</ul>
</div></section>
<!-- end:service-technical -->`;
  if (!marker.test(html) && !html.includes(matrixMarker)) throw new Error(`Missing technical block anchor: ${file}`);
  html = marker.test(html) ? html.replace(marker, () => block) : html.replace(matrixMarker, block + '\n' + matrixMarker);
  writeFileSync(file, html);
}
