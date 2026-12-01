/* Clarverk manufacturer directory: published service routes and model-dependent enquiries. */
(function () {
  'use strict';
  const brands = {
  "miele": {
    "label": "Miele",
    "url": "/miele.html"
  },
  "neff": {
    "label": "Neff",
    "url": "/neff.html"
  },
  "gaggenau": {
    "label": "Gaggenau",
    "url": "/gaggenau.html"
  },
  "smeg": {
    "label": "Smeg",
    "url": "/smeg.html"
  },
  "bosch": {
    "label": "Bosch",
    "url": "/bosch.html"
  },
  "siemens": {
    "label": "Siemens",
    "url": "/siemens.html"
  },
  "vzug": {
    "label": "V-ZUG"
  },
  "asko": {
    "label": "ASKO"
  },
  "jura": {
    "label": "Jura"
  },
  "bora": {
    "label": "BORA"
  },
  "wolf": {
    "label": "Wolf"
  },
  "dyson": {
    "label": "Dyson"
  },
  "laurastar": {
    "label": "Laurastar"
  },
  "philips": {
    "label": "Philips"
  },
  "irobot": {
    "label": "iRobot"
  },
  "aeg": {
    "label": "AEG"
  },
  "kuppersbusch": {
    "label": "Küppersbusch"
  },
  "dedietrich": {
    "label": "De Dietrich"
  },
  "franke": {
    "label": "Franke"
  },
  "bertazzoni": {
    "label": "Bertazzoni"
  },
  "delonghi": {
    "label": "De’Longhi"
  },
  "saeco": {
    "label": "Saeco"
  },
  "krups": {
    "label": "Krups"
  },
  "melitta": {
    "label": "Melitta"
  },
  "nivona": {
    "label": "Nivona"
  },
  "gaggia": {
    "label": "Gaggia"
  },
  "polaris": {
    "label": "Polaris"
  },
  "electrolux": {
    "label": "Electrolux"
  },
  "gorenje": {
    "label": "Gorenje"
  },
  "samsung": {
    "label": "Samsung"
  },
  "lg": {
    "label": "LG"
  },
  "whirlpool": {
    "label": "Whirlpool"
  },
  "haier": {
    "label": "Haier"
  },
  "beko": {
    "label": "Beko"
  },
  "hotpoint": {
    "label": "Hotpoint-Ariston"
  },
  "hansa": {
    "label": "Hansa"
  },
  "indesit": {
    "label": "Indesit"
  },
  "candy": {
    "label": "Candy"
  },
  "hoover": {
    "label": "Hoover"
  },
  "roborock": {
    "label": "Roborock"
  },
  "dreame": {
    "label": "Dreame"
  },
  "xiaomi": {
    "label": "Xiaomi"
  },
  "tefal": {
    "label": "Tefal"
  },
  "rowenta": {
    "label": "Rowenta"
  },
  "karcher": {
    "label": "Kärcher"
  },
  "thomas": {
    "label": "Thomas"
  },
  "eufy": {
    "label": "eufy"
  },
  "ecovacs": {
    "label": "Ecovacs"
  },
  "kuppersberg": {
    "label": "Kuppersberg"
  },
  "korting": {
    "label": "Korting"
  },
  "fulgor": {
    "label": "Fulgor Milano"
  },
  "kaiser": {
    "label": "Kaiser"
  },
  "panasonic": {
    "label": "Panasonic"
  },
  "sharp": {
    "label": "Sharp"
  },
  "elica": {
    "label": "Elica"
  },
  "faber": {
    "label": "Faber"
  },
  "braun": {
    "label": "Braun"
  }
};
  const coverage = {
  "coffee": {
    "label": "Кофемашины",
    "url": "/coffee-machines.html",
    "services": {
      "miele": "/miele-coffee-machines.html",
      "neff": "/neff-coffee-machines.html",
      "jura": "/jura-coffee-machines.html",
      "smeg": "/smeg-coffee-machines.html",
      "gaggenau": "/gaggenau-coffee-machines.html",
      "delonghi": null,
      "philips": null,
      "saeco": null,
      "krups": null,
      "melitta": null,
      "nivona": null,
      "bosch": null,
      "siemens": null,
      "gaggia": null,
      "polaris": null
    }
  },
  "dish": {
    "label": "Посудомоечные машины",
    "url": "/dishwashers.html",
    "services": {
      "miele": "/miele-dishwashers.html",
      "neff": "/neff-dishwashers.html",
      "bosch": "/bosch-dishwashers.html",
      "siemens": "/siemens-dishwashers.html",
      "gaggenau": "/gaggenau-dishwashers.html",
      "smeg": "/smeg-dishwashers.html",
      "asko": "/asko-dishwashers.html",
      "vzug": "/v-zug-dishwashers.html",
      "aeg": null,
      "electrolux": null,
      "gorenje": null,
      "whirlpool": null,
      "haier": null,
      "beko": null,
      "hotpoint": null,
      "hansa": null,
      "kuppersberg": null,
      "korting": null
    }
  },
  "wash": {
    "label": "Стиральные машины",
    "url": "/washing-machines.html",
    "services": {
      "miele": "/miele-washing-machines.html",
      "neff": null,
      "bosch": null,
      "siemens": null,
      "smeg": null,
      "asko": null,
      "vzug": null,
      "aeg": null,
      "electrolux": null,
      "gorenje": null,
      "samsung": null,
      "lg": null,
      "whirlpool": null,
      "haier": null,
      "beko": null,
      "hotpoint": null,
      "hansa": null,
      "indesit": null,
      "candy": null,
      "hoover": null
    }
  },
  "dryer": {
    "label": "Сушильные машины",
    "url": "/dryers.html",
    "services": {
      "miele": "/miele-dryers.html",
      "bosch": null,
      "siemens": null,
      "asko": null,
      "vzug": null,
      "aeg": null,
      "electrolux": null,
      "samsung": null,
      "lg": null,
      "whirlpool": null,
      "gorenje": null,
      "haier": null,
      "beko": null,
      "hotpoint": null,
      "candy": null,
      "hoover": null,
      "indesit": null
    }
  },
  "oven": {
    "label": "Духовые шкафы",
    "url": "/ovens.html",
    "services": {
      "miele": "/miele-ovens.html",
      "neff": "/neff-ovens.html",
      "gaggenau": "/gaggenau-ovens.html",
      "bosch": "/bosch-ovens.html",
      "siemens": "/siemens-ovens.html",
      "smeg": "/smeg-ovens.html",
      "vzug": "/v-zug-ovens.html",
      "wolf": "/wolf-ovens.html",
      "bertazzoni": null,
      "kuppersbusch": null,
      "dedietrich": null,
      "fulgor": null,
      "gorenje": null,
      "aeg": null,
      "electrolux": null,
      "hansa": null,
      "whirlpool": null,
      "kuppersberg": null,
      "korting": null,
      "kaiser": null,
      "beko": null,
      "hotpoint": null
    }
  },
  "induction": {
    "label": "Индукционные панели",
    "url": "/induction.html",
    "services": {
      "miele": "/miele-induction-hobs.html",
      "neff": "/neff-induction-hobs.html",
      "bosch": "/bosch-induction-hobs.html",
      "gaggenau": "/gaggenau-induction-hobs.html",
      "smeg": "/smeg-induction-hobs.html",
      "vzug": "/v-zug-induction-hobs.html",
      "wolf": "/wolf-induction-hobs.html",
      "bora": "/bora-induction-hobs.html",
      "siemens": null,
      "kuppersbusch": null,
      "dedietrich": null,
      "bertazzoni": null,
      "fulgor": null,
      "gorenje": null,
      "aeg": null,
      "electrolux": null,
      "hansa": null,
      "beko": null,
      "kuppersberg": null,
      "korting": null,
      "kaiser": null,
      "whirlpool": null
    }
  },
  "vacuum": {
    "label": "Пылесосы",
    "url": "/vacuum-cleaners.html",
    "services": {
      "miele": "/miele-vacuum-cleaners.html",
      "bosch": "/bosch-vacuum-cleaners.html",
      "dyson": "/dyson-vacuum-cleaners.html",
      "irobot": null,
      "samsung": null,
      "lg": null,
      "philips": null,
      "roborock": null,
      "dreame": null,
      "xiaomi": null,
      "tefal": null,
      "rowenta": null,
      "karcher": null,
      "thomas": null,
      "electrolux": null,
      "hoover": null,
      "eufy": null,
      "ecovacs": null,
      "polaris": null
    }
  },
  "ironing": {
    "label": "Гладильные системы",
    "url": "/ironing-stations.html",
    "services": {
      "miele": null,
      "laurastar": null,
      "philips": null,
      "tefal": null,
      "rowenta": null,
      "braun": null
    }
  },
  "microwave": {
    "label": "Микроволновые печи",
    "url": "/microwaves.html",
    "services": {
      "miele": null,
      "neff": null,
      "bosch": null,
      "siemens": null,
      "smeg": null,
      "samsung": null,
      "lg": null,
      "whirlpool": null,
      "panasonic": null,
      "gorenje": null,
      "sharp": null,
      "beko": null,
      "hotpoint": null,
      "haier": null
    }
  },
  "hood": {
    "label": "Вытяжки",
    "url": "/hoods.html",
    "services": {
      "miele": null,
      "neff": null,
      "gaggenau": null,
      "bosch": null,
      "siemens": null,
      "bora": null,
      "franke": null,
      "elica": null,
      "faber": null,
      "kuppersberg": null,
      "korting": null,
      "kaiser": null,
      "hansa": null,
      "beko": null,
      "electrolux": null,
      "gorenje": null,
      "whirlpool": null,
      "hotpoint": null
    }
  },
  "board": {
    "label": "Электронные модули",
    "url": "/appliance-control-board-repair.html",
    "services": {
      "miele": null,
      "neff": null,
      "jura": null,
      "smeg": null,
      "gaggenau": null,
      "delonghi": null,
      "philips": null,
      "saeco": null,
      "krups": null,
      "melitta": null,
      "nivona": null,
      "bosch": null,
      "siemens": null,
      "gaggia": null,
      "polaris": null,
      "asko": null,
      "vzug": null,
      "aeg": null,
      "electrolux": null,
      "gorenje": null,
      "whirlpool": null,
      "haier": null,
      "beko": null,
      "hotpoint": null,
      "hansa": null,
      "kuppersberg": null,
      "korting": null,
      "samsung": null,
      "lg": null,
      "indesit": null,
      "candy": null,
      "hoover": null,
      "wolf": null,
      "bertazzoni": null,
      "kuppersbusch": null,
      "dedietrich": null,
      "fulgor": null,
      "kaiser": null,
      "bora": null,
      "dyson": null,
      "irobot": null,
      "roborock": null,
      "dreame": null,
      "xiaomi": null,
      "tefal": null,
      "rowenta": null,
      "karcher": null,
      "thomas": null,
      "eufy": null,
      "ecovacs": null,
      "laurastar": null,
      "braun": null,
      "panasonic": null,
      "sharp": null,
      "franke": null,
      "elica": null,
      "faber": null
    }
  }
};
  const enquiry = {
  "coffee": [
    "delonghi",
    "philips",
    "saeco",
    "krups",
    "melitta",
    "nivona",
    "bosch",
    "siemens",
    "gaggia",
    "polaris"
  ],
  "dish": [
    "aeg",
    "electrolux",
    "gorenje",
    "whirlpool",
    "haier",
    "beko",
    "hotpoint",
    "hansa",
    "kuppersberg",
    "korting"
  ],
  "wash": [
    "electrolux",
    "gorenje",
    "samsung",
    "lg",
    "whirlpool",
    "haier",
    "beko",
    "hotpoint",
    "hansa",
    "indesit",
    "candy",
    "hoover"
  ],
  "dryer": [
    "electrolux",
    "samsung",
    "lg",
    "whirlpool",
    "gorenje",
    "haier",
    "beko",
    "hotpoint",
    "candy",
    "hoover",
    "indesit"
  ],
  "oven": [
    "kuppersbusch",
    "dedietrich",
    "fulgor",
    "gorenje",
    "aeg",
    "electrolux",
    "hansa",
    "whirlpool",
    "kuppersberg",
    "korting",
    "kaiser",
    "beko",
    "hotpoint"
  ],
  "induction": [
    "bertazzoni",
    "fulgor",
    "gorenje",
    "aeg",
    "electrolux",
    "hansa",
    "beko",
    "kuppersberg",
    "korting",
    "kaiser",
    "whirlpool"
  ],
  "vacuum": [
    "samsung",
    "lg",
    "philips",
    "roborock",
    "dreame",
    "xiaomi",
    "tefal",
    "rowenta",
    "karcher",
    "thomas",
    "electrolux",
    "hoover",
    "eufy",
    "ecovacs",
    "polaris"
  ],
  "ironing": [
    "tefal",
    "rowenta",
    "braun"
  ],
  "microwave": [
    "samsung",
    "lg",
    "whirlpool",
    "panasonic",
    "gorenje",
    "sharp",
    "beko",
    "hotpoint",
    "haier"
  ],
  "hood": [
    "elica",
    "faber",
    "kuppersberg",
    "korting",
    "kaiser",
    "hansa",
    "beko",
    "electrolux",
    "gorenje",
    "whirlpool",
    "hotpoint"
  ],
  "board": [
    "neff",
    "jura",
    "smeg",
    "gaggenau",
    "delonghi",
    "philips",
    "saeco",
    "krups",
    "melitta",
    "nivona",
    "bosch",
    "siemens",
    "gaggia",
    "polaris",
    "asko",
    "vzug",
    "aeg",
    "electrolux",
    "gorenje",
    "whirlpool",
    "haier",
    "beko",
    "hotpoint",
    "hansa",
    "kuppersberg",
    "korting",
    "samsung",
    "lg",
    "indesit",
    "candy",
    "hoover",
    "wolf",
    "bertazzoni",
    "kuppersbusch",
    "dedietrich",
    "fulgor",
    "kaiser",
    "bora",
    "dyson",
    "irobot",
    "roborock",
    "dreame",
    "xiaomi",
    "tefal",
    "rowenta",
    "karcher",
    "thomas",
    "eufy",
    "ecovacs",
    "laurastar",
    "braun",
    "panasonic",
    "sharp",
    "franke",
    "elica",
    "faber"
  ]
};
  const pending = {};
  const categories = Object.fromEntries(Object.entries(coverage).map(([id, category]) => [id, {...category, brands: Object.keys(category.services)}]));
  function getService(categoryId, brandId) {
    const category = Object.hasOwn(categories, categoryId) ? categories[categoryId] : undefined;
    if (!category || !Object.hasOwn(category.services, brandId)) return { status: 'ask', category };
    return { status: 'listed', modelCheck: enquiry[categoryId].includes(brandId), brand: brands[brandId], category, url: category.services[brandId] || category.url };
  }
  window.KLARWERK_SERVICE_MATRIX = { categories, brands, pending, enquiry, getService };
})();
