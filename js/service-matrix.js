/* Published Clarverk service pairings. A brand mention elsewhere on the site does not add a pairing. */
(function () {
  'use strict';

  const brands = {
    miele: { label: 'Miele', url: '/miele.html' }, neff: { label: 'Neff', url: '/neff.html' },
    gaggenau: { label: 'Gaggenau', url: '/gaggenau.html' }, smeg: { label: 'Smeg', url: '/smeg.html' },
    bosch: { label: 'Bosch', url: '/bosch.html' }, siemens: { label: 'Siemens', url: '/siemens.html' },
    vzug: { label: 'V-ZUG' }, asko: { label: 'ASKO' }, jura: { label: 'Jura' },
    bora: { label: 'BORA' }, wolf: { label: 'Wolf' }, dyson: { label: 'Dyson' },
    laurastar: { label: 'Laurastar' }, philips: { label: 'Philips' }, irobot: { label: 'iRobot' },
    aeg: { label: 'AEG' }, kuppersbusch: { label: 'Küppersbusch' }, dedietrich: { label: 'De Dietrich' },
    franke: { label: 'Franke' }, bertazzoni: { label: 'Bertazzoni' }
  };

  // A pair-specific path exists only when that service page is published. The category URL
  // is the fallback for brands described on the category page itself.
  const coverage = {
    coffee: {
      label: 'Кофемашины', url: '/coffee-machines.html', services: {
        miele: '/miele-coffee-machines.html', neff: '/neff-coffee-machines.html', jura: '/jura-coffee-machines.html',
        smeg: '/smeg-coffee-machines.html', gaggenau: '/gaggenau-coffee-machines.html'
      }
    },
    dish: {
      label: 'Посудомоечные машины', url: '/dishwashers.html', services: {
        miele: '/miele-dishwashers.html', neff: '/neff-dishwashers.html', bosch: '/bosch-dishwashers.html',
        siemens: '/siemens-dishwashers.html', gaggenau: '/gaggenau-dishwashers.html', smeg: '/smeg-dishwashers.html',
        asko: '/asko-dishwashers.html', vzug: '/v-zug-dishwashers.html'
      }
    },
    wash: {
      label: 'Стиральные машины', url: '/washing-machines.html', services: {
        miele: '/miele-washing-machines.html', neff: null, bosch: null, siemens: null, smeg: null, asko: null, vzug: null, aeg: null
      }
    },
    dryer: {
      label: 'Сушильные машины', url: '/dryers.html', services: {
        miele: '/miele-dryers.html', bosch: null, siemens: null, asko: null, vzug: null, aeg: null
      }
    },
    oven: {
      label: 'Духовые шкафы', url: '/ovens.html', services: {
        miele: '/miele-ovens.html', neff: '/neff-ovens.html', gaggenau: '/gaggenau-ovens.html',
        bosch: '/bosch-ovens.html', siemens: '/siemens-ovens.html', smeg: '/smeg-ovens.html',
        vzug: '/v-zug-ovens.html', wolf: '/wolf-ovens.html', bertazzoni: null
      }
    },
    induction: {
      label: 'Индукционные панели', url: '/induction.html', services: {
        miele: '/miele-induction-hobs.html', neff: '/neff-induction-hobs.html', bosch: '/bosch-induction-hobs.html',
        gaggenau: '/gaggenau-induction-hobs.html', smeg: '/smeg-induction-hobs.html',
        vzug: '/v-zug-induction-hobs.html', wolf: '/wolf-induction-hobs.html', bora: '/bora-induction-hobs.html',
        siemens: null, kuppersbusch: null, dedietrich: null
      }
    },
    vacuum: {
      label: 'Пылесосы', url: '/vacuum-cleaners.html', services: {
        // Existing vacuum-cleaners.html FAQ explicitly lists iRobot Roomba as a serviced line.
        miele: '/miele-vacuum-cleaners.html', bosch: '/bosch-vacuum-cleaners.html', dyson: '/dyson-vacuum-cleaners.html', irobot: null
      }
    },
    ironing: {
      label: 'Гладильные системы', url: '/ironing-stations.html', services: { miele: null, laurastar: null, philips: null }
    },
    microwave: {
      label: 'Микроволновые печи', url: '/microwaves.html', services: { miele: null, neff: null, bosch: null, siemens: null, smeg: null }
    },
    hood: {
      label: 'Вытяжки', url: '/hoods.html', services: { miele: null, neff: null, gaggenau: null, bosch: null, siemens: null, bora: null, franke: null }
    },
    board: {
      label: 'Электронные модули', url: '/appliance-control-board-repair.html', services: { miele: null }
    }
  };

  // These are prospective coverage decisions, not automatically available repair services.
  const pending = {
    coffee: {
      delonghi: 'De’Longhi', philips: 'Philips', saeco: 'Saeco', krups: 'Krups', melitta: 'Melitta', nivona: 'Nivona', bosch: 'Bosch', siemens: 'Siemens', gaggia: 'Gaggia'
    },
    dish: { aeg: 'AEG', electrolux: 'Electrolux', gorenje: 'Gorenje', whirlpool: 'Whirlpool', haier: 'Haier', beko: 'Beko', hotpoint: 'Hotpoint-Ariston', hansa: 'Hansa', kuppersberg: 'Kuppersberg', korting: 'Korting' },
    wash: { electrolux: 'Electrolux', gorenje: 'Gorenje', samsung: 'Samsung', lg: 'LG', whirlpool: 'Whirlpool', haier: 'Haier', beko: 'Beko', hotpoint: 'Hotpoint-Ariston', hansa: 'Hansa', indesit: 'Indesit', candy: 'Candy', hoover: 'Hoover' },
    dryer: { electrolux: 'Electrolux', samsung: 'Samsung', lg: 'LG', whirlpool: 'Whirlpool', gorenje: 'Gorenje', haier: 'Haier', beko: 'Beko', hotpoint: 'Hotpoint-Ariston', candy: 'Candy', hoover: 'Hoover', indesit: 'Indesit' },
    oven: { kuppersbusch: 'Küppersbusch', dedietrich: 'De Dietrich', fulgor: 'Fulgor Milano', gorenje: 'Gorenje', aeg: 'AEG', electrolux: 'Electrolux', hansa: 'Hansa', whirlpool: 'Whirlpool', kuppersberg: 'Kuppersberg', korting: 'Korting', kaiser: 'Kaiser', beko: 'Beko', hotpoint: 'Hotpoint-Ariston' },
    induction: { bertazzoni: 'Bertazzoni', fulgor: 'Fulgor Milano', gorenje: 'Gorenje', aeg: 'AEG', electrolux: 'Electrolux', hansa: 'Hansa', beko: 'Beko', kuppersberg: 'Kuppersberg', korting: 'Korting', kaiser: 'Kaiser', whirlpool: 'Whirlpool' },
    vacuum: { samsung: 'Samsung', lg: 'LG', philips: 'Philips', roborock: 'Roborock', dreame: 'Dreame', xiaomi: 'Xiaomi', tefal: 'Tefal', rowenta: 'Rowenta', karcher: 'Kärcher', thomas: 'Thomas', electrolux: 'Electrolux', hoover: 'Hoover', eufy: 'eufy', ecovacs: 'Ecovacs' },
    microwave: { samsung: 'Samsung', lg: 'LG', whirlpool: 'Whirlpool', panasonic: 'Panasonic', gorenje: 'Gorenje', sharp: 'Sharp', beko: 'Beko', hotpoint: 'Hotpoint-Ariston', haier: 'Haier' },
    hood: { elica: 'Elica', faber: 'Faber', kuppersberg: 'Kuppersberg', korting: 'Korting', kaiser: 'Kaiser', hansa: 'Hansa', beko: 'Beko', electrolux: 'Electrolux', gorenje: 'Gorenje', whirlpool: 'Whirlpool', hotpoint: 'Hotpoint-Ariston' },
    ironing: { tefal: 'Tefal', rowenta: 'Rowenta', braun: 'Braun' }
  };

  const categories = Object.fromEntries(Object.entries(coverage).map(([id, category]) => [id, {
    ...category, brands: Object.keys(category.services)
  }]));

  function getService(categoryId, brandId) {
    const category = Object.hasOwn(categories, categoryId) ? categories[categoryId] : undefined;
    if (!category) return { status: 'ask' };
    if (Object.hasOwn(category.services, brandId)) {
      return { status: 'listed', brand: brands[brandId], category, url: category.services[brandId] || category.url };
    }
    const candidates = Object.hasOwn(pending, categoryId) ? pending[categoryId] : {};
    if (Object.hasOwn(candidates, brandId)) {
      return { status: 'pending', brand: { label: candidates[brandId] }, category };
    }
    return { status: 'ask', category };
  }

  window.KLARWERK_SERVICE_MATRIX = { categories, brands, pending, getService };
})();
