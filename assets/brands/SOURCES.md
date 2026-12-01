# Фирменные знаки производителей

- Bosch, Gaggenau, Miele, Neff, Siemens — существующие в Clarverk до доработки. Исходный набор в коммите `b65ad42`.
- Jura, Dyson, Philips, V-ZUG и iRobot — [Home Assistant Brands, закреплённая версия](https://github.com/home-assistant/brands/tree/2c4ef0122aa01609b6eb77953ca580cda1dd087b). Пути: `custom_integrations/jura/logo@2x.png`, `custom_integrations/dyson_local/logo@2x.png`, `core_brands/philips/logo@2x.png`, `custom_integrations/vzug/icon@2x.png`, `core_integrations/roomba/logo@2x.png`. Лишние поля удалены, пропорции и цвета сохранены, преобразовано в WebP без потерь. [Уведомление о товарных знаках](https://github.com/home-assistant/brands/blob/2c4ef0122aa01609b6eb77953ca580cda1dd087b/README.md#L238-L246).
- Smeg — ранее используемый векторный знак производителя из [доступного репозитория активов](https://github.com/bdjsjss7-sys/kodera/blob/f389923/public/brands/oven-smeg.svg). Файл сохранён без преобразований.

Знаки идентифицируют оборудование. Права на товарные знаки принадлежат правообладателям.
- AEG — [Home Assistant Brands, закреплённая версия](https://github.com/home-assistant/brands/tree/2c4ef0122aa01609b6eb77953ca580cda1dd087b), путь `core_integrations/aeg/logo@2x.png`. Сохранены цвета и пропорции, удалены прозрачные поля, WebP без потерь.

## Expanded logo assets
- SVG: De’Longhi, Saeco, Krups, Melitta, Nivona, Gaggia, Polaris, Electrolux — reused from `bdjsjss7-sys/kodera`, `public/brands/`.
- PNG: LG, Samsung, Xiaomi, Panasonic, eufy (`core_brands`); Ecovacs, Roborock, Whirlpool (`core_integrations`); Candy, Haier, Dreame Vacuum (`custom_integrations`) — Home Assistant Brands, commit `2c4ef0122aa01609b6eb77953ca580cda1dd087b`, `logo@2x.png`. Third-party assets; official provenance and visual appearance not independently verified for each.

The eight monochrome SVGs reused from Codera use a dark foreground variant (#202124 instead of #f5f5f5/white) on the light logo stage; vector paths unchanged. Color marks left unchanged.
