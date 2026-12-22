/* Hyland Cookbook — game guide content.
   Checked against patches up to v0.4.6 (July 2026). Early Access changes things;
   the crew can add corrections in Crew Tips. */

window.GUIDE = [
  {
    id: 'start', title: 'Getting started', icon: '🚀',
    blocks: [
      { h: 'First hours', list: [
        'You start in the Motel Room in Northtown with a few OG Kush seeds. Grow, trim, bag, sell.',
        'Customers text you for deals. Unlock new customers by handing out free samples to people connected to your existing customers.',
        'Package at the Packaging Station: baggies hold 1 unit, jars hold 5.',
        'Rank up by selling. New ranks unlock new seeds, equipment, ingredients and regions.',
      ]},
      { h: 'Mixing basics', list: [
        'Mixing unlocks at Hoodlum I. Buy the Mixing Station at Dan\'s Hardware ($500). The Mixing Station Mk2 at Oscar\'s (Warehouse) is much faster.',
        'Each unit of product uses one unit of the ingredient. Ten baggies of weed need ten Cukes.',
        'Every ingredient does two things: it converts effects already in the product, then adds its own effect.',
        'A product can hold 8 effects. Once full, ingredients only convert effects.',
        'Order matters. Cuke then Banana is not the same as Banana then Cuke.',
        'Sell price = base price × (1 + sum of effect multipliers). Weed $35, Shrooms $65, Meth $70, Cocaine $150.',
        'Bad effects (Toxic, Paranoia, Laxative, Smelly, etc.) add nothing to the price. Keep converting them away.',
        'Every ingredient is sold at the Gas-Mart.',
      ]},
      { h: 'Pricing tips', list: [
        'Customers each have favorite effects (check their contact in your phone). Matching them makes them happier and more loyal.',
        'Use Mix Lab → Find a recipe to hit a customer\'s favorite effects cheaply.',
        'A huge markup can be a hard sell. Price near the market value the game shows you.',
        'Deals closed in the rain pay a small bonus (Weather Update, v0.4.4).',
      ]},
    ],
  },
  {
    id: 'ranks', title: 'Ranks & unlocks', icon: '⭐',
    table: {
      head: ['Rank', 'Unlocks'],
      rows: [
        ['Street Rat I', 'Start. Northtown.'],
        ['Street Rat III', 'Jars, PGR, Speed Grow'],
        ['Street Rat IV', 'Sour Diesel seeds, Fertilizer, Long-Life Soil, LED Grow Light, Moisture-Preserving Pot'],
        ['Street Rat V', 'Electric Plant Trimmers, Pot Sprinkler'],
        ['Hoodlum I', 'Mixing Station · Westville region · Cuke, Banana, Paracetamol, Donut'],
        ['Hoodlum II', 'Green Crack seeds, Soil Pourer, Viagor'],
        ['Hoodlum III', 'Extra Long-Life Soil, Mouth Wash'],
        ['Hoodlum IV', 'Granddaddy Purple seeds, Flu Medicine'],
        ['Hoodlum V', 'Packaging Station Mk2, Gasoline'],
        ['Peddler I', 'Energy Drink'],
        ['Peddler II', 'Motor Oil'],
        ['Peddler III', 'Mega Bean'],
        ['Peddler IV', 'Chili'],
        ['Peddler V', 'Full Spectrum Grow Light, Battery'],
        ['Hustler I', 'Downtown region · Iodine · path to Fungal Phil (Shrooms)'],
        ['Hustler II', 'Addy'],
        ['Hustler III', 'Drying Rack, Pseudo, Horse Semen'],
        ['Bagman V', 'Brick Press, High-Quality Pseudo'],
        ['Enforcer I', 'Docks region · Cauldron · Coca seeds (Cocaine)'],
        ['Block Boss I', 'Suburbia region'],
        ['Baron I', 'Uptown region'],
        ['Kingpin', 'Final rank, keeps levelling'],
      ],
    },
  },
  {
    id: 'regions', title: 'Regions & dealers', icon: '🗺️',
    table: {
      head: ['Region', 'Unlocks at', 'Dealer'],
      rows: [
        ['Northtown', 'Start', 'Benji Coleman'],
        ['Westville', 'Hoodlum I', 'Molly Presley'],
        ['Downtown', 'Hustler I', 'Brad Crosby'],
        ['Docks', 'Enforcer I', 'Jane Lucero'],
        ['Suburbia', 'Block Boss I', 'Wei Long'],
        ['Uptown', 'Baron I', 'Leo Rivers'],
      ],
    },
    blocks: [
      { h: 'Dealers', list: [
        'Dealers sell to their own customers while you do other things. They need product in stock and take a cut (usually around 20%).',
        'You pay a one-time signing fee to recruit each one. Collect cash from them often.',
        'You can assign customers to a dealer from the dealer app on your phone (redesigned in v0.4.3).',
      ]},
      { h: 'Rival cartel', list: [
        'The Benzies Family fights you for regions (Cartel Update). Their influence in a region affects your sales there.',
        'Graffiti spots and Benzies side activities push their influence down.',
      ]},
    ],
  },
  {
    id: 'production', title: 'Making each product', icon: '🧪',
    blocks: [
      { h: '🌿 Weed', list: [
        'Pot + soil + seed, then water. Fertilizer raises quality, PGR raises yield, Speed Grow speeds it up.',
        'Harvest with trimmers. Dry on a Drying Rack (Hustler III) for higher quality.',
        'Strains: OG Kush (Calming), Sour Diesel (Refreshing), Green Crack (Energizing), Granddaddy Purple (Sedating).',
      ]},
      { h: '💎 Meth', list: [
        'Chemistry Station: Pseudo + Acid + Phosphorus → Liquid Meth.',
        'Pour into the Lab Oven, bake, then smash the tray into crystals.',
        'Better Pseudo (High-Quality Pseudo at Bagman V) means better quality meth.',
      ]},
      { h: '🍄 Shrooms', list: [
        'Reach Hustler I and sell in Downtown. Elizabeth Homley and Kevin Oakley eventually pass you Fungal Phil\'s number.',
        'Fungal Phil sells Spore Syringes, Grain Bags and Mushroom Substrate.',
        'Mushroom Spawn Station: Grain Bag + Spore Syringe → Shroom Spawn.',
        'Mushroom Bed: substrate, then spawn, mix, mist with a spray bottle.',
        'They only grow cold (under 59°F). Put an AC Unit set to cool near the beds. The temperature heatmap shows cold spots.',
        'Clip them when grown. Raw Shrooms sell for $65 with no base effect.',
      ]},
      { h: '❄️ Cocaine', list: [
        'Unlocks at Enforcer I in the Docks. Salvador Moreno supplies Coca seeds.',
        'Grow coca, dry the leaves on a Drying Rack.',
        'Cauldron: coca leaves + Gasoline → Cocaine Base. Finish it in the Lab Oven.',
        'Base value $150, so every effect is worth the most on Cocaine.',
      ]},
    ],
  },
  {
    id: 'suppliers', title: 'Suppliers & shops', icon: '🏪',
    table: {
      head: ['Who / where', 'What'],
      rows: [
        ['Gas-Mart', 'All 16 mixing ingredients'],
        ['Dan\'s Hardware', 'Grow gear, Mixing Station, AC Unit, spray bottle, trimmers, storage closets (v0.4.3, Bagman I)'],
        ['Oscar (Warehouse)', 'Mk2 stations, Mushroom Spawn Station, Mushroom Bed, Drying Rack, Big Sprinkler'],
        ['Albert Hoover', 'Weed seeds (supplier)'],
        ['Shirley Watts', 'Meth precursors (supplier)'],
        ['Fungal Phil', 'Spore Syringe ($120), Mushroom Substrate ($60), Grain Bag ($20)'],
        ['Salvador Moreno', 'Coca seeds (Docks supplier)'],
        ['Manny (Warehouse)', 'Hire employees'],
      ],
    },
  },
  {
    id: 'property', title: 'Employees & property', icon: '🏠',
    blocks: [
      { h: 'Properties & businesses', list: [
        'Full details (prices, employees, loading bays, laundering, and a laundering calculator) are in the 🏠 Property tab.',
      ]},
      { h: 'Employees', list: [
        'Botanist (grows), Chemist (runs chemistry, ovens, cauldrons and mixing stations), Packager (bags and moves product), Cleaner (trash).',
        'Use the Management Clipboard to assign stations. Employees get paid daily, so keep cash in their briefcase.',
        'Use the renaming feature (v0.4.2) to label stations so assignments are easy to read.',
      ]},
    ],
  },
];

