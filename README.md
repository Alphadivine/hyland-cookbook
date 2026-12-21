# Hyland Cookbook

A Schedule I companion for you and your crew: a mix calculator, tested best mixes, a full reference and a game guide, with shared crew mixes and tips.

**Live:** https://alphadivine.github.io/hyland-cookbook/

## Features

- **Mix Lab**: pick a product (OG Kush, Sour Diesel, Green Crack, Granddaddy Purple, Meth, Shrooms, Cocaine), then tap ingredients in mixing order. You see effects, sell price, cost per unit and profit live, plus a step-by-step breakdown of every conversion.
- **Price preview**: every ingredient tile shows how much it would change the sell price before you add it.
- **Find a recipe**: pick up to 4 effects (a customer's favorites) and get the cheapest recipes that make them.
- **Max profit**: finds the most valuable mix for a product within a step limit.
- **My rank**: set your rank to dim locked ingredients and products, and keep the tools to what you can buy.
- **Best Mixes**: 35 tested recipes from first mix to endgame, filterable by product, stage and what you can make.
- **Crew**: join with a shared crew code, share mixes, post tips, vote, and delete your own posts.
- **Share links**: any mix can be shared as a link that opens it in the Mix Lab.
- **Reference**: all 34 effects (value, how to get each one), all 16 ingredients with their conversions, all 7 products.
- **Guide**: ranks, regions and dealers, how to make each product, suppliers, properties, employees. Searchable.
- Real in-game item art for every ingredient and product (falls back to emoji if an image is missing).
- Installable on phone and PC, works offline (crew sync needs a connection).

## How the math works

Sell price = base price × (1 + sum of effect multipliers). Base prices: weed $35, Shrooms $65, Meth $70, Cocaine $150.
Each ingredient first converts effects already in the mix (checked against the mix before that ingredient), then adds its own effect if there are fewer than 8. The engine reproduces published community recipes exactly.

## Files

| File | What it is |
| --- | --- |
| `index.html` | App shell |
| `styles.css` | In-game phone/laptop look |
| `config.js` | Live sync Worker address (already filled in) |
| `data.js` | Effects, ingredients, products, ranks |
| `engine.js` | Mixing engine, recipe finder, optimizer, share codes |
| `mixes.js` | Best Mixes library (ingredient order only; numbers are computed) |
| `guide.js` | Guide content |
| `app.js` | UI, crew sync, routing |
| `sw.js` | Offline cache |
| `img/` | Item icons exported from the game (128 px PNGs named by item id) |

Game data matches Schedule I v0.4.6. Fan-made, not affiliated with TVGS. Item art © TVGS.

_Last updated: December 21, 2026 (v1.1.0)_
