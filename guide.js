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