/* Special customer groups (v0.4.7 Special Customers update). */
window.SPECIAL_CUSTOMERS = {
  bonus: 0.4,        // each matching bonus effect adds 40% of the quality-adjusted payment
  quality: { trash: 0.5, standard: 1, heavenly: 1.5 },
  stayDays: 3,
  groups: [
    { id: 'hippies', name: 'Hippies', icon: '🌼', leader: 'Krystal Bird', where: 'Suburbia Park', buys: ['weed', 'shrooms'],
      bonus: ['bright-eyed', 'calming', 'calorie-dense', 'foggy', 'zombifying'], sells: 'Tie-dye shirts',
      note: 'If a group is announced in your first ten in-game days, it will be the Hippies.' },
    { id: 'partybus', name: 'Party Bus', icon: '🚌', leader: 'Chad Chaddington', where: 'West of the exploded RV', buys: ['cocaine', 'shrooms'],
      bonus: ['electrifying', 'gingeritis', 'glowing', 'slippery', 'smelly'], sells: 'Hats and shades' },
    { id: 'businessmen', name: 'Businessmen', icon: '💼', leader: 'Johnny Smith', where: 'By the tall tower in the city center', buys: ['cocaine', 'meth'],
      bonus: ['anti-gravity', 'balding', 'energizing', 'focused', 'thought-provoking'], sells: 'Ties and glasses' },
    { id: 'bikers', name: 'Bikers', icon: '🏍️', leader: 'Diesel Rodd', where: 'Westville, south of Top Tattoo', buys: ['weed', 'meth'],
      bonus: ['disorienting', 'long-faced', 'paranoia', 'schizophrenic', 'spicy'], sells: 'Leather jacket and helmets' },
  ],
  how: [
    'Four travelling groups visit Hyland Point and buy in bulk. You get a message about 3 in-game days before one arrives, saying which group and what they buy.',
    'Visits count down when you sleep. Gaps between visits vary (often about a week of in-game days, sometimes longer).',
    'They stay about 3 days. Sell packaged product to the group leader at their camp. They refuse drug types they don\'t buy.',
    'Payment starts from the product\'s market value (your price setting doesn\'t matter), adjusted for quality (Trash 0.5× to Heavenly 1.5×), then +40% for each of their bonus effects the product has.',
    'Bonus effects aren\'t required, but a product with all 5 at Heavenly quality pays 4.5× its value.',
    'How much they buy per day goes up with your rank: roughly 20 units a day at Street Rat, rising about 10 per rank up to 120.',
  ],
};

