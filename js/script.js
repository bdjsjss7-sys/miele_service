/* ============================================================
   KLARWERK — Скрипты v3
   Прелоадер · Шапка · Премиум-меню · Счётчики · Калькулятор
   Каталог поломок · Отзывы с подгрузкой · Reveal
   ============================================================ */

(function () {
  'use strict';

  /* ==========================================================
     БАЗА ПОЛОМОК
     ========================================================== */
  const BREAKDOWNS = {
    coffee: [
      { title: 'Не наливает кофе / слабый напор', article: 'Чаще всего забит заварочный блок или изношена помпа. Кофейная гуща и накипь со временем блокируют каналы. Чистим блок, проверяем давление помпы, при износе меняем. Профилактика — промывка таблетками раз в месяц.' },
      { title: 'Течёт вода снизу корпуса', article: 'Причина — треснувший бойлер, износ уплотнителей или засор дренажа. У Miele CM часто виноват клапан сброса давления. Разбираем, меняем уплотнители и бойлер при необходимости, проверяем герметичность под давлением.' },
      { title: 'Не нагревает воду / холодный кофе', article: 'Вышел из строя ТЭН или термодатчик бойлера. У премиум-моделей стоит двойной бойлер — один для кофе, второй для пара. Диагностируем оба, меняем неисправный узел. Проверяем работу термостата.' },
      { title: 'Ошибка на дисплее / не включается', article: 'Обычно сбой платы управления после скачка напряжения или износа конденсаторов. Диагностируем электронику, при лёгких случаях — перепрошивка, при серьёзных — замена модуля. Ставим оригинальный блок Miele.' },
      { title: 'Не работает капучинатор / пар', article: 'Засор трубок молока, износ парогенератора или клапана подачи пара. Разбираем узел, чистим ультразвуком, при износе меняем трубки и клапан. Профилактика — ежедневная промывка после вспенивания.' },
      { title: 'Шумит / гудит при работе', article: 'Износ помпы, кофемолки или подшипников двигателя. У Miele часто гудит кофемолка — из-за износа жернов. Меняем жернова, смазываем двигатель, при необходимости — помпа.' }
    ],
    dish: [
      { title: 'Ошибка F11 / не сливает воду', article: 'У Miele F11 — проблема с дренажной системой. Виновники: засор фильтра, износ сливной помпы или забитый обратный клапан. Чистим систему, меняем помпу при износе. Часто решается за один выезд.' },
      { title: 'Не набирает воду', article: 'Проверьте, есть ли вода в доме. Запишите код с дисплея и модель. Инженер отличит внешнюю причину от неисправности заливного тракта.' },
      { title: 'Плохо моет посуду', article: 'Засорены форсунки коромысел, износ моющей помпы или сбой дозатора. Разбираем коромысла, чистим форсунки, проверяем давление помпы. У премиум-моделей есть система AutoDos — проверяем её отдельно.' },
      { title: 'Не сушит / остаётся вода на посуде', article: 'Износ ТЭНа сушки, неисправность вентилятора конденсации или засор воздуховода. Диагностируем систему сушки, чистим каналы, меняем деталь. Инженер уточняет тип системы сушки по модели.' },
      { title: 'Течёт вода на пол', article: 'Износ уплотнителя дверцы, треснувший шланг или проблема с системой WaterProof. Проверяем герметичность, меняем уплотнители и шланги. У Miele есть датчик протечки — сбрасываем и проверяем систему.' },
      { title: 'Не открывается дверца после мойки', article: 'Сбой системы AutoOpen или износ замка. Проверяем механику замка, работу датчика открытия, исправность привода. Заменяем неисправный узел.' }
    ],
    wash: [
      { title: 'Не отжимает / не крутит барабан', article: 'Износ ремня, щёток двигателя или неисправность платы. Проверяем ремень, двигатель, датчик скорости. Заменяем изношенные детали. У Miele часто виноват модуль управления.' },
      { title: 'Шумит / стучит при отжиме', article: 'Износ подшипников барабана — классика. При долгом использовании подшипник разбивается, появляется гул. Меняем подшипник, сальник, проверяем ось барабана. Работа 3–4 часа.' },
      { title: 'Не сливает воду', article: 'Засор фильтра, износ сливной помпы или проблема с датчиком уровня. Чистим фильтр, проверяем помпу, меняем при износе. Часто клиент может сам почистить — подскажем по телефону.' },
      { title: 'Течёт вода', article: 'Износ уплотнителя люка, треснувший патрубок или проблема с дренажем. Проверяем все соединения, меняем уплотнители. У Miele система WaterControl — проверяем отдельно.' },
      { title: 'Ошибка на дисплее', article: 'Сбой электроники. Диагностируем плату, датчики, систему безопасности. При программной ошибке — сброс, при аппаратной — замена модуля. Оригинал Miele.' },
      { title: 'Не греет воду', article: 'Износ ТЭНа или неисправность термодатчика. У Miele ТЭН интегрирован с системой нагрева — проверяем весь узел. Меняем ТЭН и датчик при необходимости.' }
    ],
    dryer: [
      { title: 'Не сушит / долго сохнет', article: 'У сушильных машин с тепловым насосом — утечка фреона или износ компрессора. Проверяем контур, заправляем фреон, при износе меняем компрессор. У конденсационных — засор воздуховода.' },
      { title: 'Шумит / гудит', article: 'Износ подшипников барабана или роликов. Разбираем корпус, меняем подшипники, ролики, ремни. У Miele — своя система подвески барабана, требует квалификации.' },
      { title: 'Ошибка на дисплее', article: 'Диагностируем плату управления, датчики влажности, температуры. У Miele сенсоры PerfectDry — точная диагностика. При сбое меняем модуль или датчики.' },
      { title: 'Не запускается', article: 'Проверяем питание, кнопку старт, блокировку дверцы, плату. У премиум-моделей — система самодиагностики, считываем коды ошибок с дисплея.' }
    ],
    oven: [
      { title: 'Не греет / греет слабо', article: 'Вышел из строя ТЭН или термостат. У Gaggenau часто несколько ТЭНов — верх, низ, конвекция. Диагностируем каждый, меняем неисправный. Проверяем работу термодатчика.' },
      { title: 'Пиролиз не работает', article: 'Система пиролитической очистки — это отдельный нагрев до 500°C. При отказе — проверяем датчик температуры, ТЭН пиролиза, замок блокировки дверцы. У Miele PyroFit — своя диагностика.' },
      { title: 'Не работает конвекция', article: 'Износ вентилятора конвекции или двигателя. Разбираем заднюю стенку, диагностируем вентилятор, при износе меняем. Проверяем работу датчиков температуры.' },
      { title: 'Дверца не закрывается / не фиксируется', article: 'Износ петель, сломанный замок, растянутые пружины. Меняем петли или замок. У премиум-моделей — система мягкого закрытия SoftClose, требует оригинальных деталей.' },
      { title: 'Ошибка / не включается', article: 'Проблема с платой управления или модулем. У Miele и Gaggenau — сенсорные панели, часто виноват контроллер. Диагностируем, при сбое меняем плату.' }
    ],
    induction: [
      { title: 'Не включается / не реагирует на касания', article: 'Сбой сенсорной панели или платы управления. У Miele и Neff — ёмкостные сенсоры, чувствительны к влаге. Проверяем контроллер, при износе меняем модуль.' },
      { title: 'Не греет одна зона', article: 'Износ индукционной катушки или реле на плате. Диагностируем модуль, прозваниваем катушку. Меняем неисправный узел — катушку или плату.' },
      { title: 'Ошибка на дисплее', article: 'Диагностика электроники. У Neff TwistPad — проверим пульт управления, у Miele — сенсорную панель. При сбое — замена модуля или ремонт платы.' },
      { title: 'Выбивает пробки при включении', article: 'Пробой индуктора или короткое замыкание в плате. Диагностируем изоляцию, проверяем силовые ключи. Опасно эксплуатировать — вызывайте инженера.' }
    ],
    vacuum: [
      { title: 'Не включается', article: 'У Miele — проблема с кнопкой или платой. У Dyson — износ аккумулятора. Проверяем питание, батарею, кнопку. Меняем неисправный узел.' },
      { title: 'Потерял мощность / слабо сосёт', article: 'Засор фильтров, износ турбины или проблема с мотором. Чистим систему, проверяем щётки двигателя. У Dyson V — износ аккумулятора теряет мощность.' },
      { title: 'Аккумулятор быстро садится', article: 'Износ Li-Ion батареи — типично после 3–4 лет. Меняем на оригинальный аккумулятор. У Dyson V11/V15 — сменные батареи, у Miele — специализированные.' },
      { title: 'Шумит / вибрирует', article: 'Износ подшипников двигателя или турбины. Разбираем, проверяем вал, при износе меняем узел. Балансируем турбину.' }
    ],
    iron: [
      { title: 'Не подаёт пар', article: 'Засор парогенератора накипью или износ клапана. У Miele FashionMaster — двухрезервуарная система. Промываем, при износе меняем клапан или парогенератор.' },
      { title: 'Течёт вода', article: 'Износ уплотнителей, треснувший бойлер или засор системы. У Laurastar — проблема с профессиональным бойлером. Меняем уплотнители, проверяем корпус.' },
      { title: 'Не нагревается', article: 'Износ ТЭНа или термостата. Диагностируем нагрев, меняем неисправный узел. У премиум-станций — двойной контур нагрева.' },
      { title: 'Не работает подошва утюга', article: 'Окисление контактов, износ нагревателя или проблема с управлением. Диагностируем утюг отдельно от станции, меняем неисправный узел.' }
    ],
    micro: [
      { title: 'Не греет', article: 'Если программа запускается без нагрева, проверьте по инструкции режим приготовления. Не включайте пустую печь и не снимайте корпус. При повторном отказе нужна диагностика.' },
      { title: 'Искрит внутри', article: 'Искры могут быть связаны с посудой, загрязнением или повреждением камеры. Остановите печь, не включайте повторно и передайте инженеру модель и описание ситуации.' },
      { title: 'Не включается / не крутит', article: 'Проверяем предохранители, плату управления, двигатель поддона. У Miele и Bosch — чувствительная электроника. Меняем предохранители или плату.' },
      { title: 'Не работает гриль', article: 'Износ ТЭНа гриля или сбой реле на плате. Инженер проверяет нагрев, таймер и управление согласно конструкции модели.' }
    ]
  };

  /* ==========================================================
     БАЗА ОТЗЫВОВ (Для главной страницы)
     ========================================================== */
  const REVIEWS = [
    { name: 'Ольга', area: 'Профи.ру · 20 октября 2026', device: 'Встроенный духовой шкаф', rating: 5, text: 'Приехал вовремя, быстро определил проблему и заранее оговорил сумму. Забрал неисправную часть, на следующий день вернулся и установил. Благодарю за работу.' },
    { name: 'Оксана Петровна', area: 'Профи.ру · 19 октября 2026', device: 'Пылесос Miele', rating: 5, text: 'Случай оказался непростым, но мастер довёл ремонт до результата. Пылесос работает, дали гарантию на год. Мастера рекомендую.' },
    { name: 'Юрий', area: 'Профи.ру · 18 октября 2026', device: 'Вытяжка', rating: 5, text: 'Очень быстро нашли причину сложной плавающей неисправности, которую не смогли устранить несколько предыдущих специалистов. Вежливо, аккуратно и с гарантией.' },
    { name: 'Василий', area: 'Профи.ру · 10 октября 2026', device: 'Пылесос', rating: 5, text: 'Мастер прибыл вовремя, провёл диагностику и выполнил ремонт платы. Рекомендую к сотрудничеству.' },
    { name: 'Ирина Г.', area: 'Профи.ру · 8 октября 2026', device: 'Кофемашина', rating: 5, text: 'Кофемашина перестала наливать кофе. Мастер быстро нашёл причину и всё исправил. Сейчас работает отлично, спасибо за ремонт!' },
    { name: 'Давид', area: 'Профи.ру · 29 сентября 2026', device: 'Вертикальный пылесос', rating: 5, text: 'Мастер быстро разобрался в причине и всё починил на месте. Сейчас пылесос работает как новый, спасибо!' },
    { name: 'Денис', area: 'Профи.ру · 28 сентября 2026', device: 'Микроволновая печь', rating: 5, text: 'Мастер оперативно выполнил ремонт на месте по приемлемой стоимости. Микроволновая печь полностью исправна, рекомендую.' },
    { name: 'Кира Я.', area: 'Профи.ру · 28 сентября 2026', device: 'Кофемашина', rating: 5, text: 'Кофемашина перестала включаться. Мастер быстро нашёл проблему, восстановил плату питания — и всё снова работает.' },
    { name: 'Иван', area: 'Профи.ру · 27 сентября 2026', device: 'Кофемашина', rating: 5, text: 'Быстро продиагностировал и сразу сделал ремонт на месте. Всё чётко, без навязывания дополнительных услуг. Отдельно порадовала гарантия на год.' },
    { name: 'Екатерина', area: 'Профи.ру · 23 сентября 2026', device: 'Плата кофемашины', rating: 5, text: 'Сразу определили проблему, забрали деталь для ремонта, и уже на следующий день всё было решено. Рекомендую к обращению.' },
    { name: 'Игорь', area: 'Профи.ру · 23 сентября 2026', device: 'Кофемашина', rating: 5, text: 'Кофемашину отремонтировали, все вопросы решили и дали необходимые консультации. Порадовала годовая гарантия.' },
    { name: 'Олег', area: 'Профи.ру · 29 августа 2026', device: 'Посудомоечная машина Miele', rating: 5, text: 'Мастер приехал со всем инструментом, быстро разобрался и отремонтировал плату питания. Работал спокойно и профессионально, мебель не повредил, грязи не оставил.' }
  ];

  /* ==========================================================
     2. ШАПКА ПРИ СКРОЛЛЕ
     ========================================================== */
  function initHeaderScroll() {
    const header = document.getElementById('header');
    if (!header) return;
    let ticking = false;
    const update = () => {
      if (window.scrollY > 40) header.classList.add('is-scrolled');
      else header.classList.remove('is-scrolled');
      ticking = false;
    };
    window.addEventListener('scroll', () => {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    }, { passive: true });
    update();
  }

  /* ==========================================================
     3. ПРЕМИУМ БУРГЕР-МЕНЮ
     ========================================================== */
  function initBurger() {
    const burger = document.getElementById('burger');
    const nav = document.getElementById('nav');
    if (!burger || !nav) return;

    document.documentElement.classList.add('nav-ready');
    document.getElementById('header')?.classList.add('nav-ready');
    burger.setAttribute('aria-controls', nav.id);
    burger.setAttribute('aria-expanded', 'false');

    const focusableLinks = () => Array.from(nav.querySelectorAll('a[href]')).filter(link =>
      link.tabIndex >= 0 && link.getClientRects().length);

    const setOpen = (willOpen, restoreFocus = true) => {
      burger.setAttribute('aria-expanded', String(willOpen));
      burger.setAttribute('aria-label', willOpen ? 'Закрыть меню' : 'Открыть меню');
      burger.classList.toggle('is-open', willOpen);
      nav.classList.toggle('is-open', willOpen);
      document.body.classList.toggle('nav-open', willOpen);
      document.body.style.overflow = willOpen ? 'hidden' : '';
      if (willOpen) (focusableLinks()[0] || burger).focus({ preventScroll: true });
      else if (restoreFocus) burger.focus({ preventScroll: true });
    };

    burger.addEventListener('click', () => setOpen(!nav.classList.contains('is-open')));
    nav.addEventListener('click', event => {
      if (nav.classList.contains('is-open') && event.target.closest('a[href]')) setOpen(false);
    });
    window.matchMedia('(max-width: 768px)').addEventListener('change', event => {
      if (!event.matches && nav.classList.contains('is-open')) setOpen(false, false);
    });

    document.addEventListener('keydown', event => {
      if (!nav.classList.contains('is-open')) return;
      if (event.key === 'Escape') {
        event.preventDefault();
        setOpen(false);
      } else if (event.key === 'Tab') {
        const cycle = [burger, ...focusableLinks()];
        const current = cycle.indexOf(document.activeElement);
        const next = current === -1
          ? (event.shiftKey ? cycle.length - 1 : 0)
          : (current + (event.shiftKey ? -1 : 1) + cycle.length) % cycle.length;
        event.preventDefault();
        cycle[next].focus();
      }
    });
  }

  /* ==========================================================
     3.1 БЛОК КОНТАКТОВ В МОБИЛЬНОМ МЕНЮ
     ========================================================== */
  function initNavContacts() {
    const nav = document.getElementById('nav');
    if (!nav) return;

    if (!nav.querySelector('.nav-contacts')) {
      const contacts = document.createElement('div');
      contacts.className = 'nav-contacts';
      contacts.innerHTML =
        '<div class="nav-contacts__label">Позвонить инженеру</div>' +
        '<a href="tel:+375295293644" class="nav-contacts__phone">+375 29 529-36-44</a>' +
        '<div class="nav-contacts__note">Пн–пт 11:00–20:00 · Сб 12:00–20:00 · Вс 13:00–18:00</div>' +
        '<a href="tel:+375295293644" class="nav-contacts__btn">Вызвать инженера</a>';
      nav.appendChild(contacts);
    }
  }

  /* ==========================================================
     4. СЧЁТЧИКИ (ИСПРАВЛЕНО: форматирование с пробелом)
     ========================================================== */
  function initCounters() {
    const counters = document.querySelectorAll('[data-count]');
    if (!counters.length) return;
    const animate = (el) => {
      const target = parseFloat(el.dataset.count);
      const suffix = el.dataset.suffix || '';
      const duration = 1800;
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        
        const currentVal = Math.floor(eased * target);
        el.textContent = currentVal.toLocaleString('ru-BY') + suffix;
        
        if (p < 1) {
          requestAnimationFrame(tick);
        } else {
          el.textContent = target.toLocaleString('ru-BY') + suffix;
        }
      };
      requestAnimationFrame(tick);
    };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !entry.target.dataset.animated) {
          entry.target.dataset.animated = '1';
          animate(entry.target);
        }
      });
    }, { threshold: 0.6 });
    counters.forEach((el) => observer.observe(el));
  }

  /* ==========================================================
     5. ПЛАВНЫЙ СКРОЛЛ
     ========================================================== */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener('click', (e) => {
        const id = link.getAttribute('href');
        if (!id || id === '#' || id.length < 2) return;
        const target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        const offset = 90;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      });
    });
  }

  /* ==========================================================
     6. КАЛЬКУЛЯТОР
     ========================================================== */
  function initCalculator() {
    const calculator = document.getElementById('calculator');
    const matrix = window.KLARWERK_SERVICE_MATRIX;
    if (!calculator || !matrix) return;

    const controls = calculator.querySelector('[data-calculator-controls]');
    const handoff = document.getElementById('calcHandoff');
    const contactForm = document.getElementById('contact-form');
    const result = calculator.querySelector('#calcSelection');
    const note = calculator.querySelector('.calc__result-note');
    const state = { type: '', brand: '', symptom: null };
    const tariffs = window.KLARWERK_TARIFFS;
    const rate = document.getElementById('calcValue');
    const rateLabel = document.getElementById('calcRateLabel');
    if (!controls || !result) return;

    const pickers = Object.fromEntries([...controls.querySelectorAll('[data-picker]')].map(picker => [picker.dataset.picker, picker]));
    const placeholders = { type: 'Выберите технику', brand: 'Выберите производителя', symptom: 'Выберите симптом' };
    let started = false;
    let lastHandoff = '';

    function trackStep(step) {
      if (!started) {
        metrikaGoal('calculator_start');
        started = true;
      }
      metrikaGoal('calculator_selection', { step });
    }

    function entryLabel(key) {
      if (key === 'type') return matrix.categories[state.type]?.label;
      if (key === 'brand') return state.brand === 'other'
        ? 'Другая марка'
        : matrix.getService(state.type, state.brand).brand?.label;
      return state.symptom === '' ? 'Опишу в заявке' : state.symptom;
    }

    function updateSummary() {
      const service = matrix.getService(state.type, state.brand);
      const categoryRates = tariffs?.categories[state.type];
      const estimate = categoryRates?.symptoms[state.symptom];
      const needsDiagnosis = Boolean(state.symptom && categoryRates && Object.hasOwn(categoryRates.symptoms, state.symptom) && !estimate);
      const needsConfirmation = state.brand && service.status !== 'listed';
      const modelCheck = Boolean(service.modelCheck);
      if (rate && rateLabel && tariffs) {
        const amount = estimate?.start ?? categoryRates?.minimum ?? tariffs.minimum;
        rate.textContent = needsConfirmation ? 'Уточнить обслуживание' : needsDiagnosis ? 'После диагностики' : `от ${amount} ${tariffs.currency}`;
        rateLabel.textContent = needsConfirmation ? 'Поддержка модели' : needsDiagnosis ? 'Стоимость работ' : estimate ? 'Предварительный ориентир' : 'Минимальная стартовая цена работ';
      }
      note.textContent = needsConfirmation
        ? 'Инженер уточнит, можно ли взять эту модель в работу.'
        : estimate
          ? `Один из возможных вариантов — ${estimate.label.toLowerCase()}. Итог после диагностики. Комплектующие отдельно.`
          : needsDiagnosis ? 'По этому признаку нельзя обоснованно выбрать конкретную работу. Общие тарифы доступны в прайсе; смету согласуем после диагностики.'
          : 'Выберите технику и симптом для предварительной оценки. Комплектующие отдельно.';
      if (modelCheck && !needsConfirmation) note.textContent += ' Возможность ремонта этой модели уточним при обращении.';
      const selection = Object.keys(pickers).map(entryLabel).filter(Boolean);
      result.hidden = !selection.length;
      result.textContent = selection.join(' · ');
    }

    function renderPicker(key, groups) {
      const picker = pickers[key];
      const summary = picker.querySelector('summary');
      const available = groups.some(group => group.entries.length);
      const options = picker.querySelector('.calc-picker__options');
      picker.querySelector('[data-picker-value]').textContent = entryLabel(key)
        || (available ? placeholders[key] : 'Сначала выберите технику');
      picker.toggleAttribute('data-picker-disabled', !available);
      summary.setAttribute('aria-disabled', String(!available));
      options.replaceChildren();
      for (const { label, entries } of groups) {
        if (!entries.length) continue;
        if (label) {
          const caption = document.createElement('p');
          caption.className = 'calc-picker__group';
          caption.textContent = label;
          options.append(caption);
        }
        for (const [value, name] of entries) {
          const option = document.createElement('button');
          option.type = 'button';
          option.className = 'chip';
          option.dataset.value = value;
          option.textContent = name;
          const selected = value === state[key];
          option.classList.toggle('is-active', selected);
          option.setAttribute('aria-pressed', String(selected));
          option.addEventListener('click', () => {
            if (state[key] !== value) {
              state[key] = value;
              if (key === 'type') {
                state.brand = '';
                state.symptom = null;
              }
              render();
              trackStep(key === 'type' ? 'category' : key);
            }
            picker.open = false;
            summary.focus();
          });
          options.append(option);
        }
      }
    }

    function render() {
      renderPicker('type', [{ entries: Object.entries(matrix.categories).map(([id, category]) => [id, category.label]) }]);
      const listed = (matrix.categories[state.type]?.brands || []).map(id => [id, matrix.brands[id].label]).sort((a,b)=>a[1].localeCompare(b[1], 'ru'));
      const pending = state.type ? Object.entries(matrix.pending[state.type] || {}) : [];
      renderPicker('brand', [
        { entries: listed },
        { label: 'Обслуживание уточняется', entries: state.type ? [...pending, ['other', 'Другая марка']] : [] },
      ]);
      const symptoms = Object.keys(tariffs?.categories[state.type]?.symptoms || {});
      renderPicker('symptom', [
        { entries: state.type ? [...symptoms.map(title => [title, title]), ['', 'Опишу в заявке']] : [] },
      ]);
      updateSummary();
    }

    for (const picker of Object.values(pickers)) {
      const summary = picker.querySelector('summary');
      summary.addEventListener('click', event => {
        if (picker.hasAttribute('data-picker-disabled')) {
          event.preventDefault();
          return;
        }
        if (!picker.open) {
          for (const other of Object.values(pickers)) if (other !== picker) other.open = false;
        }
      });
      picker.addEventListener('keydown', event => {
        if (event.key !== 'Escape' || !picker.open) return;
        event.preventDefault();
        event.stopPropagation();
        picker.open = false;
        summary.focus();
      });
    }

    render();
    controls.hidden = false;

    handoff?.addEventListener('click', () => {
      if (!state.type || !contactForm) return;
      const details = {
        device_category: matrix.categories[state.type].label,
        device_brand: entryLabel('brand'),
        device_symptom: state.symptom,
      };
      let summary = contactForm.querySelector('.form-calc-summary');
      if (!summary) {
        summary = document.createElement('p');
        summary.className = 'form-calc-summary';
        summary.setAttribute('role', 'status');
        contactForm.querySelector('.contacts__form-lead')?.after(summary);
      }
      summary.textContent = 'Из калькулятора: ' + Object.values(details).filter(Boolean).join(' · ');
      for (const [name, value] of Object.entries(details)) {
        let field = contactForm.querySelector(`input[name="${name}"]`);
        if (!field) {
          field = document.createElement('input');
          field.type = 'hidden';
          field.name = name;
          contactForm.append(field);
        }
        field.value = value || '';
      }
      const handoffKey = JSON.stringify(details);
      if (lastHandoff !== handoffKey) {
        metrikaGoal('calculator_result');
        metrikaGoal('calculator_handoff');
        lastHandoff = handoffKey;
      }
    });

    contactForm?.addEventListener('reset', () => {
      contactForm.querySelector('.form-calc-summary')?.remove();
      for (const field of contactForm.querySelectorAll('input[name^="device_"]')) field.remove();
    });
  }

  /* ==========================================================
     7. КАТАЛОГ ПОЛОМОК
     ========================================================== */
  function initBreakdowns() {
    const tabsWrap = document.getElementById('breakdownsTabs');
    const listWrap = document.getElementById('breakdownsList');
    if (!tabsWrap || !listWrap) return;

    const render = (type) => {
      const items = BREAKDOWNS[type] || [];
      listWrap.style.opacity = '0';
      setTimeout(() => {
        listWrap.innerHTML = items.map((item) => `
          <details class="breakdown">
            <summary class="breakdown__head">
              <span class="breakdown__title">${item.title}</span>
              <span class="breakdown__arrow" aria-hidden="true">+</span>
            </summary>
            <div class="breakdown__body">
              <p class="breakdown__article">${item.article}</p>
              <a href="#contacts" class="breakdown__cta">Вызвать инженера по этой проблеме</a>
            </div>
          </details>
        `).join('');
        listWrap.style.opacity = '1';
      }, 150);
    };

    tabsWrap.querySelectorAll('.btab').forEach((tab) => {
      tab.addEventListener('click', () => {
        tabsWrap.querySelectorAll('.btab').forEach((t) => t.classList.remove('is-active'));
        tab.classList.add('is-active');
        render(tab.dataset.type);
      });
    });

    const active = tabsWrap.querySelector('.btab.is-active');
    render(active ? active.dataset.type : 'coffee');
  }

  /* ==========================================================
     8. ОТЗЫВЫ С ПОДГРУЗКОЙ
     ========================================================== */
  function initReviews() {
    const list = document.getElementById('reviewsList');
    const moreBtn = document.getElementById('reviewsMore');
    if (!list) return;

    const INITIAL_COUNT = 6;
    const STEP = 6;
    let shown = INITIAL_COUNT;

    const starString = (n) => '★'.repeat(n) + '☆'.repeat(5 - n);

    const card = (r) => `
      <article class="review">
        <div class="review__head">
          <div class="review__avatar">${r.name.charAt(0)}</div>
          <div>
            <div class="review__name">${r.name}</div>
            <div class="review__meta">${r.area} · ${r.device}</div>
          </div>
        </div>
        <div class="review__stars ${r.rating < 5 ? 'review__stars--dim' : ''}">${starString(r.rating)}</div>
        <p class="review__text">${r.text}</p>
      </article>
    `;

    const renderChunk = (from, to) => {
      const chunk = REVIEWS.slice(from, to).map(card).join('');
      list.insertAdjacentHTML('beforeend', chunk);
      list.querySelectorAll('.review').forEach((el) => {
        if (!el.classList.contains('is-visible')) {
          el.classList.add('reveal');
          requestAnimationFrame(() => el.classList.add('is-visible'));
        }
      });
    };

    list.innerHTML = REVIEWS.slice(0, INITIAL_COUNT).map(card).join('');

    if (moreBtn) {
      if (REVIEWS.length <= INITIAL_COUNT) moreBtn.style.display = 'none';
      moreBtn.addEventListener('click', () => {
        renderChunk(shown, shown + STEP);
        shown += STEP;
        if (shown >= REVIEWS.length) {
          moreBtn.style.display = 'none';
          const note = document.createElement('div');
          note.className = 'reviews__end';
          note.textContent = '— Это все отзывы —';
          moreBtn.parentNode.appendChild(note);
        }
      });
    }
  }

  /* ==========================================================
     9. REVEAL ПРИ СКРОЛЛЕ
     ========================================================== */
  function initReveal() {
    const elements = document.querySelectorAll(
      '.section__head, .bento__card, .feature, .step, .review, .faq__item, .calc, .contacts__inner, .engineer, .breakdowns'
    );
    if (!elements.length) return;
    elements.forEach((el) => el.classList.add('reveal'));
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });
    elements.forEach((el) => observer.observe(el));
  }

  /* ==========================================================
     10. ПАРАЛЛАКС
     ========================================================== */
  function initParallax() {
    const glow = document.querySelector('.hero__glow');
    if (!glow) return;
    if (window.innerWidth < 768) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let ticking = false;
    window.addEventListener('scroll', () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        glow.style.transform = `translateY(${window.scrollY * 0.15}px)`;
        ticking = false;
      });
    }, { passive: true });
  }


  /* ==========================================================
     11. АТРИБУЦИЯ, АНТИФРОД И ЗАЩИЩЁННЫЕ ФОРМЫ
     ========================================================== */
  function metrikaGoal(goal, details) {
    window.KLARWERK_ANALYTICS?.goal(goal, details);
  }

  const legacyStorageKeys = ['kw_last_submission', 'kw_form_attempts', 'kw_session_id', 'kw_attribution', 'kw_ad_visits'];

  function removeLegacyStorage() {
    try {
      for (const key of legacyStorageKeys) localStorage.removeItem(key);
    } catch (_) {
      // Storage is optional, including in browsers that block it.
    }
  }

  function initConversionTracking() {
    document.addEventListener('click', event => {
      const card = event.target.closest('[data-enquiry-brand]');
      if (!card) return;
      const field = document.querySelector('#contacts form textarea[name="message"]');
      if (field && !field.value.trim()) field.value = 'Производитель: ' + card.dataset.enquiryBrand + '. Модель и неисправность: ';
    });
    document.addEventListener('click', event => {
      if (event.target.closest('a[href^="tel:"]')) metrikaGoal('phone_click');
    });
  }

  function normalizePhone(value) {
    const digits = value.replace(/\D/g, '');
    const local = digits.length === 9 ? digits
      : /^375\d{9}$/.test(digits) ? digits.slice(3)
      : /^80\d{9}$/.test(digits) ? digits.slice(2)
      : /^8\d{9}$/.test(digits) ? digits.slice(1)
      : '';
    return local ? '+375' + local : '';
  }

  function initProtectedForms() {
    document.querySelectorAll('form[data-protected-form]').forEach(form => {
      const phone = form.querySelector('input[name="phone"]');
      const status = form.querySelector('.form-status');
      const button = form.querySelector('button[type="submit"]');
      const originalLabel = button?.textContent;
      const isReview = form.classList.contains('review-form');
      let pending = false;

      const setStatus = (message, type = '', fallback = false) => {
        if (!status) return;
        status.className = 'form-status' + (type ? ' form-status--' + type : '');
        status.textContent = message;
        if (fallback) {
          const link = document.createElement('a');
          link.href = 'tel:+375295293644';
          link.textContent = '+375 29 529-36-44';
          status.append(' Позвоните по номеру ', link, '.');
        }
      };

      form.addEventListener('input', event => {
        event.target.removeAttribute('aria-invalid');
        if (event.target === phone) phone.setCustomValidity('');
      });

      form.addEventListener('invalid', event => {
        event.target.setAttribute('aria-invalid', 'true');
        setStatus('Проверьте выделенное поле и повторите отправку.', 'error');
      }, true);

      form.addEventListener('submit', async event => {
        event.preventDefault();
        if (pending) return;
        const cleanPhone = phone ? normalizePhone(phone.value) : '';
        if (phone && !cleanPhone) {
          phone.setCustomValidity('Введите белорусский номер: +375 и девять цифр.');
          phone.reportValidity();
          return;
        }

        const data = new FormData(form);
        if (!form.reportValidity() || !data.has('privacy_consent')) {
          setStatus('Проверьте поля и подтвердите согласие для отправки.', 'error');
          return;
        }
        if (data.get('_gotcha')) {
          setStatus('Проверьте поля или воспользуйтесь звонком.', 'error', true);
          return;
        }
        if (phone) data.set('phone', cleanPhone);
        // Keep only the route and conservative channel labels, without URLs, referrers or click IDs.
        data.set('_page', location.pathname);
        for (const [name, value] of Object.entries(window.KLARWERK_ANALYTICS?.attribution() || {})) {
          data.set(name, value);
        }

        pending = true;
        if (button) {
          button.disabled = true;
          button.classList.add('is-loading');
          button.textContent = 'Отправляем…';
        }
        setStatus('Отправляем обращение…');

        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 12000);
        try {
          const response = await fetch(form.action, {
            method: 'POST',
            body: data,
            credentials: 'omit',
            referrerPolicy: 'no-referrer',
            headers: { Accept: 'application/json' },
            signal: controller.signal,
          });
          if (!response.ok) throw new Error('Form provider rejected the request');

          form.reset();
          for (const field of form.querySelectorAll('[aria-invalid]')) field.removeAttribute('aria-invalid');
          setStatus(isReview
            ? 'Спасибо. Форма отзыва принята для модерации.'
            : 'Спасибо. Обращение отправлено. Инженер уточнит детали по телефону.', 'success');
          metrikaGoal(isReview ? 'review_success' : 'form_success');
        } catch (error) {
          setStatus(error.name === 'AbortError'
            ? 'Приём не подтверждён: сервер долго не отвечал. Данные остались в форме.'
            : 'Отправка не подтверждена. Введённые данные остались в форме.', 'error', true);
          metrikaGoal('form_error');
        } finally {
          clearTimeout(timeout);
          pending = false;
          if (button) {
            button.disabled = false;
            button.classList.remove('is-loading');
            button.textContent = originalLabel;
          }
        }
      });
    });
  }

  /* ==========================================================
     ИНИЦИАЛИЗАЦИЯ
     ========================================================== */
  function initTariffLinks() {
    if (!document.querySelector('.tariff-categories')) return;
    function openTariffFromHash() {
      const section = document.getElementById(location.hash.slice(1));
      if (!section?.matches('details.tariff-category')) return;
      section.open = true;
      requestAnimationFrame(() => section.scrollIntoView({ block: 'start' }));
    }
    openTariffFromHash();
    window.addEventListener('hashchange', openTariffFromHash);
  }

  function init() {
    removeLegacyStorage();
    initConversionTracking();
    initProtectedForms();
    initHeaderScroll();
    initBurger();
    initNavContacts();
    initCounters();
    initSmoothScroll();
    initCalculator();
    initTariffLinks();
    initBreakdowns();
    initReviews();
    initReveal();
    initParallax();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
