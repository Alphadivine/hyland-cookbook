/* Hyland Cookbook — game data for Schedule I
   Mixing data: v0.4.x (mixing rules unchanged since launch; Shrooms added in v0.4.2).
   Checked against v0.4.7 (Special Customers, Oct 2026): no mixing changes in its patch notes (its laundering changes are in realestate.js).
   Sell price = base price x (1 + sum of effect multipliers). */

window.GAME = (() => {
  const EFFECTS = {
    'anti-gravity':     { add: 0.611, name: 'Anti-Gravity',      mult: 0.54, color: '#5b8cff', desc: 'Lighter gravity: they jump and fall in slow motion.' },
    'athletic':         { add: 0.607, name: 'Athletic',          mult: 0.32, color: '#7fd3ff', desc: 'Runs faster.' },
    'balding':          { add: 0, name: 'Balding',           mult: 0.30, color: '#c9a06a', desc: 'Their hair falls out.' },
    'bright-eyed':      { add: 0.2, name: 'Bright-Eyed',       mult: 0.40, color: '#e9f6ff', desc: 'Eyes glow brightly.' },
    'calming':          { add: 0, name: 'Calming',           mult: 0.10, color: '#ffd59a', desc: 'Chills them out.' },
    'calorie-dense':    { add: 0.1, name: 'Calorie-Dense',     mult: 0.28, color: '#ff8fd0', desc: 'They put on weight.' },
    'cyclopean':        { add: 0.1, name: 'Cyclopean',         mult: 0.56, color: '#ffbf3f', desc: 'Two eyes merge into one big eye.' },
    'disorienting':     { add: 0, name: 'Disorienting',      mult: 0.00, color: '#ff6b52', desc: 'Stumbling and messed-up controls.', bad: true },
    'electrifying':     { add: 0.235, name: 'Electrifying',      mult: 0.50, color: '#55c8ff', desc: 'Sparks fly and zap people nearby.' },
    'energizing':       { add: 0.34, name: 'Energizing',        mult: 0.22, color: '#9aff6b', desc: 'Extra energy and speed.' },
    'euphoric':         { add: 0.235, name: 'Euphoric',          mult: 0.18, color: '#ffeb75', desc: 'Happy and smiling.' },
    'explosive':        { add: 0, name: 'Explosive',         mult: 0.00, color: '#ff4f4f', desc: 'They explode after a while. Avoid.', bad: true },
    'focused':          { add: 0.104, name: 'Focused',           mult: 0.16, color: '#75f1fd', desc: 'Sharper focus.' },
    'foggy':            { add: 0.1, name: 'Foggy',             mult: 0.36, color: '#b0b0af', desc: 'A cloud of fog surrounds them.' },
    'gingeritis':       { add: 0, name: 'Gingeritis',        mult: 0.20, color: '#ff8833', desc: 'Hair turns ginger.' },
    'glowing':          { add: 0.472, name: 'Glowing',           mult: 0.48, color: '#85e459', desc: 'Body glows green.' },
    'jennerising':      { add: 0.343, name: 'Jennerising',       mult: 0.42, color: '#ff8eff', desc: 'Swaps their appearance to the other gender.' },
    'laxative':         { add: 0.1, name: 'Laxative',          mult: 0.00, color: '#763c27', desc: 'Upset stomach. Customers hate it.', bad: true },
    'long-faced':       { add: 0.607, name: 'Long Faced',        mult: 0.52, color: '#fffd63', desc: 'Head stretches long.' },
    'munchies':         { add: 0.096, name: 'Munchies',          mult: 0.12, color: '#c96e57', desc: 'Makes them hungry.' },
    'paranoia':         { add: 0, name: 'Paranoia',          mult: 0.00, color: '#c46163', desc: 'Nervous and jumpy.', bad: true },
    'refreshing':       { add: 0.104, name: 'Refreshing',        mult: 0.14, color: '#b2ff98', desc: 'A refreshing buzz.' },
    'schizophrenic':    { add: 0, name: 'Schizophrenic',     mult: 0.00, color: '#645aff', desc: 'Hallucinations. Avoid.', bad: true },
    'sedating':         { add: 0, name: 'Sedating',          mult: 0.26, color: '#6b5fd8', desc: 'Sleepy, vision dims.' },
    'seizure-inducing': { add: 0, name: 'Seizure-Inducing',  mult: 0.00, color: '#feea74', desc: 'Causes seizures. Avoid.', bad: true },
    'shrinking':        { add: 0.336, name: 'Shrinking',         mult: 0.60, color: '#b6fecd', desc: 'They shrink down.' },
    'slippery':         { add: 0.309, name: 'Slippery',          mult: 0.34, color: '#a2e0ff', desc: 'Slides around like on ice.' },
    'smelly':           { add: 0, name: 'Smelly',            mult: 0.00, color: '#7dbc31', desc: 'Stink cloud. Avoid.', bad: true },
    'sneaky':           { add: 0.327, name: 'Sneaky',            mult: 0.24, color: '#7b7b7b', desc: 'Quieter and harder to notice.' },
    'spicy':            { add: 0.665, name: 'Spicy',             mult: 0.38, color: '#ff6b4c', desc: 'Hair catches fire.' },
    'thought-provoking':{ add: 0.37, name: 'Thought-Provoking', mult: 0.44, color: '#ff8acb', desc: 'Head grows huge.' },
    'toxic':            { add: 0, name: 'Toxic',             mult: 0.00, color: '#5f9a31', desc: 'Makes them throw up. Avoid.', bad: true },
    'tropic-thunder':   { add: 0.803, name: 'Tropic Thunder',    mult: 0.46, color: '#ff9f47', desc: 'Changes their skin tone.' },
    'zombifying':       { add: 0.598, name: 'Zombifying',        mult: 0.58, color: '#71ab5d', desc: 'Zombie look and groaning.' },
  };

  // Ingredient rules: [effect already in the mix, what it turns into], in the game's order.
  const INGREDIENTS = {
    'cuke':        { name: 'Cuke',         effect: 'energizing',        price: 2, rank: 'Hoodlum I', icon: '🥒', rules: [['euphoric','laxative'],['foggy','cyclopean'],['gingeritis','thought-provoking'],['munchies','athletic'],['slippery','munchies'],['sneaky','paranoia'],['toxic','euphoric']] },
    'banana':      { name: 'Banana',       effect: 'gingeritis',        price: 2, rank: 'Hoodlum I', icon: '🍌', rules: [['calming','sneaky'],['cyclopean','energizing'],['disorienting','focused'],['energizing','thought-provoking'],['focused','seizure-inducing'],['long-faced','refreshing'],['paranoia','jennerising'],['smelly','anti-gravity'],['toxic','smelly']] },
    'paracetamol': { name: 'Paracetamol',  effect: 'sneaky',            price: 3, rank: 'Hoodlum I', icon: '💊', rules: [['calming','slippery'],['electrifying','athletic'],['energizing','paranoia'],['focused','gingeritis'],['foggy','calming'],['glowing','toxic'],['munchies','anti-gravity'],['paranoia','balding'],['spicy','bright-eyed'],['toxic','tropic-thunder']] },
    'donut':       { name: 'Donut',        effect: 'calorie-dense',     price: 3, rank: 'Hoodlum I', icon: '🍩', rules: [['anti-gravity','slippery'],['balding','sneaky'],['calorie-dense','explosive'],['focused','euphoric'],['jennerising','gingeritis'],['munchies','calming'],['shrinking','energizing']] },
    'viagor':      { name: 'Viagor',       effect: 'tropic-thunder',    price: 4, rank: 'Hoodlum II', icon: '🔷', rules: [['athletic','sneaky'],['disorienting','toxic'],['euphoric','bright-eyed'],['laxative','calming'],['shrinking','gingeritis']] },
    'mouth-wash':  { name: 'Mouth Wash',   effect: 'balding',           price: 4, rank: 'Hoodlum III', icon: '🧴', rules: [['calming','anti-gravity'],['calorie-dense','sneaky'],['explosive','sedating'],['focused','jennerising']] },
    'flu-medicine':{ name: 'Flu Medicine', effect: 'sedating',          price: 5, rank: 'Hoodlum IV', icon: '🧪', rules: [['athletic','munchies'],['calming','bright-eyed'],['cyclopean','foggy'],['electrifying','refreshing'],['euphoric','toxic'],['focused','calming'],['laxative','euphoric'],['munchies','slippery'],['shrinking','paranoia'],['thought-provoking','gingeritis']] },
    'gasoline':    { name: 'Gasoline',     effect: 'toxic',             price: 5, rank: 'Hoodlum V', icon: '⛽', rules: [['disorienting','glowing'],['electrifying','disorienting'],['energizing','euphoric'],['euphoric','spicy'],['gingeritis','smelly'],['jennerising','sneaky'],['laxative','foggy'],['munchies','sedating'],['paranoia','calming'],['shrinking','focused'],['sneaky','tropic-thunder']] },
    'energy-drink':{ name: 'Energy Drink', effect: 'athletic',          price: 6, rank: 'Peddler I', icon: '🥤', rules: [['disorienting','electrifying'],['euphoric','energizing'],['focused','shrinking'],['foggy','laxative'],['glowing','disorienting'],['schizophrenic','balding'],['sedating','munchies'],['spicy','euphoric'],['tropic-thunder','sneaky']] },
    'motor-oil':   { name: 'Motor Oil',    effect: 'slippery',          price: 6, rank: 'Peddler II', icon: '🛢️', rules: [['energizing','munchies'],['euphoric','sedating'],['foggy','toxic'],['munchies','schizophrenic'],['paranoia','anti-gravity']] },
    'mega-bean':   { name: 'Mega Bean',    effect: 'foggy',             price: 7, rank: 'Peddler III', icon: '🫘', rules: [['athletic','laxative'],['calming','glowing'],['energizing','cyclopean'],['focused','disorienting'],['jennerising','paranoia'],['seizure-inducing','focused'],['shrinking','electrifying'],['slippery','toxic'],['sneaky','calming'],['thought-provoking','energizing']] },
    'chili':       { name: 'Chili',        effect: 'spicy',             price: 7, rank: 'Peddler IV', icon: '🌶️', rules: [['anti-gravity','tropic-thunder'],['athletic','euphoric'],['laxative','long-faced'],['munchies','toxic'],['shrinking','refreshing'],['sneaky','bright-eyed']] },
    'battery':     { name: 'Battery',      effect: 'bright-eyed',       price: 8, rank: 'Peddler V', icon: '🔋', rules: [['cyclopean','glowing'],['electrifying','euphoric'],['euphoric','zombifying'],['laxative','calorie-dense'],['munchies','tropic-thunder'],['shrinking','munchies']] },
    'iodine':      { name: 'Iodine',       effect: 'jennerising',       price: 8, rank: 'Hustler I', icon: '🟤', rules: [['calming','balding'],['calorie-dense','gingeritis'],['euphoric','seizure-inducing'],['foggy','paranoia'],['refreshing','thought-provoking'],['toxic','sneaky']] },
    'addy':        { name: 'Addy',         effect: 'thought-provoking', price: 9, rank: 'Hustler II', icon: '🟠', rules: [['explosive','euphoric'],['foggy','energizing'],['glowing','refreshing'],['long-faced','electrifying'],['sedating','gingeritis']] },
    'horse-semen': { name: 'Horse Semen',  effect: 'long-faced',        price: 9, rank: 'Hustler III', icon: '🐴', rules: [['anti-gravity','calming'],['gingeritis','refreshing'],['seizure-inducing','energizing'],['thought-provoking','electrifying']] },
  };

  // Base addictiveness of each product before effects (weed strains get theirs from their starting effect).
  const BASE_ADDICTION = { weed: 0, meth: 0.6, cocaine: 0.4, shrooms: 0.05 };
  const PRODUCTS = {
    'og-kush':     { name: 'OG Kush',           type: 'weed',    base: 35,  effect: 'calming',    rank: 'Street Rat I',  icon: '🌿', color: '#6fbf4a', how: 'Seeds from the hardware store / Albert Hoover. Your first strain.' },
    'sour-diesel': { name: 'Sour Diesel',       type: 'weed',    base: 35,  effect: 'refreshing', rank: 'Street Rat IV', icon: '🌿', color: '#c3d84a', how: 'Seeds unlock at Street Rat IV.' },
    'green-crack': { name: 'Green Crack',       type: 'weed',    base: 35,  effect: 'energizing', rank: 'Hoodlum II',    icon: '🌿', color: '#4adf8a', how: 'Seeds unlock at Hoodlum II.' },
    'gdp':         { name: 'Granddaddy Purple', type: 'weed',    base: 35,  effect: 'sedating',   rank: 'Hoodlum IV',    icon: '🌿', color: '#a26cf0', how: 'Seeds unlock at Hoodlum IV.' },
    'meth':        { name: 'Meth',              type: 'meth',    base: 70,  effect: null,         rank: 'Hoodlum (Westville)', icon: '💎', color: '#7fd7ff', how: 'Chemistry Station: Pseudo + Acid + Phosphorus, then the Lab Oven.' },
    'shrooms':     { name: 'Shrooms',           type: 'shrooms', base: 65,  effect: null,         rank: 'Hustler I (Downtown)', icon: '🍄', color: '#e08a5a', how: 'Fungal Phil supplies spores, grain bags and substrate. Needs cold (under 59°F).' },
    'cocaine':     { name: 'Cocaine',           type: 'cocaine', base: 150, effect: null,         rank: 'Enforcer I (Docks)', icon: '❄️', color: '#f2f2f2', how: 'Coca from Salvador Moreno, dried, Cauldron with Gasoline, then Lab Oven.' },
  };

  const RANKS = ['Street Rat','Hoodlum','Peddler','Hustler','Bagman','Enforcer','Shot Caller','Block Boss','Underlord','Baron','Kingpin'];
  const ROMAN = ['I','II','III','IV','V'];
  const RANK_LIST = [];
  RANKS.forEach(r => ROMAN.forEach(n => RANK_LIST.push(`${r} ${n}`)));
  const rankIndex = (label) => {
    if (!label) return 0;
    const m = label.match(/^([A-Za-z ]+?) (I|II|III|IV|V)\b/);
    if (!m) { const i = RANKS.findIndex(r => label.startsWith(r)); return i < 0 ? 0 : i * 5; }
    return RANKS.indexOf(m[1]) * 5 + ROMAN.indexOf(m[2]);
  };

  return { EFFECTS, INGREDIENTS, PRODUCTS, BASE_ADDICTION, RANKS, RANK_LIST, rankIndex, VERSION: 'v0.4.7' };
})();
