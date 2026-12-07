/* Optional Yandex.Metrika. The local script never loads the provider before opt-in. */
(() => {
  'use strict';

  const counterId = 113586542;
  const preferenceKey = 'kw_analytics_preference';
  const channelKey = 'kw_analytics_channel';
  const preferenceLifetime = 180 * 24 * 60 * 60 * 1000;
  const channelLifetime = 30 * 60 * 1000;
  const allowedSources = new Set(['yandex', 'google', 'bing', 'duckduckgo', 'vk', 'instagram', 'facebook', 'telegram', 'youtube']);
  const allowedMedia = new Set(['cpc', 'ppc', 'paid', 'paid_social', 'organic', 'social', 'referral', 'email', 'display']);
  const allowedGoals = new Set([
    'phone_click', 'calculator_start', 'calculator_selection', 'calculator_result',
    'calculator_handoff', 'form_success', 'form_error', 'review_success',
  ]);

  function read(storage, key, lifetime) {
    try {
      const bucket = window[storage];
      const data = JSON.parse(bucket.getItem(key));
      const age = Date.now() - data?.timestamp;
      if (data && Number.isFinite(age) && age >= 0 && age < lifetime) return data.value;
      bucket.removeItem(key);
    } catch (_) {
      // Analytics cannot block forms or navigation when storage is unavailable.
    }
    return null;
  }

  function store(storage, key, value) {
    try {
      const bucket = window[storage];
      if (value === null) bucket.removeItem(key);
      else bucket.setItem(key, JSON.stringify({ value, timestamp: Date.now() }));
    } catch (_) {
      // The visitor's choice remains in effect for the current page.
    }
  }

  let consent = read('localStorage', preferenceKey, preferenceLifetime);
  let providerScript;
  let initialized = false;
  let channel = null;
  let onPreferenceChange = () => {};

  function updateChannel() {
    const query = new URLSearchParams(location.search);
    const source = query.get('utm_source')?.trim().toLowerCase();
    const medium = query.get('utm_medium')?.trim().toLowerCase();
    const current = {};
    if (allowedSources.has(source)) current.utm_source = source;
    if (allowedMedia.has(medium)) current.utm_medium = medium;
    if (Object.keys(current).length) store('sessionStorage', channelKey, current);
    const previous = read('sessionStorage', channelKey, channelLifetime);
    channel = {
      ...(allowedSources.has(previous?.utm_source) ? { utm_source: previous.utm_source } : {}),
      ...(allowedMedia.has(previous?.utm_medium) ? { utm_medium: previous.utm_medium } : {}),
      ...current,
    };
  }

  function start() {
    if (initialized || consent !== 'allow') return;
    updateChannel();
    initialized = true;
    if (typeof window.ym !== 'function') {
      window.ym = (...args) => { (window.ym.a ||= []).push(args); };
      window.ym.l = Date.now();
    }
    if (!providerScript) {
      providerScript = document.createElement('script');
      providerScript.src = 'https://mc.yandex.ru/metrika/tag.js?id=' + counterId;
      providerScript.async = true;
      providerScript.referrerPolicy = 'no-referrer';
      document.head.append(providerScript);
    }
    window.ym(counterId, 'init', {
      webvisor: false,
      clickmap: false,
      trackLinks: false,
      url: location.origin + location.pathname,
      referrer: '',
      params: channel,
    });
  }

  function updatePreference(value) {
    consent = value;
    if (consent === 'allow') {
      start();
    } else {
      channel = null;
      store('sessionStorage', channelKey, null);
      if (initialized) window.ym?.(counterId, 'destruct');
      initialized = false;
    }
    onPreferenceChange();
  }

  window.KLARWERK_ANALYTICS = {
    attribution: () => consent === 'allow' ? { ...channel } : {},
    goal(goal, details) {
      if (!initialized || consent !== 'allow' || !allowedGoals.has(goal)) return;
      const params = { page: location.pathname };
      if (goal === 'calculator_selection' && ['category', 'brand', 'symptom'].includes(details?.step)) {
        params.step = details.step;
      }
      window.ym(counterId, 'reachGoal', goal, params);
    },
  };

  function initPreferences() {
    const trigger = document.querySelector('[data-analytics-preferences]');
    if (!trigger || !window.HTMLDialogElement) return;
    const dialog = document.createElement('dialog');
    dialog.className = 'analytics-dialog';
    dialog.setAttribute('aria-labelledby', 'analytics-dialog-title');
    dialog.setAttribute('aria-describedby', 'analytics-dialog-description');
    dialog.innerHTML = `
      <div class="analytics-dialog__head">
        <h2 id="analytics-dialog-title">Статистика посещений</h2>
        <button type="button" class="analytics-dialog__close" aria-label="Закрыть настройки" autofocus>×</button>
      </div>
      <p id="analytics-dialog-description">С вашего разрешения Яндекс Метрика помогает нам понять, какие страницы полезны посетителям и удобно ли пользоваться сайтом. От выбора не зависит доступ к услугам.</p>
      <p class="analytics-dialog__status" role="status"></p>
      <div class="analytics-dialog__actions">
        <button type="button" data-choice="allow">Разрешить аналитику</button>
        <button type="button" data-choice="deny">Отказаться</button>
      </div>
      <a class="analytics-dialog__policy" href="/privacy.html">Политика конфиденциальности</a>`;
    document.body.append(dialog);

    const close = dialog.querySelector('.analytics-dialog__close');
    const status = dialog.querySelector('.analytics-dialog__status');
    trigger.hidden = false;
    trigger.setAttribute('aria-haspopup', 'dialog');
    trigger.addEventListener('click', () => dialog.showModal());
    close.addEventListener('click', () => dialog.close());
    dialog.addEventListener('close', () => trigger.focus({ preventScroll: true }));
    onPreferenceChange = () => {
      status.textContent = consent === 'allow' ? 'Ваш выбор: аналитика разрешена.'
        : consent === 'deny' ? 'Ваш выбор: аналитика выключена.' : 'Аналитика выключена, пока вы не сделаете выбор.';
    };
    for (const button of dialog.querySelectorAll('[data-choice]')) {
      button.addEventListener('click', () => {
        const value = button.dataset.choice;
        store('localStorage', preferenceKey, value);
        updatePreference(value);
        dialog.close();
      });
    }
    onPreferenceChange();
    if (consent !== 'allow' && consent !== 'deny') {
      const notice = document.createElement('aside');
      notice.className = 'analytics-notice';
      notice.setAttribute('aria-label', 'Настройки аналитики');
      notice.innerHTML = '<p>Разрешить аналитику посещений? Это помогает улучшать сайт. Выбор не влияет на доступ к услугам.</p><div class="analytics-notice__actions"><button type="button" data-choice="allow">Разрешить</button><button type="button" data-choice="deny">Отказаться</button><a href="/privacy.html">Подробнее</a></div>';
      document.body.append(notice);
      const refresh = onPreferenceChange;
      onPreferenceChange = () => { refresh(); if (consent === 'allow' || consent === 'deny') notice.remove(); };
      notice.querySelectorAll('button').forEach(button => button.addEventListener('click', () => {
        const value = button.dataset.choice;
        store('localStorage', preferenceKey, value);
        updatePreference(value);
      }));
    }
  }

  window.addEventListener('storage', (event) => {
    if (event.key === preferenceKey) updatePreference(read('localStorage', preferenceKey, preferenceLifetime));
  });

  if (consent === 'allow') start();
  else store('sessionStorage', channelKey, null);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initPreferences, { once: true });
  else initPreferences();
})();