(() => {
  const SC = window.SPECIAL_CUSTOMERS, EF = (window.GAME || {}).EFFECTS || {};
  const drug = { weed: 'Weed', shrooms: 'Shrooms', meth: 'Meth', cocaine: 'Cocaine' };
  const idx = window.GUIDE.findIndex(s => s.id === 'property');
  window.GUIDE.splice(idx < 0 ? window.GUIDE.length : idx, 0, {
    id: 'special', title: 'Special customers', icon: '🎪',
    blocks: [{ h: 'How they work', list: SC.how }].concat(SC.groups.map(g => ({
      h: `${g.icon} ${g.name}`,
      list: [
        `Buys: ${g.buys.map(d => drug[d]).join(' and ')}. Sell to ${g.leader}, ${g.where}.`,
        `Bonus effects (+40% each): ${g.bonus.map(e => (EF[e] || {}).name || e).join(', ')}.`,
        `Sells: ${g.sells}.`,
      ].concat(g.note ? [g.note] : []),
    }))).concat([{ h: 'In this app', list: ['The Mix Lab shows what each group would pay for your current mix, and 🏆 Best for this group finds the top mix for them.'] }]),
  });
})();

/* Quality, quests and the map (v2.0). */
window.QUALITY = {
  tiers: [['trash', 'Trash', 0.5], ['poor', 'Poor', 0.75], ['standard', 'Standard', 1], ['premium', 'Premium', 1.25], ['heavenly', 'Heavenly', 1.5]],
  how: {
    weed: ['Fertilizer before it grows raises the harvest one tier (to Premium).', 'PGR or Speed Grow alone drops it to Poor; both together drop it to Trash. Add Fertilizer too and it comes back to Standard.', 'A Drying Rack raises one tier per cycle (12 in-game hours, 8 at best) up to Heavenly. Dry the plain bud before you mix it.'],
    cocaine: ['Same as weed for the coca leaves: Fertilizer for Premium, PGR/Speed Grow lower it.', 'Dry the leaves on a Drying Rack, one tier per 12-hour cycle, up to Heavenly.'],
    shrooms: ['Fertilizer before they grow gives a Premium harvest.', 'Two drying cycles from Premium (about 24 in-game hours) reach Heavenly.'],
    meth: ['Meth quality is set by the Pseudo you use: Low-Quality Pseudo → Poor, Pseudo → Standard, High-Quality Pseudo → Premium.', 'Meth can\'t reach Heavenly.'],
  },
  notes: [
    'Regular customers mostly use quality to decide whether they\'ll buy at all: from Downtown on, many want at least Standard.',
    'Special customers pay by quality: Trash 0.5×, Poor 0.75×, Standard 1×, Premium 1.25×, Heavenly 1.5×.',
  ],
};
window.GUIDE.splice(Math.max(0, window.GUIDE.findIndex(s => s.id === 'production') + 1), 0, {
  id: 'quality', title: 'Quality & addiction', icon: '⭐',
  blocks: [
    { h: 'Quality tiers', list: ['Trash → Poor → Standard → Premium → Heavenly.'].concat(window.QUALITY.notes) },
    { h: '🌿 Weed', list: window.QUALITY.how.weed }, { h: '❄️ Cocaine', list: window.QUALITY.how.cocaine },
    { h: '🍄 Shrooms', list: window.QUALITY.how.shrooms }, { h: '💎 Meth', list: window.QUALITY.how.meth },
    { h: 'Addiction', list: [
      'Addictive products make customers buy more often and pay more readily. The Mix Lab shows your mix\'s addictiveness.',
      'Starting points: weed 0% (plus its strain effect), Shrooms ~5%, Cocaine 40%, Meth 60%.',
      'Each effect adds its own amount, e.g. Tropic Thunder 80%, Spicy 67%, Anti-Gravity 61%, Athletic and Long Faced 61%, Zombifying 60%. Mixing adds about 5% on top. It caps at 100%.',
    ]},
  ],
});
window.GUIDE.push({
  id: 'quests', title: 'Quests & the cartel', icon: '📜',
  blocks: [
    { h: 'Prologue', list: [
      'Another Day in Paradise: harvest, package, water and travel with Uncle Nelson.',
      'Making the Rounds: give Chelsey a sample, buy two bags of soil, meet Nelson\'s motel contact.',
      'Wrapping Up, then Welcome to Hyland Point: plant a seed, then follow Nelson\'s calls into town (the RV scene).',
    ]},
    { h: 'Getting set up', list: [
      'Getting Started: rent the motel room. Gearing Up: grow tent, soil, watering can, order OG Kush seed from Albert Hoover.',
      'Packin\': trimmers, a Packaging Station and 10 baggies. Keeping it Fresh: throw away the used soil bag, seed vial and a trash bag.',
      'On the Grind: complete deals, add a second tent, finish 3 deals; introduces free samples.',
      'Moving Up: save $800, rent the room above the Chinese restaurant (Sweatshop), unlock 10 customers.',
      'Dodgy Dealing: recruit Benji, give him 10 weed, assign 3 customers, collect his earnings.',
    ]},
    { h: 'Mixing & business', list: [
      'Mixing Mania: place a Mixing Station, buy an ingredient at Gas-Mart and finish a mix.',
      'Making the Rounds (second): meet the real estate agent, the car dealer and the mechanic.',
      'Needin\' the Green: earn $10,000. Wretched Hive of Scum and Villainy: visit the Warehouse (merchant, arms dealer, fixer). Unlocks hiring through Manny.',
      'Money Management: deposit cash at an ATM. Clean Cash: deposit $10,000 in a week, then buy a business at Ray\'s and launder.',
    ]},
    { h: 'Production', list: [
      'We Need to Cook: get Shirley\'s Pseudo and Oscar\'s gear; teaches the Chemistry Station and Lab Oven.',
      'Cleaners, Botanists, Packagers, Chemists: hire and assign one of each (lockers, supplies, stations).',
      'Vibin\' on the \'Cybin: shroom supplies from Fungal Phil, gear from Oscar and an AC unit; cool the room and harvest.',
    ]},
    { h: '🦹 Unfavourable Agreements (cartel)', list: [
      'Starts after Mixing Mania once you\'ve unlocked 5 Westville customers: sleep, then meet Thomas Benzies by Taco Ticklers.',
      'Accept the truce: you owe them product regularly, and you\'re held to Northtown and Westville while it lasts.',
      'Refuse (or break the truce): their goons ambush you and rob your dealers. Lower their influence in each region (graffiti, beating their dealers) to unlock it.',
    ]},
    { h: '💥 Finishing the Job', list: [
      'Starts with a payphone call from Nelson.',
      'Pay Sam at Thompson Construction $10,000 to dig a tunnel under Hyland Manor.',
      'Trade Billy at the Chemical Plant 20 packaged cocaine for RDX.',
      'Deal with Stan\'s thief at the Docks, then collect the bomb from Stan.',
      'Plant it in the tunnel and get clear in 45 seconds. Afterwards you can buy Hyland Manor (12 workers).',
    ]},
  ],
});
window.HYLAND_MAP = {
  note: 'Simplified map, not to scale: regions are roughly where they sit, and pins are grouped inside each region.',
  regions: [
    { id: 'westville', name: 'Westville', rank: 'Hoodlum I', x: 30, y: 40, w: 290, h: 300, color: '#e0a14a' },
    { id: 'northtown', name: 'Northtown', rank: 'Start', x: 340, y: 30, w: 300, h: 280, color: '#5ab3ff' },
    { id: 'uptown', name: 'Uptown', rank: 'Baron I', x: 660, y: 40, w: 310, h: 300, color: '#c58cff' },
    { id: 'docks', name: 'Docks', rank: 'Enforcer I', x: 30, y: 360, w: 290, h: 300, color: '#8a9bb0' },
    { id: 'downtown', name: 'Downtown', rank: 'Hustler I', x: 340, y: 330, w: 300, h: 200, color: '#ff7a8a' },
    { id: 'suburbia', name: 'Suburbia', rank: 'Block Boss I', x: 340, y: 550, w: 630, h: 110, color: '#6fd18a' },
  ],
  // kind: shop, supplier, dealer, property, business, special, other
  places: [
    { r: 'northtown', kind: 'property', icon: '🛏️', name: 'Motel', what: 'Motel Room (your first base). Benji is in Room #2.' },
    { r: 'northtown', kind: 'property', icon: '🏚️', name: 'Sweatshop', what: 'Upstairs from the Fat Dragon Chinese restaurant.' },
    { r: 'northtown', kind: 'property', icon: '📦', name: 'Storage Unit', what: 'By the parking garage under the overpass. 3 workers, 1 loading bay.' },
    { r: 'northtown', kind: 'shop', icon: '🔧', name: "Dan's Hardware", what: 'Grow gear, stations, storage, AC.', hours: '6 AM–8 PM' },
    { r: 'northtown', kind: 'supplier', icon: '🌱', name: 'Albert Hoover', what: 'Weed seeds. Stash behind Dan\'s Hardware.' },
    { r: 'northtown', kind: 'dealer', icon: '🧢', name: 'Benji Coleman', what: 'First dealer, Motel Room #2. $500 to sign.' },
    { r: 'northtown', kind: 'shop', icon: '🛹', name: 'Shred Shack', what: 'Skateboards $75–$1,500.', hours: '6 AM–6 PM' },
    { r: 'northtown', kind: 'shop', icon: '🏚️', name: 'Warehouse (dark market)', what: 'Oscar (Mk2 stations, mushroom gear, drying racks), Manny (hire workers), arms dealer.', hours: 'Evenings (Oscar after 6 PM)' },
    { r: 'northtown', kind: 'shop', icon: '🚗', name: 'Hyland Auto', what: 'Cars $5,000–$40,000, paid from the bank. South edge of Northtown.', hours: '6 AM–6 PM' },
    { r: 'westville', kind: 'supplier', icon: '🧪', name: 'Shirley Watts', what: 'Pseudo for meth. Stash on the west face of the Warehouse.' },
    { r: 'westville', kind: 'dealer', icon: '💁', name: 'Molly Presley', what: 'Brown Apartment Block. $1,000 to sign.' },
    { r: 'westville', kind: 'property', icon: '🏡', name: 'Bungalow', what: '5 workers, 1 loading bay.' },
    { r: 'westville', kind: 'shop', icon: '⛽', name: 'West Gas-Mart', what: 'Mixing ingredients.', hours: '24/7' },
    { r: 'westville', kind: 'special', icon: '🏍️', name: 'Bikers camp', what: 'South of Top Tattoo. Buy weed and meth.' },
    { r: 'downtown', kind: 'shop', icon: '🏠', name: "Ray's Realty", what: 'Buy properties and businesses (card only).', hours: '6 AM–6 PM' },
    { r: 'downtown', kind: 'shop', icon: '⛽', name: 'Central Gas-Mart', what: 'Mixing ingredients.', hours: '24/7' },
    { r: 'downtown', kind: 'supplier', icon: '🍄', name: 'Fungal Phil', what: 'Spores, grain, substrate. Stash behind the Central Gas-Mart; meets under the West Bridge.' },
    { r: 'downtown', kind: 'dealer', icon: '⛺', name: 'Brad Crosby', what: 'Tent in the Parking Garage. $2,000 to sign.' },
    { r: 'downtown', kind: 'business', icon: '🚗', name: 'Car Wash', what: 'Launders $8,000 a day.' },
    { r: 'downtown', kind: 'business', icon: '🌮', name: 'Taco Ticklers', what: 'Launders $12,000 a day. Where Thomas Benzies first meets you.' },
    { r: 'downtown', kind: 'other', icon: '🎰', name: 'Casino', what: 'Blackjack, slots and more.' },
    { r: 'downtown', kind: 'special', icon: '💼', name: 'Businessmen spot', what: 'By the tall tower. Buy cocaine and meth.' },
    { r: 'docks', kind: 'property', icon: '🏭', name: 'Docks Warehouse', what: 'Biggest production space: 12 workers, 2 bays, no sink.' },
    { r: 'docks', kind: 'supplier', icon: '🌿', name: 'Salvador Moreno', what: 'Coca seeds. Stash behind the church.' },
    { r: 'docks', kind: 'dealer', icon: '🚐', name: 'Jane Lucero', what: 'RV at the Docks. $3,000 to sign.' },
    { r: 'suburbia', kind: 'dealer', icon: '🛖', name: 'Wei Long', what: 'Suburbia Shack. $4,000 to sign.' },
    { r: 'suburbia', kind: 'special', icon: '🌼', name: 'Suburbia Park', what: 'Hippies camp. Buy weed and shrooms.' },
    { r: 'suburbia', kind: 'property', icon: '🌾', name: 'The Barn', what: 'Out past the suburbs. 10 workers, 2 bays.' },
    { r: 'uptown', kind: 'dealer', icon: '⛪', name: 'Leo Rivers', what: 'Near the church. $5,000 to sign.' },
    { r: 'uptown', kind: 'business', icon: '🏥', name: 'Hyland Medical', what: 'Launders $18,000 a day.' },
    { r: 'uptown', kind: 'property', icon: '🏰', name: 'Hyland Manor', what: 'On the hill at the east edge. After the cartel storyline. 12 workers.' },
  ],
  unpinned: ['Party Bus camp: west of the exploded RV', 'Laundromat and Post Office: bought at Ray\'s Realty'],
};
