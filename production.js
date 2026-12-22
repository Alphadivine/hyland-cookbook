/* Hyland Cookbook — production chains, worker info and suggested layouts (Schedule I v0.4.x).
   Times are in-game hours; 1 in-game hour is about 1 real minute. Yields and times come from
   community testing and can shift between patches. */

window.PRODUCTION = {
  workers: [
    { id: 'botanist', name: 'Botanist', icon: '🧑‍🌾', wage: 200, fee: 1500, does: 'Plants, waters and harvests pots, tents and coca. Also runs drying racks, mushroom spawn stations and beds.', cap: 'Up to 8 plants each' },
    { id: 'chemist', name: 'Chemist', icon: '🧑‍🔬', wage: 300, fee: 2000, does: 'Runs chemistry stations, lab ovens, cauldrons and mixing stations.', cap: 'Up to 4 stations each' },
    { id: 'handler', name: 'Handler', icon: '📦', wage: 200, fee: 1500, does: 'Packages product and moves items between shelves and stations on the routes you set.', cap: 'A few packaging stations plus routes' },
    { id: 'cleaner', name: 'Cleaner', icon: '🧹', wage: 100, fee: 1000, does: 'Empties the trash cans you assign so the property stays clean.', cap: 'Its assigned trash cans' },
  ],
  hiring: [
    'Hire at Manny in the Warehouse (Northtown). Each worker has a one-time hiring fee (Cleaner $1,000, Botanist and Handler $1,500, Chemist $2,000) plus a daily wage.',
    'Every worker needs a locker (or a bed in older saves) at the property, and their wage goes inside it. Pay ahead or they stop working.',
    'Assign everything with the Management Clipboard: stations, supply shelves and where output goes. Use station renaming (v0.4.2) to keep it readable.',
    'Workers only work with supplies. Keep a stocked shelf next to every station they run, or set up deliveries to your loading bay.',
  ],

  chains: {
    weed: {
      name: 'Weed', icon: '🌿', product: 'og-kush', unit: 'bud',
      summary: 'Seed → grow → (dry) → mix → package. The easiest chain and the cheapest to start.',
      steps: [
        { title: 'Buy seeds', where: 'Albert Hoover (texts) or the hardware store', detail: 'OG Kush $30, Sour Diesel $35, Green Crack $40, Granddaddy Purple $45 per seed.' },
        { title: 'Plant', where: 'Grow Tent ($100) or pot + soil + light', detail: 'Grow Tent: 8 buds. Pot (plastic, moisture-preserving or air) under a light: 12 buds. Air Pot ($120) grows faster but dries out faster.' },
        { title: 'Add additives (optional)', where: 'Pour on the planted seed', detail: 'PGR: +yield, −1 quality. Speed Grow: about half the grow time, −1 quality. Fertilizer: +1 quality. All three together: fast, 16 buds, normal quality.' },
        { title: 'Water and grow', where: 'About 6¼ in-game hours in a pot (about 6¾ in a tent)', detail: 'Keep it watered. A pot gives 12 buds, a tent 8 (PGR adds 4). Better lights speed it up: LED ($80) 15% faster, Full Spectrum ($200) 30% faster; tents don\'t get the light bonus.' },
        { title: 'Harvest', where: 'Trimmers', detail: 'Electric Trimmers (Street Rat V) harvest a whole plant at once.' },
        { title: 'Dry (optional)', where: 'Drying Rack ($250, Hustler III)', detail: '+1 quality tier per 12 in-game hours. Better quality keeps picky customers happy.' },
        { title: 'Mix', where: 'Mixing Station', detail: 'One ingredient per bud. Use a Best Mixes recipe or the Mix Lab.' },
        { title: 'Package', where: 'Packaging Station', detail: 'Baggies hold 1, jars hold 5. Ready to sell.' },
      ],
    },
    meth: {
      name: 'Meth', icon: '💎', product: 'meth', unit: 'crystal',
      summary: 'Pseudo + Acid + Phosphorus → chemistry station → lab oven → mix → package. Easy to automate.',
      steps: [
        { title: 'Get ingredients', where: 'Shirley Watts (Pseudo), Oscar (Acid, Phosphorus)', detail: 'Low-Quality Pseudo $60 (from the start), Pseudo $80 (Hustler III), High-Quality Pseudo $110 (Bagman V). Better Pseudo makes better meth. Acid and Phosphorus $40 each.' },
        { title: 'Cook', where: 'Chemistry Station ($1,000, Oscar)', detail: 'Pseudo + Acid + Phosphorus → Liquid Meth. About 8 in-game hours.' },
        { title: 'Bake', where: 'Lab Oven ($1,000, Oscar)', detail: 'Pour in the Liquid Meth, bake about 6 in-game hours, then smash the tray. One batch makes 10.' },
        { title: 'Mix', where: 'Mixing Station', detail: 'Meth\'s $70 base doubles or triples with a good recipe. Check Best Mixes.' },
        { title: 'Package', where: 'Packaging Station', detail: 'Baggies or jars.' },
      ],
    },
    shrooms: {
      name: 'Shrooms', icon: '🍄', product: 'shrooms', unit: 'shroom',
      summary: 'Spores + grain → spawn station → bed in a cold room → harvest → mix → package.',
      steps: [
        { title: 'Unlock Fungal Phil', where: 'Downtown (Hustler I)', detail: 'Sell to Elizabeth Homley and Kevin Oakley until they pass you his number.' },
        { title: 'Buy supplies', where: 'Fungal Phil (dead drops)', detail: 'Spore Syringe $120, Grain Bag $20, Mushroom Substrate $60. One of each is one bed.' },
        { title: 'Make spawn', where: 'Mushroom Spawn Station ($1,500, Oscar)', detail: 'Grain Bag + Spore Syringe → Shroom Spawn.' },
        { title: 'Fill a bed', where: 'Mushroom Bed ($200, Oscar)', detail: 'Substrate in, spawn on top, mix, then mist with a Spray Bottle ($15).' },
        { title: 'Keep it cold', where: 'AC Unit ($1,800, hardware store)', detail: 'Shrooms only grow below 59°F. Check the temperature heatmap.' },
        { title: 'Harvest', where: 'Electric Plant Trimmers', detail: '16 shrooms per bed (24 with PGR), after about 12 in-game hours.' },
        { title: 'Mix and package', where: 'Mixing + Packaging Stations', detail: 'Raw shrooms sell for $65 with no base effect, so even one mix (Viagor) pays.' },
      ],
    },
    cocaine: {
      name: 'Cocaine', icon: '❄️', product: 'cocaine', unit: 'gram',
      summary: 'Coca seed → grow → dry → cauldron with gasoline → lab oven → mix → package. Slowest chain, highest value.',
      steps: [
        { title: 'Buy coca seeds', where: 'Salvador Moreno (Docks, Enforcer I)', detail: '$80 per seed.' },
        { title: 'Grow coca', where: 'Pots under lights', detail: '12 leaves per plant in a pot (18 with PGR), 6 in a tent. About 24 in-game hours in a pot (27 in a tent), the longest grow in the game.' },
        { title: 'Dry the leaves', where: 'Drying Rack ($250)', detail: 'Optional but raises quality. About 12 in-game hours per tier.' },
        { title: 'Cauldron', where: 'Cauldron (Oscar)', detail: '20 coca leaves + 1 Gasoline → 10 Cocaine Base. About 6 in-game hours. Holds 80 leaves and 20 gas, so four batches queue.' },
        { title: 'Bake', where: 'Lab Oven ($1,000)', detail: 'Cocaine Base → Cocaine, about 6 in-game hours.' },
        { title: 'Mix and package', where: 'Mixing + Packaging Stations', detail: '$150 base, so every effect is worth the most here.' },
      ],
    },
  },

  equipment: [
    ['Grow Tent', 100, 'Dan\'s Hardware'], ['Air Pot', 120, 'Oscar'], ['LED Grow Light', 80, 'Oscar'], ['Full Spectrum Grow Light', 200, 'Oscar'],
    ['Drying Rack', 250, 'Oscar'], ['Mixing Station', 500, 'Dan\'s Hardware'], ['Mixing Station Mk2', 2000, 'Oscar'], ['Packaging Station', 100, 'Dan\'s Hardware'],
    ['Chemistry Station', 1000, 'Oscar'], ['Lab Oven', 1000, 'Oscar'], ['Mushroom Spawn Station', 1500, 'Oscar'], ['Mushroom Bed', 200, 'Oscar'],
    ['AC Unit', 1800, 'Dan\'s Hardware'], ['Spray Bottle', 15, 'Dan\'s Hardware'],
  ],

  /* Equipment catalog for the startup cost planner. shop: dan = Dan's Hardware, oscar = Oscar (Warehouse, after 6 PM). */
  shops: { dan: "🔧 Dan's Hardware", oscar: '🏚️ Oscar (Warehouse, after 6 PM)', manny: '🤝 Manny (hiring, Warehouse after 6 PM)', supplies: '🧾 Supplies', ray: "🏠 Ray's Realty" },
  equipCats: { grow: '🌱 Growing', light: '💡 Lights', prod: '⚗️ Production', pack: '📦 Packaging', shroom: '🍄 Mushrooms', store: '🗄️ Storage', furn: '🛋️ Furniture', tool: '🧰 Tools' },
  equip: {
    tent:      { name: 'Grow Tent', price: 100, shop: 'dan', cat: 'grow', grow: 'tent' },
    pot:       { name: 'Plastic Pot', price: 20, shop: 'oscar', cat: 'grow', grow: 'pot' },
    pot_moist: { name: 'Moisture-Preserving Pot', price: 50, shop: 'oscar', cat: 'grow', grow: 'pot' },
    pot_air:   { name: 'Air Pot', price: 120, shop: 'oscar', cat: 'grow', grow: 'pot' },
    sprinkler: { name: 'Pot Sprinkler', price: 200, shop: 'dan', cat: 'grow' },
    pourer:    { name: 'Soil Pourer', price: 300, shop: 'dan', cat: 'grow' },
    dry:       { name: 'Drying Rack', price: 250, shop: 'oscar', cat: 'grow' },
    susp:      { name: 'Suspension Rack (holds a light)', price: 40, shop: 'oscar', cat: 'light' },
    light_hal: { name: 'Halogen Grow Light', price: 40, shop: 'oscar', cat: 'light' },
    light_led: { name: 'LED Grow Light (+15% growth)', price: 80, shop: 'oscar', cat: 'light' },
    light_full:{ name: 'Full Spectrum Grow Light (+30%)', price: 200, shop: 'oscar', cat: 'light' },
    mixer:     { name: 'Mixing Station', price: 500, shop: 'dan', cat: 'prod' },
    mixer2:    { name: 'Mixing Station Mk2', price: 2000, shop: 'oscar', cat: 'prod' },
    chem:      { name: 'Chemistry Station', price: 1000, shop: 'oscar', cat: 'prod' },
    oven:      { name: 'Lab Oven', price: 1000, shop: 'oscar', cat: 'prod' },
    cauldron:  { name: 'Cauldron', price: 3000, shop: 'oscar', cat: 'prod' },
    pack:      { name: 'Packaging Station', price: 100, shop: 'dan', cat: 'pack' },
    pack2:     { name: 'Packaging Station Mk II', price: 750, shop: 'dan', cat: 'pack' },
    press:     { name: 'Brick Press', price: 800, shop: 'oscar', cat: 'pack' },
    spawn:     { name: 'Mushroom Spawn Station', price: 1500, shop: 'oscar', cat: 'shroom' },
    mbed:      { name: 'Mushroom Bed', price: 200, shop: 'oscar', cat: 'shroom' },
    ac:        { name: 'AC Unit', price: 1800, shop: 'dan', cat: 'shroom' },
    spray:     { name: 'Spray Bottle', price: 15, shop: 'dan', cat: 'shroom' },
    rack_s:    { name: 'Small Storage Rack (4 slots)', price: 30, shop: 'dan', cat: 'store' },
    rack_m:    { name: 'Medium Storage Rack (6 slots)', price: 45, shop: 'dan', cat: 'store' },
    rack_l:    { name: 'Large Storage Rack (8 slots)', price: 60, shop: 'dan', cat: 'store' },
    closet_s:  { name: 'Small Storage Closet (6 slots)', price: 150, shop: 'dan', cat: 'store' },
    closet_m:  { name: 'Medium Storage Closet (8 slots)', price: 225, shop: 'dan', cat: 'store' },
    closet_l:  { name: 'Large Storage Closet (12 slots)', price: 300, shop: 'dan', cat: 'store' },
    closet_h:  { name: 'Huge Storage Closet (20 slots)', price: 500, shop: 'dan', cat: 'store' },
    locker:    { name: 'Locker (6 slots)', price: 150, shop: 'dan', cat: 'store' },
    display:   { name: 'Display Cabinet', price: 250, shop: 'dan', cat: 'store' },
    bed:       { name: 'Bed', price: 150, shop: 'dan', cat: 'furn' },
    trash:     { name: 'Trash Can', price: 25, shop: 'dan', cat: 'furn' },
    table_w:   { name: 'Wooden Square Table', price: 50, shop: 'dan', cat: 'furn' },
    table_m:   { name: 'Metal Square Table', price: 60, shop: 'dan', cat: 'furn' },
    table_c:   { name: 'Coffee Table', price: 120, shop: 'dan', cat: 'furn' },
    lamp:      { name: 'Floor Lamp', price: 25, shop: 'dan', cat: 'furn' },
    tv:        { name: 'TV', price: 300, shop: 'dan', cat: 'furn' },
    can:       { name: 'Watering Can', price: 15, shop: 'dan', cat: 'tool' },
    trim:      { name: 'Plant Trimmers', price: 10, shop: 'dan', cat: 'tool' },
    trimmers:  { name: 'Electric Plant Trimmers', price: 50, shop: 'dan', cat: 'tool' },
  },
  // Production runs per in-game day for the payback estimate (you can change it in the app). From grow/cook times:
  // weed ~6¼ h in a pot, meth 8 h cook + 6 h bake, shrooms ~12 h, coca ~24 h then 6 h cauldron + 6 h oven. Workers add some downtime.
  runsPerDay: { weed: 3, meth: 2.5, shrooms: 1.5, cocaine: 0.8 },
  soil: 10,

  /* Suggested layouts: one per property per drug. Diagrams are schematic (zones, not exact walls). Grid is 100 × 60.
     warn = shown when the property is a poor fit for that drug. */
  properties: [{"id":"motel","name":"Motel Room","sub":"0 workers · no loading bay","staff":0},{"id":"sweatshop","name":"Sweatshop","sub":"1 worker · no loading bay","staff":1},{"id":"storage","name":"Storage Unit","sub":"3 workers · 1 loading bay","staff":3},{"id":"bungalow","name":"Bungalow","sub":"5 workers · 1 loading bay","staff":5},{"id":"barn","name":"The Barn","sub":"10 workers · 2 loading bays","staff":10},{"id":"warehouse","name":"Docks Warehouse","sub":"12 workers · 2 loading bays · no sink","staff":12}],
  layouts: [
   {
    "id": "motel:weed",
    "prop": "motel",
    "drug": "weed",
    "name": "Motel Room",
    "sub": "0 workers · no loading bay",
    "staff": 0,
    "focus": "First weed grow, all by you",
    "note": "Tiny and no workers. Fit a few tents, bag at the packaging station and sell. Later it's a handy stash next to your Northtown dealer.",
    "warn": "",
    "zones": [
     {
      "x": 2,
      "y": 2,
      "w": 60,
      "h": 38,
      "kind": "grow",
      "label": "Grow Tents",
      "count": "2–3"
     },
     {
      "x": 64,
      "y": 2,
      "w": 34,
      "h": 18,
      "kind": "pack",
      "label": "Packaging Station",
      "count": "1"
     },
     {
      "x": 64,
      "y": 22,
      "w": 34,
      "h": 18,
      "kind": "store",
      "label": "Shelf",
      "count": "1"
     },
     {
      "x": 2,
      "y": 42,
      "w": 60,
      "h": 16,
      "kind": "bed",
      "label": "Your bed",
      "count": ""
     },
     {
      "x": 64,
      "y": 42,
      "w": 34,
      "h": 16,
      "kind": "mix",
      "label": "Mixing Station (Hoodlum I)",
      "count": "1"
     }
    ],
    "staffList": []
   },
   {
    "id": "motel:meth",
    "prop": "motel",
    "drug": "meth",
    "name": "Motel Room",
    "sub": "0 workers · no loading bay",
    "staff": 0,
    "focus": "One cook line, all by you",
    "note": "One chemistry station feeding one lab oven, then mix and bag. You load every station yourself.",
    "warn": "No workers here, so you cook, bake and bag every batch yourself. Fine for your first meth; move it to a property with workers (Bungalow or Docks Warehouse) once you can.",
    "zones": [
     {
      "x": 2,
      "y": 2,
      "w": 30,
      "h": 36,
      "kind": "chem",
      "label": "Chemistry Station",
      "count": "1"
     },
     {
      "x": 34,
      "y": 2,
      "w": 30,
      "h": 36,
      "kind": "chem",
      "label": "Lab Oven",
      "count": "1"
     },
     {
      "x": 66,
      "y": 2,
      "w": 32,
      "h": 17,
      "kind": "mix",
      "label": "Mixing Station",
      "count": "1"
     },
     {
      "x": 66,
      "y": 21,
      "w": 32,
      "h": 17,
      "kind": "pack",
      "label": "Packaging Station",
      "count": "1"
     },
     {
      "x": 2,
      "y": 40,
      "w": 40,
      "h": 18,
      "kind": "store",
      "label": "Shelf: Pseudo, Acid, Phosphorus",
      "count": ""
     },
     {
      "x": 44,
      "y": 40,
      "w": 54,
      "h": 18,
      "kind": "bed",
      "label": "Your bed",
      "count": ""
     }
    ],
    "staffList": []
   },
   {
    "id": "motel:shrooms",
    "prop": "motel",
    "drug": "shrooms",
    "name": "Motel Room",
    "sub": "0 workers · no loading bay",
    "staff": 0,
    "focus": "Two beds in a cold corner",
    "note": "Spawn station by the door, two beds under the AC, then mix and bag.",
    "warn": "Only room for 2 beds, no workers, and the AC alone is $1,800. The Barn's cold room (or the Bungalow) is a much better shroom spot.",
    "zones": [
     {
      "x": 2,
      "y": 2,
      "w": 56,
      "h": 36,
      "kind": "cold",
      "label": "Mushroom Beds + AC",
      "count": "2 + 1"
     },
     {
      "x": 60,
      "y": 2,
      "w": 38,
      "h": 17,
      "kind": "grow",
      "label": "Spawn Station",
      "count": "1"
     },
     {
      "x": 60,
      "y": 21,
      "w": 38,
      "h": 17,
      "kind": "mix",
      "label": "Mixing Station",
      "count": "1"
     },
     {
      "x": 2,
      "y": 40,
      "w": 30,
      "h": 18,
      "kind": "pack",
      "label": "Packaging Station",
      "count": "1"
     },
     {
      "x": 34,
      "y": 40,
      "w": 30,
      "h": 18,
      "kind": "store",
      "label": "Shelf: spores, grain, substrate",
      "count": ""
     },
     {
      "x": 66,
      "y": 40,
      "w": 32,
      "h": 18,
      "kind": "bed",
      "label": "Your bed",
      "count": ""
     }
    ],
    "staffList": []
   },
   {
    "id": "motel:cocaine",
    "prop": "motel",
    "drug": "cocaine",
    "name": "Motel Room",
    "sub": "0 workers · no loading bay",
    "staff": 0,
    "focus": "A few coca pots, all by you",
    "note": "Four pots under lights, one drying rack, then the cauldron and oven. Expect a slow trickle.",
    "warn": "Coca grows slowly and nobody helps you here, so 4 pots only fill a cauldron batch every couple of days. The Barn is built for coke.",
    "zones": [
     {
      "x": 2,
      "y": 2,
      "w": 46,
      "h": 36,
      "kind": "grow",
      "label": "Pots + lights (coca)",
      "count": "4"
     },
     {
      "x": 50,
      "y": 2,
      "w": 22,
      "h": 17,
      "kind": "dry",
      "label": "Drying Rack",
      "count": "1"
     },
     {
      "x": 74,
      "y": 2,
      "w": 24,
      "h": 17,
      "kind": "chem",
      "label": "Cauldron",
      "count": "1"
     },
     {
      "x": 50,
      "y": 21,
      "w": 22,
      "h": 17,
      "kind": "chem",
      "label": "Lab Oven",
      "count": "1"
     },
     {
      "x": 74,
      "y": 21,
      "w": 24,
      "h": 17,
      "kind": "pack",
      "label": "Packaging Station",
      "count": "1"
     },
     {
      "x": 2,
      "y": 40,
      "w": 46,
      "h": 18,
      "kind": "store",
      "label": "Shelf: seeds, gas, mix ingredients",
      "count": ""
     },
     {
      "x": 50,
      "y": 40,
      "w": 48,
      "h": 18,
      "kind": "bed",
      "label": "Your bed",
      "count": ""
     }
    ],
    "staffList": []
   },
   {
    "id": "sweatshop:weed",
    "prop": "sweatshop",
    "drug": "weed",
    "name": "Sweatshop",
    "sub": "1 worker · no loading bay",
    "staff": 1,
    "focus": "Weed plus your first mixing",
    "note": "Upstairs from the Fat Dragon. One botanist keeps the tents going while you mix, bag and sell.",
    "warn": "",
    "zones": [
     {
      "x": 2,
      "y": 2,
      "w": 58,
      "h": 36,
      "kind": "grow",
      "label": "Grow Tents",
      "count": "4–6"
     },
     {
      "x": 62,
      "y": 2,
      "w": 36,
      "h": 17,
      "kind": "mix",
      "label": "Mixing Station",
      "count": "1"
     },
     {
      "x": 62,
      "y": 21,
      "w": 36,
      "h": 17,
      "kind": "pack",
      "label": "Packaging Station",
      "count": "1"
     },
     {
      "x": 2,
      "y": 40,
      "w": 40,
      "h": 18,
      "kind": "store",
      "label": "Shelf: seeds, soil, ingredients",
      "count": ""
     },
     {
      "x": 44,
      "y": 40,
      "w": 26,
      "h": 18,
      "kind": "bed",
      "label": "Worker locker",
      "count": "1"
     },
     {
      "x": 72,
      "y": 40,
      "w": 26,
      "h": 18,
      "kind": "store",
      "label": "Shelf: finished",
      "count": ""
     }
    ],
    "staffList": [
     [
      "botanist",
      1,
      "Waters and harvests the tents"
     ]
    ]
   },
   {
    "id": "sweatshop:meth",
    "prop": "sweatshop",
    "drug": "meth",
    "name": "Sweatshop",
    "sub": "1 worker · no loading bay",
    "staff": 1,
    "focus": "Small meth line with one chemist",
    "note": "Two chemistry stations into one oven plus a mixer: exactly the 4 stations one chemist can run. You bag and sell.",
    "warn": "",
    "zones": [
     {
      "x": 2,
      "y": 2,
      "w": 46,
      "h": 17,
      "kind": "chem",
      "label": "Chemistry Stations",
      "count": "2"
     },
     {
      "x": 50,
      "y": 2,
      "w": 48,
      "h": 17,
      "kind": "chem",
      "label": "Lab Oven",
      "count": "1"
     },
     {
      "x": 2,
      "y": 21,
      "w": 46,
      "h": 17,
      "kind": "mix",
      "label": "Mixing Station",
      "count": "1"
     },
     {
      "x": 50,
      "y": 21,
      "w": 48,
      "h": 17,
      "kind": "pack",
      "label": "Packaging Station",
      "count": "1"
     },
     {
      "x": 2,
      "y": 40,
      "w": 44,
      "h": 18,
      "kind": "store",
      "label": "Shelf: Pseudo, Acid, Phosphorus",
      "count": ""
     },
     {
      "x": 48,
      "y": 40,
      "w": 24,
      "h": 18,
      "kind": "bed",
      "label": "Worker locker",
      "count": "1"
     },
     {
      "x": 74,
      "y": 40,
      "w": 24,
      "h": 18,
      "kind": "store",
      "label": "Shelf: finished",
      "count": ""
     }
    ],
    "staffList": [
     [
      "chemist",
      1,
      "2 Chemistry Stations, the Lab Oven and the Mixing Station (4 stations)"
     ]
    ]
   },
   {
    "id": "sweatshop:shrooms",
    "prop": "sweatshop",
    "drug": "shrooms",
    "name": "Sweatshop",
    "sub": "1 worker · no loading bay",
    "staff": 1,
    "focus": "Four beds and a spawn station",
    "note": "Wall off a corner with the AC for the beds. Your one botanist makes spawn and keeps the beds misted; you mix and bag.",
    "warn": "",
    "zones": [
     {
      "x": 2,
      "y": 2,
      "w": 58,
      "h": 36,
      "kind": "cold",
      "label": "Mushroom Beds + AC",
      "count": "4 + 1"
     },
     {
      "x": 62,
      "y": 2,
      "w": 36,
      "h": 17,
      "kind": "grow",
      "label": "Spawn Station",
      "count": "1"
     },
     {
      "x": 62,
      "y": 21,
      "w": 36,
      "h": 17,
      "kind": "mix",
      "label": "Mixing Station",
      "count": "1"
     },
     {
      "x": 2,
      "y": 40,
      "w": 30,
      "h": 18,
      "kind": "pack",
      "label": "Packaging Station",
      "count": "1"
     },
     {
      "x": 34,
      "y": 40,
      "w": 36,
      "h": 18,
      "kind": "store",
      "label": "Shelf: spores, grain, substrate",
      "count": ""
     },
     {
      "x": 72,
      "y": 40,
      "w": 26,
      "h": 18,
      "kind": "bed",
      "label": "Worker locker",
      "count": "1"
     }
    ],
    "staffList": [
     [
      "botanist",
      1,
      "Spawn Station and the 4 beds"
     ]
    ]
   },
   {
    "id": "sweatshop:cocaine",
    "prop": "sweatshop",
    "drug": "cocaine",
    "name": "Sweatshop",
    "sub": "1 worker · no loading bay",
    "staff": 1,
    "focus": "Starter coke line",
    "note": "Six coca pots and a drying rack for the botanist. You run the cauldron, oven and bagging.",
    "warn": "Only one worker, so you run the cauldron and oven yourself, and 6 pots fill a batch slowly. Fine for a first coke line; the Barn scales much better.",
    "zones": [
     {
      "x": 2,
      "y": 2,
      "w": 46,
      "h": 36,
      "kind": "grow",
      "label": "Pots + lights (coca)",
      "count": "6"
     },
     {
      "x": 50,
      "y": 2,
      "w": 22,
      "h": 17,
      "kind": "dry",
      "label": "Drying Rack",
      "count": "1"
     },
     {
      "x": 74,
      "y": 2,
      "w": 24,
      "h": 17,
      "kind": "chem",
      "label": "Cauldron",
      "count": "1"
     },
     {
      "x": 50,
      "y": 21,
      "w": 22,
      "h": 17,
      "kind": "chem",
      "label": "Lab Oven",
      "count": "1"
     },
     {
      "x": 74,
      "y": 21,
      "w": 24,
      "h": 17,
      "kind": "pack",
      "label": "Packaging Station",
      "count": "1"
     },
     {
      "x": 2,
      "y": 40,
      "w": 46,
      "h": 18,
      "kind": "store",
      "label": "Shelf: seeds, gas, ingredients",
      "count": ""
     },
     {
      "x": 50,
      "y": 40,
      "w": 22,
      "h": 18,
      "kind": "bed",
      "label": "Worker locker",
      "count": "1"
     },
     {
      "x": 74,
      "y": 40,
      "w": 24,
      "h": 18,
      "kind": "mix",
      "label": "Mixing Station",
      "count": "1"
     }
    ],
    "staffList": [
     [
      "botanist",
      1,
      "The 6 pots and the Drying Rack"
     ]
    ]
   },
   {
    "id": "storage:weed",
    "prop": "storage",
    "drug": "weed",
    "name": "Storage Unit",
    "sub": "3 workers · 1 loading bay",
    "staff": 3,
    "focus": "Small automated grow + depot",
    "note": "Point the loading bay at a large storage rack so supply deliveries land on the shelf. Two botanists run 16 pots and a handler bags at the bay.",
    "warn": "",
    "zones": [
     {
      "x": 2,
      "y": 2,
      "w": 44,
      "h": 36,
      "kind": "store",
      "label": "Large storage racks",
      "count": "2"
     },
     {
      "x": 48,
      "y": 2,
      "w": 50,
      "h": 36,
      "kind": "grow",
      "label": "Pots + lights",
      "count": "16"
     },
     {
      "x": 2,
      "y": 40,
      "w": 30,
      "h": 18,
      "kind": "bay",
      "label": "Loading bay → rack",
      "count": "1"
     },
     {
      "x": 34,
      "y": 40,
      "w": 30,
      "h": 18,
      "kind": "pack",
      "label": "Packaging Station",
      "count": "1"
     },
     {
      "x": 66,
      "y": 40,
      "w": 32,
      "h": 18,
      "kind": "bed",
      "label": "Locker",
      "count": "3"
     }
    ],
    "staffList": [
     [
      "botanist",
      2,
      "8 pots each"
     ],
     [
      "handler",
      1,
      "Packaging, and restocking from the bay rack"
     ]
    ]
   },
   {
    "id": "storage:meth",
    "prop": "storage",
    "drug": "meth",
    "name": "Storage Unit",
    "sub": "3 workers · 1 loading bay",
    "staff": 3,
    "focus": "Small automated meth line",
    "note": "Deliveries of Pseudo, Acid and Phosphorus land on the rack by the bay. Two chemists run four chemistry stations, two ovens and a mixer; a handler bags.",
    "warn": "",
    "zones": [
     {
      "x": 2,
      "y": 2,
      "w": 46,
      "h": 17,
      "kind": "chem",
      "label": "Chemistry Stations",
      "count": "4"
     },
     {
      "x": 50,
      "y": 2,
      "w": 48,
      "h": 17,
      "kind": "chem",
      "label": "Lab Ovens",
      "count": "2"
     },
     {
      "x": 2,
      "y": 21,
      "w": 46,
      "h": 17,
      "kind": "mix",
      "label": "Mixing Station",
      "count": "1"
     },
     {
      "x": 50,
      "y": 21,
      "w": 48,
      "h": 17,
      "kind": "pack",
      "label": "Packaging Station",
      "count": "1"
     },
     {
      "x": 2,
      "y": 40,
      "w": 32,
      "h": 18,
      "kind": "bay",
      "label": "Loading bay → rack",
      "count": "1"
     },
     {
      "x": 36,
      "y": 40,
      "w": 34,
      "h": 18,
      "kind": "store",
      "label": "Large storage rack",
      "count": "1"
     },
     {
      "x": 72,
      "y": 40,
      "w": 26,
      "h": 18,
      "kind": "bed",
      "label": "Locker",
      "count": "3"
     }
    ],
    "staffList": [
     [
      "chemist",
      2,
      "4 Chemistry Stations · 2 Lab Ovens + the Mixing Station"
     ],
     [
      "handler",
      1,
      "Packaging and restocking from the bay"
     ]
    ]
   },
   {
    "id": "storage:shrooms",
    "prop": "storage",
    "drug": "shrooms",
    "name": "Storage Unit",
    "sub": "3 workers · 1 loading bay",
    "staff": 3,
    "focus": "Small cold room",
    "note": "A closed unit is easy to keep cold. Supplies come in at the bay; two botanists split spawn and eight beds, a handler bags.",
    "warn": "",
    "zones": [
     {
      "x": 2,
      "y": 2,
      "w": 58,
      "h": 36,
      "kind": "cold",
      "label": "Mushroom Beds + AC",
      "count": "8 + 1"
     },
     {
      "x": 62,
      "y": 2,
      "w": 36,
      "h": 17,
      "kind": "grow",
      "label": "Spawn Station",
      "count": "1"
     },
     {
      "x": 62,
      "y": 21,
      "w": 36,
      "h": 17,
      "kind": "mix",
      "label": "Mixing Station",
      "count": "1"
     },
     {
      "x": 2,
      "y": 40,
      "w": 30,
      "h": 18,
      "kind": "bay",
      "label": "Loading bay → rack",
      "count": "1"
     },
     {
      "x": 34,
      "y": 40,
      "w": 30,
      "h": 18,
      "kind": "pack",
      "label": "Packaging Station",
      "count": "1"
     },
     {
      "x": 66,
      "y": 40,
      "w": 32,
      "h": 18,
      "kind": "bed",
      "label": "Locker",
      "count": "3"
     }
    ],
    "staffList": [
     [
      "botanist",
      2,
      "One on the Spawn Station + 2 beds, one on the other 6 beds"
     ],
     [
      "handler",
      1,
      "Packaging"
     ]
    ]
   },
   {
    "id": "storage:cocaine",
    "prop": "storage",
    "drug": "cocaine",
    "name": "Storage Unit",
    "sub": "3 workers · 1 loading bay",
    "staff": 3,
    "focus": "Small coke line",
    "note": "Coca seeds and gasoline come in at the bay. A botanist grows and dries, a chemist runs the cauldron and oven, a handler bags.",
    "warn": "Coca grows slowly and 8 pots only fill a cauldron batch every so often. The Barn is much better for coke once you can afford it.",
    "zones": [
     {
      "x": 2,
      "y": 2,
      "w": 46,
      "h": 36,
      "kind": "grow",
      "label": "Pots + lights (coca)",
      "count": "8"
     },
     {
      "x": 50,
      "y": 2,
      "w": 22,
      "h": 17,
      "kind": "dry",
      "label": "Drying Rack",
      "count": "1"
     },
     {
      "x": 74,
      "y": 2,
      "w": 24,
      "h": 17,
      "kind": "chem",
      "label": "Cauldron",
      "count": "1"
     },
     {
      "x": 50,
      "y": 21,
      "w": 22,
      "h": 17,
      "kind": "chem",
      "label": "Lab Oven",
      "count": "1"
     },
     {
      "x": 74,
      "y": 21,
      "w": 24,
      "h": 17,
      "kind": "pack",
      "label": "Packaging Station",
      "count": "1"
     },
     {
      "x": 2,
      "y": 40,
      "w": 32,
      "h": 18,
      "kind": "bay",
      "label": "Loading bay → rack",
      "count": "1"
     },
     {
      "x": 36,
      "y": 40,
      "w": 34,
      "h": 18,
      "kind": "store",
      "label": "Large storage rack",
      "count": "1"
     },
     {
      "x": 72,
      "y": 40,
      "w": 26,
      "h": 18,
      "kind": "bed",
      "label": "Locker",
      "count": "3"
     }
    ],
    "staffList": [
     [
      "botanist",
      1,
      "The 8 pots and the Drying Rack"
     ],
     [
      "chemist",
      1,
      "Cauldron and Lab Oven"
     ],
     [
      "handler",
      1,
      "Leaves to the cauldron, then packaging"
     ]
    ]
   },
   {
    "id": "bungalow:weed",
    "prop": "bungalow",
    "drug": "weed",
    "name": "Bungalow",
    "sub": "5 workers · 1 loading bay",
    "staff": 5,
    "focus": "Full weed house",
    "note": "Three botanists on 24 pots, racks to bump quality, a chemist on the mixers and a handler bagging by the bay.",
    "warn": "",
    "zones": [
     {
      "x": 2,
      "y": 2,
      "w": 50,
      "h": 36,
      "kind": "grow",
      "label": "Pots + lights",
      "count": "24"
     },
     {
      "x": 54,
      "y": 2,
      "w": 20,
      "h": 17,
      "kind": "dry",
      "label": "Drying Racks",
      "count": "2"
     },
     {
      "x": 76,
      "y": 2,
      "w": 22,
      "h": 17,
      "kind": "mix",
      "label": "Mixing Stations",
      "count": "2"
     },
     {
      "x": 54,
      "y": 21,
      "w": 20,
      "h": 17,
      "kind": "pack",
      "label": "Packaging Mk2",
      "count": "1"
     },
     {
      "x": 76,
      "y": 21,
      "w": 22,
      "h": 17,
      "kind": "store",
      "label": "Shelf: finished",
      "count": ""
     },
     {
      "x": 2,
      "y": 40,
      "w": 30,
      "h": 18,
      "kind": "store",
      "label": "Supply shelves",
      "count": "3"
     },
     {
      "x": 34,
      "y": 40,
      "w": 30,
      "h": 18,
      "kind": "bed",
      "label": "Lockers",
      "count": "5"
     },
     {
      "x": 66,
      "y": 40,
      "w": 32,
      "h": 18,
      "kind": "bay",
      "label": "Loading bay",
      "count": "1"
     }
    ],
    "staffList": [
     [
      "botanist",
      3,
      "8 pots each (one also loads the drying racks)"
     ],
     [
      "chemist",
      1,
      "Both Mixing Stations"
     ],
     [
      "handler",
      1,
      "Packaging, then finished product to the shelf by the bay"
     ]
    ]
   },
   {
    "id": "bungalow:meth",
    "prop": "bungalow",
    "drug": "meth",
    "name": "Bungalow",
    "sub": "5 workers · 1 loading bay",
    "staff": 5,
    "focus": "Meth house",
    "note": "Four chemistry stations feed three ovens, then two mixers. Three chemists cover the 9 stations; a handler bags.",
    "warn": "",
    "zones": [
     {
      "x": 2,
      "y": 2,
      "w": 46,
      "h": 17,
      "kind": "chem",
      "label": "Chemistry Stations",
      "count": "4"
     },
     {
      "x": 50,
      "y": 2,
      "w": 48,
      "h": 17,
      "kind": "chem",
      "label": "Lab Ovens",
      "count": "3"
     },
     {
      "x": 2,
      "y": 21,
      "w": 46,
      "h": 17,
      "kind": "mix",
      "label": "Mixing Stations",
      "count": "2"
     },
     {
      "x": 50,
      "y": 21,
      "w": 48,
      "h": 17,
      "kind": "pack",
      "label": "Packaging Mk2",
      "count": "1"
     },
     {
      "x": 2,
      "y": 40,
      "w": 30,
      "h": 18,
      "kind": "store",
      "label": "Shelf: Pseudo, Acid, Phosphorus",
      "count": "3"
     },
     {
      "x": 34,
      "y": 40,
      "w": 30,
      "h": 18,
      "kind": "bed",
      "label": "Lockers",
      "count": "5"
     },
     {
      "x": 66,
      "y": 40,
      "w": 32,
      "h": 18,
      "kind": "bay",
      "label": "Loading bay",
      "count": "1"
     }
    ],
    "staffList": [
     [
      "chemist",
      3,
      "4 Chemistry Stations · 3 Lab Ovens + 1 Mixer · 1 Mixer"
     ],
     [
      "handler",
      1,
      "Packaging and restocking the supply shelves from the bay"
     ],
     [
      "cleaner",
      1,
      "Trash cans by the stations"
     ]
    ]
   },
   {
    "id": "bungalow:shrooms",
    "prop": "bungalow",
    "drug": "shrooms",
    "name": "Bungalow",
    "sub": "5 workers · 1 loading bay",
    "staff": 5,
    "focus": "Shroom house",
    "note": "Turn the main room into a cold room with two AC units and ten beds. Two botanists split spawn and beds.",
    "warn": "",
    "zones": [
     {
      "x": 2,
      "y": 2,
      "w": 60,
      "h": 36,
      "kind": "cold",
      "label": "Mushroom Beds + AC",
      "count": "10 + 2"
     },
     {
      "x": 64,
      "y": 2,
      "w": 34,
      "h": 17,
      "kind": "grow",
      "label": "Spawn Station",
      "count": "1"
     },
     {
      "x": 64,
      "y": 21,
      "w": 34,
      "h": 17,
      "kind": "mix",
      "label": "Mixing Stations",
      "count": "2"
     },
     {
      "x": 2,
      "y": 40,
      "w": 22,
      "h": 18,
      "kind": "pack",
      "label": "Packaging Mk2",
      "count": "1"
     },
     {
      "x": 26,
      "y": 40,
      "w": 24,
      "h": 18,
      "kind": "store",
      "label": "Shelf: spores, grain, substrate",
      "count": "2"
     },
     {
      "x": 52,
      "y": 40,
      "w": 22,
      "h": 18,
      "kind": "bed",
      "label": "Lockers",
      "count": "5"
     },
     {
      "x": 76,
      "y": 40,
      "w": 22,
      "h": 18,
      "kind": "bay",
      "label": "Loading bay",
      "count": "1"
     }
    ],
    "staffList": [
     [
      "botanist",
      2,
      "One on the Spawn Station + 3 beds, one on the other 7 beds"
     ],
     [
      "chemist",
      1,
      "Both Mixing Stations"
     ],
     [
      "handler",
      1,
      "Packaging"
     ],
     [
      "cleaner",
      1,
      "Trash cans"
     ]
    ]
   },
   {
    "id": "bungalow:cocaine",
    "prop": "bungalow",
    "drug": "cocaine",
    "name": "Bungalow",
    "sub": "5 workers · 1 loading bay",
    "staff": 5,
    "focus": "Mid-size coke line",
    "note": "Sixteen coca pots and two racks for the botanists; one chemist runs the cauldron, oven and mixer.",
    "warn": "",
    "zones": [
     {
      "x": 2,
      "y": 2,
      "w": 46,
      "h": 36,
      "kind": "grow",
      "label": "Pots + lights (coca)",
      "count": "16"
     },
     {
      "x": 50,
      "y": 2,
      "w": 22,
      "h": 17,
      "kind": "dry",
      "label": "Drying Racks",
      "count": "2"
     },
     {
      "x": 74,
      "y": 2,
      "w": 24,
      "h": 17,
      "kind": "chem",
      "label": "Cauldron + Lab Oven",
      "count": "1 + 1"
     },
     {
      "x": 50,
      "y": 21,
      "w": 22,
      "h": 17,
      "kind": "mix",
      "label": "Mixing Station",
      "count": "1"
     },
     {
      "x": 74,
      "y": 21,
      "w": 24,
      "h": 17,
      "kind": "pack",
      "label": "Packaging Mk2",
      "count": "1"
     },
     {
      "x": 2,
      "y": 40,
      "w": 30,
      "h": 18,
      "kind": "store",
      "label": "Shelf: seeds, gas, ingredients",
      "count": "3"
     },
     {
      "x": 34,
      "y": 40,
      "w": 30,
      "h": 18,
      "kind": "bed",
      "label": "Lockers",
      "count": "5"
     },
     {
      "x": 66,
      "y": 40,
      "w": 32,
      "h": 18,
      "kind": "bay",
      "label": "Loading bay",
      "count": "1"
     }
    ],
    "staffList": [
     [
      "botanist",
      2,
      "8 pots each, plus the drying racks"
     ],
     [
      "chemist",
      1,
      "Cauldron, Lab Oven and Mixing Station"
     ],
     [
      "handler",
      1,
      "Dried leaves to the cauldron, then packaging"
     ],
     [
      "cleaner",
      1,
      "Trash cans near the grow area"
     ]
    ]
   },
   {
    "id": "barn:weed",
    "prop": "barn",
    "drug": "weed",
    "name": "The Barn",
    "sub": "10 workers · 2 loading bays",
    "staff": 10,
    "focus": "Weed farm",
    "note": "Five botanists on 40 pots in the main hall, drying racks for quality, and a mixing and packing line by the bays.",
    "warn": "",
    "zones": [
     {
      "x": 2,
      "y": 2,
      "w": 56,
      "h": 36,
      "kind": "grow",
      "label": "Pots + lights",
      "count": "40"
     },
     {
      "x": 60,
      "y": 2,
      "w": 18,
      "h": 16,
      "kind": "dry",
      "label": "Drying Racks",
      "count": "4"
     },
     {
      "x": 80,
      "y": 2,
      "w": 18,
      "h": 16,
      "kind": "mix",
      "label": "Mixing Mk2",
      "count": "2"
     },
     {
      "x": 60,
      "y": 20,
      "w": 38,
      "h": 16,
      "kind": "pack",
      "label": "Packaging Mk2",
      "count": "2"
     },
     {
      "x": 2,
      "y": 40,
      "w": 34,
      "h": 18,
      "kind": "store",
      "label": "Supply shelves",
      "count": "4"
     },
     {
      "x": 38,
      "y": 40,
      "w": 22,
      "h": 18,
      "kind": "store",
      "label": "Shelf: finished",
      "count": "2"
     },
     {
      "x": 62,
      "y": 40,
      "w": 16,
      "h": 18,
      "kind": "bed",
      "label": "Lockers",
      "count": "10"
     },
     {
      "x": 80,
      "y": 40,
      "w": 18,
      "h": 18,
      "kind": "bay",
      "label": "Loading bays",
      "count": "2"
     }
    ],
    "staffList": [
     [
      "botanist",
      5,
      "8 pots each (one also on the drying racks)"
     ],
     [
      "chemist",
      1,
      "Both Mixing Stations"
     ],
     [
      "handler",
      3,
      "Two on packaging, one moving buds racks → mixers"
     ],
     [
      "cleaner",
      1,
      "Trash cans around the hall"
     ]
    ]
   },
   {
    "id": "barn:meth",
    "prop": "barn",
    "drug": "meth",
    "name": "The Barn",
    "sub": "10 workers · 2 loading bays",
    "staff": 10,
    "focus": "Big meth line",
    "note": "Plenty of floor for eight chemistry stations, four ovens and four Mk2 mixers. Four chemists cover the 16 stations.",
    "warn": "",
    "zones": [
     {
      "x": 2,
      "y": 2,
      "w": 46,
      "h": 16,
      "kind": "chem",
      "label": "Chemistry Stations",
      "count": "8"
     },
     {
      "x": 50,
      "y": 2,
      "w": 30,
      "h": 16,
      "kind": "chem",
      "label": "Lab Ovens",
      "count": "4"
     },
     {
      "x": 82,
      "y": 2,
      "w": 16,
      "h": 16,
      "kind": "store",
      "label": "Pseudo/Acid/Phos",
      "count": "3"
     },
     {
      "x": 2,
      "y": 20,
      "w": 46,
      "h": 16,
      "kind": "mix",
      "label": "Mixing Station Mk2 row",
      "count": "4"
     },
     {
      "x": 50,
      "y": 20,
      "w": 48,
      "h": 16,
      "kind": "pack",
      "label": "Packaging Mk2",
      "count": "3"
     },
     {
      "x": 2,
      "y": 38,
      "w": 40,
      "h": 20,
      "kind": "store",
      "label": "Mix ingredient shelves",
      "count": "3"
     },
     {
      "x": 44,
      "y": 38,
      "w": 16,
      "h": 20,
      "kind": "bed",
      "label": "Lockers",
      "count": "10"
     },
     {
      "x": 62,
      "y": 38,
      "w": 36,
      "h": 20,
      "kind": "bay",
      "label": "Loading bays",
      "count": "2"
     }
    ],
    "staffList": [
     [
      "chemist",
      4,
      "4 stations each: 2 on cooking, 1 on ovens, 1 on mixers"
     ],
     [
      "handler",
      4,
      "Three on packaging, one restocking from the bays"
     ],
     [
      "cleaner",
      1,
      "Covers the hall"
     ],
     [
      "",
      1,
      "Spare slot"
     ]
    ]
   },
   {
    "id": "barn:shrooms",
    "prop": "barn",
    "drug": "shrooms",
    "name": "The Barn",
    "sub": "10 workers · 2 loading bays",
    "staff": 10,
    "focus": "Shroom farm",
    "note": "Wall off most of the hall as a cold room with two AC units and sixteen beds, fed by two spawn stations.",
    "warn": "",
    "zones": [
     {
      "x": 2,
      "y": 2,
      "w": 60,
      "h": 36,
      "kind": "cold",
      "label": "Mushroom Beds + AC",
      "count": "16 + 2"
     },
     {
      "x": 64,
      "y": 2,
      "w": 34,
      "h": 16,
      "kind": "grow",
      "label": "Spawn Stations",
      "count": "2"
     },
     {
      "x": 64,
      "y": 20,
      "w": 34,
      "h": 18,
      "kind": "mix",
      "label": "Mixing Mk2",
      "count": "2"
     },
     {
      "x": 2,
      "y": 40,
      "w": 26,
      "h": 18,
      "kind": "pack",
      "label": "Packaging Mk2",
      "count": "2"
     },
     {
      "x": 30,
      "y": 40,
      "w": 26,
      "h": 18,
      "kind": "store",
      "label": "Shelf: spores, grain, substrate",
      "count": "3"
     },
     {
      "x": 58,
      "y": 40,
      "w": 18,
      "h": 18,
      "kind": "bed",
      "label": "Lockers",
      "count": "10"
     },
     {
      "x": 78,
      "y": 40,
      "w": 20,
      "h": 18,
      "kind": "bay",
      "label": "Loading bays",
      "count": "2"
     }
    ],
    "staffList": [
     [
      "botanist",
      4,
      "One on the spawn stations, three on the beds (about 5–6 each)"
     ],
     [
      "chemist",
      1,
      "Both Mixing Stations"
     ],
     [
      "handler",
      3,
      "Two on packaging, one restocking"
     ],
     [
      "cleaner",
      1,
      "Trash cans"
     ],
     [
      "",
      1,
      "Spare slot"
     ]
    ]
   },
   {
    "id": "barn:cocaine",
    "prop": "barn",
    "drug": "cocaine",
    "name": "The Barn",
    "sub": "10 workers · 2 loading bays",
    "staff": 10,
    "focus": "Coke farm",
    "note": "The Barn's best use: 32 coca pots, four drying racks, two cauldrons and two ovens, with mixing and packing by the bays.",
    "warn": "",
    "zones": [
     {
      "x": 2,
      "y": 2,
      "w": 50,
      "h": 34,
      "kind": "grow",
      "label": "Pots + lights (coca)",
      "count": "32"
     },
     {
      "x": 54,
      "y": 2,
      "w": 20,
      "h": 16,
      "kind": "dry",
      "label": "Drying Racks",
      "count": "4"
     },
     {
      "x": 76,
      "y": 2,
      "w": 22,
      "h": 16,
      "kind": "chem",
      "label": "Cauldrons + Lab Ovens",
      "count": "2 + 2"
     },
     {
      "x": 54,
      "y": 20,
      "w": 20,
      "h": 16,
      "kind": "mix",
      "label": "Mixing Mk2",
      "count": "2"
     },
     {
      "x": 76,
      "y": 20,
      "w": 22,
      "h": 16,
      "kind": "pack",
      "label": "Packaging Mk2",
      "count": "2"
     },
     {
      "x": 2,
      "y": 38,
      "w": 34,
      "h": 20,
      "kind": "store",
      "label": "Shelf: seeds, gasoline",
      "count": "3"
     },
     {
      "x": 38,
      "y": 38,
      "w": 22,
      "h": 20,
      "kind": "store",
      "label": "Mix ingredient shelves",
      "count": "2"
     },
     {
      "x": 62,
      "y": 38,
      "w": 16,
      "h": 20,
      "kind": "bed",
      "label": "Lockers",
      "count": "10"
     },
     {
      "x": 80,
      "y": 38,
      "w": 18,
      "h": 20,
      "kind": "bay",
      "label": "Loading bays",
      "count": "2"
     }
    ],
    "staffList": [
     [
      "botanist",
      4,
      "8 pots each (two also load the drying racks)"
     ],
     [
      "chemist",
      2,
      "One on 2 Cauldrons + 2 Lab Ovens, one on both mixers"
     ],
     [
      "handler",
      3,
      "One moving leaves racks → cauldrons, two on packaging"
     ],
     [
      "cleaner",
      1,
      "Trash cans around the hall"
     ]
    ]
   },
   {
    "id": "warehouse:weed",
    "prop": "warehouse",
    "drug": "weed",
    "name": "Docks Warehouse",
    "sub": "12 workers · 2 loading bays · no sink",
    "staff": 12,
    "focus": "Weed with sprinklers",
    "note": "Rows of pots on sprinklers, racks for quality, and a mixing and packing line at the bays.",
    "warn": "No sink, so watering is the hard part: put a sprinkler on every pot (or use a soil pourer) and keep them topped up. The Barn is easier for weed.",
    "zones": [
     {
      "x": 2,
      "y": 2,
      "w": 56,
      "h": 34,
      "kind": "grow",
      "label": "Pots + sprinklers",
      "count": "40"
     },
     {
      "x": 60,
      "y": 2,
      "w": 18,
      "h": 16,
      "kind": "dry",
      "label": "Drying Racks",
      "count": "4"
     },
     {
      "x": 80,
      "y": 2,
      "w": 18,
      "h": 16,
      "kind": "mix",
      "label": "Mixing Mk2",
      "count": "2"
     },
     {
      "x": 60,
      "y": 20,
      "w": 38,
      "h": 16,
      "kind": "pack",
      "label": "Packaging Mk2",
      "count": "2"
     },
     {
      "x": 2,
      "y": 38,
      "w": 30,
      "h": 20,
      "kind": "store",
      "label": "Shelf: seeds, soil, ingredients",
      "count": "4"
     },
     {
      "x": 34,
      "y": 38,
      "w": 24,
      "h": 20,
      "kind": "store",
      "label": "Shelf: finished",
      "count": "2"
     },
     {
      "x": 60,
      "y": 38,
      "w": 14,
      "h": 20,
      "kind": "bed",
      "label": "Lockers",
      "count": "12"
     },
     {
      "x": 76,
      "y": 38,
      "w": 22,
      "h": 20,
      "kind": "bay",
      "label": "Loading bays",
      "count": "2"
     }
    ],
    "staffList": [
     [
      "botanist",
      5,
      "8 pots each (one also on the racks)"
     ],
     [
      "chemist",
      1,
      "Both Mixing Stations"
     ],
     [
      "handler",
      4,
      "Three on packaging, one restocking"
     ],
     [
      "cleaner",
      1,
      "Covers the floor"
     ],
     [
      "",
      1,
      "Spare slot"
     ]
    ]
   },
   {
    "id": "warehouse:meth",
    "prop": "warehouse",
    "drug": "meth",
    "name": "Docks Warehouse",
    "sub": "12 workers · 2 loading bays · no sink",
    "staff": 12,
    "focus": "Meth factory + mixing line",
    "note": "Built for volume: chemistry stations feeding ovens, a row of Mk2 mixers, a second cook line, and handlers packing at the bays.",
    "warn": "",
    "zones": [
     {
      "x": 2,
      "y": 2,
      "w": 46,
      "h": 16,
      "kind": "chem",
      "label": "Chemistry Stations",
      "count": "4"
     },
     {
      "x": 50,
      "y": 2,
      "w": 30,
      "h": 16,
      "kind": "chem",
      "label": "Lab Ovens",
      "count": "3"
     },
     {
      "x": 82,
      "y": 2,
      "w": 16,
      "h": 16,
      "kind": "store",
      "label": "Pseudo/Acid/Phos shelf",
      "count": ""
     },
     {
      "x": 2,
      "y": 20,
      "w": 46,
      "h": 16,
      "kind": "mix",
      "label": "Mixing Station Mk2 row",
      "count": "4"
     },
     {
      "x": 50,
      "y": 20,
      "w": 48,
      "h": 16,
      "kind": "chem",
      "label": "Extra cook line (expand here)",
      "count": "2 + 1"
     },
     {
      "x": 2,
      "y": 38,
      "w": 30,
      "h": 20,
      "kind": "pack",
      "label": "Packaging Mk2",
      "count": "3"
     },
     {
      "x": 34,
      "y": 38,
      "w": 24,
      "h": 20,
      "kind": "store",
      "label": "Mix ingredient shelves",
      "count": "3"
     },
     {
      "x": 60,
      "y": 38,
      "w": 14,
      "h": 20,
      "kind": "bed",
      "label": "Lockers",
      "count": "12"
     },
     {
      "x": 76,
      "y": 38,
      "w": 22,
      "h": 20,
      "kind": "bay",
      "label": "Loading bays",
      "count": "2"
     }
    ],
    "staffList": [
     [
      "chemist",
      5,
      "4 Chemistry Stations · 3 Lab Ovens + 1 Mixer · 3 Mixers · the extra line (2 people)"
     ],
     [
      "handler",
      5,
      "Four on packaging, one restocking shelves from the bays"
     ],
     [
      "cleaner",
      1,
      "Covers the whole floor"
     ],
     [
      "",
      1,
      "Spare slot: another chemist if the ovens back up"
     ]
    ]
   },
   {
    "id": "warehouse:shrooms",
    "prop": "warehouse",
    "drug": "shrooms",
    "name": "Docks Warehouse",
    "sub": "12 workers · 2 loading bays · no sink",
    "staff": 12,
    "focus": "Big cold room",
    "note": "Section off a cold room with two AC units and twenty beds; spawn, mix and pack along the far wall.",
    "warn": "No sink here. Check your botanists can keep the beds misted; if they can't, the Barn is the better shroom farm.",
    "zones": [
     {
      "x": 2,
      "y": 2,
      "w": 60,
      "h": 36,
      "kind": "cold",
      "label": "Mushroom Beds + AC",
      "count": "20 + 2"
     },
     {
      "x": 64,
      "y": 2,
      "w": 34,
      "h": 16,
      "kind": "grow",
      "label": "Spawn Stations",
      "count": "2"
     },
     {
      "x": 64,
      "y": 20,
      "w": 34,
      "h": 18,
      "kind": "mix",
      "label": "Mixing Mk2",
      "count": "2"
     },
     {
      "x": 2,
      "y": 40,
      "w": 26,
      "h": 18,
      "kind": "pack",
      "label": "Packaging Mk2",
      "count": "2"
     },
     {
      "x": 30,
      "y": 40,
      "w": 26,
      "h": 18,
      "kind": "store",
      "label": "Shelf: spores, grain, substrate",
      "count": "3"
     },
     {
      "x": 58,
      "y": 40,
      "w": 18,
      "h": 18,
      "kind": "bed",
      "label": "Lockers",
      "count": "12"
     },
     {
      "x": 78,
      "y": 40,
      "w": 20,
      "h": 18,
      "kind": "bay",
      "label": "Loading bays",
      "count": "2"
     }
    ],
    "staffList": [
     [
      "botanist",
      5,
      "One on the spawn stations, four on the beds"
     ],
     [
      "chemist",
      1,
      "Both Mixing Stations"
     ],
     [
      "handler",
      4,
      "Three on packaging, one restocking"
     ],
     [
      "cleaner",
      1,
      "Trash cans"
     ],
     [
      "",
      1,
      "Spare slot"
     ]
    ]
   },
   {
    "id": "warehouse:cocaine",
    "prop": "warehouse",
    "drug": "cocaine",
    "name": "Docks Warehouse",
    "sub": "12 workers · 2 loading bays · no sink",
    "staff": 12,
    "focus": "Coke line with sprinklers",
    "note": "Coca pots on sprinklers, drying racks, two cauldrons and two ovens, with mixing and packing at the bays.",
    "warn": "No sink, so the coca pots need sprinklers (or a soil pourer). The Barn is the better coke farm.",
    "zones": [
     {
      "x": 2,
      "y": 2,
      "w": 50,
      "h": 34,
      "kind": "grow",
      "label": "Pots + sprinklers (coca)",
      "count": "32"
     },
     {
      "x": 54,
      "y": 2,
      "w": 20,
      "h": 16,
      "kind": "dry",
      "label": "Drying Racks",
      "count": "3"
     },
     {
      "x": 76,
      "y": 2,
      "w": 22,
      "h": 16,
      "kind": "chem",
      "label": "Cauldrons + Lab Ovens",
      "count": "2 + 2"
     },
     {
      "x": 54,
      "y": 20,
      "w": 20,
      "h": 16,
      "kind": "mix",
      "label": "Mixing Mk2",
      "count": "2"
     },
     {
      "x": 76,
      "y": 20,
      "w": 22,
      "h": 16,
      "kind": "pack",
      "label": "Packaging Mk2",
      "count": "2"
     },
     {
      "x": 2,
      "y": 38,
      "w": 34,
      "h": 20,
      "kind": "store",
      "label": "Shelf: seeds, gasoline",
      "count": "3"
     },
     {
      "x": 38,
      "y": 38,
      "w": 20,
      "h": 20,
      "kind": "store",
      "label": "Mix ingredient shelves",
      "count": "2"
     },
     {
      "x": 60,
      "y": 38,
      "w": 16,
      "h": 20,
      "kind": "bed",
      "label": "Lockers",
      "count": "12"
     },
     {
      "x": 78,
      "y": 38,
      "w": 20,
      "h": 20,
      "kind": "bay",
      "label": "Loading bays",
      "count": "2"
     }
    ],
    "staffList": [
     [
      "botanist",
      4,
      "8 pots each (one also on the racks)"
     ],
     [
      "chemist",
      2,
      "One on the cauldrons + ovens, one on the mixers"
     ],
     [
      "handler",
      4,
      "One moving leaves to the cauldrons, three on packaging"
     ],
     [
      "cleaner",
      1,
      "Covers the floor"
     ],
     [
      "",
      1,
      "Spare slot"
     ]
    ]
   }
  ],

  /* Calculator numbers */
  calc: {
    weed: { containers: { tent: 8, pot: 12, pgr: 16 }, seed: { 'og-kush': 30, 'sour-diesel': 35, 'green-crack': 40, gdp: 45 }, perBotanist: 8 },
    cocaine: { containers: { tent: 6, pot: 12, pgr: 18 }, seed: 80, leavesPerBatch: 20, batch: 10, gas: 5, perBotanist: 8 },
    meth: { batch: 10, pseudo: 80, pseudoGrades: { low: ['Low-Quality Pseudo', 60], std: ['Pseudo', 80], high: ['High-Quality Pseudo', 110] }, acid: 40, phos: 40 },
    shrooms: { perBed: 16, kit: 200 },
    perChemist: 4,
  },
};
