# Changelog

## 2026-12 — v1.1.0 game item art

- Added the real in-game icons for all 16 ingredients and 7 products (in `img/`), used in the Mix Lab, recipes, cards, Reference and filters.
- Any missing image falls back to the old emoji, so nothing breaks.
- Ingredient grid is four across on desktop so names and ranks fit with the bigger icons.
- Offline cache now includes the icons. Help screen credits the art to TVGS.

## 2026-12 — v1.0.0 first release

- Mix Lab with live effects, sell price, cost, profit and step-by-step conversions for all 7 products.
- Price preview on every ingredient tile.
- Find a recipe (cheapest way to get chosen effects) and Max profit optimizer.
- My rank setting that dims locked items and limits the tools to unlocked ingredients.
- Best Mixes library: 35 recipes, checked against published community recipes.
- Crew sync through the hyland-cookbook-sync Cloudflare Worker: shared mixes, tips, votes, delete-your-own.
- Share links for any mix.
- Reference (effects, ingredients, products) and searchable Guide.
- In-game phone style, mobile price bar, installable PWA with offline cache.
