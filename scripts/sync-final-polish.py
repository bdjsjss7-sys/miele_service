"""Generate shared commercial copy, price context, and footer for the static site."""
import html
import json
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1]
BUSINESS = json.loads((ROOT / "data/business.json").read_text())
TARIFFS = json.loads((ROOT / "data/tariffs.json").read_text())
MINIMUM_PRICE = min(work["start"] for group in TARIFFS["categories"].values() for work in group["works"])
MINIMUM = f'от {MINIMUM_PRICE} {TARIFFS["currency"]}'
PRICE_COPY = f'Ремонт бытовой техники — {MINIMUM}. Итоговую стоимость согласуем после диагностики. Необходимые комплектующие учитываются отдельно.'
WARRANTY = BUSINESS["warranty"].rstrip(".") + "."
CONTACT = html.escape(BUSINESS["phoneDisplay"])


def footer():
    return f'''<footer class="footer site-footer">
  <div class="container site-footer__grid">
    <div class="site-footer__identity">
      <a class="header__logo" href="/" aria-label="KLARWERK, главная"><span class="header__logo-mark" aria-hidden="true">K</span><span class="header__logo-text">KLARWERK</span></a>
      <p>Инженерный ремонт бытовой техники на дому в Гродно.</p>
    </div>
    <nav class="site-footer__nav" aria-label="Услуги и справочник">
      <span class="site-footer__heading">Ремонт</span>
      <a href="/services.html">Виды техники</a><a href="/prices.html">Стоимость</a>
      <a href="/repair-guides.html">Справочник</a><a href="/guarantee.html">Гарантия</a><a href="/faq.html">Частые вопросы</a>
    </nav>
    <nav class="site-footer__nav" aria-label="Информация о сервисе">
      <span class="site-footer__heading">О сервисе</span>
      <a href="/about.html">О Clarverk</a><a href="/cases.html">Кейсы</a><a href="/reviews.html">Отзывы</a><a href="/contacts.html">Контакты</a>
    </nav>
    <div class="site-footer__contacts">
      <span class="site-footer__heading">Гродно, Беларусь</span>
      <a class="site-footer__phone" href="tel:{BUSINESS["phone"]}">{CONTACT}</a>
      <p>{html.escape(BUSINESS["legalName"])}<br>УНП {html.escape(BUSINESS["taxId"])}</p>
    </div>
    <div class="site-footer__legal">
      <span>© KLARWERK</span>
      <a href="/privacy.html">Политика конфиденциальности</a>
      <button class="site-footer__preferences" type="button" data-analytics-preferences hidden>Настройки конфиденциальности</button>
    </div>
  </div>
</footer>'''


def picker(id_name, label, placeholder, group=None):
    if group:
        options = f'<div class="calc__options calc-picker__options" data-group="{group}"></div>'
    else:
        options = f'<div class="calc-picker__options" id="calc-symptom-options"></div>'
    return f'''<details class="calc-picker" data-picker="{id_name}">
        <summary><span class="calc-picker__label">{label}</span><span class="calc-picker__value" data-picker-value>{placeholder}</span></summary>
        {options}
      </details>'''


def calculator():
    return f'''<section class="section section--alt" id="calculator">
  <div class="container">
    <div class="section__head">
      <h2 class="section__title">Стоимость <em>ремонта</em></h2>
      <p class="section__lead">Подготовьте данные для мастера. Итоговая смета зависит от модели, неисправности и комплектующих.</p>
    </div>
    <div class="calc calc--polished">
      <div class="calc__pickers" data-calculator-controls hidden>
      {picker("type", "Тип техники", "Выберите технику", "type")}
      {picker("brand", "Производитель", "Сначала выберите технику", "brand")}
      {picker("symptom", "Что случилось", "Сначала выберите технику")}
      </div>
      <div class="calc__result">
        <p class="calc__result-label">Общий ориентир по стоимости работ</p>
        <p class="calc__result-value" id="calcValue" role="status">{MINIMUM}</p>
        <p class="calc__result-note">Окончательная смета — после диагностики. Комплектующие учитываются отдельно.</p>
        <p class="calc__summary" id="calcSelection" aria-live="polite" hidden></p>
        <div class="calc__actions"><a id="calcHandoff" href="#contact-form" class="btn btn--primary">Перейти к заявке</a><a href="tel:{BUSINESS["phone"]}" class="btn btn--ghost">Позвонить</a></div>
      </div>
    </div>
  </div>
</section>'''


