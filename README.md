# Hyland Cookbook

A Schedule I companion for you and your crew: a mix calculator, tested best mixes, a full reference and a game guide, with shared crew mixes and tips.

**Live:** https://alphadivine.github.io/hyland-cookbook/

## Features

- **Mix Lab**: pick a product (OG Kush, Sour Diesel, Green Crack, Granddaddy Purple, Meth, Shrooms, Cocaine), then tap ingredients in mixing order. You see effects, sell price, cost per unit and profit live, plus a step-by-step breakdown of every conversion.
- **Price preview**: every ingredient tile shows how much it would change the sell price before you add it.
- **Find a recipe**: pick up to 4 effects (a customer's favorites) and get the cheapest recipes that make them.
- **Max profit**: finds the most valuable mix for a product within a step limit.
- **Reorder steps**: drag or use ▲▼ in the Mix Lab's step list to change the mixing order.
- **Cook this**: a shopping list for any recipe (mix ingredients plus base supplies, grouped by shop) with cost and profit, which you tick off as you buy.
- **Compare**: up to 3 recipes side by side (price, cost, profit, mixes, effects).
- **Special customers**: what the Hippies, Party Bus, Businessmen and Bikers pay for your mix, and the best mix for each group.
- **Addiction & quality**: an addictiveness bar for every mix, and a quality picker that changes what special customers pay.
- **Vehicles**: every car and skateboard with prices, trunk space and an "I own this" tick.
- **Patch notice**: a banner when Schedule I releases an update newer than the app's game data.
- **My rank**: set your rank to dim locked ingredients and products, and keep the tools to what you can buy.
- **Best Mixes**: 35 tested recipes from first mix to endgame, filterable by product, stage and what you can make.
- **Crew**: join with the shared crew code and your own passcode, share mixes, post tips, vote, and edit or delete your own posts.
- **My Recipes**: save named mixes with notes, rename them, or open them in the Lab and save new steps.
- **Any device**: sign in with your name and passcode on your phone or PC and your recipes, rank, votes and posts come with you.
- **Share links**: any mix can be shared as a link that opens it in the Mix Lab.
- **Production**: how to make each drug, a production calculator (plants/batches/workers/profit), a floor-plan layout for every property and drug that you can edit, save to your devices and share with the crew, and a startup cost for each layout (property, equipment, hiring, wages, supplies, payback, shopping list) plus a quick planner without a floor plan.
- **Customers**: all 66 customers with their favorite effects, standards, drug likes, spending and contacts; track who's yours, find the best mix for any customer, and see who likes your current mix.
- **Dealers**: a heat map of which drug sells best in each region, and a planner that picks the 10 best customers for each dealer and drug.
- **Photos**: every property, business and car has a photo (from the Schedule 1 Wiki, CC BY-SA, credited on each photo).
- **Real Estate**: every property and business (price, employees, loading bays, laundering), a laundering calculator, and a synced "I own this" checklist.
- **Reference**: all 34 effects (value, how to get each one), all 16 ingredients with their conversions, all 7 products.
- **Guide**: "Your next steps" based on your rank and what you own, a drawn map of Hyland Point with filterable pins, ranks, regions and dealers, how to make each product, quality, suppliers, special customers, properties, and quests & the cartel. Searchable.
- **Search everything**: 🔍 in the header (Ctrl/Cmd+K) finds effects, ingredients, mixes, places, properties, vehicles and guide sections, with quick jumps and your recent results.
- **Phone friendly**: a ⋯ More tab, swipe between tabs, foldable sections, a result bar that stays out of the way, Undo on deletes, and a Large text option.
- **Backup**: download and restore your recipes, layouts and settings from the ? menu.
- Real in-game item art for every ingredient, product, piece of equipment, skateboard and supply (falls back to emoji if an image is missing).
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
| `realestate.js` | Properties and businesses |
| `production.js` | Production chains, workers, layouts, calculator numbers |
| `app.js` | UI, crew sync, routing |
| `sw.js` | Offline cache |
| `img/` | Item icons exported from the game (128 px PNGs named by item id) |

Game data matches Schedule I v0.4.6. Fan-made, not affiliated with TVGS. Item art © TVGS.

Customer data and property, business and car photos: [Schedule 1 Wiki](https://schedule-1.fandom.com) contributors, [CC BY-SA](https://www.fandom.com/licensing). Sources in `img/photo-credits.txt`.

_Last updated: December 23, 2026 (v2.4.0)_
