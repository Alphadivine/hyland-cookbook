# Changelog

## 2026-12 — v2.4.0 Dealers tab: where each drug sells best

- 🧢 New **Dealers** tab (under ⋯ More on phones).
- **Where each drug sells best:** a heat map of how much each region's customers like weed, meth, shrooms and cocaine, from −1 (hate) to +1 (love), with how many of them like it. Switch to **By money** to rank by what those fans spend in a week. ★ marks the best region for each drug, plus a best-drug column per region. Right now by liking: weed and meth do best in Westville, shrooms in Northtown, cocaine in Uptown.
- **Dealer planner:** a card for each of the 6 dealers with their region, signing cost, rank and the customers whose contacts unlock them. Pick a drug and get the 10 best customers for it (liking × weekly spend, a small boost for the dealer's own region). Regions above your rank are left out. Filters for "Only my customers" and "Dealer's own region only".
- **📌 Save plan** keeps a dealer's 10 customers and takes them off the other dealers' lists, since each customer can only have one dealer. Remove single customers or clear a plan (with Undo).
- **🎯 Find a mix** shows the group's most common favorite effects and sets the Mix Lab recipe finder to the top 3 on the right drug.
- Search finds dealers. Dealer plans are saved on the device and included in backups (they don't sync between devices).
- No Worker change.

## 2026-12 — v2.3.0 Customers tab

- 🤝 New **Customers** tab (under ⋯ More on phones) with all 66 customers plus the 4 prologue ones in Serena Flats: region, where they work, quality standards (and the quality that meets them), their 3 favorite effects, how much they like weed, meth, shrooms and cocaine, spending per deal, orders per week, usual order day and time, police chance, and their contacts. Search by name, region or effect, filter by region or "Not mine yet", sort by region, best match for your mix, biggest spenders or name.
- ✅ **My customer** tick on every card to track who you've won over. Saved on the device and, once the Worker is redeployed, synced with your other devices. Included in backups.
- 🧪 **Best mix** for any customer: finds the cheapest mixes (up to 6 steps, using what you've unlocked) that hit all their favorite effects, or the best 2 if no mix gets all 3. Pick the product, see which drug types they like, and load the result into the Mix Lab.
- 👥 Mix Lab: new **Who likes this mix** panel listing the customers whose favorites your current mix hits (dots show how many), with a link to see them all sorted by match.
- 📍 Map: new **👤 Customers** filter with every customer pinned in their region (✅ for yours). Tap one for their favorites, or zoom into a region to see names.
- 🔍 Search finds customers by name and opens their card.
- Lethal is listed as a favorite for 5 customers, but no known mix makes it. The app marks it ⚠️ and leaves it out of the mix finder.
- Data: Schedule 1 Wiki (Fandom, CC BY-SA), customer pages cross-checked against the region pages (all 66 matched). Randy Caulfield's favorites and one of Chelsey's aren't known yet; 4 customers have no known order schedule.
- Worker 2.3.0: stores your customer list with your private data. Needs `npx wrangler deploy`.

## 2026-12 — v2.2.0 property, business and car photos

- 📷 Photos of all 7 properties, 5 businesses and 7 cars, from the Schedule 1 Wiki on Fandom (CC BY-SA). They show across the top of each Property tab card (with an "✅ Owned" tag on what you own), in the map detail box when you tap a property or business pin, and next to each Production layout.
- Every photo shows the uploader's name, linking to its wiki file page. The Property tab and the ? menu credit the wiki and the license. `img/photo-credits.txt` lists each source file.
- Photos are cropped and resized (properties 640×360, cars 480×300 on black) and lazy-load, adding about 470 KB.
- The Hotbox photo on the wiki is small (200×148), so it's softer than the others.
- No Worker change.

## 2026-12 — v2.1.0 UI/UX pass and game art

- 📱 Phones: Reference and Property moved under a new ⋯ More tab (the bottom bar now has 6 buttons instead of 7). Swipe left or right on a page to move between tabs. The desktop sidebar is unchanged.
- 🧪 Mix Lab: the floating result bar now hides while the result card, Step by step and Special customers are on screen, so it no longer covers their buttons. Step by step, Recipe tools and Special customers fold away when you tap their titles (remembered per device). Ingredient tiles can be sorted by game order, biggest price boost, cheapest or unlocked first, with an option to hide locked ones.
- 🗺️ Guide: sections start folded and open when tapped, with Expand all / Collapse all. On phones the section buttons stay pinned at the top while you scroll. Searching, the section buttons and 🔍 results open the right section automatically.
- 📍 Map: tap a region to zoom in, with bigger pins and the place names under them. Switch regions or go back to the whole map from the buttons above it. Pins on the whole map are bigger on phones.
- 🔍 Search: with nothing typed, it shows quick jumps (Next steps, Map, My Recipes, shopping list, Compare, Backup) and your last 6 opened results.
- ↶ Undo instead of "Are you sure?": deleting a recipe, a crew mix or tip, or a shared layout, resetting your layout, and replacing a shopping list you'd started all show a 5-second Undo. Crew deletes only reach the server once the Undo is gone (or when you leave the page).
- 👋 Getting started checklist for new players (set rank, join crew, save a first mix). It hides itself once all three are done or when you tap ✕.
- Readability: brighter grey text, bigger buttons on touch screens (36 px), and a Large text option in the ? menu.
- Crew tab shows loading placeholders instead of "No shared mixes yet" while it first loads.
- 🖼️ Real game art for 42 pieces of equipment, the 6 skateboards, seeds and supplies (soil, Pseudo, acid, phosphorus, spore syringe, grain and substrate bags). It shows in the Production equipment table, the startup-cost shopping list, the 🍳 Cook list, Property and search. The game files have no car or business art, so those keep their emoji.
- No Worker change.

## 2026-12 — v2.0.0 addiction, quality, roadmap, map, quests, search, backup

- 🔁 Addictiveness in the Mix Lab: a bar shows how addictive the current mix is (product base + each effect's addictiveness + 5% for any mix, capped at 100%). Checked against in-game readings (OG Kush + Cuke 39%, Green Crack 34%, meth 60%). New sortable "Addictive" column in the Reference effects table.
- ⭐ Quality picker on the special customers panel (Trash 0.5× to Heavenly 1.5×; meth tops out at Premium) so their pay reflects the quality you sell, with tips on how to raise quality for each drug. New Guide section "Quality & addiction".
- 🧭 "Your next steps" at the top of the Guide: up to 5 suggestions from your rank and what you own (next region, next unlock, next property, next business, a car, and more), each linking to the right tab.
- 📍 Map of Hyland Point in the Guide: a simplified drawn region map (not to scale) with pins for shops, suppliers, dealers, properties, businesses and special customers, filters, 🔒 on regions above your rank, and a detail box when you tap a pin.
- 📜 New Guide section "Quests & the cartel": main quest chain, the cartel deal and the Finishing the Job steps that unlock Hyland Manor.
- 🔍 Search everything from the header (or Ctrl/Cmd+K): effects, ingredients, products, mixes, your recipes, properties, businesses, vehicles, equipment, workers, map places and Guide sections. Tapping a result takes you there.
- 💾 Backup in the ? menu: download your recipes, layouts, owned items, rank and planner settings as a file and restore them on another browser. Your passcode and crew code are never included.
- No Worker change.

## 2026-12 — v1.9.0 special customers, vehicles, data check

- 🎪 Special customers (v0.4.7): Mix Lab panel showing what each group that buys your product would pay per unit (market value × 1 + 40% per bonus effect, Standard quality), which bonus effects you hit, and profit. 🏆 Best for this group searches every product they buy for the top-paying mix (using a new price function in the engine's beam search) and ranks Best Mixes and My Recipes for them. New Guide section with each group's leader, location, drugs, bonus effects and how visits and payment work. Daily buy amount by rank shown when your rank is set.
- 🚗 Vehicles in the Property tab: Shitbox $5,000, Veeper $9,000, Bruiser $12,000, Dinkler $15,000, Hounddog $25,000, Hotbox $30,000, Cheetah $40,000 (trunk and top speed where known), plus the 6 Shred Shack skateboards. "I own this" ticks sync like properties.
- Data check: coca yields 12 leaves per plant in a pot (18 with PGR), not 9, so coke plants, costs and layouts update. Pseudo now has three grades (Low $60, Standard $80, High $110) picked in the production calculator and cost planner. Confirmed and un-hedged: weed ~6¼ h in a pot (6¾ in a tent), 16 shrooms per bed (24 PGR, ~12 h), coca ~24 h in a pot, 8 h cook, 6 h bake, 6 h cauldron.
- Payback runs-per-day defaults now follow those times (weed 3, meth 2.5, shrooms 1.5, coke 0.8).
- Fixed: the laundering calculator's "you own every business" line said $20,000 a day; it now shows the real total.
- Worker 1.9.0 accepts vehicles in the owned list. Needs `npx wrangler deploy`.

## 2026-12 — v1.8.2 worker limits

- Worker limits checked against the official patch notes: Storage Unit 1 → 3 (v0.3.6), Docks Warehouse 10 → 12 (v0.4.4), Hyland Manor 12 (v0.4.0f8). Motel 0, Sweatshop 1, Bungalow 5 and Barn 10 are unchanged.
- Storage Unit layouts now use 3 workers (more pots, stations and beds); Docks Warehouse layouts use 12.
- Workers now get a Locker ($150) in the cost planner instead of a bed, since lockers replaced beds for employees in v0.3.6.
- Property tab cards and tips updated with the new limits.

## 2026-12 — v1.8.1 more equipment

- Added to the equipment list (layout zones and the quick planner): Small/Medium/Large/Huge Storage Closets ($150/$225/$300/$500), Locker ($150), Display Cabinet ($250), Halogen Grow Light ($40), Watering Can, Plant Trimmers, Wooden/Metal Square Table, Coffee Table, Floor Lamp and TV.
- The equipment dropdown is grouped by category: Growing, Lights, Production, Packaging, Mushrooms, Storage, Furniture, Tools. Storage items show their slot count.

## 2026-12 — v1.8.0 startup cost planner

- 💵 Every Production layout (suggested, yours, crew, and while editing) shows its startup cost: the property (skipped if you ticked "I own this"), equipment, hiring fees, day 1 wages and the first round of supplies (plus mix ingredients if you pick a recipe).
- My cash: type what you have and see what's left or how much you're short.
- Payback: pick what you're selling (raw, Best Mixes or My Recipes) and a runs-per-day guess to see profit per run, profit per day after wages, and days until it pays for itself.
- 🛒 Shopping list per layout, grouped by shop (Ray's, Dan's Hardware, Oscar, Manny, supplies), with tick-offs that are kept.
- Layout editor: each zone now has its own equipment list (auto-filled from its type and count, or set exactly). Beds for workers and trash cans for cleaners are added automatically.
- 📋 Quick setup planner under the layouts: pick a property, list equipment and workers, and get the same cost breakdown without drawing. Can copy the layout above as a start.
- Equipment catalog with shop prices (pots, lights, sprinklers, soil pourers, racks, stations, cauldron, brick press, AC, beds, trash cans and more) and worker hiring fees (Cleaner $1,000, Botanist/Handler $1,500, Chemist $2,000).
- Worker 1.8.0 keeps per-zone equipment on saved and shared layouts. Needs `npx wrangler deploy`.

## 2026-12 — v1.7.1 laundering limits for v0.4.7

- Laundering limits updated to v0.4.7's patch notes: Post Office $4,000 → $5,000, Car Wash $6,000 → $8,000, Taco Ticklers $8,000 → $12,000 a day.
- Added Hyland Medical (Uptown, $80,000, launders $18,000 a day) to the Property tab, laundering calculator and "I own this" list. All five businesses together launder $45,000 a day.
- Worker 1.7.1 accepts Hyland Medical in the owned list. Needs `npx wrangler deploy`.

## 2026-12 — v1.7.0 Cook this, reorder, compare, patch notice

- 🍳 Cook this (Mix Lab, Best Mixes, My Recipes, Crew, Compare): a shopping list for a recipe. Set how many units, pick pots or tents for weed/coke, and get the mix ingredients plus base supplies (seeds, Pseudo/Acid/Phosphorus, spore kits, coca seeds + gasoline) grouped by where to buy them, with total cost, sell value and profit. Tick items off as you shop; the list stays until you delete it and opens from 🛒 at the top.
- Mix Lab steps can be reordered: drag ⋮⋮ (mouse or touch) or use ▲▼ in Step by step.
- ⚖️ Compare up to 3 recipes side by side: sell price, cost, profit, mixes, rank needed, steps and an effects table, with the best of each highlighted.
- Game patch notice: the Worker reads Schedule I's Steam announcements (cached 3 hours) and the app shows a banner when a released version is newer than the app's game data. Betas are skipped. Dismiss with "Got it".
- Game data checked against v0.4.7 (Special Customers): mixing rules unchanged, so the data version is now v0.4.7. (Its laundering changes are in v1.7.1.)
- Worker 1.7.0 adds `GET /api/patch`. Needs `npx wrangler deploy`.

## 2026-12 — v1.6.0 layouts per drug

- Layouts now follow the drug picked at the top of Production: every property has its own Weed, Meth, Shrooms and Cocaine layout (24 suggested layouts). Before, switching drug kept showing the same layout.
- Poor fits (for example coke in the Motel Room, or weed in the Docks Warehouse with no sink) still get a working layout plus a ⚠️ note on why another property is better.
- Saving, Reset to suggested and sharing with the crew are now per property and drug. Layouts saved in 1.5.0 move to the drug they were built for (Barn → Cocaine, Docks Warehouse → Meth, the rest → Weed).
- Worker 1.6.0 accepts `property:drug` layout keys. Needs `npx wrangler deploy`.

## 2026-12 — v1.5.0 layout editor

- Layouts can now be edited: drag zones to move them, drag the corner to resize (works on phones too), add or remove zones, change a zone's name, type and count, and edit the worker rows. The worker total shows against the property's limit and turns red when you go over.
- Saved layouts go to your own list per property and sync to your other devices through `/api/me`. "Show suggested" flips back to the default, and "Reset to suggested" deletes your version.
- Share a layout with the crew; crew layouts show under each property, where anyone can view one and copy it to their own list. Delete your own shared layouts.
- Motel Room, Sweatshop and Storage Unit now each have their own suggested layout instead of one shared "starter spots" layout.
- Fixed: the Storage Unit has 1 loading bay (it said 0).
- Worker 1.5.0 stores layouts (personal and shared). Needs `npx wrangler deploy`.

## 2026-12 — v1.4.0 Production tab

- New 🏭 Production tab (`production.js`): step-by-step chains for weed, meth, shrooms and cocaine with where to buy, prices, yields and times.
- Production calculator: units wanted → plants/batches/beds, supplies cost, workers, and sell value/profit with no mix, a Best Mixes recipe or one of My Recipes.
- Suggested layouts with schematic floor-plan diagrams and worker assignments for the starter spots, Bungalow, Barn and Docks Warehouse, plus daily wages.
- Worker roles, wages and capacities, hiring tips, and an equipment price list.
- No Worker change this time.

## 2026-12 — v1.3.0 Real Estate tab

- New 🏠 Property tab (`realestate.js`): all 7 properties (Motel, Sweatshop, Storage Unit, Bungalow, Barn, Docks Warehouse, Hyland Manor) with price, how you pay, location, employees, loading bays and tips; all 4 businesses with price and laundering per day/week.
- Laundering calculator: enter dirty cash, count your businesses, see cleaned per day/week, days needed, and which purchase would cut the days most.
- "I own this" checklist, synced through the Worker with your rank and recipes.
- Guide's property table now points to the Property tab.
- Worker 1.3.0 stores the owned list. Needs `npx wrangler deploy`.

## 2026-12 — v1.2.0 passcodes, My Recipes and editing

- Join the crew with your name and a personal passcode. "I've joined before" signs you in on another device and brings your recipes, rank, votes and post ownership with you.
- People who joined on v1.0/1.1 get a prompt to set a passcode.
- My Recipes: save named mixes with notes from the Mix Lab (💾 Save), find them under Best Mixes → My Recipes. Synced through the Worker when signed in.
- Editing: rename recipes and change notes, or open one in the Lab, change the steps and tap Save changes. Works for your own shared crew mixes too ("edited" shows on the card).
- Save any crew mix to My Recipes with 💾.
- Account popup (tap your name): change passcode or sign out on this device.
- Worker 1.2.0: profile, me and edit (PUT) endpoints; ownership and votes stored per person instead of per device. Needs `npx wrangler deploy`.
- Small fixes: toasts sit above the phone dock; price labels don't wrap on phones.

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