def update(page):
    source = page.read_text()
    result = re.sub(r'<footer\b[^>]*>.*?</footer>', lambda _: footer(), source, count=1, flags=re.S)
    if "/css/polish.css" not in result:
        result = result.replace("</head>", '<link rel="stylesheet" href="/css/polish.css?v=1">\n</head>', 1)
    result = re.sub(r'(js/script\.js)(?:\?v=\d+)?', r'\1?v=17', result)
    result = re.sub(r'(js/service-matrix\.js)(?:\?v=\d+)?', r'\1?v=2', result)
    result = re.sub(r'(metrika\.js)(?:\?v=\d+)?', r'\1?v=16', result)
    result = re.sub(r'(css/styles\.css)(?:\?v=\d+)?', r'\1?v=17', result)
    if page.name == "index.html":
        result = re.sub(r'<section\b[^>]*\bid="calculator".*?</section>', lambda _: calculator(), result, count=1, flags=re.S)
        result = re.sub(r'\s*<div class="bento__price">по согласованию</div>', '', result)
        result = result.replace('20–40 минут, при вас. Назовём точную причину и итоговую цену. Без ремонта — по согласованию за диагностику.', 'Проверяем прибор и объясняем причину неисправности. Объём работ и смету согласуем заранее.')
    if page.name == "prices.html":
        result = re.sub(r'<h1 class="page-hero__title">.*?</h1>', '<h1 class="page-hero__title">Цены на ремонт <em>бытовой техники в Гродно</em></h1>', result, count=1, flags=re.S)
        result = re.sub(r'(<p class="page-hero__lead">).*?</p>', lambda m: m[1]+PRICE_COPY+'</p>', result, count=1, flags=re.S)
        for label, value, note in [
            ("Диагностика", "Уточняем заранее", "Условия согласуем при обращении"),
            ("Выезд по городу", "По договорённости", "Уточним адрес и тип прибора"),
            ("Гарантия", "до 5 лет", "Срок зависит от работ и комплектующих"),
        ]:
            pattern = rf'(<div class="anchor-card__label">{label}</div>\s*)<div class="anchor-card__value">[^<]*</div>\s*<div class="anchor-card__note">[^<]*</div>'
            result = re.sub(pattern, lambda m: m[1]+f'<div class="anchor-card__value">{value}</div>\n        <div class="anchor-card__note">{note}</div>', result)
        result = re.sub(r'<div class="anchor-card__label">(?:Средний ремонт|Общий ориентир)</div>\s*<div class="anchor-card__value">[^<]*</div>', f'<div class="anchor-card__label">Общий ориентир</div>\n        <div class="anchor-card__value">{MINIMUM}</div>', result)
        result = re.sub(r'<span class="price-cat__from">по согласованию</span>', '<span class="price-cat__from">Примеры работ</span>', result)
        result = re.sub(r'(<div class="price-row__value">)по согласованию(?: \+ стоимость [^<]+)?</div>', lambda m: m[1]+('Работа и комплектующие' if '+' in m.group() else 'Оценка после диагностики')+'</div>', result)
    if page.name == "faq.html" and 'data-general-price' not in result:
        result = re.sub(r'(<footer\b)', lambda m: f'<section class="section section--no-top"><div class="container" data-general-price><h2 class="section__title">Сколько стоит ремонт?</h2><p>{PRICE_COPY} <a href="/prices.html">Подробнее о стоимости</a></p></div></section>\n'+m[1], result, count=1)
    if page.name not in {"index.html", "prices.html", "faq.html", "404.html"} and re.search(r'"@type"\s*:\s*"Service"', result):
        price = f'<aside class="service-price" data-general-price><div class="container"><p><strong>Общий ориентир — {MINIMUM}</strong><br>Цена работ зависит от результата диагностики. Комплектующие учитываются отдельно.</p><a href="/prices.html">Как формируется смета</a></div></aside>'
        if 'data-general-price' in result:
            result = re.sub(r'<aside\b[^>]*data-general-price.*?</aside>', lambda _: price, result, flags=re.S)
        else:
            result = result.replace('</section>', '</section>\n'+price, 1)
        if 'data-service-guarantee' not in result and WARRANTY not in result:
            note = f'<section class="section section--no-top" data-service-guarantee><div class="container"><p>{WARRANTY} <a href="/guarantee.html">Условия гарантии</a></p></div></section>'
            result = re.sub(r'(<footer\b)', lambda m: note+'\n'+m[1], result, count=1)
    if result != source:
        page.write_text(result)


if __name__ == "__main__":
    for target in sorted(ROOT.glob("*.html")):
        update(target)
