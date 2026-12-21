/* Hyland Cookbook — production chains, worker info and suggested layouts (Schedule I v0.4.x).
   Times are in-game hours; 1 in-game hour is about 1 real minute. Yields and times come from
   community testing and can shift between patches. */

window.PRODUCTION = {
  workers: [
    { id: 'botanist', name: 'Botanist', icon: '🧑‍🌾', wage: 200, does: 'Plants, waters and harvests pots, tents and coca. Also runs drying racks, mushroom spawn stations and beds.', cap: 'Up to 8 plants each' },
    { id: 'chemist', name: 'Chemist', icon: '🧑‍🔬', wage: 300, does: 'Runs chemistry stations, lab ovens, cauldrons and mixing stations.', cap: 'Up to 4 stations each' },
    { id: 'handler', name: 'Handler', icon: '📦', wage: 200, does: 'Packages product and moves items between shelves and stations on the routes you set.', cap: 'A few packaging stations plus routes' },
    { id: 'cleaner', name: 'Cleaner', icon: '🧹', wage: 100, does: 'Empties the trash cans you assign so the property stays clean.', cap: 'Its assigned trash cans' },
  ],
  hiring: [
    'Hire at Manny in the Warehouse (Northtown). Each worker has a one-time hiring fee plus a daily wage.',
    'Every worker needs a bed or locker at the property, and their wage goes in the briefcase there. Pay ahead or they stop working.',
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
        { title: 'Water and grow', where: 'About 6 in-game hours', detail: 'Keep it watered. Better lights speed it up: LED ($80) about 15% faster, Full Spectrum (Peddler V) faster still.' },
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
        { title: 'Get ingredients', where: 'Shirley Watts (Pseudo), Oscar (Acid, Phosphorus)', detail: 'Pseudo about $60–80 depending on quality (High-Quality Pseudo at Bagman V). Acid and Phosphorus $40 each.' },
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
        { title: 'Harvest', where: 'Trimmers', detail: 'Roughly 16 shrooms per bed.' },
        { title: 'Mix and package', where: 'Mixing + Packaging Stations', detail: 'Raw shrooms sell for $65 with no base effect, so even one mix (Viagor) pays.' },
      ],
    },
    cocaine: {
      name: 'Cocaine', icon: '❄️', product: 'cocaine', unit: 'gram',
      summary: 'Coca seed → grow → dry → cauldron with gasoline → lab oven → mix → package. Slowest chain, highest value.',
      steps: [
        { title: 'Buy coca seeds', where: 'Salvador Moreno (Docks, Enforcer I)', detail: '$80 per seed.' },
        { title: 'Grow coca', where: 'Pots under lights', detail: 'About 9 leaves per plant in a pot (6 in a tent), up to 16 with PGR. Coca has the longest grow time in the game.' },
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

  /* Suggested layouts. Diagrams are schematic (zones, not exact walls). Grid is 100 × 60. */
  layouts: [
    {
      id: 'motel', name: 'Motel Room', sub: '0 workers · no loading bay', staff: 0, focus: 'First weed grow, all by you',
      note: 'Tiny and no workers. Fit a few tents, bag at the packaging station and sell. Later it\'s a handy stash next to your Northtown dealer.',
      zones: [
        { x: 2, y: 2, w: 60, h: 38, kind: 'grow', label: 'Grow Tents', count: '2–3' },
        { x: 64, y: 2, w: 34, h: 18, kind: 'pack', label: 'Packaging Station', count: '1' },
        { x: 64, y: 22, w: 34, h: 18, kind: 'store', label: 'Shelf', count: '1' },
        { x: 2, y: 42, w: 60, h: 16, kind: 'bed', label: 'Your bed', count: '' },
        { x: 64, y: 42, w: 34, h: 16, kind: 'mix', label: 'Mixing Station (Hoodlum I)', count: '1' },
      ],
      staffList: [],
    },
    {
      id: 'sweatshop', name: 'Sweatshop', sub: '1 worker · no loading bay', staff: 1, focus: 'Weed plus your first mixing',
      note: 'Upstairs from the Fat Dragon. One botanist keeps the tents going while you mix, bag and sell.',
      zones: [
        { x: 2, y: 2, w: 58, h: 36, kind: 'grow', label: 'Grow Tents', count: '4–6' },
        { x: 62, y: 2, w: 36, h: 17, kind: 'mix', label: 'Mixing Station', count: '1' },
        { x: 62, y: 21, w: 36, h: 17, kind: 'pack', label: 'Packaging Station', count: '1' },
        { x: 2, y: 40, w: 40, h: 18, kind: 'store', label: 'Shelf: seeds, soil, ingredients', count: '' },
        { x: 44, y: 40, w: 26, h: 18, kind: 'bed', label: 'Worker bed', count: '1' },
        { x: 72, y: 40, w: 26, h: 18, kind: 'store', label: 'Shelf: finished', count: '' },
      ],
      staffList: [['botanist', 1, 'Waters and harvests the tents']],
    },
    {
      id: 'storage', name: 'Storage Unit', sub: '1 worker · 1 loading bay', staff: 1, focus: 'Supply depot + small grow',
      note: 'Point the loading bay at a large storage rack so supply deliveries land on the shelf. One handler can feed your other properties from here, or a botanist can run a few pots.',
      zones: [
        { x: 2, y: 2, w: 44, h: 36, kind: 'store', label: 'Large storage racks', count: '2' },
        { x: 48, y: 2, w: 50, h: 36, kind: 'grow', label: 'Pots + lights', count: '4' },
        { x: 2, y: 40, w: 30, h: 18, kind: 'bay', label: 'Loading bay → rack', count: '1' },
        { x: 34, y: 40, w: 30, h: 18, kind: 'pack', label: 'Packaging Station', count: '1' },
        { x: 66, y: 40, w: 32, h: 18, kind: 'bed', label: 'Locker', count: '1' },
      ],
      staffList: [['handler', 1, 'Packaging, and moving supplies from the racks (or swap for a botanist on the pots)']],
    },
    {
      id: 'bungalow', name: 'Bungalow', sub: '5 workers · 1 loading bay', staff: 5, focus: 'Weed + small meth line',
      note: 'The classic first real setup: 16 pots of weed plus one meth cook line, with everything mixed and bagged on site.',
      zones: [
        { x: 2, y: 2, w: 46, h: 36, kind: 'grow', label: 'Pots + lights', count: '16' },
        { x: 50, y: 2, w: 22, h: 17, kind: 'chem', label: 'Chemistry Station', count: '1' },
        { x: 74, y: 2, w: 24, h: 17, kind: 'chem', label: 'Lab Oven', count: '1' },
        { x: 50, y: 21, w: 22, h: 17, kind: 'mix', label: 'Mixing Stations', count: '2' },
        { x: 74, y: 21, w: 24, h: 17, kind: 'pack', label: 'Packaging Mk2', count: '1' },
        { x: 2, y: 40, w: 30, h: 18, kind: 'store', label: 'Supply shelves', count: '3' },
        { x: 34, y: 40, w: 30, h: 18, kind: 'bed', label: 'Beds / lockers', count: '5' },
        { x: 66, y: 40, w: 32, h: 18, kind: 'bay', label: 'Loading bay', count: '1' },
      ],
      staffList: [
        ['botanist', 2, '8 pots each'],
        ['chemist', 1, 'Chemistry Station, Lab Oven and both Mixing Stations (4 stations)'],
        ['handler', 1, 'Packaging Station, moves finished product to the shelf by the bay'],
        ['cleaner', 1, 'Trash cans near the grow area'],
      ],
    },
    {
      id: 'barn', name: 'The Barn', sub: '10 workers · 2 loading bays', staff: 10, focus: 'Coca + weed farm, shroom cold room',
      note: 'Lots of floor space: grow coca and weed in the main hall, run a cauldron and ovens, and wall off a cold room for shrooms.',
      zones: [
        { x: 2, y: 2, w: 50, h: 34, kind: 'grow', label: 'Pots + lights (coca/weed)', count: '24' },
        { x: 54, y: 2, w: 20, h: 16, kind: 'dry', label: 'Drying Racks', count: '2' },
        { x: 76, y: 2, w: 22, h: 16, kind: 'chem', label: 'Cauldron + Lab Ovens', count: '1 + 2' },
        { x: 54, y: 20, w: 20, h: 16, kind: 'mix', label: 'Mixing Mk2', count: '2' },
        { x: 76, y: 20, w: 22, h: 16, kind: 'pack', label: 'Packaging Mk2', count: '2' },
        { x: 2, y: 38, w: 34, h: 20, kind: 'cold', label: 'Cold room: spawn station + beds + AC', count: '1 + 6' },
        { x: 38, y: 38, w: 22, h: 20, kind: 'store', label: 'Supply shelves', count: '4' },
        { x: 62, y: 38, w: 16, h: 20, kind: 'bed', label: 'Lockers', count: '10' },
        { x: 80, y: 38, w: 18, h: 20, kind: 'bay', label: 'Loading bays', count: '2' },
      ],
      staffList: [
        ['botanist', 4, '3 on the 24 pots (8 each), 1 on the shroom spawn station and beds'],
        ['chemist', 2, 'One on the Cauldron + 2 Lab Ovens + 1 Mixing Station, one on the other Mixing Station'],
        ['handler', 3, 'Two on packaging, one moving leaves from the racks to the cauldron'],
        ['cleaner', 1, 'Trash cans around the hall'],
      ],
    },
    {
      id: 'warehouse', name: 'Docks Warehouse', sub: '10 workers · 2 loading bays · no sink', staff: 10, focus: 'Meth factory + mixing line',
      note: 'Built for volume: four chemistry stations feeding three ovens, a row of Mk2 mixers, and handlers packing at the bays. No sink, so if you grow here, plan pot sprinklers or a soil pourer.',
      zones: [
        { x: 2, y: 2, w: 46, h: 16, kind: 'chem', label: 'Chemistry Stations', count: '4' },
        { x: 50, y: 2, w: 30, h: 16, kind: 'chem', label: 'Lab Ovens', count: '3' },
        { x: 82, y: 2, w: 16, h: 16, kind: 'store', label: 'Pseudo/Acid/Phos shelf', count: '' },
        { x: 2, y: 20, w: 46, h: 16, kind: 'mix', label: 'Mixing Station Mk2 row', count: '4' },
        { x: 50, y: 20, w: 48, h: 16, kind: 'grow', label: 'Pots + sprinklers (weed side line)', count: '8' },
        { x: 2, y: 38, w: 30, h: 20, kind: 'pack', label: 'Packaging Mk2', count: '3' },
        { x: 34, y: 38, w: 24, h: 20, kind: 'store', label: 'Mix ingredient shelves', count: '3' },
        { x: 60, y: 38, w: 14, h: 20, kind: 'bed', label: 'Lockers', count: '10' },
        { x: 76, y: 38, w: 22, h: 20, kind: 'bay', label: 'Loading bays', count: '2' },
      ],
      staffList: [
        ['chemist', 3, '4 Chemistry Stations · 3 Lab Ovens + 1 Mixer · 3 Mixers'],
        ['botanist', 1, 'The 8-pot weed side line'],
        ['handler', 4, 'Three on packaging, one restocking shelves from the bays'],
        ['cleaner', 1, 'Covers the whole floor'],
        ['', 1, 'Spare slot: another chemist if the ovens back up'],
      ],
    },
  ],

  /* Calculator numbers */
  calc: {
    weed: { containers: { tent: 8, pot: 12, pgr: 16 }, seed: { 'og-kush': 30, 'sour-diesel': 35, 'green-crack': 40, gdp: 45 }, perBotanist: 8 },
    cocaine: { containers: { tent: 6, pot: 9, pgr: 16 }, seed: 80, leavesPerBatch: 20, batch: 10, gas: 5, perBotanist: 8 },
    meth: { batch: 10, pseudo: 70, acid: 40, phos: 40 },
    shrooms: { perBed: 16, kit: 200 },
    perChemist: 4,
  },
};
