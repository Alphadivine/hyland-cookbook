/* Hyland Cookbook — app */
(() => {
  'use strict';
  const APP_VERSION = '2.4.0';
  const WHATS_NEW = [
    { v: '2.4.0', date: 'December 2026', items: [
      '🧢 New Dealers tab (under ⋯ More on phones): a heat map of how much each region likes weed, meth, shrooms and cocaine, by liking or by money, with the best region for each drug.',
      'Dealer planner: pick a drug for each dealer and get the 10 best customers to give them. Save the plan so nobody ends up on two lists.',
      '🎯 Find a mix for a dealer\'s group sets the recipe finder to their customers\' top favorite effects.',
    ] },
    { v: '2.3.0', date: 'December 2026', items: [
      '🤝 New Customers tab (under ⋯ More on phones): all 66 customers with their 3 favorite effects, quality standards, which drug types they like, spending, order days and contacts.',
      'Tick "My customer" to track who you\'ve won over. It syncs to your other devices once the crew server is updated.',
      '🧪 Best mix for any customer: hits their favorites using what you\'ve unlocked.',
      '👥 Mix Lab now shows who likes your current mix, and the map has a 👤 Customers filter.',
    ] },
    { v: '2.2.0', date: 'December 2026', items: [
      '📷 Photos of every property, business and car on their Property tab cards, in the map when you tap a property or business pin, and next to each Production layout.',
      'Photos come from the Schedule 1 Wiki (Fandom) under CC BY-SA. Tap the 📷 name on a photo to see who took it.',
    ] },
    { v: '2.1.0', date: 'December 2026', items: [
      'On phones, Reference and Property moved under a new ⋯ More tab, and you can swipe left or right to change tabs.',
      'Mix Lab: the floating result bar no longer covers the result card, Special customers or Step by step. Tap a section title to fold it away, and sort the ingredient tiles by price boost, cost or what you\'ve unlocked.',
      'Guide sections fold open when you tap them (with Expand all), and the section buttons stay at the top on phones. Tap a region on the map to zoom in with bigger pins and names.',
      '🔍 Search remembers what you opened and has quick jumps to the map, your recipes, the shopping list and more.',
      'Deleting a recipe, a crew post or a layout now shows an Undo button instead of an "are you sure?" pop-up.',
      'Real game art for equipment, supplies and skateboards. Easier-to-read text, bigger buttons on touch screens, and a Large text option in the ? menu.',
    ] },
    { v: '2.0.0', date: 'Dec 22, 2026', items: [
      '🔁 Addiction in the Mix Lab: see how addictive your mix is (from the game\'s effect values).',
      '⭐ Quality: pick Trash to Heavenly in the special customers panel to see what they\'d pay, plus how to raise quality for each drug.',
      '🧭 Your next steps at the top of the Guide, based on your rank and what you own.',
      '📍 A map of Hyland Point in the Guide with every shop, supplier, dealer, property and special-customer camp.',
      '📜 Quests & the cartel: every main quest, Unfavourable Agreements and Finishing the Job, step by step.',
      '🔍 Search everything from the top bar (Ctrl+K on PC). 💾 Backup and restore your data from the ? menu.',
    ]},
    { v: '1.9.0', date: 'Dec 21, 2026', items: [
      '🎪 Special customers: the Mix Lab shows what the Hippies, Party Bus, Businessmen or Bikers would pay for your mix, and 🏆 finds the best mix for each group. Full details in Guide → Special customers.',
      '🚗 Vehicles in the Property tab: all 7 cars (including the Hotbox) and 6 skateboards with prices, trunk space and an "I own this" tick.',
      'Data check: coca gives 12 leaves per plant in a pot (was 9), so coke numbers went up. Pick your Pseudo grade ($60 / $80 / $110) for meth costs. Grow times and yields confirmed.',
    ]},
    { v: '1.8.2', date: 'Dec 21, 2026', items: [
      'Worker limits updated from the patch notes: Storage Unit 3 (was 1), Docks Warehouse 12 (was 10), Hyland Manor 12.',
      'Storage Unit and Docks Warehouse layouts now use the extra workers, with more pots, stations and beds to match.',
      'The cost planner gives each worker a locker ($150) instead of a bed, since lockers replaced beds in the game.',
    ]},
    { v: '1.8.1', date: 'Dec 21, 2026', items: [
      'More equipment to add to layouts and the quick planner: storage closets (small to huge), locker, display cabinet, halogen light, watering can, trimmers, tables, lamp and TV.',
      'The equipment dropdown is now grouped by category (Growing, Lights, Production, Packaging, Mushrooms, Storage, Furniture, Tools).',
    ]},
    { v: '1.8.0', date: 'Dec 21, 2026', items: [
      '💵 Startup cost for every layout in Production: property (skipped if you own it), equipment, hiring fees, day 1 wages and the first round of supplies, all added up.',
      'Type your cash to see what\'s left or how short you are, and see how many in-game days until it pays for itself.',
      'A tickable shopping list grouped by shop (Ray\'s, Dan\'s, Oscar, Manny, supplies).',
      'When editing a layout, set the exact equipment in each zone. Or use the new 📋 Quick setup planner below the layouts without drawing anything.',
    ]},
    { v: '1.7.1', date: 'Dec 21, 2026', items: [
      'Laundering limits updated for v0.4.7: Post Office $5,000, Car Wash $8,000, Taco Ticklers $12,000 a day.',
      'Added Hyland Medical ($80,000, launders $18,000 a day) to the Property tab, the laundering calculator and the "I own this" list.',
    ]},
    { v: '1.7.0', date: 'Dec 21, 2026', items: [
      '🍳 Cook this: a shopping list for any recipe. Set how many you\'re making and get the mix ingredients plus base supplies, grouped by where to buy them, with total cost and profit. Tick items off as you shop (🛒 at the top).',
      'Reorder Mix Lab steps: drag ⋮⋮ or use ▲▼ in Step by step.',
      '⚖️ Compare up to 3 recipes side by side: price, cost, profit, mixes and effects.',
      'A banner now tells you when Schedule I gets a new update, so you know some numbers might be off.',
    ]},
    { v: '1.6.0', date: 'Dec 21, 2026', items: [
      'Layouts now follow the drug: every property has its own Weed, Meth, Shrooms and Cocaine layout (24 in all). Pick the drug at the top of Production.',
      'Properties that are a poor fit for a drug still get a working layout, with a ⚠️ note on why another one is better.',
      'Your saved and shared layouts are per property and drug. Layouts you saved in 1.5 moved to the drug they were built for.',
    ]},
    { v: '1.5.0', date: 'Dec 21, 2026', items: [
      'Edit any layout: drag zones to move them, drag the corner to resize, add or remove zones, rename them and change counts and workers.',
      'Your layouts save per property and sync to your other devices. Reset to suggested any time.',
      'Share a layout with the crew, and view or copy theirs.',
      'Motel, Sweatshop and Storage Unit now each have their own layout. Fixed: the Storage Unit has a loading bay.',
    ]},
    { v: '1.4.0', date: 'Dec 21, 2026', items: [
      'New 🏭 Production tab: step-by-step chains for weed, meth, shrooms and cocaine.',
      'Production calculator: how many plants, batches or beds you need, supplies cost, workers, and profit with any recipe (including My Recipes).',
      'Suggested layouts with floor-plan diagrams and worker assignments for the starter spots, Bungalow, Barn and Docks Warehouse.',
      'Worker roles, wages and equipment prices in one place.',
    ]},
    { v: '1.3.0', date: 'Dec 21, 2026', items: [
      'New 🏠 Property tab: every property and business with price, location, employees, loading bays and laundering per day.',
      'Laundering calculator: enter your dirty cash and see how many days your businesses need, and which purchase would speed it up most.',
      'Tick what you own. Your list syncs to your other devices when you\'re signed in.',
    ]},
    { v: '1.2.0', date: 'Dec 21, 2026', items: [
      'Passcodes: sign in on your phone and PC with your name and passcode. Your recipes, rank, votes and posts come with you.',
      'My Recipes: tap 💾 Save in the Mix Lab to keep a named mix for yourself. Find them under Best Mixes → My Recipes.',
      'Edit your recipes: rename them, change the note, or open them in the Lab, change the steps and tap Save changes. Works for mixes you shared with the crew too.',
      'Save any crew mix to My Recipes with 💾.',
    ]},
    { v: '1.1.0', date: 'Dec 21, 2026', items: [
      'Real item art from the game for all 16 ingredients and 7 products, everywhere in the app.',
    ]},
    { v: '1.0.0', date: 'Dec 21, 2026', items: [
      'Mix Lab: build a mix step by step and see effects, sell price, cost and profit live.',
      'Each ingredient tile previews how much it would add before you click it.',
      'Find a recipe: pick the effects a customer wants and get the cheapest way to make them.',
      'Max profit: finds the most valuable mix for any product with what you have unlocked.',
      'Best Mixes: 35 tested recipes for all 7 products, from first mix to endgame.',
      'Crew: share mixes and tips with your friends, vote on the good ones.',
      'Reference and Guide: every ingredient, effect, rank, dealer, property and production chain.',
    ]},
  ];

  const G = window.GAME, E = window.ENGINE, LIB = window.LIBRARY, GUIDE = window.GUIDE, RE = window.REALESTATE, PR = window.PRODUCTION, CFG = window.CONFIG || {};
  const PIDS = Object.keys(G.PRODUCTS), IIDS = Object.keys(G.INGREDIENTS), EIDS = Object.keys(G.EFFECTS);
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const money = (n) => '$' + Math.round(n).toLocaleString();
  const store = {
    get(k, d) { try { const v = localStorage.getItem('hc.' + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { try { localStorage.setItem('hc.' + k, JSON.stringify(v)); } catch {} },
  };

  /* ---------------- State ---------------- */
  const S = {
    route: 'lab',
    lab: store.get('lab', { product: 'og-kush', ings: [] }),
    prevEffects: [],
    rank: store.get('rank', null),
    crew: store.get('crew', null),               // { name, code }
    owner: store.get('owner', null),
    mine: new Set(store.get('mine', [])),
    voted: new Set(store.get('voted', [])),
    crewMixes: store.get('crewMixesCache', []),
    crewTips: store.get('crewTipsCache', []),
    crewLoaded: false, crewLoading: false, crewError: '', pendingDel: new Set(),
    crewTab: 'mixes', crewProduct: 'all', crewSort: 'new',
    libProduct: 'all', libTier: 'all', libSort: 'default', libCanMake: false,
    refTab: 'effects', refQuery: '', refSort: { key: 'mult', dir: -1 },
    guideQuery: '',
    tool: 'find',
    finder: { targets: [], steps: 6, avoidBad: true, onlyUnlocked: true },
    best: { steps: 8, onlyUnlocked: true },
    toolResults: null, toolBusy: false,
    recipes: store.get('recipes', []), vid: '', libTab: 'best',
    owned: store.get('owned', []), dirty: store.get('dirty', 25000),
    prod: { pseudo: 'std', ...store.get('prod', { drug: 'weed', units: 100, container: 'pot', strain: 'og-kush', recipe: '', layout: 'bungalow' }) },
    cook: store.get('cook', null), compare: store.get('compare', []),
    setup: store.get('setup', { recipe: '', runs: {}, cash: '' }), setupChecks: store.get('setupChecks', {}),
    qplan: store.get('qplan', null), quality: store.get('quality', 'standard'), mapKind: 'all', mapSel: null, mapZoom: null, myCust: store.get('myCustomers', []), cust: store.get('custView', { r: 'all', q: '', notMine: false, sort: 'region' }), custFocus: null, dealerPlan: store.get('dealerPlan', {}), dealView: store.get('dealView', { by: 'like', mineOnly: false, homeOnly: false, drug: {} }),
    fold: store.get('fold', {}), ingSort: store.get('ingSort', { by: 'default', hideLocked: false }), guideOpen: new Set(store.get('guideOpen', [])), textSize: store.get('textSize', 'normal'),
    myLayouts: store.get('myLayouts', {}), crewLayouts: store.get('crewLayoutsCache', []), layoutEdit: null, layoutView: 'mine',
  };
  if (!S.owner) { S.owner = randToken(); store.set('owner', S.owner); }
  if (!G.PRODUCTS[S.lab.product]) S.lab = { product: 'og-kush', ings: [] };
  S.lab.ings = (S.lab.ings || []).filter(i => G.INGREDIENTS[i]);

  function randToken() {
    const a = new Uint8Array(24); crypto.getRandomValues(a);
    return Array.from(a, b => b.toString(16).padStart(2, '0')).join('');
  }
  const unlocked = (rankLabel) => S.rank === null || G.rankIndex(rankLabel) <= S.rank;
  const allowedIngs = (only) => only && S.rank !== null ? IIDS.filter(i => unlocked(G.INGREDIENTS[i].rank)) : IIDS;

  /* ---------------- Small components ---------------- */
  // Game item art (img/<id>.png). Falls back to the emoji if an image is missing.
  function gi(id, size = 20) {
    const item = G.INGREDIENTS[id] || G.PRODUCTS[id];
    if (!item) return '';
    return `<img class="gi" src="img/${id}.png" alt="" width="${size}" height="${size}" loading="lazy" data-e="${esc(item.icon)}" onerror="this.replaceWith(document.createTextNode(this.dataset.e))">`;
  }
  function pill(id, opts = {}) {
    const e = G.EFFECTS[id]; if (!e) return '';
    const cls = ['pill', e.bad ? 'bad' : '', opts.isNew ? 'new' : '', opts.big ? 'big' : ''].join(' ');
    const mult = opts.mult === false ? '' : `<small>${e.bad ? '×0' : '+' + e.mult.toFixed(2)}</small>`;
    return `<span class="${cls}" style="--c:${e.color}" title="${esc(e.desc)}">${esc(e.name)}${mult}</span>`;
  }
  const pills = (effects, opts = {}) => `<div class="pills">${effects.map(e => pill(e, { ...opts, isNew: opts.newSet && opts.newSet.has(e) })).join('')}</div>`;
  function chain(productId, ings, opts = {}) {
    const p = G.PRODUCTS[productId];
    const parts = [`<span class="tok product" style="--c:${p.color}">${gi(productId)} ${esc(p.name)}</span>`];
    ings.forEach((id, n) => {
      const ing = G.INGREDIENTS[id];
      parts.push('<span class="arrow">›</span>');
      parts.push(opts.removable
        ? `<button class="tok" data-remove="${n}" title="Remove this step"><i>${n + 1}</i>${gi(id)} ${esc(ing.name)}</button>`
        : `<span class="tok"><i>${n + 1}</i>${gi(id)} ${esc(ing.name)}</span>`);
    });
    return `<div class="chain">${parts.join('')}</div>`;
  }
  const recipeText = (r) => `${G.PRODUCTS[r.product].name} → ${r.ingredients.map(i => G.INGREDIENTS[i].name).join(' → ')} = ${r.effects.map(e => G.EFFECTS[e].name).join(', ')} (${money(r.price)}, costs ${money(r.cost)}/unit)`;
  const shareLink = (product, ings) => (CFG.appUrl || location.href.split('#')[0]) + '#/lab?m=' + E.encode(product, ings);

  function toast(msg, err) {
    const t = document.createElement('div');
    t.className = 'toast' + (err ? ' err' : '');
    t.textContent = msg;
    $('#toasts').appendChild(t);
    setTimeout(() => t.remove(), 2600);
  }
  // Undo toast: the change is already made; Undo puts it back. onCommit runs when the toast times out
  // (or the page is closed), which is when crew deletes actually go to the server.
  const PENDING = new Set();
  function toastUndo(msg, onUndo, onCommit, ms = 5000) {
    const t = document.createElement('div');
    t.className = 'toast undo';
    t.innerHTML = `<span>${esc(msg)}</span><button type="button" class="undo-btn">Undo</button>`;
    $('#toasts').appendChild(t);
    let done = false;
    const finish = (undo) => {
      if (done) return; done = true; PENDING.delete(finish); t.remove();
      if (undo) { if (onUndo) onUndo(); } else if (onCommit) onCommit();
    };
    t.querySelector('button').onclick = () => finish(true);
    PENDING.add(finish);
    setTimeout(() => finish(false), ms);
  }
  const flushPending = () => [...PENDING].forEach(f => f(false));
  window.addEventListener('pagehide', flushPending);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flushPending(); });

  // Game art for equipment, supplies and skateboards (img/<file>.png), with an emoji fallback.
  function art(file, size = 22, fb = '') {
    return `<img class="gi art" src="img/${file}.png" alt="" width="${size}" height="${size}" loading="lazy" data-e="${esc(fb)}" onerror="this.replaceWith(document.createTextNode(this.dataset.e))">`;
  }
  const SUP_ART = { sup_soil: 'sup-soil', soil: 'sup-soil', sup_coca: 'seed-coca', coca: 'seed-coca', sup_gas: 'gasoline', gasoline: 'gasoline', sup_pseudo: 'sup-pseudo', pseudo: 'sup-pseudo', sup_acid: 'sup-acid', acid: 'sup-acid', sup_phos: 'sup-phos', phos: 'sup-phos', sup_spore: 'sup-spore', spore: 'sup-spore', sup_grain: 'sup-grain', grain: 'sup-grain', sup_sub: 'sup-substrate', substrate: 'sup-substrate' };
  function artFor(id, strain, size = 22, fb = '') {
    if (PR.equip[id]) return art('eq-' + id, size, fb);
    if (/^sk_/.test(id)) return art(id, size, fb || '🛹');
    if ((id === 'seed' || id === 'sup_seed') && strain && G.PRODUCTS[strain]) return art('seed-' + strain, size, fb || '🌱');
    if (SUP_ART[id]) return art(SUP_ART[id], size, fb);
    return fb;
  }

  // Photos of properties, businesses and cars: Schedule 1 Wiki (Fandom), CC BY-SA. [uploader, file page]
  const PHOTOS = {
    barn: ["Evaneliasyoung", "https://schedule-1.fandom.com/wiki/File:Barn.png"],
    bungalow: ["Tchabyka", "https://schedule-1.fandom.com/wiki/File:Bungalow.jpg"],
    car_bruiser: ["Lunariquee", "https://schedule-1.fandom.com/wiki/File:The_Bruiser.png"],
    car_cheetah: ["Lunariquee", "https://schedule-1.fandom.com/wiki/File:The_Cheetah.png"],
    car_dinkler: ["Lunariquee", "https://schedule-1.fandom.com/wiki/File:The_Dinkler.png"],
    car_hotbox: ["Zer0177", "https://schedule-1.fandom.com/wiki/File:Hotbox.png"],
    car_hounddog: ["Lunariquee", "https://schedule-1.fandom.com/wiki/File:The_Hounddog.png"],
    car_shitbox: ["Lunariquee", "https://schedule-1.fandom.com/wiki/File:The_Shitbox.png"],
    car_veeper: ["Lunariquee", "https://schedule-1.fandom.com/wiki/File:The_Veeper.png"],
    carwash: ["Evaneliasyoung", "https://schedule-1.fandom.com/wiki/File:Car_Wash.png"],
    hylandmedical: ["Koteczek227", "https://schedule-1.fandom.com/wiki/File:20260919211256_1.jpg"],
    laundromat: ["Evaneliasyoung", "https://schedule-1.fandom.com/wiki/File:Laundromat.png"],
    manor: ["Dragoxer", "https://schedule-1.fandom.com/wiki/File:Manor.png"],
    motel: ["PolarBearLRG", "https://schedule-1.fandom.com/wiki/File:Motel_exterior.jpg"],
    postoffice: ["Evaneliasyoung", "https://schedule-1.fandom.com/wiki/File:Post_Office.png"],
    storage: ["Hexawod", "https://schedule-1.fandom.com/wiki/File:StorageUnitNorthtown.png"],
    sweatshop: ["PolarBearLRG", "https://schedule-1.fandom.com/wiki/File:Sweatshop_exterior.jpg"],
    tacoticklers: ["Evaneliasyoung", "https://schedule-1.fandom.com/wiki/File:Taco_Ticklers.png"],
    warehouse: ["Evaneliasyoung", "https://schedule-1.fandom.com/wiki/File:Warehouse.png"],
  };
  const photoSrc = (id) => `img/${id.startsWith('car_') ? id : 'pl-' + id}.jpg`;
  function photo(id, cls = 're-photo', credit = true) {
    const c = PHOTOS[id]; if (!c) return '';
    return `<figure class="${cls}"><img src="${photoSrc(id)}" alt="" loading="lazy" onerror="this.closest('figure').remove()">${credit ? `<a class="ph-credit" href="${c[1]}" target="_blank" rel="noopener" title="Photo by ${esc(c[0])} on the Schedule 1 Wiki (CC BY-SA)">📷 ${esc(c[0])}</a>` : ''}</figure>`;
  }
  const PLACE_PHOTO = { 'Motel': 'motel', 'Sweatshop': 'sweatshop', 'Storage Unit': 'storage', 'Bungalow': 'bungalow', 'The Barn': 'barn', 'Docks Warehouse': 'warehouse', 'Hyland Manor': 'manor', 'Car Wash': 'carwash', 'Taco Ticklers': 'tacoticklers', 'Hyland Medical': 'hylandmedical', 'Laundromat': 'laundromat', 'Post Office': 'postoffice' };

  async function copy(text, msg = 'Copied') {
    try { await navigator.clipboard.writeText(text); toast(msg); }
    catch { prompt('Copy this:', text); }
  }
  function modal(html, mount) {
    const m = $('#modal');
    m.innerHTML = `<div class="sheet" role="dialog" aria-modal="true">${html}</div>`;
    m.hidden = false;
    const close = () => { m.hidden = true; m.innerHTML = ''; document.removeEventListener('keydown', onKey); };
    const onKey = (e) => { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', onKey);
    m.onclick = (e) => { if (e.target === m || e.target.closest('[data-close]')) close(); };
    if (mount) mount(m, close);
    const f = m.querySelector('input,textarea,select'); if (f) setTimeout(() => f.focus(), 30);
    return close;
  }
  function timeAgo(t) {
    const s = (Date.now() - t) / 1000;
    if (s < 60) return 'just now';
    if (s < 3600) return Math.floor(s / 60) + 'm ago';
    if (s < 86400) return Math.floor(s / 3600) + 'h ago';
    if (s < 86400 * 30) return Math.floor(s / 86400) + 'd ago';
    return new Date(t).toLocaleDateString();
  }

  /* ---------------- Routing ---------------- */
  function parseHash() {
    const h = location.hash.replace(/^#\/?/, '');
    const [path, qs] = h.split('?');
    const params = new URLSearchParams(qs || '');
    return { route: ['lab', 'mixes', 'crew', 'cust', 'deal', 'ref', 'prod', 'estate', 'guide'].includes(path) ? path : 'lab', params };
  }
  function onRoute() {
    const { route, params } = parseHash();
    S.route = route;
    if (route === 'lab' && params.get('m')) {
      const d = E.decode(params.get('m'));
      if (d) { S.lab = { product: d.product, ings: d.ingredients }; S.prevEffects = []; saveLab(); toast('Mix loaded'); }
      history.replaceState(null, '', '#/lab');
    }
    if (route === 'lab' && params.get('find')) {
      const eff = params.get('find');
      if (G.EFFECTS[eff]) { S.tool = 'find'; S.finder.targets = [eff]; S.toolResults = null; if (S.fold.tools) { S.fold.tools = false; store.set('fold', S.fold); } }
      history.replaceState(null, '', '#/lab');
      setTimeout(() => { const el = $('#tools'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 50);
    }
    if (route === 'mixes' && params.get('p')) { S.libProduct = params.get('p'); history.replaceState(null, '', '#/mixes'); }
    $$('#dock a').forEach(a => a.classList.toggle('active', a.dataset.route === route));
    const more = $('#moreBtn'); if (more) more.classList.toggle('active', route === 'ref' || route === 'estate' || route === 'cust' || route === 'deal');
    render();
    if (route === 'crew' && S.crew && !S.crewLoaded && !S.crewLoading) loadCrew();
    if (route === 'prod' && S.crew) loadCrewLayouts();
  }
  function render() {
    const old = $('#view');
    const v = old.cloneNode(false);
    old.replaceWith(v);
    const fn = { lab: renderLab, mixes: renderMixes, crew: renderCrew, cust: renderCustomers, deal: renderDealers, ref: renderRef, prod: renderProd, estate: renderEstate, guide: renderGuide }[S.route];
    v.innerHTML = fn();
    if (S.slideDir) { v.classList.add(S.slideDir > 0 ? 'slide-l' : 'slide-r'); S.slideDir = 0; }
    bind[S.route] && bind[S.route](v);
    renderRankBtn();
  }
  const bind = {};

  /* ---------------- Folding sections ---------------- */
  const folded = (k) => !!S.fold[k];
  const foldChev = (k) => `<span class="fold-chev" aria-hidden="true">${folded(k) ? '▸' : '▾'}</span>`;
  const foldAttrs = (k) => `data-fold="${k}" role="button" tabindex="0" aria-expanded="${!folded(k)}" title="${folded(k) ? 'Show' : 'Hide'} this section"`;

  /* ---------------- First-run checklist ---------------- */
  function renderChecklist() {
    if (store.get('checklistOff', false)) return '';
    const items = [
      ['rank', '⭐', 'Set your rank', S.rank !== null || store.get('rankChosen', false)],
      ['crew', '👥', 'Join the crew', !!S.crew],
      ['save', '💾', 'Save your first mix', S.recipes.length > 0],
    ];
    if (items.every(i => i[3])) { store.set('checklistOff', true); return ''; }
    const n = items.filter(i => i[3]).length;
    return `<section class="first-run"><div class="fr-head"><b>👋 Getting started</b><span class="muted">${n}/3 done</span><button class="btn sm ghost" data-fr="dismiss" aria-label="Hide getting started">✕</button></div>
      <div class="fr-list">${items.map(([k, ic, t, d]) => `<button class="fr-item ${d ? 'done' : ''}" data-fr="${k}" ${d ? 'disabled' : ''}><span class="fr-box">${d ? '✓' : ''}</span>${ic} ${t}</button>`).join('')}</div></section>`;
  }

  /* ---------------- Mix Lab ---------------- */
  function saveLab() { store.set('lab', S.lab); }
  function renderLab() {
    const L = S.lab;
    const r = E.mix(L.product, L.ings);
    const p = G.PRODUCTS[L.product];
    const prevSet = new Set(S.prevEffects);
    const newSet = new Set(r.effects.filter(e => S.prevEffects.length && !prevSet.has(e)));
    const badCount = r.effects.filter(e => G.EFFECTS[e].bad).length;
    const slots = Array.from({ length: 8 }, (_, i) => {
      const e = r.effects[i];
      return `<i class="${e ? (G.EFFECTS[e].bad ? 'bad' : 'on') : ''}"></i>`;
    }).join('');

    const productTiles = PIDS.map(id => {
      const pr = G.PRODUCTS[id];
      return `<button class="prod ${id === L.product ? 'on' : ''} ${unlocked(pr.rank) ? '' : 'locked'}" data-product="${id}" style="--c:${pr.color}" title="${esc(pr.how)}">
        <div class="p-top">${gi(id, 30)}${esc(pr.name)}</div>
        <div class="p-sub"><span>${money(pr.base)} base</span><span>${pr.effect ? esc(G.EFFECTS[pr.effect].name) : 'no effect'}</span></div>
      </button>`;
    }).join('');

    const IS = S.ingSort;
    const deltas = Object.fromEntries(IIDS.map(id => [id, E.value(L.product, E.applyIngredient(r.effects, id).effects).price - r.price]));
    let ingOrder = IIDS.slice();
    if (IS.hideLocked && S.rank !== null) ingOrder = ingOrder.filter(id => unlocked(G.INGREDIENTS[id].rank));
    if (IS.by === 'boost') ingOrder.sort((a, z) => deltas[z] - deltas[a]);
    else if (IS.by === 'cheap') ingOrder.sort((a, z) => G.INGREDIENTS[a].price - G.INGREDIENTS[z].price);
    else if (IS.by === 'unlocked') ingOrder.sort((a, z) => (unlocked(G.INGREDIENTS[z].rank) ? 1 : 0) - (unlocked(G.INGREDIENTS[a].rank) ? 1 : 0));
    const ingTiles = ingOrder.map(id => {
      const ing = G.INGREDIENTS[id];
      const a = E.applyIngredient(r.effects, id);
      const d = deltas[id];
      const cls = d > 0 ? 'up' : d < 0 ? 'down' : 'flat';
      const convTxt = a.changes.length ? `converts ${a.changes.length}` : (!a.addedBase && r.effects.length >= 8 ? 'mix is full' : (!a.addedBase ? 'already has it' : ''));
      const title = [
        `${ing.name}: adds ${G.EFFECTS[ing.effect].name}. ${money(ing.price)} each. Unlocks at ${ing.rank}.`,
        ...a.changes.map(([f, t]) => `${G.EFFECTS[f].name} → ${G.EFFECTS[t].name}`),
      ].join('\n');
      return `<button class="ing ${unlocked(ing.rank) ? '' : 'locked'}" data-add="${id}" title="${esc(title)}">
        <div class="i-top"><span class="i-ico">${gi(id, 38)}</span><div style="min-width:0"><div class="i-name">${esc(ing.name)}</div><div class="i-price"><span>${money(ing.price)}</span> <span>${esc(ing.rank)}</span></div></div></div>
        <div>${pill(ing.effect, { mult: false })}</div>
        <div class="i-foot"><span class="i-conv">${convTxt}</span><span class="i-delta ${cls}">${d > 0 ? '+' : d < 0 ? '−' : '±'}${money(Math.abs(d))}</span></div>
      </button>`;
    }).join('');

    const steps = r.steps.map((s, n) => {
      const ing = G.INGREDIENTS[s.ing];
      const chg = [
        ...s.changes.map(([f, t]) => `<span class="c">${esc(G.EFFECTS[f].name)} → ${esc(G.EFFECTS[t].name)}</span>`),
        s.addedBase ? `<span class="${G.EFFECTS[ing.effect].bad ? 'b' : 'a'}">+ ${esc(G.EFFECTS[ing.effect].name)}</span>` : `<span class="f">${s.effects.includes(ing.effect) ? 'already had ' : 'no room for '}${esc(G.EFFECTS[ing.effect].name)}</span>`,
      ].join('');
      const last = r.steps.length - 1;
      return `<div class="step" data-si="${n}"><span class="drag" data-drag="${n}" title="Drag to move this step" aria-hidden="true">⋮⋮</span><span class="n">${n + 1}</span><div><div class="what">${gi(s.ing)} ${esc(ing.name)}</div><div class="chg">${chg}</div></div><div class="p">${money(s.price)}<small>${money(s.cost)} in</small></div>
        <div class="mv"><button class="btn sm ghost" data-up="${n}" ${n ? '' : 'disabled'} aria-label="Move step ${n + 1} up">▲</button><button class="btn sm ghost" data-down="${n}" ${n < last ? '' : 'disabled'} aria-label="Move step ${n + 1} down">▼</button></div></div>`;
    }).join('');

    S.prevEffects = r.effects.slice();

    return `
      <div class="page-head">
        <div><h1>Mix Lab</h1><p>Pick a product, then tap ingredients in the order you'll mix them.</p></div>
      </div>
      ${renderChecklist()}
      <div class="lab">
        <div class="lab-left">
          <section class="panel panel-pad">
            <div class="section-title">Base product</div>
            <div class="product-grid">${productTiles}</div>
          </section>
          <section class="panel panel-pad">
            <div class="section-title"><span>Add an ingredient</span><span class="muted hide-sm" style="text-transform:none;letter-spacing:0;font-weight:400">green = how much the sell price changes</span></div>
            <div class="ing-sort"><label><span>Sort</span><select data-ingsort="by">
              <option value="default" ${IS.by === 'default' ? 'selected' : ''}>Game order</option>
              <option value="boost" ${IS.by === 'boost' ? 'selected' : ''}>Biggest price boost</option>
              <option value="cheap" ${IS.by === 'cheap' ? 'selected' : ''}>Cheapest</option>
              ${S.rank !== null ? `<option value="unlocked" ${IS.by === 'unlocked' ? 'selected' : ''}>Unlocked first</option>` : ''}
            </select></label>${S.rank !== null ? `<label class="check"><input type="checkbox" data-ingsort="hideLocked" ${IS.hideLocked ? 'checked' : ''}> Hide locked</label>` : ''}</div>
            <div class="ing-grid">${ingTiles}</div>
          </section>
          ${renderTools()}
        </div>
        <aside class="lab-right">
          <section class="result-card">
            <div class="result-head">
              <div class="prodname">${gi(L.product, 34)}${esc(p.name)}</div>
              <span class="badge">${r.effects.length}/8 effects · ×${(1 + r.mult).toFixed(2)}</span>
            </div>
            <div class="slots">${slots}</div>
            ${r.effects.length ? pills(r.effects, { big: true, newSet }) : '<div class="empty-chain">No effects yet.</div>'}
            <div class="price-row">
              <div class="stat main"><span>Sell price</span><b>${money(r.price)}</b></div>
              <div class="stat"><span>Cost / unit</span><b class="cost">${money(r.cost)}</b></div>
              <div class="stat"><span>Profit</span><b>${money(r.profit)}</b></div>
            </div>
            ${(() => { const a = Math.round(E.addiction(L.product, r.effects, L.ings.length > 0) * 100); return `<div class="addict" title="How addictive this mix is. Higher means customers buy more often."><span>🔁 Addictive</span><div class="addict-bar"><i style="width:${a}%;background:${a >= 80 ? 'var(--money)' : a >= 40 ? 'var(--amber)' : 'var(--dim)'}"></i></div><b>${a}%</b></div>`; })()}
            ${badCount ? `<div class="i-conv" style="margin:-4px 0 10px;font-size:12.5px">⚠ ${badCount} bad effect${badCount > 1 ? 's' : ''}: worth $0 and customers dislike them</div>` : ''}
            <div class="section-title" style="margin-top:4px">Recipe ${L.ings.length ? '<span class="muted" style="text-transform:none;letter-spacing:0;font-weight:400">tap a step to remove it</span>' : ''}</div>
            ${L.ings.length ? chain(L.product, L.ings, { removable: true }) : '<div class="empty-chain">Tap an ingredient to start mixing.</div>'}
            ${(() => { const tg = editTarget(); return tg ? `<div class="edit-bar"><span>✏️ Editing <b>${esc(tg.name)}</b>${tg.kind === 'crew' ? ' (shared)' : ''}</span><span class="chips"><button class="btn sm primary" data-act="saveedit">Save changes</button><button class="btn sm ghost" data-act="stopedit">Done</button></span></div>` : ''; })()}
            <div class="result-actions">
              <button class="btn sm" data-act="undo" ${L.ings.length ? '' : 'disabled'}>↶ Undo</button>
              <button class="btn sm" data-act="clear" ${L.ings.length ? '' : 'disabled'}>Clear</button>
              <button class="btn sm" data-act="copy" ${L.ings.length ? '' : 'disabled'}>Copy recipe</button>
              <button class="btn sm" data-act="link" ${L.ings.length ? '' : 'disabled'}>🔗 Link</button>
              <button class="btn sm" data-act="save" ${L.ings.length ? '' : 'disabled'}>💾 Save${editTarget() ? ' as new' : ''}</button>
              <button class="btn sm primary" data-act="share" ${L.ings.length ? '' : 'disabled'}>Share with crew</button>
              <button class="btn sm" data-act="cook">🍳 Cook this</button>
              <button class="btn sm" data-act="compare" ${L.ings.length ? '' : 'disabled'}>⚖️ ${inCompare(L.product, L.ings) ? 'In compare' : 'Compare'}</button>
            </div>
          </section>
          ${r.steps.length ? `<section class="panel panel-pad fold-sec ${folded('steps') ? 'is-folded' : ''}"><div class="section-title fold-title" ${foldAttrs('steps')}><span>${foldChev('steps')} Step by step</span>${r.steps.length > 1 && !folded('steps') ? '<span class="muted" style="text-transform:none;letter-spacing:0;font-weight:400">drag ⋮⋮ or use ▲▼ to reorder</span>' : ''}</div>${folded('steps') ? '' : `<div class="steps" id="steps">${steps}</div>`}</section>` : ''}
          ${renderWhoPanel(L.product, r)}
          ${renderSpecialPanel(L.product, r)}
        </aside>
      </div>
      <button class="mini-bar" data-act="totop" aria-label="Show the full result">
        <span class="mb-prod">${gi(L.product, 34)}</span>
        <span class="mb-eff">${r.effects.length}/8 effects${badCount ? ' · <span style="color:var(--red)">' + badCount + ' bad</span>' : ''}<small>${L.ings.length} mix${L.ings.length === 1 ? '' : 'es'} · cost ${money(r.cost)}</small></span>
        <span class="mb-price">${money(r.price)}</span>
      </button>`;
  }

  function renderTools() {
    const f = S.finder, b = S.best;
    const targetBtns = EIDS.filter(e => !G.EFFECTS[e].bad).sort((a, z) => G.EFFECTS[z].mult - G.EFFECTS[a].mult)
      .map(e => `<button class="pill ${f.targets.includes(e) ? '' : 'off'}" style="--c:${G.EFFECTS[e].color}" data-target="${e}">${esc(G.EFFECTS[e].name)}<small>+${G.EFFECTS[e].mult.toFixed(2)}</small></button>`).join('');
    const stepOpts = (max, cur) => Array.from({ length: max - 2 }, (_, i) => i + 3).map(n => `<option value="${n}" ${n === cur ? 'selected' : ''}>up to ${n} mixes</option>`).join('');
    const onlyBox = (on, key) => S.rank === null ? '' : `<label class="check"><input type="checkbox" data-opt="${key}" ${on ? 'checked' : ''}> Only what I've unlocked</label>`;
    let results = '';
    if (S.toolBusy) results = `<div class="muted"><span class="spinner"></span> Working it out…</div>`;
    else if (S.toolResults && S.toolResults.kind === S.tool) {
      const list = S.toolResults.list;
      results = list.length ? `<div class="results">${list.map((r, n) => `
        <div class="res">
          <div class="res-top"><span><b class="money">${money(r.price)}</b> <span class="muted">· costs ${money(r.cost)} · ${r.ingredients.length} mix${r.ingredients.length === 1 ? '' : 'es'} · ${esc(G.RANK_LIST[r.rankNeeded])}</span></span>
          <button class="btn sm" data-load-res="${n}">Load</button></div>
          ${chain(r.product, r.ingredients)}
          ${pills(r.effects)}
        </div>`).join('')}</div>`
        : `<div class="muted">No recipe found${S.tool === 'find' ? ' with those limits. Try more mixes, fewer effects, or turning off "no bad effects".' : '.'}</div>`;
    }
    return `
      <section class="panel panel-pad fold-sec ${folded('tools') ? 'is-folded' : ''}" id="tools">
        <div class="section-title fold-title" ${foldAttrs('tools')}><span>${foldChev('tools')} 🧰 Recipe tools</span>${folded('tools') ? '<span class="muted" style="text-transform:none;letter-spacing:0;font-weight:400">Find a recipe · Max profit</span>' : ''}</div>
        ${folded('tools') ? '' : `<div class="tabs" role="tablist">
          <button class="${S.tool === 'find' ? 'on' : ''}" data-tool="find">🎯 Find a recipe</button>
          <button class="${S.tool === 'best' ? 'on' : ''}" data-tool="best">💰 Max profit</button>
        </div>
        ${S.tool === 'find' ? `
          <div class="tool-body">
            <div class="muted" style="font-size:13.5px">Pick up to 4 effects (like a customer's favorites). Uses the product picked above: <b style="color:var(--text)">${esc(G.PRODUCTS[S.lab.product].name)}</b>.</div>
            <div class="pills">${targetBtns}</div>
            <div class="tool-row">
              <select data-opt="fsteps">${stepOpts(8, f.steps)}</select>
              <label class="check"><input type="checkbox" data-opt="avoidBad" ${f.avoidBad ? 'checked' : ''}> No bad effects</label>
              ${onlyBox(f.onlyUnlocked, 'fonly')}
              <button class="btn primary" data-run="find" ${f.targets.length ? '' : 'disabled'}>Find cheapest</button>
            </div>
            ${results}
          </div>` : `
          <div class="tool-body">
            <div class="muted" style="font-size:13.5px">Searches for the highest profit per unit for <b style="color:var(--text)">${esc(G.PRODUCTS[S.lab.product].name)}</b>, with no bad effects.</div>
            <div class="tool-row">
              <select data-opt="bsteps">${stepOpts(12, b.steps)}</select>
              ${onlyBox(b.onlyUnlocked, 'bonly')}
              <button class="btn primary" data-run="best">Find best mix</button>
            </div>
            ${results}
          </div>`}`}
      </section>`;
  }

  let miniObs = null;
  bind.lab = (v) => {
    v.addEventListener('change', (e) => {
      const k = e.target.dataset && e.target.dataset.ingsort; if (!k) return;
      S.ingSort = { ...S.ingSort, [k]: k === 'hideLocked' ? e.target.checked : e.target.value };
      store.set('ingSort', S.ingSort); render();
    });
    // Hide the floating result bar while the result column is on screen, so it never covers it.
    if (miniObs) { miniObs.disconnect(); miniObs = null; }
    const mb = $('.mini-bar', v), right = $('.lab-right', v);
    if (mb && right && 'IntersectionObserver' in window) {
      miniObs = new IntersectionObserver((ents) => { mb.classList.toggle('away', ents[0].isIntersecting); }, { rootMargin: '0px 0px -40px 0px' });
      miniObs.observe(right);
    }
    v.onclick = (e) => {
      const t = e.target.closest('button'); if (!t) return;
      if (t.dataset.product) { S.lab.product = t.dataset.product; S.prevEffects = []; S.toolResults = null; saveLab(); render(); return; }
      if (t.dataset.add) {
        if (S.lab.ings.length >= 20) { toast('That\'s a lot of mixing. 20 steps max.', true); return; }
        S.lab.ings.push(t.dataset.add); saveLab(); render(); return;
      }
      if (t.dataset.scbest) { openSpecialBest(t.dataset.scbest); return; }
      if (t.dataset.quality) { S.quality = t.dataset.quality; store.set('quality', S.quality); render(); return; }
      if (t.dataset.up !== undefined || t.dataset.down !== undefined) {
        const i = +(t.dataset.up ?? t.dataset.down), j = t.dataset.up !== undefined ? i - 1 : i + 1;
        moveStep(i, j); return;
      }
      if (t.dataset.remove !== undefined) { S.lab.ings.splice(+t.dataset.remove, 1); S.prevEffects = []; saveLab(); render(); return; }
      if (t.dataset.tool) { S.tool = t.dataset.tool; render(); return; }
      if (t.dataset.target) {
        const id = t.dataset.target, arr = S.finder.targets;
        const i = arr.indexOf(id);
        if (i >= 0) arr.splice(i, 1); else if (arr.length < 4) arr.push(id); else toast('4 effects max', true);
        S.toolResults = null; render(); return;
      }
      if (t.dataset.run) { runTool(t.dataset.run); return; }
      if (t.dataset.loadRes !== undefined) {
        const r = S.toolResults.list[+t.dataset.loadRes];
        S.lab = { product: r.product, ings: r.ingredients.slice() }; S.prevEffects = []; saveLab(); render();
        window.scrollTo({ top: 0, behavior: 'smooth' }); toast('Loaded into Mix Lab'); return;
      }
      const act = t.dataset.act;
      if (act === 'totop') { const rc = $('.result-card'); if (rc) rc.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
      if (act === 'undo') { S.lab.ings.pop(); S.prevEffects = []; saveLab(); render(); }
      if (act === 'clear') { S.lab.ings = []; S.prevEffects = []; saveLab(); render(); }
      if (act === 'copy') copy(recipeText(E.mix(S.lab.product, S.lab.ings)), 'Recipe copied');
      if (act === 'link') copy(shareLink(S.lab.product, S.lab.ings), 'Link copied. Anyone can open it.');
      if (act === 'share') shareToCrew(S.lab.product, S.lab.ings, (() => { const tg = editTarget(); return tg && tg.kind === 'mine' ? { name: tg.item.name, note: tg.item.note } : {}; })());
      if (act === 'save') saveNewRecipe(S.lab.product, S.lab.ings);
      if (act === 'saveedit') saveEditChanges();
      if (act === 'cook') startCook(S.lab.product, S.lab.ings, editTarget()?.name || '');
      if (act === 'compare') { toggleCompare(S.lab.product, S.lab.ings, editTarget()?.name || ''); render(); }
      if (act === 'stopedit') { delete S.lab.edit; saveLab(); render(); }
    };
    // Drag steps to reorder (mouse and touch)
    v.addEventListener('pointerdown', (e) => {
      const h = e.target.closest('[data-drag]'); if (!h) return;
      e.preventDefault();
      const list = $('#steps', v), from = +h.dataset.drag;
      const rows = [...list.querySelectorAll('.step')];
      rows[from].classList.add('dragging');
      let to = from;
      const move = (ev) => {
        to = rows.length - 1;
        for (let k = 0; k < rows.length; k++) { const b = rows[k].getBoundingClientRect(); if (ev.clientY < b.top + b.height / 2) { to = k; break; } }
        if (to > from) to = Math.max(from, to - (ev.clientY < rows[to].getBoundingClientRect().top + rows[to].getBoundingClientRect().height / 2 ? 1 : 0));
        rows.forEach((r, k) => { r.classList.toggle('drop-before', k === to && to < from); r.classList.toggle('drop-after', k === to && to > from); });
      };
      const up = () => {
        window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up);
        rows.forEach(r => r.classList.remove('dragging', 'drop-before', 'drop-after'));
        if (to !== from) moveStep(from, to);
      };
      window.addEventListener('pointermove', move); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
    });
    v.onchange = (e) => {
      const o = e.target.dataset.opt; if (!o) return;
      if (o === 'fsteps') S.finder.steps = +e.target.value;
      if (o === 'bsteps') S.best.steps = +e.target.value;
      if (o === 'avoidBad') S.finder.avoidBad = e.target.checked;
      if (o === 'fonly') S.finder.onlyUnlocked = e.target.checked;
      if (o === 'bonly') S.best.onlyUnlocked = e.target.checked;
      S.toolResults = null;
    };
  };

  function runTool(kind) {
    S.toolBusy = true; S.toolResults = null; render();
    setTimeout(() => {
      let list = [];
      try {
        if (kind === 'find') {
          const f = S.finder;
          list = E.findTargets(S.lab.product, f.targets, { maxSteps: f.steps, allowed: allowedIngs(f.onlyUnlocked), avoidBad: f.avoidBad, limit: 5 });
        } else {
          const b = S.best;
          const r = E.bestProfit(S.lab.product, { maxSteps: b.steps, allowed: allowedIngs(b.onlyUnlocked), avoidBad: true, width: 800 });
          list = r.ingredients.length ? [r] : [];
        }
      } catch (err) { console.error(err); toast('Something went wrong', true); }
      S.toolBusy = false; S.toolResults = { kind, list }; render();
      const el = $('#tools'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 40);
  }

  function moveStep(from, to) {
    const a = S.lab.ings; if (to < 0 || to >= a.length || from === to) return;
    const [x] = a.splice(from, 1); a.splice(to, 0, x);
    S.prevEffects = []; saveLab(); render();
    const row = document.querySelector(`.step[data-si="${to}"]`); if (row) { row.classList.add('moved'); }
  }

  /* ---------------- Cook this: shopping list ---------------- */
  const SHOPS = { gas: '⛽ Gas-Mart', seeds: '🌱 Albert Hoover / hardware store', shirley: '🧪 Shirley Watts', oscar: '⚗️ Oscar', phil: '🍄 Fungal Phil', salvador: '🌿 Salvador Moreno' };
  function cookPlan(c) {
    const U = Math.max(1, Math.min(10000, Math.round(+c.units) || 1));
    const p = G.PRODUCTS[c.product], C = PR.calc, items = [], notes = [];
    const add = (key, shop, name, qty, price, icon) => { const ex = items.find(i => i.key === key); if (ex) { ex.qty += qty; return; } items.push({ key, shop, name, qty, price, icon }); };
    if (p.type === 'weed') {
      const y = C.weed.containers[c.container === 'tent' ? 'tent' : 'pot'], plants = Math.ceil(U / y);
      add('seed', 'seeds', `${p.name} seeds`, plants, C.weed.seed[c.product] || 30, '🌱');
      notes.push(`${plants} ${c.container === 'tent' ? 'grow tent' : 'pot'} harvest${plants === 1 ? '' : 's'} (${y} buds each).` + (c.container === 'tent' ? '' : ' Each pot also needs soil and water.'));
    } else if (p.type === 'meth') {
      const b = Math.ceil(U / C.meth.batch);
      add('pseudo', 'shirley', pseudoGrade()[0], b, pseudoGrade()[1], '💊');
      add('acid', 'oscar', 'Acid', b, C.meth.acid, '🧪'); add('phos', 'oscar', 'Phosphorus', b, C.meth.phos, '🔴');
      notes.push(`${b} cook batch${b === 1 ? '' : 'es'} (10 crystals each).`);
    } else if (p.type === 'shrooms') {
      const beds = Math.ceil(U / C.shrooms.perBed);
      add('spore', 'phil', 'Spore Syringe', beds, 120, '💉'); add('grain', 'phil', 'Grain Bag', beds, 20, '🌾'); add('substrate', 'phil', 'Mushroom Substrate', beds, 60, '🟫');
      notes.push(`${beds} mushroom bed${beds === 1 ? '' : 's'} (16 shrooms each). Keep the room under 59°F.`);
    } else {
      const b = Math.ceil(U / C.cocaine.batch), leaves = b * C.cocaine.leavesPerBatch, y = C.cocaine.containers[c.container === 'tent' ? 'tent' : 'pot'], plants = Math.ceil(leaves / y);
      add('coca', 'salvador', 'Coca seeds', plants, C.cocaine.seed, '🌿'); add('gasoline', 'gas', 'Gasoline', b, G.INGREDIENTS.gasoline.price, '⛽');
      notes.push(`${b} cauldron batch${b === 1 ? '' : 'es'} (20 leaves + 1 gasoline → 10), from ${plants} coca plant${plants === 1 ? '' : 's'}.`);
    }
    const supplyKeys = new Set(items.map(i => i.key));
    c.ings.forEach(id => { const ing = G.INGREDIENTS[id]; add(id, 'gas', ing.name, U, ing.price, ''); });
    const r = E.mix(c.product, c.ings);
    const supplies = items.filter(i => supplyKeys.has(i.key) && i.key !== 'gasoline').reduce((t, i) => t + i.qty * i.price, 0);
    const total = items.reduce((t, i) => t + i.qty * i.price, 0);
    return { U, items, notes, supplies, mixCost: total - supplies, total, value: r.price * U, profit: r.price * U - total, r };
  }
  function startCook(product, ings, name) {
    const old = S.cook;
    const same = old && old.product === product && old.ings.join() === ings.join();
    if (!same) {
      S.cook = { product, ings: ings.slice(), name: name || '', units: store.get('cookUnits', 20), container: 'pot', checked: {} };
      store.set('cook', S.cook); renderTopBtns();
      if (old && Object.values(old.checked || {}).some(Boolean)) toastUndo('Replaced your shopping list', () => { S.cook = old; store.set('cook', S.cook); renderTopBtns(); if (!$('#modal').hidden) openCook(); toast('Old list is back'); });
    }
    openCook();
  }
  function openCook() {
    if (!S.cook) { toast('Tap 🍳 Cook this on a recipe first'); return; }
    modal('<div id="cookBody"></div>', (m, close) => {
      const draw = () => {
        const c = S.cook; if (!c) { close(); return; }
        const P = cookPlan(c), p = G.PRODUCTS[c.product];
        const groups = Object.keys(SHOPS).map(k => [k, P.items.filter(i => i.shop === k)]).filter(([, l]) => l.length);
        const done = P.items.filter(i => c.checked[i.key]).length;
        $('#cookBody', m).innerHTML = `
          <h2 style="margin-bottom:2px">🍳 ${esc(c.name || 'Shopping list')}</h2>
          <div class="muted" style="font-size:13px;margin-bottom:10px">${gi(c.product, 16)} ${esc(p.name)}${c.ings.length ? ' → ' + c.ings.map(i => esc(G.INGREDIENTS[i].name)).join(' → ') : ' (no mix)'}</div>
          <div class="calc-in" style="margin:0 0 8px">
            <label class="field"><span>How many ${esc(PR.chains[p.type].unit)}s</span><input type="text" inputmode="numeric" id="ckUnits" value="${P.U}"></label>
            ${p.type === 'weed' || p.type === 'cocaine' ? `<label class="field"><span>Growing in</span><select id="ckCont"><option value="pot" ${c.container !== 'tent' ? 'selected' : ''}>Pots</option><option value="tent" ${c.container === 'tent' ? 'selected' : ''}>Grow tents</option></select></label>` : ''}
          </div>
          <div class="cook-sum"><div><span>Shopping</span><b>${money(P.total)}</b></div><div><span>Sells for</span><b class="money">${money(P.value)}</b></div><div><span>Profit</span><b class="money">${money(P.profit)}</b></div></div>
          ${groups.map(([k, l]) => `<div class="section-title" style="margin-top:12px">${SHOPS[k]}</div><div class="cook-list">${l.map(i => `
            <label class="cook-item ${c.checked[i.key] ? 'done' : ''}"><input type="checkbox" data-ck="${i.key}" ${c.checked[i.key] ? 'checked' : ''}>
              <span class="ci-name">${G.INGREDIENTS[i.key] ? gi(i.key, 20) : artFor(i.key, c.product, 20, i.icon)} ${esc(i.name)}</span><span class="ci-qty">×${i.qty.toLocaleString()}</span><span class="ci-cost">${money(i.qty * i.price)}</span></label>`).join('')}</div>`).join('')}
          ${P.notes.map(n => `<p class="muted" style="font-size:12.5px;margin:10px 0 0">${esc(n)}</p>`).join('')}
          <p class="muted" style="font-size:12px;margin:6px 0 0">Base supplies ${money(P.supplies)} + mix ingredients ${money(P.mixCost)}. ${done}/${P.items.length} ticked. Packaging not included.</p>
          <div class="actions"><button class="btn sm ghost" data-ckact="untick">Untick all</button><button class="btn sm danger" data-ckact="delete">Delete list</button><button class="btn primary" data-close>Done</button></div>`;
      };
      draw();
      const sh = m.querySelector('.sheet');
      sh.addEventListener('change', (e) => {
        const t = e.target, c = S.cook; if (!c) return;
        if (t.dataset.ck) { c.checked[t.dataset.ck] = t.checked; }
        if (t.id === 'ckUnits') { c.units = Math.max(1, Math.min(10000, +t.value.replace(/[^0-9]/g, '') || 1)); store.set('cookUnits', c.units); }
        if (t.id === 'ckCont') c.container = t.value;
        store.set('cook', c); draw();
      });
      sh.addEventListener('click', (e) => {
        const b = e.target.closest('[data-ckact]'); if (!b) return;
        if (b.dataset.ckact === 'untick') { S.cook.checked = {}; store.set('cook', S.cook); draw(); }
        if (b.dataset.ckact === 'delete') { S.cook = null; store.set('cook', null); renderTopBtns(); close(); toast('Shopping list deleted'); }
      });
    });
  }

  /* ---------------- Compare up to 3 recipes ---------------- */
  const cmpKey = (product, ings) => product + '|' + ings.join(',');
  const inCompare = (product, ings) => S.compare.some(c => cmpKey(c.product, c.ings) === cmpKey(product, ings));
  function toggleCompare(product, ings, name) {
    const k = cmpKey(product, ings);
    if (inCompare(product, ings)) { S.compare = S.compare.filter(c => cmpKey(c.product, c.ings) !== k); toast('Removed from compare'); }
    else {
      if (S.compare.length >= 3) { toast('Compare holds 3. Remove one first.', true); openCompare(); return; }
      const nm = name || `${G.PRODUCTS[product].name} (${ings.length} mix${ings.length === 1 ? '' : 'es'})`;
      S.compare.push({ product, ings: ings.slice(), name: nm });
      toast(S.compare.length > 1 ? `Added to compare (${S.compare.length}/3). Tap ⚖️ at the top to see them.` : 'Added to compare. Add 1 or 2 more.');
    }
    store.set('compare', S.compare); renderTopBtns();
  }
  function openCompare() {
    if (!S.compare.length) { toast('Tap ⚖️ Compare on a recipe first'); return; }
    modal('<div id="cmpBody"></div>', (m, close) => {
      m.querySelector('.sheet').classList.add('wide');
      const draw = () => {
        if (!S.compare.length) { close(); return; }
        const rs = S.compare.map(c => ({ c, r: E.mix(c.product, c.ings) }));
        const best = (f, low) => { const vals = rs.map(x => f(x.r)); const b = low ? Math.min(...vals) : Math.max(...vals); return (x) => rs.length > 1 && f(x) === b; };
        const bPrice = best(r => r.price), bCost = best(r => r.cost, true), bProfit = best(r => r.profit), bMix = best(r => r.steps.length, true);
        const allEff = [...new Set(rs.flatMap(x => x.r.effects))];
        $('#cmpBody', m).innerHTML = `
          <h2>⚖️ Compare</h2>
          <div class="cmp" style="--n:${rs.length}">${rs.map(({ c, r }, i) => `
            <div class="cmp-col">
              <div class="cmp-name">${esc(c.name)}</div>
              <div class="muted" style="font-size:12px">${gi(c.product, 16)} ${esc(G.PRODUCTS[c.product].name)}</div>
              <div class="cmp-stats">
                <div class="${bPrice(r) ? 'win' : ''}"><span>Sells for</span><b>${money(r.price)}</b></div>
                <div class="${bCost(r) ? 'win' : ''}"><span>Cost / unit</span><b>${money(r.cost)}</b></div>
                <div class="${bProfit(r) ? 'win' : ''}"><span>Profit / unit</span><b>${money(r.profit)}</b></div>
                <div class="${bMix(r) ? 'win' : ''}"><span>Mixes</span><b>${c.ings.length}</b></div>
                <div><span>Needs</span><b style="font-size:12px">${esc(G.RANK_LIST[r.rankNeeded])}</b></div>
              </div>
              ${chain(c.product, c.ings)}
              <div class="cmp-actions"><button class="btn sm primary" data-cmpopen="${i}">Open in Lab</button><button class="btn sm" data-cmpcook="${i}">🍳 Cook</button><button class="btn sm ghost" data-cmprm="${i}">Remove</button></div>
            </div>`).join('')}</div>
          <div class="section-title" style="margin-top:14px">Effects</div>
          <div class="cmp-eff"><table><thead><tr><th></th>${rs.map(({ c }) => `<th>${esc(c.name)}</th>`).join('')}</tr></thead><tbody>
            ${allEff.map(e => `<tr><td>${pill(e)}</td>${rs.map(({ r }) => `<td>${r.effects.includes(e) ? '✅' : '<span class="muted">—</span>'}</td>`).join('')}</tr>`).join('')}
          </tbody></table></div>
          <p class="muted" style="font-size:12px;margin-top:8px">Green = best of the ${rs.length}.${rs.length < 3 ? ' Add more with ⚖️ Compare on any recipe.' : ''}</p>
          <div class="actions"><button class="btn sm ghost" data-cmpclear="1">Clear all</button><button class="btn primary" data-close>Close</button></div>`;
      };
      draw();
      m.querySelector('.sheet').addEventListener('click', (e) => {
        const b = e.target.closest('button'); if (!b) return;
        const d = b.dataset;
        if (d.cmprm !== undefined) { S.compare.splice(+d.cmprm, 1); store.set('compare', S.compare); renderTopBtns(); if (S.route === 'lab' || S.route === 'mixes' || S.route === 'crew') render(); draw(); }
        if (d.cmpclear) { S.compare = []; store.set('compare', []); renderTopBtns(); close(); if (['lab', 'mixes', 'crew'].includes(S.route)) render(); }
        if (d.cmpopen !== undefined) { const c = S.compare[+d.cmpopen]; close(); S.lab = { product: c.product, ings: c.ings.slice() }; S.prevEffects = []; saveLab(); location.hash = '#/lab'; render(); window.scrollTo({ top: 0 }); }
        if (d.cmpcook !== undefined) { const c = S.compare[+d.cmpcook]; close(); setTimeout(() => startCook(c.product, c.ings, c.name), 30); }
      });
    });
  }
  function renderTopBtns() {
    const cb = $('#cookBtn'), pb = $('#cmpBtn');
    if (cb) { cb.hidden = !S.cook; if (S.cook) { const P = cookPlan(S.cook); const left = P.items.filter(i => !S.cook.checked[i.key]).length; cb.innerHTML = `🛒${left ? `<i>${left}</i>` : ''}`; cb.title = 'Shopping list'; } }
    if (pb) { pb.hidden = !S.compare.length; pb.innerHTML = `⚖️<i>${S.compare.length}</i>`; }
  }

  /* ---------------- Game patch notice ---------------- */
  const verNum = (v) => String(v || '').replace(/^v/i, '').split('.').map(n => parseInt(n, 10) || 0);
  const newerThan = (a, b) => { const x = verNum(a), y = verNum(b); for (let i = 0; i < 3; i++) { if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0); } return false; };
  async function checkPatch() {
    if (!CFG.syncUrl) return;
    try {
      const r = await fetch(CFG.syncUrl.replace(/\/$/, '') + '/api/patch');
      if (!r.ok) return;
      const { latest } = await r.json();
      if (!latest || !newerThan(latest.version, G.VERSION)) return;
      if (store.get('patchSeen', '') === latest.version) return;
      const b = $('#patchBanner'); if (!b) return;
      const url = /^https:\/\//.test(latest.url) ? latest.url : 'https://store.steampowered.com/news/app/3164500';
      b.innerHTML = `<span>🔔 <b>Schedule I update: ${esc(latest.title)}</b>. This app's numbers are from ${esc(G.VERSION)}, so some mix values or prices might be off until it's updated.</span>
        <span class="pb-act"><a class="btn sm" href="${esc(url)}" target="_blank" rel="noopener">Patch notes ↗</a><button class="btn sm primary" id="patchOk">Got it</button></span>`;
      b.hidden = false;
      $('#patchOk').onclick = () => { store.set('patchSeen', latest.version); b.hidden = true; };
    } catch { /* offline or older Worker */ }
  }

  /* ---------------- Startup cost planner ---------------- */
  const EQ = PR.equip;
  const pseudoGrade = () => PR.calc.meth.pseudoGrades[S.prod.pseudo] || PR.calc.meth.pseudoGrades.std;
  const pseudoSelect = (attr) => `<label class="field"><span>Pseudo</span><select ${attr}>${Object.entries(PR.calc.meth.pseudoGrades).map(([k, [n, pr]]) => `<option value="${k}" ${k === (S.prod.pseudo || 'std') ? 'selected' : ''}>${esc(n)} (${money(pr)})</option>`).join('')}</select></label>`;
  const equipOptions = (sel) => Object.entries(PR.equipCats).map(([c, cn]) => `<optgroup label="${esc(cn)}">${Object.entries(EQ).filter(([, e]) => e.cat === c).map(([k, e]) => `<option value="${k}" ${k === sel ? 'selected' : ''}>${esc(e.name)} (${money(e.price)})</option>`).join('')}</optgroup>`).join('');
  const firstNum = (t) => { const m = String(t || '').match(/\d+/); return m ? +m[0] : 0; };
  const nums = (t) => (String(t || '').match(/\d+/g) || []).map(Number);
  // Turn a zone (kind, label, count) into equipment when the user hasn't set it
  function deriveItems(z) {
    if (Array.isArray(z.items)) return z.items.filter(r => EQ[r[0]] && +r[1] > 0).map(r => [r[0], +r[1]]);
    const L = String(z.label || '').toLowerCase(), c = nums(z.count), n = c.length ? Math.max(...c.slice(0, 1)) : (z.kind === 'store' ? 1 : 0);
    const out = [];
    switch (z.kind) {
      case 'grow':
        if (/spawn/.test(L)) out.push(['spawn', n || 1]);
        else if (/tent/.test(L)) out.push(['tent', n || 1]);
        else if (n) { out.push(['pot', n]); if (/sprinkler/.test(L)) out.push(['sprinkler', n]); if (/light/.test(L)) out.push(['light_led', n], ['susp', n]); }
        break;
      case 'cold': { const [b = 1, a = 1] = c; out.push(['mbed', b], ['ac', a], ['spray', 1], ['trimmers', 1]); break; }
      case 'dry': out.push(['dry', n || 1]); break;
      case 'chem':
        if (/cauldron/.test(L)) { const [a = 1, b = 0] = c; out.push(['cauldron', a]); if (b || /oven/.test(L)) out.push(['oven', b || a]); }
        else if (/oven/.test(L) && !/chem/.test(L)) out.push(['oven', n || 1]);
        else if (/extra|line/.test(L)) { const [a = 1, b = 1] = c; out.push(['chem', a], ['oven', b]); }
        else out.push(['chem', n || 1]);
        break;
      case 'mix': out.push([/mk ?2/.test(L) ? 'mixer2' : 'mixer', n || 1]); break;
      case 'pack': out.push([/mk ?2|mk ?ii/.test(L) ? 'pack2' : 'pack', n || 1]); break;
      case 'store': out.push([/large/.test(L) || /shel|rack/.test(L) ? 'rack_l' : 'rack_m', n || 1]); break;
      default: break; // beds and bays: beds are counted from the workers
    }
    return out;
  }
  function staffCounts(list) { const o = { botanist: 0, chemist: 0, handler: 0, cleaner: 0 }; (list || []).forEach(([k, n]) => { if (k && o[k] !== undefined) o[k] += Math.max(0, +n || 0); }); return o; }
  // Build a plan from a layout
  function planFromLayout(L, base) {
    const items = {};
    L.zones.forEach(z => deriveItems(z).forEach(([id, q]) => { items[id] = (items[id] || 0) + q; }));
    return { key: base.id, prop: base.prop, drug: base.drug, items, staff: staffCounts(L.staffList), auto: true };
  }
  function recipesFor(drug, productId) {
    const prods = drug === 'weed' ? [productId] : DRUG_PRODUCTS[drug];
    return [{ id: '', name: 'No mix (sell raw)', ings: [], product: productId }]
      .concat(LIB.filter(m => prods.includes(m.product)).map(m => ({ id: 'lib:' + m.id, name: '📒 ' + m.name, ings: m.ings, product: m.product })))
      .concat(S.recipes.filter(r => prods.includes(r.product)).map(r => ({ id: 'my:' + r.id, name: '💾 ' + r.name, ings: r.ings, product: r.product })));
  }
  function setupCost(plan) {
    const C = PR.calc, W = Object.fromEntries(PR.workers.map(w => [w.id, w]));
    const items = { ...plan.items };
    const workers = Object.values(plan.staff).reduce((a, b) => a + b, 0);
    if (plan.auto !== false || plan.autoBeds) { if (workers) items.locker = (items.locker || 0) + workers; if (plan.staff.cleaner) items.trash = (items.trash || 0) + plan.staff.cleaner * 2; }
    const lines = Object.entries(items).filter(([id, q]) => EQ[id] && q > 0).map(([id, q]) => ({ id, name: EQ[id].name, qty: q, price: EQ[id].price, shop: EQ[id].shop }));
    const equipment = lines.reduce((t, l) => t + l.qty * l.price, 0);
    const hires = Object.entries(plan.staff).filter(([, n]) => n > 0).map(([k, n]) => ({ id: 'hire_' + k, name: `Hire ${W[k].name}`, qty: n, price: W[k].fee, shop: 'manny' }));
    const fees = hires.reduce((t, l) => t + l.qty * l.price, 0);
    const wages = Object.entries(plan.staff).reduce((t, [k, n]) => t + n * W[k].wage, 0);
    const prop = RE.properties.find(p => p.id === plan.prop);
    const owned = owns(plan.prop), propPrice = prop && prop.price && !owned ? prop.price : 0;
    // Production per run
    const q = (id) => items[id] || 0;
    const pots = Object.keys(items).filter(id => EQ[id] && EQ[id].grow === 'pot').reduce((t, id) => t + items[id], 0), tents = q('tent');
    const drug = plan.drug, strain = S.prod.strain;
    const productId = drug === 'weed' ? strain : PR.chains[drug].product;
    let units = 0, supplies = 0; const sup = [];
    if (drug === 'weed') {
      const plants = pots + tents; units = pots * C.weed.containers.pot + tents * C.weed.containers.tent;
      const seed = C.weed.seed[strain] || 30;
      if (plants) { sup.push({ id: 'sup_seed', name: `${G.PRODUCTS[strain].name} seeds`, qty: plants, price: seed, shop: 'supplies' }, { id: 'sup_soil', name: 'Soil', qty: plants, price: PR.soil, shop: 'supplies' }); }
    } else if (drug === 'cocaine') {
      const plants = pots + tents, leaves = pots * C.cocaine.containers.pot + tents * C.cocaine.containers.tent, batches = Math.floor(leaves / C.cocaine.leavesPerBatch);
      units = batches * C.cocaine.batch;
      if (plants) sup.push({ id: 'sup_coca', name: 'Coca seeds', qty: plants, price: C.cocaine.seed, shop: 'supplies' }, { id: 'sup_soil', name: 'Soil', qty: plants, price: PR.soil, shop: 'supplies' });
      if (batches) sup.push({ id: 'sup_gas', name: 'Gasoline', qty: batches, price: C.cocaine.gas, shop: 'supplies' });
    } else if (drug === 'meth') {
      const b = q('chem'); units = b * C.meth.batch;
      if (b) sup.push({ id: 'sup_pseudo', name: pseudoGrade()[0], qty: b, price: pseudoGrade()[1], shop: 'supplies' }, { id: 'sup_acid', name: 'Acid', qty: b, price: C.meth.acid, shop: 'supplies' }, { id: 'sup_phos', name: 'Phosphorus', qty: b, price: C.meth.phos, shop: 'supplies' });
    } else {
      const b = q('mbed'); units = b * C.shrooms.perBed;
      if (b) sup.push({ id: 'sup_spore', name: 'Spore Syringe', qty: b, price: 120, shop: 'supplies' }, { id: 'sup_grain', name: 'Grain Bag', qty: b, price: 20, shop: 'supplies' }, { id: 'sup_sub', name: 'Mushroom Substrate', qty: b, price: 60, shop: 'supplies' });
    }
    supplies = sup.reduce((t, l) => t + l.qty * l.price, 0);
    const recs = recipesFor(drug, productId), rec = recs.find(r => r.id === S.setup.recipe) || recs[0];
    const mixed = E.mix(drug === 'weed' && rec.id === '' ? productId : rec.product, rec.ings);
    const mixCost = units * mixed.cost;
    if (mixCost) sup.push({ id: 'sup_mix', name: `Mix ingredients (${rec.ings.length} per unit)`, qty: units, price: mixed.cost, shop: 'supplies' });
    const startup = propPrice + equipment + fees + wages + supplies + mixCost;
    const runs = Math.max(0.05, +(S.setup.runs[drug] ?? PR.runsPerDay[drug]) || PR.runsPerDay[drug]);
    const perRun = units * mixed.price - supplies - mixCost;
    const daily = perRun * runs - wages;
    const payback = daily > 0 ? Math.ceil(startup / daily) : null;
    return { lines, hires, sup, prop, owned, propPrice, equipment, fees, wages, supplies, mixCost, startup, units, price: mixed.price, perRun, runs, daily, payback, recs, rec, workers };
  }
  function renderCost(plan, title) {
    const c = setupCost(plan);
    const cash = S.setup.cash === '' ? null : +S.setup.cash;
    const checks = S.setupChecks[plan.key] || {};
    const shopOrder = ['ray', 'dan', 'oscar', 'manny', 'supplies'];
    const all = [];
    if (c.propPrice) all.push({ id: 'prop', name: c.prop.name, qty: 1, price: c.propPrice, shop: 'ray' });
    all.push(...c.lines, ...c.hires, ...c.sup);
    const groups = shopOrder.map(k => [k, all.filter(l => l.shop === k)]).filter(([, l]) => l.length);
    const done = all.filter(l => checks[l.id]).length;
    const unitName = PR.chains[plan.drug].unit;
    const row = (label, v, sub) => `<div class="cost-row"><span>${label}${sub ? `<small>${sub}</small>` : ''}</span><b>${money(v)}</b></div>`;
    return `<div class="cost-panel" data-cost="${esc(plan.key)}">
        <div class="cost-head"><div><div class="section-title" style="margin:0">💵 ${esc(title || 'Startup cost')}</div>
          <div class="muted" style="font-size:12px">Everything to get it running: property, equipment, hiring, day 1 wages and the first round of supplies.</div></div>
          <div class="cost-total">${money(c.startup)}</div></div>
        <div class="cost-grid">
          <div class="cost-rows">
            ${row('🏠 Property', c.propPrice, c.prop ? (c.owned ? `${esc(c.prop.name)}: you own it` : c.prop.price ? esc(c.prop.name) : `${esc(c.prop.name)}: ${esc(c.prop.priceText || 'no price')}`) : '')}
            ${row('🛠️ Equipment', c.equipment, `${c.lines.reduce((t, l) => t + l.qty, 0)} items${c.workers ? `, incl. ${c.workers} locker${c.workers === 1 ? '' : 's'}` : ''}`)}
            ${row('🤝 Hiring fees', c.fees, c.workers ? `${c.workers} worker${c.workers === 1 ? '' : 's'}` : 'no workers')}
            ${row('💼 Day 1 wages', c.wages, 'in their briefcases')}
            ${row('🧾 First supplies', c.supplies + c.mixCost, c.units ? `${c.units.toLocaleString()} ${unitName}s${c.mixCost ? ' incl. mixing' : ''}` : 'nothing to produce yet')}
            <label class="field cash-in"><span>My cash</span><input type="text" inputmode="numeric" data-cash placeholder="How much you have" value="${cash === null ? '' : cash}"></label>
            ${cash === null ? '' : cash >= c.startup ? `<div class="cash-ok">✅ You can afford it, ${money(cash - c.startup)} left over</div>` : `<div class="cash-short">❌ You're ${money(c.startup - cash)} short</div>`}
          </div>
          <div class="cost-pay">
            <div class="section-title" style="margin:0 0 6px">⏱️ Payback</div>
            ${plan.drug === 'meth' ? pseudoSelect('data-setup-pseudo') : ''}
            <label class="field"><span>Selling as</span><select data-setup-recipe>${c.recs.map(r => `<option value="${esc(r.id)}" ${r.id === c.rec.id ? 'selected' : ''}>${esc(r.name)}</option>`).join('')}</select></label>
            <label class="field"><span>Runs per in-game day (your guess)</span><input type="text" inputmode="decimal" data-setup-runs value="${c.runs}"></label>
            <div class="pay-stats">
              <div><span>Per run</span><b>${c.units.toLocaleString()} × ${money(c.price)}</b></div>
              <div><span>Profit / run</span><b class="${c.perRun >= 0 ? 'money' : 'bad'}">${money(c.perRun)}</b></div>
              <div><span>Profit / day</span><b class="${c.daily >= 0 ? 'money' : 'bad'}">${money(c.daily)}</b><small>after wages</small></div>
              <div><span>Pays back in</span><b>${c.payback ? `${c.payback} day${c.payback === 1 ? '' : 's'}` : '—'}</b></div>
            </div>
            ${c.payback ? '' : `<div class="muted" style="font-size:12.5px;margin-top:6px">${c.units ? "Doesn't pay back at these numbers: wages are more than a day's profit. Add capacity, mix it, or run more per day." : 'Add grow spots, stations or beds to see payback.'}</div>`}
          </div>
        </div>
        <details class="cost-list" ${S.setupOpen === plan.key ? 'open' : ''} data-costlist="${esc(plan.key)}"><summary>🛒 Shopping list <span class="muted">(${done}/${all.length} ticked)</span></summary>
          ${groups.map(([k, l]) => `<div class="section-title" style="margin-top:10px">${PR.shops[k]}</div><div class="cook-list">${l.map(i => `
            <label class="cook-item ${checks[i.id] ? 'done' : ''}"><input type="checkbox" data-sck="${esc(plan.key)}|${i.id}" ${checks[i.id] ? 'checked' : ''}>
              <span class="ci-name">${artFor(i.id, plan.drug === 'weed' ? (S.prod.strain || 'og-kush') : '', 20)} ${esc(i.name)}</span><span class="ci-qty">×${(+i.qty).toLocaleString()}</span><span class="ci-cost">${money(i.qty * i.price)}</span></label>`).join('')}</div>`).join('')}
          ${done ? `<button class="btn sm ghost" data-sckclear="${esc(plan.key)}" style="margin-top:8px">Untick all</button>` : ''}
        </details>
        <p class="muted" style="font-size:11.5px;margin:8px 0 0">Prices from the game's shops (Pseudo varies by quality). Payback assumes everything sells; runs per day is a rough guess you can change.</p>
      </div>`;
  }
  // Quick planner (no floor plan)
  function qplanDefault() { return { prop: S.prod.layout || 'bungalow', items: [['pot', 8], ['mixer', 1], ['pack', 1], ['rack_l', 2]], staff: { botanist: 1, chemist: 0, handler: 0, cleaner: 0 } }; }
  function renderQuickPlan() {
    const Q = S.qplan || qplanDefault();
    const props = PR.properties;
    const plan = { key: 'quick:' + S.prod.drug, prop: Q.prop, drug: S.prod.drug, items: Object.fromEntries(Object.entries(Q.items.reduce((o, [id, n]) => (o[id] = (o[id] || 0) + (+n || 0), o), {}))), staff: { ...Q.staff }, auto: true };
    const W = PR.workers;
    const cap = (props.find(p => p.id === Q.prop) || {}).staff ?? 0, tot = Object.values(Q.staff).reduce((a, b) => a + (+b || 0), 0);
    return `<h2 class="re-h">📋 Quick setup planner</h2>
      <p class="muted" style="margin:-4px 0 10px;font-size:13px">No floor plan: pick a property, list the equipment and workers you want, and see what it costs for ${esc(PR.chains[S.prod.drug].name)}.</p>
      <section class="panel panel-pad">
        <div class="calc-in" style="margin:0 0 8px">
          <label class="field"><span>Property</span><select data-qp="prop">${props.map(p => `<option value="${p.id}" ${p.id === Q.prop ? 'selected' : ''}>${esc(p.name)}</option>`).join('')}</select></label>
          <div class="field"><span>&nbsp;</span><button class="btn sm" data-qp-copy="1">⤵️ Copy from the layout above</button></div>
        </div>
        <div class="section-title">Equipment</div>
        <div class="qp-items">${Q.items.map(([id, n], i) => `<div class="qp-row">
          <select data-qpi="${i}:0">${equipOptions(id)}</select>
          <input type="text" inputmode="numeric" data-qpi="${i}:1" value="${n}" aria-label="How many">
          <button class="btn sm ghost" data-qp-del="${i}" aria-label="Remove">✕</button></div>`).join('')}</div>
        <button class="btn sm" data-qp-add="1" style="margin-top:6px">+ Add equipment</button>
        <div class="section-title" style="margin-top:12px"><span>Workers <span class="${tot > cap ? 'over' : ''}">${tot}/${cap}</span></span>${tot > cap ? '<span class="over">over the limit</span>' : ''}</div>
        <div class="qp-staff">${W.map(w => `<label class="field"><span>${w.icon} ${esc(w.name)} <small class="muted">${money(w.fee)} + ${money(w.wage)}/day</small></span><input type="text" inputmode="numeric" data-qps="${w.id}" value="${Q.staff[w.id] || 0}"></label>`).join('')}</div>
        <div class="muted" style="font-size:12px;margin-top:6px">A locker for each worker (and trash cans for cleaners) is added for you.</div>
        ${renderCost(plan, 'Startup cost for this plan')}
      </section>`;
  }

  /* ---------------- Special customers ---------------- */
  const SC = window.SPECIAL_CUSTOMERS;
  const scMatches = (g, effects) => effects.filter(e => g.bonus.includes(e)).length;
  const QT = window.QUALITY.tiers;
  const qMult = () => (QT.find(t => t[0] === S.quality) || QT[2])[2];
  const scPay = (g, effects, price) => Math.round(price * qMult() * (1 + SC.bonus * scMatches(g, effects)));
  function qualityPicker(productId) {
    const type = G.PRODUCTS[productId].type, tiers = type === 'meth' ? QT.slice(1, 4) : QT;
    if (type === 'meth' && !tiers.some(t => t[0] === S.quality)) S.quality = 'standard';
    const how = window.QUALITY.how[type] || [];
    return `<div class="q-pick"><span>Quality</span>${tiers.map(([k, n, m]) => `<button class="${S.quality === k ? 'on' : ''}" data-quality="${k}">${n}<small>${m}×</small></button>`).join('')}</div>
      <details class="q-how"><summary>How to get better quality ${type === 'meth' ? '(meth)' : ''}</summary><ul>${how.map(h => `<li>${esc(h)}</li>`).join('')}</ul></details>`;
  }
  const scGroupsFor = (productId) => SC ? SC.groups.filter(g => g.buys.includes(G.PRODUCTS[productId].type)) : [];
  const scDaily = () => S.rank === null ? null : Math.min(120, 20 + 10 * Math.floor(S.rank / 5));
  function renderSpecialPanel(productId, r) {
    const groups = scGroupsFor(productId); if (!groups.length) return '';
    const daily = scDaily();
    if (folded('special')) return `<section class="panel panel-pad sc-panel fold-sec is-folded"><div class="section-title fold-title" ${foldAttrs('special')}><span>${foldChev('special')} 🎪 Special customers</span><span class="muted" style="text-transform:none;letter-spacing:0;font-weight:400">${groups.length} group${groups.length === 1 ? '' : 's'}</span></div></section>`;
    return `<section class="panel panel-pad sc-panel fold-sec">
      <div class="section-title fold-title" ${foldAttrs('special')}><span>${foldChev('special')} 🎪 Special customers</span><span class="muted" style="text-transform:none;letter-spacing:0;font-weight:400">what they'd pay for this mix</span></div>
      ${qualityPicker(productId)}
      <div class="sc-grid">${groups.map(g => {
        const m = scMatches(g, r.effects), pay = scPay(g, r.effects, r.price);
        return `<div class="sc-card">
          <div class="sc-top"><b>${g.icon} ${esc(g.name)}</b><span class="sc-pay">${money(pay)}<small>/unit</small></span></div>
          <div class="sc-effs">${g.bonus.map(e => `<span class="sc-eff ${r.effects.includes(e) ? 'on' : ''}">${r.effects.includes(e) ? '✓ ' : ''}${esc(G.EFFECTS[e].name)}</span>`).join('')}</div>
          <div class="muted" style="font-size:12.5px">${m}/5 bonus effects · ${m ? `+${m * 40}%` : 'no bonus'} · profit ${money(pay - r.cost)}/unit</div>
          <button class="btn sm" data-scbest="${g.id}">🏆 Best for ${esc(g.name)}</button>
        </div>`; }).join('')}</div>
      <div class="muted" style="font-size:12px;margin-top:8px">${daily ? `At your rank they buy about ${daily} units a day for ${SC.stayDays} days.` : 'Set ⭐ My rank to see how much they buy per day.'} More in Guide → Special customers.</div>
    </section>`;
  }
  function openSpecialBest(gid) {
    const g = SC.groups.find(x => x.id === gid); if (!g) return;
    const prods = g.buys.flatMap(d => DRUG_PRODUCTS[d]);
    const priceFn = (eff, price) => price * (1 + SC.bonus * eff.filter(e => g.bonus.includes(e)).length);
    modal(`<h2>${g.icon} Best for the ${esc(g.name)}</h2><div class="muted" style="font-size:13px;margin-bottom:10px">Buys ${g.buys.map(d => esc(PR.chains[d].name)).join(' and ')} · bonus effects ${g.bonus.map(e => esc(G.EFFECTS[e].name)).join(', ')}</div><div id="scBody"><div class="muted">Working it out…</div></div><div class="actions"><button class="btn primary" data-close>Close</button></div>`, (m, close) => {
      m.querySelector('.sheet').classList.add('wide');
      setTimeout(() => {
        const allowed = allowedIngs(S.best.onlyUnlocked);
        const rows = [];
        for (const p of prods) {
          if (S.rank !== null && S.best.onlyUnlocked && !unlocked(G.PRODUCTS[p].rank)) continue;
          const b = E.bestProfit(p, { maxSteps: 8, allowed, width: 300, priceFn });
          rows.push({ name: `🏆 Best ${G.PRODUCTS[p].name} for them`, product: p, ings: b.ingredients, effects: b.effects, price: b.price, cost: b.cost, computed: true });
        }
        LIB.map(x => ['📒 ', x]).concat(S.recipes.map(x => ['💾 ', x])).filter(([, x]) => prods.includes(x.product)).forEach(([tag, x]) => { const r = E.mix(x.product, x.ings); rows.push({ name: tag + x.name, product: x.product, ings: x.ings, effects: r.effects, price: r.price, cost: r.cost }); });
        rows.forEach(x => { x.pay = scPay(g, x.effects, x.price); x.profit = x.pay - x.cost; x.m = scMatches(g, x.effects); });
        const best = rows.filter(x => x.computed).sort((a, b) => b.profit - a.profit);
        const known = rows.filter(x => !x.computed).sort((a, b) => b.profit - a.profit).slice(0, 5);
        const card = (x, i) => `<div class="sc-row"><div class="sc-row-top"><b>${esc(x.name)}</b><span><span class="money">${money(x.pay)}</span>/unit · profit ${money(x.profit)} · ${x.m}/5</span></div>
          ${chain(x.product, x.ings)}<div style="margin-top:6px"><button class="btn sm primary" data-scopen="${x.product}|${x.ings.join(',')}">Open in Lab</button></div></div>`;
        const daily = scDaily();
        m.querySelector('#scBody').innerHTML = `<div class="section-title">Best mixes I could find${S.rank !== null && S.best.onlyUnlocked ? ' (only what you\'ve unlocked)' : ''}</div>${best.map(card).join('')}
          <div class="section-title" style="margin-top:12px">Top from Best Mixes and My Recipes</div>${known.length ? known.map(card).join('') : '<div class="muted">None yet.</div>'}
          <p class="muted" style="font-size:12px;margin-top:8px">Pay = market value × quality (${esc((QT.find(t => t[0] === S.quality) || QT[2])[1])} ${qMult()}×) × (1 + 40% per bonus effect).${daily ? ` At your rank: about ${daily} a day, so up to ~${money(best[0] ? best[0].profit * daily * SC.stayDays : 0)} profit over a ${SC.stayDays}-day visit with the top mix.` : ''}</p>`;
        m.querySelector('#scBody').addEventListener('click', (e) => { const t = e.target.closest('[data-scopen]'); if (!t) return; const [p, i] = t.dataset.scopen.split('|'); close(); S.lab = { product: p, ings: i ? i.split(',') : [] }; S.prevEffects = []; saveLab(); location.hash = '#/lab'; render(); window.scrollTo({ top: 0 }); });
      }, 30);
    });
  }

  /* ---------------- Mix cards ---------------- */
  function mixCard(m, extra = {}) {
    const r = E.mix(m.product, m.ings);
    const p = G.PRODUCTS[m.product];
    const canMake = S.rank === null || r.rankNeeded <= S.rank;
    return `<article class="card">
      <div class="card-top">
        <div>
          <div class="card-title">${esc(m.name)}</div>
          <div class="card-sub">${m.tier ? `<span class="tier ${m.tier}">${m.tier}</span>` : ''}<span>${gi(m.product, 16)} ${esc(p.name)}</span>${extra.sub || ''}</div>
        </div>
        <div class="card-price"><b>${money(r.price)}</b><span>cost ${money(r.cost)} · +${money(r.profit)}</span></div>
      </div>
      ${chain(m.product, m.ings)}
      ${pills(r.effects)}
      ${m.note ? `<p class="card-note">${esc(m.note)}</p>` : ''}
      <div class="card-foot">
        <span class="muted" style="font-size:12.5px">${canMake ? '✅' : '🔒'} Needs ${esc(G.RANK_LIST[r.rankNeeded])} · ${m.ings.length} mix${m.ings.length === 1 ? '' : 'es'}</span>
        <div class="left">${extra.buttons || ''}<button class="btn sm" data-cook="${esc(m.product)}|${m.ings.join(',')}|${esc(encodeURIComponent(m.name || ''))}" title="Shopping list for this recipe">🍳</button><button class="btn sm ${inCompare(m.product, m.ings) ? 'on' : ''}" data-cmp="${esc(m.product)}|${m.ings.join(',')}|${esc(encodeURIComponent(m.name || ''))}" title="Compare">⚖️</button><button class="btn sm" data-copy-recipe="${esc(m.product)}|${m.ings.join(',')}">Copy</button><button class="btn sm primary" ${extra.open || `data-load="${esc(m.product)}|${m.ings.join(',')}"`}>Open in Lab</button></div>
      </div>
    </article>`;
  }
  function bindCardButtons(v) {
    v.addEventListener('click', (e) => {
      const t = e.target.closest('button'); if (!t) return;
      const d = t.dataset;
      const openLab = (product, ings, edit) => {
        S.lab = { product, ings: ings.slice(), edit }; S.prevEffects = []; saveLab();
        location.hash = '#/lab'; window.scrollTo({ top: 0 }); toast(edit ? 'Editing in Mix Lab' : 'Loaded into Mix Lab');
      };
      if (d.openMine) { const r = S.recipes.find(x => x.id === d.openMine); if (r) openLab(r.product, r.ings, { kind: 'mine', id: r.id }); return; }
      if (d.openCrew) { const c = S.crewMixes.find(x => x.id === d.openCrew); if (c) openLab(c.p, c.i, { kind: 'crew', id: c.id }); return; }
      if (d.rename) {
        const r = S.recipes.find(x => x.id === d.rename); if (!r) return;
        recipeForm('Edit recipe', { product: r.product, ings: r.ings, name: r.name, note: r.note }, (p) => { Object.assign(r, p); saveMe(); render(); toast('Saved'); });
      }
      if (d.rdel) {
        const r = S.recipes.find(x => x.id === d.rdel); if (!r) return;
        const at = S.recipes.indexOf(r), hadEdit = S.lab.edit?.id === r.id ? S.lab.edit : null;
        S.recipes = S.recipes.filter(x => x.id !== r.id); if (hadEdit) { delete S.lab.edit; saveLab(); }
        saveMe(); render();
        toastUndo(`Deleted "${r.name}"`, () => {
          if (!S.recipes.some(x => x.id === r.id)) S.recipes.splice(Math.min(at, S.recipes.length), 0, r);
          if (hadEdit) { S.lab.edit = hadEdit; saveLab(); }
          saveMe(); render(); toast('Recipe restored');
        });
      }
      if (d.rshare) { const r = S.recipes.find(x => x.id === d.rshare); if (r) shareToCrew(r.product, r.ings, { name: r.name, note: r.note }); }
      if (t.dataset.load) {
        const [p, i] = t.dataset.load.split('|');
        S.lab = { product: p, ings: i ? i.split(',') : [] }; S.prevEffects = []; saveLab();
        location.hash = '#/lab'; window.scrollTo({ top: 0 }); toast('Loaded into Mix Lab');
      }
      if (d.cook || d.cmp) {
        const [p, i, n] = (d.cook || d.cmp).split('|'); const ings = i ? i.split(',') : []; const name = decodeURIComponent(n || '');
        if (d.cook) startCook(p, ings, name); else { toggleCompare(p, ings, name); render(); }
        return;
      }
      if (t.dataset.copyRecipe) {
        const [p, i] = t.dataset.copyRecipe.split('|');
        copy(recipeText(E.mix(p, i.split(','))), 'Recipe copied');
      }
    });
  }

  /* ---------------- Best Mixes ---------------- */
  function productChips(cur, attr) {
    return `<div class="chips"><button class="chip ${cur === 'all' ? 'on' : ''}" data-${attr}="all">All</button>${PIDS.map(id => {
      const p = G.PRODUCTS[id];
      return `<button class="chip ${cur === id ? 'on' : ''}" style="--c:${p.color}" data-${attr}="${id}">${gi(id, 20)} ${esc(p.name)}</button>`;
    }).join('')}</div>`;
  }
  function renderMixes() {
    let list = LIB.filter(m => (S.libProduct === 'all' || m.product === S.libProduct) && (S.libTier === 'all' || m.tier === S.libTier));
    if (S.libCanMake && S.rank !== null) list = list.filter(m => E.mix(m.product, m.ings).rankNeeded <= S.rank);
    const by = { price: (m) => -E.mix(m.product, m.ings).price, profit: (m) => -E.mix(m.product, m.ings).profit, steps: (m) => m.ings.length };
    if (by[S.libSort]) list = list.slice().sort((a, b) => by[S.libSort](a) - by[S.libSort](b));
    const libTabs = `<div class="filters"><div class="tabs"><button class="${S.libTab === 'best' ? 'on' : ''}" data-lt="best">📒 Best Mixes</button><button class="${S.libTab === 'mine' ? 'on' : ''}" data-lt="mine">💾 My Recipes (${S.recipes.length})</button></div></div>`;
    if (S.libTab === 'mine') return `
      <div class="page-head"><div><h1>My Recipes</h1><p>Your saved mixes with your own names and notes.${signedIn() ? ' Synced to all your devices.' : ''}</p></div></div>
      ${libTabs}<div class="filters">${productChips(S.libProduct, 'lp')}</div>${renderMine()}`;
    return `
      <div class="page-head"><div><h1>Best Mixes</h1><p>Tested recipes for every product, from your first mixing station to endgame. Mix in the order shown.</p></div></div>
      ${libTabs}<div class="filters">${productChips(S.libProduct, 'lp')}</div>
      <div class="filters">
        <select data-lf="tier"><option value="all">All stages</option>${['Starter', 'Early', 'Mid', 'Endgame'].map(t => `<option ${S.libTier === t ? 'selected' : ''}>${t}</option>`).join('')}</select>
        <select data-lf="sort">
          <option value="default" ${S.libSort === 'default' ? 'selected' : ''}>By product & stage</option>
          <option value="price" ${S.libSort === 'price' ? 'selected' : ''}>Highest price</option>
          <option value="profit" ${S.libSort === 'profit' ? 'selected' : ''}>Highest profit</option>
          <option value="steps" ${S.libSort === 'steps' ? 'selected' : ''}>Fewest mixes</option>
        </select>
        ${S.rank !== null ? `<label class="check"><input type="checkbox" data-lf="canmake" ${S.libCanMake ? 'checked' : ''}> Only what I can make now</label>` : ''}
      </div>
      ${list.length ? `<div class="cards">${list.map(m => mixCard(m)).join('')}</div>` : `<div class="empty"><b>Nothing here yet</b>Rank up a bit, or clear the filters.</div>`}`;
  }
  bind.mixes = (v) => {
    bindCardButtons(v);
    v.addEventListener('click', (e) => {
      const t = e.target.closest('button'); if (!t) return;
      if (t.dataset.lt) { S.libTab = t.dataset.lt; render(); return; }
      if (!t.dataset.lp) return;
      S.libProduct = t.dataset.lp; render();
    });
    v.onchange = (e) => {
      const k = e.target.dataset.lf; if (!k) return;
      if (k === 'tier') S.libTier = e.target.value;
      if (k === 'sort') S.libSort = e.target.value;
      if (k === 'canmake') S.libCanMake = e.target.checked;
      render();
    };
  };

  /* ---------------- Crew & account ---------------- */
  async function api(path, opts = {}) {
    if (!CFG.syncUrl) throw new Error('Sync is not set up');
    const res = await fetch(CFG.syncUrl.replace(/\/$/, '') + '/api/' + path, {
      method: opts.method || 'GET',
      headers: { 'Content-Type': 'application/json', 'X-Crew-Code': (opts.code ?? S.crew?.code) || '', 'X-Owner-Token': opts.owner || S.owner },
      body: opts.body ? JSON.stringify(opts.body) : undefined,
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      const msg = {
        bad_crew_code: 'That crew code isn\'t right.', not_yours: 'Only the person who posted it can change it.',
        full: 'The crew list is full. Delete some old ones.', origin_not_allowed: 'The sync server doesn\'t allow this site yet.',
        name_taken: 'That name already has a passcode. Use "I\'ve joined before" instead.',
        no_such_name: 'No one has joined with that name yet. Check the spelling, or use "New here".',
        wrong_passcode: 'That passcode isn\'t right.', bad_passcode: 'Passcodes need at least 4 characters.',
        not_found: 'The crew server needs updating (run npx wrangler deploy).',
      }[data.error] || data.error || ('Error ' + res.status);
      const err = new Error(msg); err.code = data.error; throw err;
    }
    setSync('ok');
    return data;
  }
  function setSync(state) { const d = $('#syncDot'); d.className = 'sync-dot ' + (state || ''); d.title = state === 'ok' ? 'Crew sync connected' : state === 'err' ? 'Crew sync offline' : 'Crew sync not set up'; }

  // Short public id for "is this mine / did I vote" (same on every device once signed in)
  async function computeVid() {
    try {
      const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('vid:' + S.owner));
      S.vid = Array.from(new Uint8Array(d), b => b.toString(16).padStart(2, '0')).join('').slice(0, 10);
    } catch { S.vid = ''; }
  }
  const isMine = (item) => !!((S.vid && item.o === S.vid) || S.mine.has(item.id));
  const hasVoted = (item) => Array.isArray(item.vs) && S.vid ? item.vs.includes(S.vid) : S.voted.has(item.id);
  const signedIn = () => !!(S.crew && S.crew.signedIn);

  // Private data (rank + My Recipes) follows you between devices when you're signed in
  let meTimer = null;
  function saveMe() {
    store.set('recipes', S.recipes); store.set('rank', S.rank); store.set('owned', S.owned); store.set('myLayouts', S.myLayouts); store.set('myCustomers', S.myCust); store.set('meUpdated', Date.now());
    if (!signedIn()) return;
    clearTimeout(meTimer); meTimer = setTimeout(pushMe, 700);
  }
  async function pushMe() {
    if (!signedIn()) return;
    try { const { data } = await api('me', { method: 'PUT', body: { rank: S.rank, recipes: S.recipes, owned: S.owned, layouts: S.myLayouts, customers: S.myCust } }); store.set('meUpdated', data.updated); }
    catch { setSync('err'); }
  }
  async function pullMe(merge) {
    if (!signedIn()) return;
    try {
      const { data } = await api('me');
      const localT = store.get('meUpdated', 0);
      if (merge) {
        const byId = new Map((data?.recipes || []).map(r => [r.id, r]));
        S.recipes.forEach(r => { if (!byId.has(r.id)) byId.set(r.id, r); });
        S.recipes = [...byId.values()].sort((a, b) => b.t - a.t);
        if (data && data.rank !== undefined && data.rank !== null) S.rank = data.rank;
        if (data && Array.isArray(data.owned)) S.owned = [...new Set([...data.owned, ...S.owned])];
        if (data && Array.isArray(data.customers)) S.myCust = [...new Set([...data.customers, ...S.myCust])].filter(id => CUBY[id]);
        if (data && data.layouts) migrateLayouts(data.layouts);
        if (data && data.layouts) for (const [k, l] of Object.entries(data.layouts)) if (!S.myLayouts[k] || (l.t || 0) > (S.myLayouts[k].t || 0)) S.myLayouts[k] = l;
        store.set('myLayouts', S.myLayouts);
        saveMe(); render();
      } else if (data && (data.updated || 0) > localT) {
        S.recipes = data.recipes || []; S.rank = data.rank ?? null; S.owned = data.owned || []; if (Array.isArray(data.customers)) { S.myCust = data.customers.filter(id => CUBY[id]); store.set('myCustomers', S.myCust); } S.myLayouts = data.layouts || {}; migrateLayouts(S.myLayouts); store.set('myLayouts', S.myLayouts);
        store.set('recipes', S.recipes); store.set('rank', S.rank); store.set('owned', S.owned); store.set('meUpdated', data.updated);
        render();
      } else if (!data || localT > (data.updated || 0)) pushMe();
    } catch { /* offline: keep local copy */ }
  }

  async function loadCrew(quiet) {
    if (!S.crew) return;
    S.crewLoading = true; S.crewError = ''; if (!quiet && S.route === 'crew') render();
    try {
      const [m, t] = await Promise.all([api('mixes'), api('tips')]);
      S.crewMixes = (m.items || []).filter(x => G.PRODUCTS[x.p] && x.i.every(i => G.INGREDIENTS[i]) && !S.pendingDel.has(x.id));
      S.crewTips = (t.items || []).filter(x => !S.pendingDel.has(x.id));
      store.set('crewMixesCache', S.crewMixes); store.set('crewTipsCache', S.crewTips);
      S.crewLoaded = true;
      loadCrewLayouts();
    } catch (err) {
      S.crewError = err.message === 'Failed to fetch' ? 'Can\'t reach the crew server. Showing your saved copy.' : err.message;
      setSync('err');
    }
    S.crewLoading = false;
    if (S.route === 'crew' || S.route === 'mixes') render();
  }

  function joinCrew(after, startMode) {
    let mode = startMode || 'new';
    const draw = (m, close) => {
      const c = S.crew || {};
      $('.sheet', m).innerHTML = `
        <h2>${mode === 'new' ? 'Join your crew' : 'Welcome back'}</h2>
        <div class="tabs" style="margin-bottom:14px"><button class="${mode === 'new' ? 'on' : ''}" data-mode="new">New here</button><button class="${mode === 'back' ? 'on' : ''}" data-mode="back">I've joined before</button></div>
        <p class="lead">${mode === 'new'
          ? 'Pick your name and a passcode. The passcode lets you sign in on your other devices and keeps your recipes, rank and posts with you.'
          : 'Signing in on this device brings over your My Recipes, your rank, and lets you edit and delete your crew posts here too.'}</p>
        <label class="field"><span>Your name${mode === 'new' ? ' (what the crew sees)' : ''}</span><input type="text" id="cName" maxlength="24" value="${esc(c.name || '')}" placeholder="e.g. Quentin" autocomplete="username"></label>
        <label class="field"><span>Crew code</span><input type="text" id="cCode" maxlength="60" value="${esc(c.code || '')}" placeholder="the shared crew word" autocomplete="off"></label>
        <label class="field"><span>${mode === 'new' ? 'Make a passcode (4+ characters, just for you)' : 'Your passcode'}</span><input type="password" id="cPass" maxlength="64" autocomplete="${mode === 'new' ? 'new-password' : 'current-password'}"></label>
        <div class="actions"><button class="btn" data-close>Cancel</button><button class="btn primary" id="cSave">${mode === 'new' ? 'Join' : 'Sign in'}</button></div>`;
      $$('[data-mode]', m).forEach(b => b.onclick = () => { mode = b.dataset.mode; draw(m, close); });
      const go = async () => {
        const name = $('#cName', m).value.trim(), code = $('#cCode', m).value.trim(), pass = $('#cPass', m).value;
        if (!name || !code || !pass) { toast('Fill in all three boxes', true); return; }
        if (pass.length < 4) { toast('Passcode needs at least 4 characters', true); return; }
        const btn = $('#cSave', m); btn.disabled = true; btn.innerHTML = '<span class="spinner"></span>';
        try {
          await api('ping', { code });
          if (mode === 'new') {
            const r = await api('profile', { method: 'POST', code, body: { mode: 'create', name, passcode: pass } });
            S.crew = { name: r.name, code, signedIn: true };
          } else {
            const r = await api('profile', { method: 'POST', code, body: { mode: 'signin', name, passcode: pass } });
            S.owner = r.owner; store.set('owner', S.owner);
            S.crew = { name: r.name, code, signedIn: true };
          }
          store.set('crew', S.crew); await computeVid();
          close(); toast(mode === 'new' ? 'You\'re in, ' + S.crew.name + '!' : 'Signed in as ' + S.crew.name);
          await pullMe(true);
          S.crewLoaded = false; await loadCrew(); if (after) after();
        } catch (err) {
          btn.disabled = false; btn.textContent = mode === 'new' ? 'Join' : 'Sign in';
          toast(err.message === 'Failed to fetch' ? 'Can\'t reach the crew server' : err.message, true);
        }
      };
      $('#cSave', m).onclick = go;
      m.querySelectorAll('input').forEach(i => i.onkeydown = (e) => { if (e.key === 'Enter') go(); });
      setTimeout(() => { const f = $('#cName', m); if (f && !f.value) f.focus(); else { const p = $('#cPass', m); if (p) p.focus(); } }, 30);
    };
    modal('', draw);
  }

  // For people who joined before passcodes existed (v1.0/1.1)
  function setPasscode() {
    modal(`<h2>Set a passcode</h2>
      <p class="lead">Add a passcode to <b>${esc(S.crew.name)}</b> so you can sign in on your other devices and keep your recipes, rank and posts with you.</p>
      <label class="field"><span>Passcode (4+ characters)</span><input type="password" id="pNew" maxlength="64" autocomplete="new-password"></label>
      <div class="actions"><button class="btn" data-close>Later</button><button class="btn primary" id="pGo">Save passcode</button></div>`,
    (m, close) => {
      $('#pGo', m).onclick = async () => {
        const pass = $('#pNew', m).value;
        if (pass.length < 4) { toast('Passcode needs at least 4 characters', true); return; }
        try {
          await api('profile', { method: 'POST', body: { mode: 'create', name: S.crew.name, passcode: pass } });
          S.crew.signedIn = true; store.set('crew', S.crew); close(); toast('Passcode saved'); saveMe(); render();
        } catch (err) { toast(err.message, true); }
      };
    });
  }

  function openAccount() {
    if (!S.crew) { joinCrew(); return; }
    modal(`<h2>👤 ${esc(S.crew.name)}</h2>
      <p class="lead">${signedIn() ? 'Signed in on this device. Your rank and My Recipes sync to your other devices.' : 'You joined before passcodes existed. Set one to use your account on other devices.'}</p>
      ${signedIn() ? `
        <label class="field"><span>Change passcode: current</span><input type="password" id="aOld" maxlength="64" autocomplete="current-password"></label>
        <label class="field"><span>New passcode</span><input type="password" id="aNew" maxlength="64" autocomplete="new-password"></label>
        <button class="btn sm" id="aChange">Change passcode</button>` : '<button class="btn primary" id="aSet">Set a passcode</button>'}
      <div class="actions" style="margin-top:18px"><button class="btn ghost danger" id="aOut">Sign out on this device</button><button class="btn" data-close>Close</button></div>`,
    (m, close) => {
      const set = $('#aSet', m); if (set) set.onclick = () => { close(); setPasscode(); };
      const ch = $('#aChange', m);
      if (ch) ch.onclick = async () => {
        try {
          await api('profile', { method: 'POST', body: { mode: 'change', name: S.crew.name, passcode: $('#aOld', m).value, newPasscode: $('#aNew', m).value } });
          toast('Passcode changed'); close();
        } catch (err) { toast(err.message, true); }
      };
      $('#aOut', m).onclick = () => {
        if (!signedIn() && !confirm('You have no passcode yet, so you won\'t be able to get back into this name or delete its posts. Sign out anyway?')) return;
        S.crew = null; store.set('crew', null);
        S.owner = randToken(); store.set('owner', S.owner); computeVid();
        S.recipes = []; store.set('recipes', []); S.owned = []; store.set('owned', []); S.myLayouts = {}; store.set('myLayouts', {}); store.set('meUpdated', 0);
        S.mine = new Set(); store.set('mine', []); S.voted = new Set(); store.set('voted', []);
        setSync(''); close(); render(); toast('Signed out');
      };
    });
  }

  function shareToCrew(product, ings, preset = {}) {
    if (!S.crew) { joinCrew(() => shareToCrew(product, ings, preset)); return; }
    const r = E.mix(product, ings);
    modal(`
      <h2>Share with crew</h2>
      <p class="lead">${esc(G.PRODUCTS[product].name)} · ${ings.length} mixes · <b class="money">${money(r.price)}</b></p>
      ${pills(r.effects)}
      <div style="height:14px"></div>
      <label class="field"><span>Name it</span><input type="text" id="sName" maxlength="40" placeholder="e.g. Zombie Kush" value="${esc(preset.name || '')}"></label>
      <label class="field"><span>Note (optional)</span><textarea id="sNote" maxlength="200" placeholder="Who buys it, tips, etc.">${esc(preset.note || '')}</textarea></label>
      <div class="actions"><button class="btn" data-close>Cancel</button><button class="btn primary" id="sGo">Share</button></div>`,
    (m, close) => {
      $('#sGo', m).onclick = async () => {
        const name = $('#sName', m).value.trim();
        if (!name) { toast('Give it a name', true); return; }
        const btn = $('#sGo', m); btn.disabled = true; btn.innerHTML = '<span class="spinner"></span>';
        try {
          const { item } = await api('mixes', { method: 'POST', body: { name, product, ingredients: ings, author: S.crew.name, note: $('#sNote', m).value.trim() } });
          S.mine.add(item.id); store.set('mine', [...S.mine]);
          S.crewMixes.unshift(item); store.set('crewMixesCache', S.crewMixes);
          close(); toast('Shared with the crew');
        } catch (err) { btn.disabled = false; btn.textContent = 'Share'; toast(err.message, true); }
      };
    });
  }

  /* ---------------- My Recipes & editing ---------------- */
  const newRid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  function recipeForm(title, preset, onSave) {
    modal(`<h2>${esc(title)}</h2>
      ${preset.product ? `<p class="lead">${esc(G.PRODUCTS[preset.product].name)} · ${preset.ings.length} mix${preset.ings.length === 1 ? '' : 'es'} · <b class="money">${money(E.mix(preset.product, preset.ings).price)}</b></p>` : ''}
      <label class="field"><span>Name</span><input type="text" id="rName" maxlength="40" value="${esc(preset.name || '')}" placeholder="e.g. Zombie Kush"></label>
      <label class="field"><span>Note (optional)</span><textarea id="rNote" maxlength="200" placeholder="Who buys it, what it sold for, etc.">${esc(preset.note || '')}</textarea></label>
      <div class="actions"><button class="btn" data-close>Cancel</button><button class="btn primary" id="rGo">Save</button></div>`,
    (m, close) => {
      const go = async () => {
        const name = $('#rName', m).value.trim();
        if (!name) { toast('Give it a name', true); return; }
        const ok = await onSave({ name, note: $('#rNote', m).value.trim() });
        if (ok !== false) close();
      };
      $('#rGo', m).onclick = go;
      $('#rName', m).onkeydown = (e) => { if (e.key === 'Enter') go(); };
    });
  }
  function saveNewRecipe(product, ings, preset = {}) {
    recipeForm('Save to My Recipes', { product, ings, name: preset.name, note: preset.note }, ({ name, note }) => {
      const r = { id: newRid(), name, note, product, ings: ings.slice(), t: Date.now() };
      S.recipes.unshift(r); saveMe();
      S.lab.edit = { kind: 'mine', id: r.id }; saveLab();
      render(); toast('Saved to My Recipes' + (signedIn() ? '' : ' (this device only until you join the crew)'));
    });
  }
  async function saveCrewMix(item, patch) {
    try {
      const body = { name: patch.name ?? item.n, note: patch.note ?? item.note, product: patch.product ?? item.p, ingredients: patch.ings ?? item.i };
      const { item: updated } = await api('mixes/' + item.id, { method: 'PUT', body });
      const i = S.crewMixes.findIndex(x => x.id === item.id); if (i >= 0) S.crewMixes[i] = updated;
      store.set('crewMixesCache', S.crewMixes);
      return true;
    } catch (err) { toast(err.message, true); return false; }
  }
  function editTarget() {
    const ed = S.lab.edit; if (!ed) return null;
    if (ed.kind === 'mine') { const r = S.recipes.find(x => x.id === ed.id); return r ? { kind: 'mine', name: r.name, item: r } : null; }
    const c = S.crewMixes.find(x => x.id === ed.id); return c ? { kind: 'crew', name: c.n, item: c } : null;
  }
  async function saveEditChanges() {
    const tg = editTarget(); if (!tg) return;
    if (tg.kind === 'mine') {
      Object.assign(tg.item, { product: S.lab.product, ings: S.lab.ings.slice(), t: Date.now() }); saveMe();
      toast('Updated "' + tg.name + '"'); render();
    } else if (await saveCrewMix(tg.item, { product: S.lab.product, ings: S.lab.ings.slice() })) { toast('Updated "' + tg.name + '" for the crew'); render(); }
  }
  function renderMine() {
    if (!S.recipes.length) return `<div class="empty"><b>No saved recipes yet</b>Build a mix in the Mix Lab and tap <b style="display:inline">💾 Save</b>. ${signedIn() ? 'They sync to all your devices.' : 'Join the crew with a passcode to keep them on all your devices.'}</div>`;
    const list = S.recipes.filter(r => S.libProduct === 'all' || r.product === S.libProduct);
    return `<div class="cards">${list.map(r => mixCard({ product: r.product, ings: r.ings, name: r.name, note: r.note }, {
      sub: `<span>saved ${timeAgo(r.t)}</span>`,
      open: `data-open-mine="${r.id}"`,
      buttons: `<button class="btn sm" data-rename="${r.id}" title="Rename or change the note">✏️</button><button class="btn sm danger" data-rdel="${r.id}" title="Delete">🗑</button><button class="btn sm" data-rshare="${r.id}" title="Share with crew">📤</button>`,
    })).join('')}</div>`;
  }

  function renderCrew() {
    if (!CFG.syncUrl) return `<div class="empty"><b>Crew sync isn't set up</b>Add the Worker address to config.js.</div>`;
    const head = `<div class="page-head"><div><h1>Crew</h1><p>Mixes and tips shared by your friends.</p></div>
      <div class="chips">${S.crew ? `<button class="btn sm" data-c="refresh">${S.crewLoading ? '<span class="spinner"></span>' : '⟳'} Refresh</button><button class="btn sm" data-c="account">👤 ${esc(S.crew.name)}${signedIn() ? '' : ' ⚠'}</button>` : ''}</div></div>`;
    if (!S.crew) return head + `<div class="crew-banner"><div><h3>Join your crew</h3><p>New here? Pick a name and passcode. Already joined on another device? Sign in to bring your recipes over.</p></div><div class="chips"><button class="btn" data-c="signin">I've joined before</button><button class="btn primary" data-c="join">Join crew</button></div></div>
      <div class="empty"><b>Nothing to show yet</b>Once you join, shared mixes and tips show up here.</div>`;
    const err = (S.crewError ? `<div class="ver-note" style="border-color:#7a3438;color:#ffb0b0">${esc(S.crewError)}</div>` : '')
      + (signedIn() ? '' : `<div class="crew-banner"><div><h3>🔐 Set a passcode</h3><p>Add a passcode so you can sign in on your phone and PC and keep your recipes, rank and posts with you.</p></div><button class="btn primary" data-c="setpass">Set passcode</button></div>`);
    const tabs = `<div class="filters"><div class="tabs"><button class="${S.crewTab === 'mixes' ? 'on' : ''}" data-ct="mixes">🧪 Mixes (${S.crewMixes.length})</button><button class="${S.crewTab === 'tips' ? 'on' : ''}" data-ct="tips">💬 Tips (${S.crewTips.length})</button></div></div>`;
    const skel = (n, cls) => `<div class="${cls}">${Array.from({ length: n }, () => '<div class="card skel" aria-hidden="true"><i></i><i></i><i class="s"></i></div>').join('')}</div>`;
    const waiting = S.crewLoading && !S.crewLoaded;
    if (S.crewTab === 'tips') return head + err + tabs + (waiting && !S.crewTips.length ? skel(3, 'tips') : renderTips());

    if (waiting && !S.crewMixes.length) return head + err + tabs + skel(4, 'cards') + '<div class="sr-only" role="status">Loading crew mixes…</div>';
    let list = S.crewMixes.filter(m => S.crewProduct === 'all' || m.p === S.crewProduct);
    const val = (m) => E.mix(m.p, m.i);
    const sorts = { new: (a, b) => b.t - a.t, top: (a, b) => (b.v - a.v) || (b.t - a.t), price: (a, b) => val(b).price - val(a).price, profit: (a, b) => val(b).profit - val(a).profit };
    list = list.slice().sort(sorts[S.crewSort] || sorts.new);
    const cards = list.map(m => {
      const voted = hasVoted(m), mine = isMine(m);
      const buttons = `<button class="btn sm vote ${voted ? 'on' : ''}" data-vote="${m.id}" title="Vote">👍 ${m.v || 0}</button>${mine ? `<button class="btn sm" data-cedit="${m.id}" title="Rename or change the note">✏️</button><button class="btn sm danger" data-del="${m.id}" title="Delete">🗑</button>` : `<button class="btn sm" data-csave="${m.id}" title="Save to My Recipes">💾</button>`}<button class="btn sm" data-clink="${m.p}|${m.i.join(',')}" title="Copy link">🔗</button>`;
      return mixCard({ product: m.p, ings: m.i, name: m.n, note: m.note }, { sub: `<span>by <b style="color:var(--text)">${esc(m.a)}</b>${mine ? ' (you)' : ''} · ${timeAgo(m.t)}${m.e ? ' · edited' : ''}</span>`, buttons, open: mine ? `data-open-crew="${m.id}"` : '' });
    }).join('');
    return head + err + tabs + `
      <div class="filters">${productChips(S.crewProduct, 'cp')}</div>
      <div class="filters"><select data-cs="sort">
        <option value="new" ${S.crewSort === 'new' ? 'selected' : ''}>Newest</option>
        <option value="top" ${S.crewSort === 'top' ? 'selected' : ''}>Most votes</option>
        <option value="price" ${S.crewSort === 'price' ? 'selected' : ''}>Highest price</option>
        <option value="profit" ${S.crewSort === 'profit' ? 'selected' : ''}>Highest profit</option>
      </select></div>
      ${list.length ? `<div class="cards">${cards}</div>` : `<div class="empty"><b>No shared mixes yet</b>Build one in the Mix Lab and tap <b style="display:inline">Share with crew</b>.</div>`}`;
  }
  const TIP_TAGS = { general: 'General', mixing: 'Mixing', money: 'Money', production: 'Production', customers: 'Customers', police: 'Police', correction: 'Guide correction' };
  function renderTips() {
    const tips = S.crewTips.slice().sort((a, b) => (b.v - a.v) || (b.t - a.t));
    return `
      <section class="panel panel-pad" style="margin-bottom:16px">
        <div class="section-title">Post a tip</div>
        <textarea id="tipText" maxlength="400" placeholder="Something the crew should know. Spotted a mistake in the Guide? Pick 'Guide correction'."></textarea>
        <div class="tool-row" style="margin-top:10px"><select id="tipTag" style="width:auto">${Object.entries(TIP_TAGS).map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}</select><button class="btn primary" data-c="tip">Post</button></div>
      </section>
      ${tips.length ? `<div class="tips">${tips.map(t => `
        <div class="tip"><div class="tip-tag">${esc(TIP_TAGS[t.tag] || 'General')}</div><p>${esc(t.text)}</p>
        <div class="card-foot"><span class="muted" style="font-size:12.5px">${esc(t.a)} · ${timeAgo(t.t)}</span>
        <div class="left"><button class="btn sm vote ${hasVoted(t) ? 'on' : ''}" data-tvote="${t.id}">👍 ${t.v || 0}</button>${isMine(t) ? `<button class="btn sm danger" data-tdel="${t.id}">🗑</button>` : ''}</div></div></div>`).join('')}</div>`
        : `<div class="empty"><b>No tips yet</b>Be the first.</div>`}`;
  }
  bind.crew = (v) => {
    bindCardButtons(v);
    v.addEventListener('click', async (e) => {
      const t = e.target.closest('button'); if (!t) return;
      const d = t.dataset;
      if (d.c === 'join') joinCrew();
      if (d.c === 'signin') joinCrew(null, 'back');
      if (d.c === 'account') openAccount();
      if (d.c === 'setpass') setPasscode();
      if (d.cedit) {
        const item = S.crewMixes.find(x => x.id === d.cedit); if (!item) return;
        recipeForm('Edit shared recipe', { product: item.p, ings: item.i, name: item.n, note: item.note }, async (p) => { const ok = await saveCrewMix(item, p); if (ok) { render(); toast('Updated for the crew'); } return ok; });
      }
      if (d.csave) { const item = S.crewMixes.find(x => x.id === d.csave); if (item) saveNewRecipe(item.p, item.i, { name: item.n, note: item.note }); }
      if (d.c === 'refresh') loadCrew();
      if (d.ct) { S.crewTab = d.ct; render(); }
      if (d.cp) { S.crewProduct = d.cp; render(); }
      if (d.clink) { const [p, i] = d.clink.split('|'); copy(shareLink(p, i.split(',')), 'Link copied'); }
      const vote = async (kind, id, listKey) => {
        t.disabled = true;
        try {
          const { item, voted } = await api(`${kind}/${id}/vote`, { method: 'POST' });
          voted ? S.voted.add(id) : S.voted.delete(id); store.set('voted', [...S.voted]);
          if (!Array.isArray(item.vs)) delete item.vs;
          const arr = S[listKey]; const i = arr.findIndex(x => x.id === id); if (i >= 0) arr[i] = item;
          render();
        } catch (err) { t.disabled = false; toast(err.message, true); }
      };
      const del = (kind, id, listKey) => {
        const item = S[listKey].find(x => x.id === id); if (!item) return;
        const at = S[listKey].indexOf(item);
        const putBack = () => { if (!S[listKey].some(x => x.id === id)) S[listKey].splice(Math.min(at, S[listKey].length), 0, item); render(); };
        S.pendingDel.add(id); S[listKey] = S[listKey].filter(x => x.id !== id); render();
        toastUndo('Deleted for the crew', () => { S.pendingDel.delete(id); putBack(); }, async () => {
          try {
            await api(`${kind}/${id}`, { method: 'DELETE' });
            S.pendingDel.delete(id); S.mine.delete(id); store.set('mine', [...S.mine]);
            store.set(listKey === 'crewMixes' ? 'crewMixesCache' : 'crewTipsCache', S[listKey]);
          } catch (err) { S.pendingDel.delete(id); putBack(); toast(err.message, true); }
        });
      };
      if (d.vote) vote('mixes', d.vote, 'crewMixes');
      if (d.tvote) vote('tips', d.tvote, 'crewTips');
      if (d.del) del('mixes', d.del, 'crewMixes');
      if (d.tdel) del('tips', d.tdel, 'crewTips');
      if (d.c === 'tip') {
        const text = $('#tipText').value.trim();
        if (!text) { toast('Write something first', true); return; }
        t.disabled = true;
        try {
          const { item } = await api('tips', { method: 'POST', body: { text, tag: $('#tipTag').value, author: S.crew.name } });
          S.mine.add(item.id); store.set('mine', [...S.mine]);
          S.crewTips.unshift(item); render(); toast('Tip posted');
        } catch (err) { t.disabled = false; toast(err.message, true); }
      }
    });
    v.onchange = (e) => { if (e.target.dataset.cs) { S.crewSort = e.target.value; render(); } };
  };

  /* ---------------- Reference ---------------- */
  function renderRef() {
    const q = S.refQuery.trim().toLowerCase();
    const tabs = `<div class="tabs"><button class="${S.refTab === 'effects' ? 'on' : ''}" data-rt="effects">✨ Effects</button><button class="${S.refTab === 'ingredients' ? 'on' : ''}" data-rt="ingredients">🧂 Ingredients</button><button class="${S.refTab === 'products' ? 'on' : ''}" data-rt="products">📦 Products</button></div>`;
    let body = '';
    if (S.refTab === 'effects') {
      let ids = EIDS.filter(id => !q || G.EFFECTS[id].name.toLowerCase().includes(q) || G.EFFECTS[id].desc.toLowerCase().includes(q));
      const k = S.refSort;
      ids.sort((a, b) => k.key === 'name' ? G.EFFECTS[a].name.localeCompare(G.EFFECTS[b].name) * k.dir : ((G.EFFECTS[a][k.key] || 0) - (G.EFFECTS[b][k.key] || 0)) * k.dir || G.EFFECTS[a].name.localeCompare(G.EFFECTS[b].name));
      const rows = ids.map(id => {
        const e = G.EFFECTS[id];
        const s = E.sourcesOf(id);
        const src = [
          s.prods.length ? `<div>Base effect of <b>${s.prods.map(p => esc(G.PRODUCTS[p].name)).join(', ')}</b></div>` : '',
          s.base.length ? `<div>Added by <b>${s.base.map(i => gi(i, 16) + ' ' + esc(G.INGREDIENTS[i].name)).join(', ')}</b></div>` : '',
          s.conv.length ? `<div>Made by ${s.conv.map(c => `<b>${esc(G.INGREDIENTS[c.ing].name)}</b> on ${esc(G.EFFECTS[c.from].name)}`).join(' · ')}</div>` : '',
        ].join('');
        return `<tr><td>${pill(id, { mult: false })}<div class="src" style="margin-top:6px">${esc(e.desc)}</div></td>
          <td class="mono">${e.bad ? '<span style="color:var(--red)">×0</span>' : '+' + e.mult.toFixed(2)}</td>
          <td class="mono">${e.bad ? '—' : '+' + money(35 * e.mult)}<div class="src" style="white-space:nowrap">+${money(150 * e.mult)} on coke</div></td>
          <td class="mono">${Math.round((e.add || 0) * 100)}%</td>
          <td class="src">${src}</td>
          <td>${e.bad ? '' : `<a class="btn sm" href="#/lab?find=${id}">🎯 Recipe</a>`}</td></tr>`;
      }).join('');
      const arrow = (key) => S.refSort.key === key ? (S.refSort.dir > 0 ? ' ▲' : ' ▼') : '';
      body = `<div class="tbl-wrap"><table class="tbl"><thead><tr><th class="sort" data-sort="name">Effect${arrow('name')}</th><th class="sort" data-sort="mult">Value${arrow('mult')}</th><th>On weed</th><th class="sort" data-sort="add">Addictive${arrow('add')}</th><th>How to get it</th><th></th></tr></thead><tbody>${rows}</tbody></table></div>`;
    } else if (S.refTab === 'ingredients') {
      const ids = IIDS.filter(id => {
        if (!q) return true;
        const i = G.INGREDIENTS[id];
        return i.name.toLowerCase().includes(q) || G.EFFECTS[i.effect].name.toLowerCase().includes(q) || i.rules.some(([f, t]) => G.EFFECTS[f].name.toLowerCase().includes(q) || G.EFFECTS[t].name.toLowerCase().includes(q));
      });
      body = `<div class="ref-grid">${ids.map(id => {
        const i = G.INGREDIENTS[id];
        return `<div class="ref-card"><h3>${gi(id, 40)}${esc(i.name)}</h3>
          <div class="meta"><span class="money">${money(i.price)}</span><span>${unlocked(i.rank) ? '' : '🔒 '}${esc(i.rank)}</span><span>Gas-Mart</span></div>
          <div class="section-title" style="margin-bottom:6px">Adds</div>${pill(i.effect)}
          <div class="section-title" style="margin:12px 0 6px">Converts</div>
          <table class="conv">${i.rules.map(([f, t]) => `<tr><td>${pill(f, { mult: false })}</td><td class="ar">→</td><td>${pill(t, { mult: false })}</td></tr>`).join('')}</table></div>`;
      }).join('')}</div>`;
    } else {
      const ids = PIDS.filter(id => !q || G.PRODUCTS[id].name.toLowerCase().includes(q));
      body = `<div class="ref-grid">${ids.map(id => {
        const p = G.PRODUCTS[id];
        const best = LIB.filter(m => m.product === id).map(m => ({ m, r: E.mix(m.product, m.ings) })).sort((a, b) => b.r.price - a.r.price)[0];
        return `<div class="ref-card" style="border-color:color-mix(in srgb, ${p.color} 35%, var(--line))"><h3>${gi(id, 40)}${esc(p.name)}</h3>
          <div class="meta"><span class="money">${money(p.base)} base</span><span>${unlocked(p.rank) ? '' : '🔒 '}${esc(p.rank)}</span></div>
          <div style="margin-bottom:10px">${p.effect ? pill(p.effect) : '<span class="muted" style="font-size:13px">No starting effect</span>'}</div>
          <p class="card-note">${esc(p.how)}</p>
          ${best ? `<p class="card-note" style="margin-top:8px">Best known mix: <b class="money">${money(best.r.price)}</b> (${best.m.ings.length} mixes)</p>` : ''}
          <div class="result-actions"><a class="btn sm" href="#/mixes?p=${id}">📒 Mixes</a><button class="btn sm" data-try="${id}">⚗️ Mix it</button></div></div>`;
      }).join('')}</div>`;
    }
    return `<div class="page-head"><div><h1>Reference</h1><p>Every effect, ingredient and product. Data matches game version ${G.VERSION}.</p></div></div>
      <div class="filters">${tabs}<input type="search" id="refQ" placeholder="Search…" value="${esc(S.refQuery)}" style="max-width:260px"></div>${body}`;
  }
  bind.ref = (v) => {
    v.addEventListener('click', (e) => {
      const th = e.target.closest('th.sort');
      if (th) { const key = th.dataset.sort; S.refSort = { key, dir: S.refSort.key === key ? -S.refSort.dir : (key === 'name' ? 1 : -1) }; render(); return; }
      const t = e.target.closest('button'); if (!t) return;
      if (t.dataset.rt) { S.refTab = t.dataset.rt; render(); }
      if (t.dataset.try) { S.lab = { product: t.dataset.try, ings: [] }; saveLab(); location.hash = '#/lab'; }
    });
    const q = $('#refQ', v);
    q.oninput = () => { S.refQuery = q.value; const pos = q.selectionStart; render(); const n = $('#refQ'); n.focus(); n.setSelectionRange(pos, pos); };
  };

  /* ---------------- Production ---------------- */
  const KIND = {
    grow: ['#46d16a', '🌱'], chem: ['#5ba8ff', '⚗️'], mix: ['#ffb547', '🥣'], pack: ['#c77dff', '📦'],
    store: ['#8d9cab', '🗄️'], bed: ['#6b7a8a', '🛏️'], bay: ['#ff6f6f', '🚚'], dry: ['#d9a45b', '🌬️'], cold: ['#7fd7ff', '❄️'],
  };
  const DRUG_PRODUCTS = { weed: ['og-kush', 'sour-diesel', 'green-crack', 'gdp'], meth: ['meth'], shrooms: ['shrooms'], cocaine: ['cocaine'] };
  function prodCalc() {
    const P = S.prod, C = PR.calc, U = Math.max(1, Math.min(100000, +P.units || 1));
    const out = { rows: [], supplies: 0, workers: [], time: '' };
    const productId = P.drug === 'weed' ? P.strain : PR.chains[P.drug].product;
    if (P.drug === 'weed') {
      const y = C.weed.containers[P.container]; const plants = Math.ceil(U / y); const seed = C.weed.seed[P.strain];
      out.supplies = plants * seed;
      out.rows.push(['Plants', `${plants} (${y} buds each)`], ['Seeds', `${plants} × ${money(seed)} = ${money(plants * seed)}`]);
      if (P.container !== 'tent') out.rows.push(['Also', 'Soil and water per pot' + (P.container === 'pgr' ? ', 1 PGR per plant' : '')]);
      out.workers.push(['botanist', Math.ceil(plants / C.weed.perBotanist)]);
      out.time = `One grow cycle ≈ 6¼ in-game hours in a pot (6¾ in a tent)${P.container === 'pgr' ? ' (add Speed Grow + Fertilizer to halve it and keep quality)' : ''}`;
    } else if (P.drug === 'cocaine') {
      const y = C.cocaine.containers[P.container]; const batches = Math.ceil(U / C.cocaine.batch); const leaves = batches * C.cocaine.leavesPerBatch;
      const plants = Math.ceil(leaves / y); const seeds = plants * C.cocaine.seed; const gas = batches * C.cocaine.gas;
      out.supplies = seeds + gas;
      out.rows.push(['Batches', `${batches} (20 leaves + 1 gas → 10)`], ['Coca plants', `${plants} (${y} leaves each, ${leaves} leaves)`],
        ['Seeds', `${plants} × $80 = ${money(seeds)}`], ['Gasoline', `${batches} × $5 = ${money(gas)}`], ['Stations', `Cauldron runs: ${batches} · Lab Oven runs: ${batches}`]);
      out.workers.push(['botanist', Math.ceil(plants / C.cocaine.perBotanist)], ['chemist', 1]);
      out.time = 'Coca grows ≈ 24 in-game hours in a pot (27 in a tent), then 6 h cauldron + 6 h oven per batch';
    } else if (P.drug === 'meth') {
      const b = Math.ceil(U / C.meth.batch); const [pn, pp] = pseudoGrade(); const per = pp + C.meth.acid + C.meth.phos;
      const st = Math.min(b, 4), ov = Math.min(b, 3);
      out.supplies = b * per;
      out.rows.push(['Batches', `${b} (10 crystals each)`], ['Supplies', `${b} × (${pn} ${money(pp)} + Acid $40 + Phos $40) = ${money(b * per)}`],
        ['Suggested', `${st} Chemistry Station${st > 1 ? 's' : ''} + ${ov} Lab Oven${ov > 1 ? 's' : ''}`]);
      out.workers.push(['chemist', Math.ceil((st + ov) / PR.calc.perChemist)]);
      out.time = `≈ ${Math.ceil(b / st) * 8 + 6} in-game hours with that setup (8 h cook, 6 h bake)`;
    } else {
      const beds = Math.ceil(U / C.shrooms.perBed);
      out.supplies = beds * C.shrooms.kit;
      out.rows.push(['Beds', `${beds} (16 shrooms each, 24 with PGR)`], ['Supplies', `${beds} × (Syringe $120 + Substrate $60 + Grain $20) = ${money(beds * C.shrooms.kit)}`],
        ['Needs', '1 Spawn Station, an AC Unit set to cool, Spray Bottle']);
      out.workers.push(['botanist', Math.max(1, Math.ceil((beds + 1) / 8))]);
      out.time = 'Room must stay under 59°F the whole time';
    }
    // mixing
    const recipes = [{ id: '', name: 'No mix (sell raw)', ings: [], product: productId }]
      .concat(LIB.filter(m => (P.drug === 'weed' ? [P.strain] : DRUG_PRODUCTS[P.drug]).includes(m.product)).map(m => ({ id: 'lib:' + m.id, name: '📒 ' + m.name, ings: m.ings, product: m.product })))
      .concat(S.recipes.filter(r => (P.drug === 'weed' ? [P.strain] : DRUG_PRODUCTS[P.drug]).includes(r.product)).map(r => ({ id: 'my:' + r.id, name: '💾 ' + r.name, ings: r.ings, product: r.product })));
    const rec = recipes.find(r => r.id === P.recipe) || recipes[0];
    const mixed = E.mix(rec.product === productId || P.drug !== 'weed' ? rec.product : productId, rec.ings);
    const mixCost = mixed.cost * U;
    if (rec.ings.length) {
      out.rows.push(['Mix ingredients', `${U} × ${money(mixed.cost)} = ${money(mixCost)} (${rec.ings.length} mixes each)`]);
      out.workers.push(['chemist', Math.ceil(rec.ings.length > 4 ? 2 : 1)]);
    }
    out.workers.push(['handler', 1]);
    const merged = {}; out.workers.forEach(([k, n]) => merged[k] = Math.max(merged[k] || 0, n));
    if (P.drug === 'cocaine' || P.drug === 'meth') { if (rec.ings.length) merged.chemist = (merged.chemist || 0) + 1; }
    const cost = out.supplies + mixCost, value = mixed.price * U;
    return { ...out, U, recipes, rec, mixed, cost, value, profit: value - cost, merged };
  }
  const KIND_NAMES = { grow: 'Grow', chem: 'Cook', mix: 'Mix', pack: 'Package', store: 'Storage', bed: 'Beds', bay: 'Loading bay', dry: 'Drying', cold: 'Cold room' };
  const clone = (o) => JSON.parse(JSON.stringify(o));
  // Layouts are per property + drug ('storage:meth'). Older saves were per property only.
  const OLD_LAYOUT_DRUG = { motel: 'weed', sweatshop: 'weed', storage: 'weed', bungalow: 'weed', barn: 'cocaine', warehouse: 'meth' };
  const layoutKey = (k) => (k && !k.includes(':') && OLD_LAYOUT_DRUG[k]) ? `${k}:${OLD_LAYOUT_DRUG[k]}` : k;
  function migrateLayouts(obj) {
    let changed = false;
    for (const k of Object.keys(obj || {})) { const nk = layoutKey(k); if (nk !== k) { if (!obj[nk]) obj[nk] = obj[k]; delete obj[k]; changed = true; } }
    return changed;
  }
  if (migrateLayouts(S.myLayouts)) store.set('myLayouts', S.myLayouts);
  const curKey = () => `${S.prod.layout}:${S.prod.drug}`;
  const baseLayout = (id) => PR.layouts.find(l => l.id === id) || PR.layouts[0];
  function shownLayout() {
    if (!PR.properties.some(p => p.id === S.prod.layout)) S.prod.layout = S.prod.layout === 'starter' ? 'motel' : 'bungalow';
    const id = curKey(), base = baseLayout(id);
    if (S.layoutEdit) return { ...base, ...S.layoutEdit.draft, source: 'edit' };
    if (S.layoutPreview && layoutKey(S.layoutPreview.item.p) === id) return { ...base, ...S.layoutPreview.layout, source: 'crew', from: S.layoutPreview.item };
    const mine = S.myLayouts[id];
    if (mine && S.layoutView === 'mine') return { ...base, ...mine, source: 'mine' };
    return { ...base, source: 'suggested' };
  }
  function layoutDiagram(L, edit) {
    const sel = edit ? S.layoutEdit.sel : -1;
    return `<div class="plan ${edit ? 'editing' : ''}" id="plan">${L.zones.map((z, i) => {
      const [c, ic] = KIND[z.kind] || ['#888', ''];
      return `<div class="zone ${i === sel ? 'sel' : ''}" data-zi="${i}" style="left:${z.x}%;top:${z.y / 0.6}%;width:${z.w}%;height:${z.h / 0.6}%;--c:${c}"><span class="z-ic">${ic}</span><b>${esc(z.label)}</b>${z.count ? `<i>×${esc(z.count)}</i>` : ''}${edit ? '<span class="z-rs" data-rs="1"></span>' : ''}</div>`;
    }).join('')}</div>`;
  }
  function staffTotal(L) { return L.staffList.reduce((t, r) => t + (+r[1] || 0), 0); }
  function renderLayouts() {
    const W = Object.fromEntries(PR.workers.map(w => [w.id, w]));
    const L = shownLayout(), base = baseLayout(curKey()), edit = L.source === 'edit';
    const wages = L.staffList.reduce((t, [k, n]) => t + (W[k] ? W[k].wage * (+n || 0) : 0), 0);
    const total = staffTotal(L), over = total > base.staff;
    const mine = S.myLayouts[base.id];
    const badge = { edit: '✏️ Editing', mine: '💾 Your layout', suggested: '⭐ Suggested', crew: `👥 From ${esc(L.from ? L.from.a : '')}` }[L.source];
    const tabs = PR.properties.map(p => `<button class="${p.id === base.prop ? 'on' : ''}" data-layout="${p.id}">${esc(p.name)}${S.myLayouts[p.id + ':' + base.drug] ? ' 💾' : ''}</button>`).join('');
    const drugName = PR.chains[base.drug].name;
    const z = edit && S.layoutEdit.sel >= 0 ? L.zones[S.layoutEdit.sel] : null;
    const kindOpts = (cur) => Object.keys(KIND).map(k => `<option value="${k}" ${k === cur ? 'selected' : ''}>${KIND[k][1]} ${KIND_NAMES[k]}</option>`).join('');
    const roleOpts = (cur) => [['botanist', 'Botanist'], ['chemist', 'Chemist'], ['handler', 'Handler'], ['cleaner', 'Cleaner'], ['', 'Open slot']].map(([k, n]) => `<option value="${k}" ${k === cur ? 'selected' : ''}>${n}</option>`).join('');

    const actions = edit ? `
        <button class="btn sm primary" data-lo="save">💾 Save layout</button>
        <button class="btn sm" data-lo="cancel">Cancel</button>`
      : L.source === 'crew' ? `
        <button class="btn sm primary" data-lo="copycrew">💾 Copy to my layouts</button>
        <button class="btn sm" data-lo="closecrew">Close</button>`
      : `
        <button class="btn sm primary" data-lo="edit">✏️ Edit layout</button>
        ${mine ? `<button class="btn sm" data-lo="toggle">${S.layoutView === 'mine' ? 'Show suggested' : 'Show mine'}</button>
        <button class="btn sm" data-lo="reset">↺ Reset to suggested</button>` : ''}
        <button class="btn sm" data-lo="share">📤 Share with crew</button>`;

    const zonePanel = !edit ? '' : z ? `
        <div class="zone-edit">
          <div class="section-title">Selected zone</div>
          <label class="field"><span>Label</span><input type="text" data-ze="label" maxlength="40" value="${esc(z.label)}"></label>
          <div class="calc-in" style="margin:0"><label class="field"><span>Type</span><select data-ze="kind">${kindOpts(z.kind)}</select></label>
          <label class="field"><span>How many</span><input type="text" data-ze="count" maxlength="10" value="${esc(z.count)}"></label></div>
          <div class="section-title" style="margin-top:8px"><span>Equipment in this zone</span>${Array.isArray(z.items) ? '<button class="btn sm ghost" data-lo="autoitems" style="height:24px">↺ Auto</button>' : '<span class="muted" style="text-transform:none;letter-spacing:0;font-weight:400">auto from type + count</span>'}</div>
          <div class="qp-items">${deriveItems(z).map(([id, n], i) => `<div class="qp-row">
            <select data-zi-item="${i}:0">${equipOptions(id)}</select>
            <input type="text" inputmode="numeric" data-zi-item="${i}:1" value="${n}" aria-label="How many">
            <button class="btn sm ghost" data-lo="delitem" data-i="${i}" aria-label="Remove">✕</button></div>`).join('')}</div>
          <div class="tool-row" style="margin:6px 0 10px"><button class="btn sm" data-lo="additem">+ Add equipment</button></div>
          <button class="btn sm danger" data-lo="delzone">🗑 Remove zone</button>
        </div>` : `<div class="muted" style="font-size:13px;margin-top:10px">Tap a zone to edit it. Drag to move, drag the corner to resize. Set the exact equipment per zone to get an accurate startup cost.</div>`;

    const staff = edit ? `
        <div class="staff">${L.staffList.map((r, i) => `<div class="staff-edit">
          <input type="text" inputmode="numeric" data-se="${i}:1" value="${+r[1] || 0}" aria-label="How many">
          <select data-se="${i}:0">${roleOpts(r[0])}</select>
          <input type="text" data-se="${i}:2" maxlength="120" value="${esc(r[2])}" placeholder="What they run">
          <button class="btn sm ghost" data-lo="delstaff" data-i="${i}" title="Remove">✕</button></div>`).join('')}</div>
        <button class="btn sm" data-lo="addstaff" style="margin-top:8px">+ Add worker row</button>`
      : `<div class="staff">${L.staffList.length ? L.staffList.map(([k, n, what]) => `<div class="staff-row"><span class="staff-n">${n}×</span><div><b>${k && W[k] ? W[k].icon + ' ' + esc(W[k].name) : '➕ Open slot'}</b><div class="muted">${esc(what)}</div></div></div>`).join('') : '<div class="muted">No workers here. You run it yourself.</div>'}</div>`;

    const crewList = S.crewLayouts.filter(c => layoutKey(c.p) === base.id);
    return `<h2 class="re-h">🗺️ ${esc(drugName)} layouts</h2>
      <p class="muted" style="margin:-4px 0 10px;font-size:13px">Each property has a layout for each drug. Switch the drug at the top to see its layouts.</p>
      <div class="lo-tabs">${tabs}</div>
      <section class="panel panel-pad layout">
        <div class="card-top">${photo(base.prop, 'lo-photo', false)}<div style="flex:1;min-width:0"><div class="card-title">${esc(base.name)} <span class="lo-badge ${L.source}">${badge}</span></div>
          <div class="card-sub">${esc(base.sub)} · ${esc(base.focus)}</div></div>
          <div class="card-price"><b>${money(wages)}</b><span>wages per day</span></div></div>
        ${edit ? `<label class="field" style="margin-top:8px"><span>Notes</span><textarea data-lnote maxlength="300" style="min-height:60px">${esc(L.note)}</textarea></label>`
          : `<p class="card-note">${esc(L.note)}</p>`}
        ${base.warn ? `<div class="lo-warn">⚠️ ${esc(base.warn)}</div>` : ''}
        <div class="result-actions" style="margin:10px 0 4px">${actions}</div>
        ${edit ? `<div class="tool-row" style="margin-top:8px"><select id="addKind" style="width:auto">${kindOpts('grow')}</select><button class="btn sm" data-lo="addzone">+ Add zone</button></div>` : ''}
        <div class="layout-grid">
          <div>${layoutDiagram(L, edit)}${zonePanel}</div>
          <div><div class="section-title"><span>Workers <span class="${over ? 'over' : ''}">${total}/${base.staff}</span></span>${over ? '<span class="over">over the limit</span>' : ''}</div>
            ${staff}
            <div class="legend">${Object.entries(KIND).map(([k, [c, ic]]) => `<span style="--c:${c}">${ic} ${KIND_NAMES[k]}</span>`).join('')}</div>
          </div>
        </div>
        <div class="muted" style="font-size:12px;margin-top:10px">Diagrams are schematic: zones and counts, not exact walls.${S.myLayouts[base.id] && signedIn() ? ' Your layouts sync to your other devices.' : ''}</div>
        ${renderCost(planFromLayout(L, base), edit ? 'Startup cost (updates as you edit)' : 'Startup cost for this layout')}
      </section>
      ${S.crew ? `<div class="section-title" style="margin-top:16px">👥 Crew ${esc(drugName.toLowerCase())} layouts for ${esc(base.name)}</div>
        ${crewList.length ? `<div class="cards">${crewList.map(c => `<article class="card"><div class="card-top"><div><div class="card-title">${esc(c.n)}</div>
          <div class="card-sub">by <b style="color:var(--text)">${esc(c.a)}</b>${isMine(c) ? ' (you)' : ''} · ${timeAgo(c.t)} · ${c.z} zones</div></div></div>
          ${c.note ? `<p class="card-note">${esc(c.note)}</p>` : ''}
          <div class="card-foot"><span></span><div class="left">${isMine(c) ? `<button class="btn sm danger" data-cldel="${c.id}">🗑</button>` : ''}<button class="btn sm primary" data-clview="${c.id}">View</button></div></div></article>`).join('')}</div>`
          : `<div class="muted" style="font-size:13px">No shared ${esc(drugName.toLowerCase())} layouts for this property yet. Tap 📤 Share with crew to post yours.</div>`}` : ''}`;
  }
  async function loadCrewLayouts() {
    if (!S.crew) return;
    try { const { items } = await api('layouts'); S.crewLayouts = items || []; store.set('crewLayoutsCache', S.crewLayouts); if (S.route === 'prod') render(); }
    catch { /* older Worker or offline */ }
  }
  function startEdit() {
    const L = shownLayout();
    S.layoutPreview = null;
    S.layoutEdit = { draft: clone({ name: L.name, note: L.note, zones: L.zones, staffList: L.staffList }), sel: -1 };
    render();
  }

  function renderProd() {
    const P = S.prod, ch = PR.chains[P.drug], r = prodCalc();
    const W = Object.fromEntries(PR.workers.map(w => [w.id, w]));
    const drugTabs = Object.entries(PR.chains).map(([k, c]) => `<button class="${P.drug === k ? 'on' : ''}" data-drug="${k}">${gi(c.product, 20)} ${c.name}</button>`).join('');
    const steps = ch.steps.map((s, i) => `<div class="pstep"><span class="n">${i + 1}</span><div><b>${esc(s.title)}</b><div class="pwhere">${esc(s.where)}</div><p>${esc(s.detail)}</p></div></div>`).join('');
    const containerSel = (P.drug === 'weed' || P.drug === 'cocaine') ? `<label class="field"><span>Grow in</span><select data-p="container">
        <option value="tent" ${P.container === 'tent' ? 'selected' : ''}>Grow Tent</option>
        <option value="pot" ${P.container === 'pot' ? 'selected' : ''}>Pot + light</option>
        <option value="pgr" ${P.container === 'pgr' ? 'selected' : ''}>Pot + light + PGR</option></select></label>` : '';
    const pseudoSel = P.drug === 'meth' ? pseudoSelect('data-p="pseudo"') : '';
    const strainSel = P.drug === 'weed' ? `<label class="field"><span>Strain</span><select data-p="strain">${DRUG_PRODUCTS.weed.map(id => `<option value="${id}" ${P.strain === id ? 'selected' : ''}>${esc(G.PRODUCTS[id].name)}</option>`).join('')}</select></label>` : '';
    const recSel = `<label class="field"><span>Mix recipe</span><select data-p="recipe">${r.recipes.map(x => `<option value="${x.id}" ${x.id === r.rec.id ? 'selected' : ''}>${esc(x.name)}</option>`).join('')}</select></label>`;
    const workersOut = Object.entries(r.merged).map(([k, n]) => `<span class="chip on" style="--c:#5ba8ff;cursor:default">${W[k].icon} ${n} ${esc(W[k].name)}${n > 1 ? 's' : ''}</span>`).join('');

    return `<div class="page-head"><div><h1>Production</h1><p>How to make each product, how much you need, and layouts with workers that you can edit.</p></div></div>
      <div class="filters"><div class="tabs">${drugTabs}</div></div>
      <div class="prod-grid">
        <section class="panel panel-pad">
          <div class="section-title">${ch.icon} ${esc(ch.name)} step by step</div>
          <p class="card-note" style="margin:0 0 12px">${esc(ch.summary)}</p>
          <div class="psteps">${steps}</div>
        </section>
        <section class="result-card">
          <div class="section-title">🧮 Production calculator</div>
          <div class="calc-in">
            <label class="field"><span>How many ${esc(ch.unit)}s?</span><input type="text" inputmode="numeric" data-p="units" value="${r.U}"></label>
            ${strainSel}${pseudoSel}${containerSel}${recSel}
          </div>
          <table class="conv calc-out">${r.rows.map(([a, b]) => `<tr><td class="muted">${esc(a)}</td><td>${esc(b)}</td></tr>`).join('')}</table>
          <div class="section-title" style="margin-top:12px">Workers for this</div>
          <div class="chips">${workersOut}</div>
          <div class="price-row" style="grid-template-columns:repeat(3,1fr)">
            <div class="stat"><span>Supplies + mix</span><b class="cost" style="font-size:20px">${money(r.cost)}</b></div>
            <div class="stat"><span>Sells for</span><b class="money" style="font-size:20px">${money(r.value)}</b></div>
            <div class="stat"><span>Profit</span><b style="font-size:20px">${money(r.profit)}</b></div>
          </div>
          <div class="muted" style="font-size:12.5px">⏱ ${esc(r.time)}. ${money(r.mixed.price)} each${r.rec.ings.length ? ' with ' + esc(r.rec.name.replace(/^\S+ /, '')) : ' raw'}. Not counting equipment or wages.</div>
        </section>
      </div>

      ${renderLayouts()}
      ${renderQuickPlan()}

      <h2 class="re-h">👷 Workers</h2>
      <div class="cards">${PR.workers.map(w => `<article class="card"><div class="card-top"><div><div class="card-title">${w.icon} ${esc(w.name)}</div><div class="card-sub">${esc(w.cap)}</div></div><div class="card-price"><b>${money(w.wage)}</b><span>per day</span></div></div><p class="card-note">${esc(w.does)}</p></article>`).join('')}</div>
      <section class="g-section" style="margin-top:14px"><h2>📋 Hiring & running workers</h2><ul>${PR.hiring.map(h => `<li>${esc(h)}</li>`).join('')}</ul></section>

      <h2 class="re-h">🛒 Equipment prices</h2>
      <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Item</th><th>Price</th><th>Where</th></tr></thead><tbody>${PR.equipment.map(([n, p, w]) => `<tr><td>${(() => { const id = Object.keys(PR.equip).find(k => PR.equip[k].name.toLowerCase().startsWith(n.toLowerCase())); return id ? artFor(id, '', 22) + ' ' : ''; })()}${esc(n)}</td><td class="mono">${money(p)}</td><td class="muted">${esc(w)}</td></tr>`).join('')}</tbody></table></div>
      <div class="ver-note" style="margin-top:14px">Times are in-game hours (1 in-game hour ≈ 1 real minute). Yields and times come from community testing and can change between patches. Spot something off? Post a Guide correction in Crew → Tips.</div>`;
  }
  bind.prod = (v) => {
    v.addEventListener('click', async (e) => {
      const t = e.target.closest('button'); if (!t) return;
      const d = t.dataset, ed = S.layoutEdit;
      if (d.drug) { if (S.layoutEdit && !confirm('Leave without saving your layout changes?')) return; S.layoutEdit = null; S.layoutPreview = null; S.prod.drug = d.drug; S.prod.recipe = ''; store.set('prod', S.prod); render(); }
      if (d.layout) {
        if (ed && !confirm('Leave without saving your layout changes?')) return;
        S.layoutEdit = null; S.layoutPreview = null; S.layoutView = 'mine'; S.prod.layout = d.layout; store.set('prod', S.prod); render();
      }
      const lo = d.lo;
      if (lo === 'edit') startEdit();
      if (lo === 'cancel') { S.layoutEdit = null; render(); }
      if (lo === 'save') {
        S.myLayouts[curKey()] = { ...ed.draft, t: Date.now() }; S.layoutEdit = null; S.layoutView = 'mine';
        store.set('myLayouts', S.myLayouts); saveMe(); render(); toast('Layout saved' + (signedIn() ? '' : ' on this device'));
      }
      if (lo === 'toggle') { S.layoutView = S.layoutView === 'mine' ? 'suggested' : 'mine'; render(); }
      if (lo === 'reset') {
        const key = curKey(), mineL = S.myLayouts[key];
        delete S.myLayouts[key]; store.set('myLayouts', S.myLayouts); saveMe(); render();
        toastUndo('Back to the suggested layout', () => { S.myLayouts[key] = mineL; store.set('myLayouts', S.myLayouts); saveMe(); render(); toast('Your layout is back'); });
      }
      if (lo === 'addzone') {
        const k = $('#addKind', v).value;
        ed.draft.zones.push({ x: 40, y: 22, w: 20, h: 16, kind: k, label: KIND_NAMES[k], count: '1' });
        ed.sel = ed.draft.zones.length - 1; render();
      }
      if ((lo === 'additem' || lo === 'delitem' || lo === 'autoitems') && ed && ed.sel >= 0) {
        const zz = ed.draft.zones[ed.sel];
        if (lo === 'autoitems') delete zz.items;
        else { zz.items = deriveItems(zz); if (lo === 'additem') zz.items.push(['rack_l', 1]); else zz.items.splice(+d.i, 1); }
        render(); return;
      }
      if (d.qpCopy || d.qpAdd || d.qpDel !== undefined) {
        const Q = S.qplan || qplanDefault();
        if (d.qpCopy) { const L = shownLayout(), base = baseLayout(curKey()), p = planFromLayout(L, base); Q.prop = base.prop; Q.items = Object.entries(p.items); Q.staff = { ...p.staff }; toast('Copied the layout into the planner'); }
        if (d.qpAdd) Q.items.push(['pot', 1]);
        if (d.qpDel !== undefined) Q.items.splice(+d.qpDel, 1);
        S.qplan = Q; store.set('qplan', Q); render(); return;
      }
      if (d.sckclear) { delete S.setupChecks[d.sckclear]; store.set('setupChecks', S.setupChecks); render(); return; }
      if (lo === 'delzone' && ed.sel >= 0) { ed.draft.zones.splice(ed.sel, 1); ed.sel = -1; render(); }
      if (lo === 'addstaff') { ed.draft.staffList.push(['botanist', 1, '']); render(); }
      if (lo === 'delstaff') { ed.draft.staffList.splice(+d.i, 1); render(); }
      if (lo === 'share') {
        if (!S.crew) { joinCrew(); return; }
        const L = shownLayout(), base = baseLayout(curKey());
        recipeForm('Share layout with crew', { name: `${S.crew.name}'s ${base.name} ${PR.chains[base.drug].name}`, note: '' }, async ({ name, note }) => {
          try {
            const { item } = await api('layouts', { method: 'POST', body: { name, note, property: base.id, author: S.crew.name, layout: { name, note: L.note, zones: L.zones, staffList: L.staffList } } });
            S.crewLayouts.unshift(item); store.set('crewLayoutsCache', S.crewLayouts); render(); toast('Layout shared with the crew');
          } catch (err) { toast(err.message, true); return false; }
        });
      }
      if (lo === 'copycrew') {
        const P = S.layoutPreview; S.myLayouts[layoutKey(P.item.p)] = { name: P.layout.name, note: P.layout.note, zones: P.layout.zones, staffList: P.layout.staffList, t: Date.now() };
        S.layoutPreview = null; S.layoutView = 'mine'; store.set('myLayouts', S.myLayouts); saveMe(); render(); toast('Copied to your layouts');
      }
      if (lo === 'closecrew') { S.layoutPreview = null; render(); }
      if (d.clview) {
        try { const r = await api('layouts/' + d.clview); S.layoutEdit = null; S.layoutPreview = r; render(); $('#plan')?.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
        catch (err) { toast(err.message, true); }
      }
      if (d.cldel) {
        const id = d.cldel, item = S.crewLayouts.find(x => x.id === id); if (!item) return;
        const at = S.crewLayouts.indexOf(item);
        const putBack = () => { if (!S.crewLayouts.some(x => x.id === id)) S.crewLayouts.splice(Math.min(at, S.crewLayouts.length), 0, item); render(); };
        S.crewLayouts = S.crewLayouts.filter(x => x.id !== id); render();
        toastUndo('Deleted shared layout', putBack, async () => {
          try { await api('layouts/' + id, { method: 'DELETE' }); store.set('crewLayoutsCache', S.crewLayouts); }
          catch (err) { putBack(); toast(err.message, true); }
        });
      }
    });
    // Editing fields (no re-render while typing)
    v.addEventListener('input', (e) => {
      const ed = S.layoutEdit; if (!ed) return;
      const t = e.target;
      if (t.dataset.ze && ed.sel >= 0) {
        ed.draft.zones[ed.sel][t.dataset.ze] = t.value;
        const el = v.querySelector(`.zone[data-zi="${ed.sel}"]`);
        if (el && t.dataset.ze === 'label') el.querySelector('b').textContent = t.value;
      }
      if (t.dataset.se) { const [i, k] = t.dataset.se.split(':').map(Number); ed.draft.staffList[i][k] = k === 1 ? (+t.value.replace(/[^0-9]/g, '') || 0) : t.value; }
      if (t.hasAttribute('data-lnote')) ed.draft.note = t.value;
    });
    v.addEventListener('change', (e) => {
      const t = e.target, d = t.dataset;
      if (S.layoutEdit && (d.ze === 'kind' || d.ze === 'count' || d.se)) { render(); return; }
      if (d.ziItem && S.layoutEdit && S.layoutEdit.sel >= 0) {
        const zz = S.layoutEdit.draft.zones[S.layoutEdit.sel], [i, k] = d.ziItem.split(':').map(Number);
        zz.items = deriveItems(zz); if (zz.items[i]) zz.items[i][k] = k ? Math.max(0, Math.min(999, +t.value.replace(/[^0-9]/g, '') || 0)) : t.value;
        render(); return;
      }
      if (d.cash !== undefined) { const n = t.value.replace(/[^0-9]/g, ''); S.setup.cash = n === '' ? '' : +n; store.set('setup', S.setup); render(); return; }
      if (d.setupPseudo !== undefined) { S.prod.pseudo = t.value; store.set('prod', S.prod); render(); return; }
      if (d.setupRecipe !== undefined) { S.setup.recipe = t.value; store.set('setup', S.setup); render(); return; }
      if (d.setupRuns !== undefined) { const n = parseFloat(t.value.replace(',', '.')); S.setup.runs[S.prod.drug] = n > 0 ? Math.min(24, n) : PR.runsPerDay[S.prod.drug]; store.set('setup', S.setup); render(); return; }
      if (d.sck) { const [key, id] = d.sck.split('|'); (S.setupChecks[key] = S.setupChecks[key] || {})[id] = t.checked; store.set('setupChecks', S.setupChecks); S.setupOpen = key; render(); return; }
      if (d.qp || d.qpi || d.qps) {
        const Q = S.qplan || qplanDefault();
        if (d.qp === 'prop') Q.prop = t.value;
        if (d.qpi) { const [i, k] = d.qpi.split(':').map(Number); Q.items[i][k] = k ? Math.max(0, Math.min(999, +t.value.replace(/[^0-9]/g, '') || 0)) : t.value; }
        if (d.qps) Q.staff[d.qps] = Math.max(0, Math.min(20, +t.value.replace(/[^0-9]/g, '') || 0));
        S.qplan = Q; store.set('qplan', Q); render();
      }
    });
    v.addEventListener('toggle', (e) => { const t = e.target; if (t.dataset && t.dataset.costlist) S.setupOpen = t.open ? t.dataset.costlist : null; }, true);
    // Drag and resize zones
    v.addEventListener('pointerdown', (e) => {
      const ed = S.layoutEdit; if (!ed) return;
      const zEl = e.target.closest('.zone[data-zi]'); const plan = $('#plan', v);
      if (!zEl || !plan) return;
      e.preventDefault();
      const i = +zEl.dataset.zi, z = ed.draft.zones[i], resize = !!e.target.closest('[data-rs]');
      if (ed.sel !== i) { ed.sel = i; v.querySelectorAll('.zone.sel').forEach(x => x.classList.remove('sel')); zEl.classList.add('sel'); }
      const R = plan.getBoundingClientRect(), sx = e.clientX, sy = e.clientY, o = { ...z };
      const snap = (n) => Math.round(n);
      let moved = false;
      const move = (ev) => {
        const dx = (ev.clientX - sx) / R.width * 100, dy = (ev.clientY - sy) / R.height * 60;
        if (Math.abs(dx) + Math.abs(dy) > 0.4) moved = true;
        if (resize) { z.w = Math.max(6, Math.min(100 - z.x, snap(o.w + dx))); z.h = Math.max(6, Math.min(60 - z.y, snap(o.h + dy))); }
        else { z.x = Math.max(0, Math.min(100 - z.w, snap(o.x + dx))); z.y = Math.max(0, Math.min(60 - z.h, snap(o.y + dy))); }
        Object.assign(zEl.style, { left: z.x + '%', top: z.y / 0.6 + '%', width: z.w + '%', height: z.h / 0.6 + '%' });
      };
      const up = () => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up); render(); };
      window.addEventListener('pointermove', move); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
    });
    v.addEventListener('change', (e) => {
      const k = e.target.dataset.p; if (!k) return;
      S.prod[k] = k === 'units' ? (+e.target.value.replace(/[^0-9]/g, '') || 1) : e.target.value;
      if (k === 'strain') S.prod.recipe = '';
      store.set('prod', S.prod); render();
    });
  };

  /* ---------------- Real Estate ---------------- */
  const owns = (id) => S.owned.includes(id);
  function launderPlan(cash, ids) {
    const per = RE.businesses.filter(b => ids.includes(b.id)).reduce((t, b) => t + b.launder, 0);
    return { per, days: per ? Math.ceil(cash / per) : null };
  }
  function renderEstate() {
    const cash = Math.max(0, +S.dirty || 0);
    const ownedBiz = RE.businesses.filter(b => owns(b.id)).map(b => b.id);
    const plan = launderPlan(cash, ownedBiz);
    // best single next purchase to cut the days
    const next = RE.businesses.filter(b => !owns(b.id)).map(b => ({ b, p: launderPlan(cash, ownedBiz.concat(b.id)) }))
      .sort((x, y) => x.p.days - y.p.days || x.b.price - y.b.price)[0];
    const ownProps = RE.properties.filter(p => owns(p.id));
    const fmtPrice = (x) => x.price === null ? x.priceText : money(x.price);
    const stat = (label, val) => `<div class="re-stat"><span>${label}</span><b>${val}</b></div>`;
    const ownBtn = (id) => `<label class="own ${owns(id) ? 'on' : ''}"><input type="checkbox" data-own="${id}" ${owns(id) ? 'checked' : ''}> ${owns(id) ? 'I own this' : 'I own this'}</label>`;

    const calc = `
      <section class="result-card re-calc">
        <div class="section-title" style="margin-bottom:12px">🧮 Laundering calculator</div>
        <div class="re-calc-grid">
          <label class="field" style="margin:0"><span>Dirty cash to clean</span>
            <div class="cash-in"><b>$</b><input type="text" inputmode="numeric" id="dirty" value="${cash.toLocaleString()}"></div></label>
          <div><span class="muted" style="font-size:13px">Businesses counted (your ✅ ones)</span>
            <div class="chips" style="margin-top:6px">${RE.businesses.map(b => `<button class="chip ${owns(b.id) ? 'on' : ''}" data-own-toggle="${b.id}">${b.icon} ${esc(b.name)} <small>${money(b.launder)}/day</small></button>`).join('')}</div></div>
        </div>
        <div class="price-row" style="grid-template-columns:repeat(3,1fr)">
          <div class="stat"><span>Clean per day</span><b class="money" style="font-size:24px">${money(plan.per)}</b></div>
          <div class="stat main"><span>Days needed</span><b>${plan.days === null ? '—' : plan.days}</b></div>
          <div class="stat"><span>Per week</span><b style="font-size:24px">${money(plan.per * 7)}</b></div>
        </div>
        <div class="muted" style="font-size:13.5px">${!ownedBiz.length
          ? 'Tick a business you own to start. Cheapest start: the <b style="color:var(--text)">Laundromat</b> ($4,000) cleans $2,000 a day.'
          : next ? `Buying the <b style="color:var(--text)">${esc(next.b.name)}</b> (${money(next.b.price)}) would cut this to <b style="color:var(--money)">${next.p.days} day${next.p.days === 1 ? '' : 's'}</b>.`
          : `You own every business: ${money(plan.per)} a day, the max.`}</div>
      </section>`;

    const props = RE.properties.map(p => `
      <article class="card re-card ${owns(p.id) ? 'owned' : ''}">
        ${photo(p.id)}
        <div class="card-top"><div><div class="card-title">${p.icon} ${esc(p.name)}</div><div class="card-sub">${esc(p.where)}</div></div>
          <div class="card-price re-price"><b class="${p.price === null ? 'txt' : ''}">${fmtPrice(p)}</b><span>${esc(p.pay)}</span></div></div>
        <div class="re-stats">${stat('Employees', p.employees ?? '?')}${stat('Loading bays', p.bays ?? '?')}</div>
        <p class="card-note">${esc(p.desc)}</p>
        <ul class="re-tips">${p.tips.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
        <div class="card-foot">${ownBtn(p.id)}</div>
      </article>`).join('');
    const biz = RE.businesses.map(b => `
      <article class="card re-card ${owns(b.id) ? 'owned' : ''}">
        ${photo(b.id)}
        <div class="card-top"><div><div class="card-title">${b.icon} ${esc(b.name)}</div><div class="card-sub">Business · bought at Ray's</div></div>
          <div class="card-price"><b>${money(b.price)}</b><span>launders ${money(b.launder)}/day</span></div></div>
        <div class="re-stats">${stat('Per day', money(b.launder))}${stat('Per week', money(b.launder * 7))}</div>
        <p class="card-note">${esc(b.desc)}</p>
        <div class="card-foot">${ownBtn(b.id)}</div>
      </article>`).join('');

    const ownedV = RE.vehicles.concat(RE.skateboards).filter(x => owns(x.id));
    const cars = RE.vehicles.map(c => `
      <article class="card re-card veh ${owns(c.id) ? 'owned' : ''}">
        ${photo(c.id, 're-photo car')}
        <div class="card-top"><div><div class="card-title">${c.icon} ${esc(c.name)}</div><div class="card-sub">Hyland Auto · bank money</div></div>
          <div class="card-price"><b>${money(c.price)}</b></div></div>
        <div class="re-stats">${stat('Trunk', c.cargo ? c.cargo + ' slots' : '?')}${stat('Top speed', c.top ? c.top + ' km/h' : '?')}</div>
        <p class="card-note">${esc(c.note)}</p>
        <div class="card-foot">${ownBtn(c.id)}</div>
      </article>`).join('');
    const boards = `<div class="veh-boards">${RE.skateboards.map(b => `<label class="veh-board ${owns(b.id) ? 'on' : ''}"><input type="checkbox" data-own="${b.id}" ${owns(b.id) ? 'checked' : ''}><span>${artFor(b.id, '', 30, '🛹')} ${esc(b.name)}${b.note ? `<small>${esc(b.note)}</small>` : ''}</span><b>${money(b.price)}</b></label>`).join('')}</div>`;
    return `<div class="page-head"><div><h1>Real Estate</h1><p>Every property, business and vehicle, and how fast you can clean your cash.</p></div>
        <div class="chips"><span class="chip on" style="--c:#5fd3b0;cursor:default">🏠 ${ownProps.length}/${RE.properties.length} properties</span><span class="chip on" style="--c:#46d16a;cursor:default">💵 ${money(plan.per)}/day laundering</span></div></div>
      ${calc}
      <div class="ver-note" style="margin-top:16px">🏢 ${esc(RE.ray)} ${signedIn() ? 'Your ✅ list syncs to your other devices.' : 'Join the crew with a passcode to keep your ✅ list on all your devices.'}</div>
      <h2 class="re-h">🏠 Properties</h2><div class="cards">${props}</div>
      <h2 class="re-h">💵 Businesses (money laundering)</h2><div class="cards">${biz}</div>
      <h2 class="re-h">🚗 Vehicles</h2>
      <p class="muted" style="margin:-4px 0 10px;font-size:13px">Cars are sold at Hyland Auto (south Northtown, 6 AM–6 PM) and paid from your bank balance, so launder first. Skateboards are at the Shred Shack in Northtown.${ownedV.length ? ` You own ${ownedV.length}.` : ''}</p>
      <div class="cards">${cars}</div>
      <div class="section-title" style="margin-top:14px">🛹 Skateboards (Shred Shack)</div>${boards}
      <section class="g-section" style="margin-top:18px"><h2>🧼 How laundering works</h2><ul>${RE.laundering.map(l => `<li>${esc(l)}</li>`).join('')}</ul></section>
      <p class="muted photo-note">📷 Property, business and car photos are from the <a href="https://schedule-1.fandom.com" target="_blank" rel="noopener">Schedule 1 Wiki</a> (Fandom), shared under <a href="https://www.fandom.com/licensing" target="_blank" rel="noopener">CC BY-SA</a>. Tap a photo's 📷 name to see who took it. Game art © TVGS.</p>`;
  }
  bind.estate = (v) => {
    const toggle = (id) => { S.owned = owns(id) ? S.owned.filter(x => x !== id) : S.owned.concat(id); saveMe(); render(); };
    v.addEventListener('change', (e) => { if (e.target.dataset.own) toggle(e.target.dataset.own); });
    v.addEventListener('click', (e) => { const t = e.target.closest('[data-own-toggle]'); if (t) toggle(t.dataset.ownToggle); });
    const d = $('#dirty', v);
    d.addEventListener('change', () => { S.dirty = Math.min(1e9, +d.value.replace(/[^0-9]/g, '') || 0); store.set('dirty', S.dirty); render(); });
    d.addEventListener('keydown', (e) => { if (e.key === 'Enter') d.blur(); });
  };

  /* ---------------- Customers ---------------- */
  const CU = window.CUSTOMERS || { list: [], regions: {}, stdNames: [], stdQuality: [], contacts: {} };
  const CUBY = Object.fromEntries(CU.list.map(c => [c.id, c]));
  const CU_BYNAME = Object.fromEntries(CU.list.map(c => [c.name, c]));
  const TYPE_IDX = { weed: 0, meth: 1, shrooms: 2, cocaine: 3 };
  const TYPE_NAME = { weed: 'weed', meth: 'meth', shrooms: 'shrooms', cocaine: 'cocaine' };
  const isMyCust = (id) => S.myCust.includes(id);
  const LETHAL_TIP = 'No known mix makes Lethal. Some players say Explosive counts for it, others say it does not.';
  const qualityName = (std) => { const t = (window.QUALITY ? QUALITY.tiers : []).find(x => x[0] === CU.stdQuality[std]); return t ? t[1] : ''; };
  function favPill(f, have) {
    if (f === 'lethal') return `<span class="pill fav lethal" title="${esc(LETHAL_TIP)}">Lethal ⚠️</span>`;
    const e = G.EFFECTS[f]; if (!e) return '';
    return `<span class="pill fav ${have ? 'hit' : ''}" style="--c:${e.color}" title="${esc(e.desc)}">${have ? '✓ ' : ''}${esc(e.name)}</span>`;
  }
  const affOf = (c, productId) => (c.aff && G.PRODUCTS[productId] ? c.aff[TYPE_IDX[G.PRODUCTS[productId].type]] : null);
  const affWord = (a) => a === null || a === undefined ? '' : a >= 0.6 ? 'loves' : a >= 0.2 ? 'likes' : a > -0.2 ? 'is OK with' : a > -0.6 ? 'dislikes' : 'hates';
  function custMatch(c, effects, productId) {
    const hits = c.fav.filter(f => effects.includes(f)).length, a = affOf(c, productId);
    return { hits, of: c.fav.length, aff: a, score: hits * 10 + (a === null ? 0 : a * 3) };
  }
  const hitDots = (m) => `<span class="hit-dots" aria-label="${m.hits} of ${m.of} favorites">${Array.from({ length: 3 }, (_, i) => `<i class="${i < m.hits ? 'on' : ''}"></i>`).join('')}</span>`;
  function affBars(c) {
    if (!c.aff) return '<span class="muted">Drug likes not known</span>';
    return `<div class="aff">${['weed', 'meth', 'shrooms', 'cocaine'].map((t, i) => { const a = c.aff[i]; return `<span class="aff-i" title="${esc(affWord(a))} ${t} (${a > 0 ? '+' : ''}${a.toFixed(2)})"><span class="aff-l">${t}</span><span class="aff-bar"><i style="--w:${Math.abs(a) * 50}%;--s:${a >= 0 ? '50%' : (50 - Math.abs(a) * 50) + '%'};--c:${a >= 0.2 ? 'var(--green)' : a <= -0.2 ? 'var(--red)' : 'var(--muted)'}"></i></span></span>`; }).join('')}</div>`;
  }
  // Puts a customer in view on the Customers tab, clearing filters that would hide them.
  function goCustomer(id) {
    if (!CUBY[id]) return;
    S.cust = { ...S.cust, r: 'all', q: '', notMine: false }; store.set('custView', S.cust);
    S.custFocus = id;
    if (location.hash.split('?')[0] === '#/cust') render(); else location.hash = '#/cust';
  }
  function renderCustomers() {
    const V = S.cust, L = S.lab, r = E.mix(L.product, L.ings);
    const q = (V.q || '').trim().toLowerCase();
    const ord = Object.keys(CU.regions);
    let list = CU.list.filter(c => (V.r === 'all' || c.r === V.r) && (!V.notMine || !isMyCust(c.id))
      && (!q || c.name.toLowerCase().includes(q) || (CU.regions[c.r] || '').toLowerCase().includes(q) || c.fav.some(f => ((G.EFFECTS[f] || {}).name || f).toLowerCase().includes(q))));
    const sorters = {
      region: (a, b) => ord.indexOf(a.r) - ord.indexOf(b.r) || a.name.localeCompare(b.name),
      name: (a, b) => a.name.localeCompare(b.name),
      spend: (a, b) => (b.spend || 0) - (a.spend || 0) || a.name.localeCompare(b.name),
      match: (a, b) => custMatch(b, r.effects, L.product).score - custMatch(a, r.effects, L.product).score || a.name.localeCompare(b.name),
    };
    list.sort(sorters[V.sort] || sorters.region);
    const total = CU.list.filter(c => c.r !== 'serena').length, mineN = CU.list.filter(c => c.r !== 'serena' && isMyCust(c.id)).length;
    const regionChips = [['all', 'All']].concat(Object.entries(CU.regions)).map(([k, n]) => {
      const cnt = k === 'all' ? CU.list.length : CU.list.filter(c => c.r === k).length, got = k === 'all' ? '' : CU.list.filter(c => c.r === k && isMyCust(c.id)).length;
      return `<button class="chip ${V.r === k ? 'on' : ''}" data-cr="${k}">${esc(n.replace(' (prologue)', ''))}${k === 'all' ? '' : ` <small>${got}/${cnt}</small>`}</button>`;
    }).join('');
    const cards = list.map(c => custCard(c, r, L)).join('');
    return `<div class="page-head"><div><h1>Customers</h1><p>What every customer likes, so your free samples land. Match their favorite effects and quality standards.</p></div>
        <div class="chips"><span class="chip on" style="--c:#46d16a;cursor:default">✅ ${mineN}/${total} are yours</span></div></div>
      <section class="panel panel-pad cu-tools">
        <div class="cu-row"><input type="search" id="cuQ" placeholder="Search a name, region or effect…" value="${esc(V.q || '')}" aria-label="Search customers">
          <label class="cu-sort"><span>Sort</span><select id="cuSort">
            <option value="region" ${V.sort === 'region' ? 'selected' : ''}>Region</option>
            <option value="match" ${V.sort === 'match' ? 'selected' : ''}>Best match for my mix</option>
            <option value="spend" ${V.sort === 'spend' ? 'selected' : ''}>Biggest spenders</option>
            <option value="name" ${V.sort === 'name' ? 'selected' : ''}>Name</option>
          </select></label>
          <label class="check"><input type="checkbox" id="cuNotMine" ${V.notMine ? 'checked' : ''}> Not mine yet</label></div>
        <div class="chips">${regionChips}</div>
        <div class="cu-mix muted">${gi(L.product, 22)} Your Mix Lab mix: <b>${esc(G.PRODUCTS[L.product].name)}</b>${r.effects.length ? ' · ' + r.effects.map(e => esc(G.EFFECTS[e].name)).join(', ') : ' · no effects yet'}. ✓ marks favorites it already has.</div>
      </section>
      <div class="cards cu-cards">${cards || '<div class="empty"><b>No customers match</b>Try another search or region.</div>'}</div>
      <section class="g-section" style="margin-top:16px"><h2>💡 Winning customers</h2><ul>
        <li>You can only offer a free sample to someone whose contact you have. Win over a customer and their contacts open up.</li>
        <li>Match at least one favorite effect for a better chance, and the drug type they like helps too.</li>
        <li>Quality must meet their standards: Very Low = Trash, Low = Poor, Moderate = Standard, High = Premium. Each tier above their standard pays +15% (up to +60%).</li>
        <li>Lethal can't be mixed yet: ${esc(LETHAL_TIP.replace('No known mix makes Lethal. ', ''))}</li>
      </ul></section>
      <p class="muted photo-note">Customer data: <a href="https://schedule-1.fandom.com/wiki/Customers" target="_blank" rel="noopener">Schedule 1 Wiki</a> (CC BY-SA), checked ${esc(CU.checked || '')}. Spending is the budget at Peddler III; orders, days and police chances are from the wiki and may change with patches.</p>`;
  }
  function custCard(c, r, L) {
    const mine = isMyCust(c.id), m = custMatch(c, r.effects, L.product), a = m.aff;
    const contacts = (c.rel || []).map(n => CU_BYNAME[n] ? `<button class="chip sm" data-cgo="${CU_BYNAME[n].id}">${isMyCust(CU_BYNAME[n].id) ? '✅ ' : ''}${esc(n)}</button>` : `<span class="chip sm static" title="${esc((CU.contacts || {})[n] || '')}">${esc(n)}${(CU.contacts || {})[n] ? ` <small>${esc(CU.contacts[n].split(' (')[0])}</small>` : ''}</span>`).join('');
    const unk = c.fav.length < 3 ? `<span class="muted" style="font-size:12px">${c.fav.length ? (3 - c.fav.length) + ' not known' : 'Favorites not known'}</span>` : '';
    const when = c.orders ? `${c.orders[0] === c.orders[1] ? c.orders[0] : c.orders[0] + '–' + c.orders[1]} orders/week${c.day ? ` · usually ${c.day}` : ''}${c.time ? ` ~${c.time}` : ''}` : 'Order schedule not known';
    return `<article class="card cu-card ${mine ? 'owned' : ''} ${S.custFocus === c.id ? 'flash' : ''}" id="cu-${c.id}">
      <div class="card-top"><div style="min-width:0"><div class="card-title">${esc(c.name)}${c.start ? ' <span class="lo-badge">⭐ Starts unlocked</span>' : ''}</div>
        <div class="card-sub">${esc(CU.regions[c.r] || '')}${c.at ? ' · ' + esc(c.at) : ''}</div></div>
        ${r.effects.length ? `<div class="cu-hit" title="Your Mix Lab mix hits ${m.hits} of their ${m.of} favorites">${hitDots(m)}</div>` : ''}</div>
      <div class="cu-std"><span class="std s${c.std}">${esc(CU.stdNames[c.std])} standards</span><span class="muted">needs ${esc(qualityName(c.std))} quality or better</span></div>
      <div class="pills">${c.fav.map(f => favPill(f, r.effects.includes(f))).join('')}${unk}</div>
      ${affBars(c)}
      ${a !== null ? `<div class="cu-note">${esc(affWord(a).replace('is OK with', 'OK with').replace(/^./, ch => ch.toUpperCase()))} ${esc(TYPE_NAME[G.PRODUCTS[L.product].type])}, your Mix Lab product.</div>` : ''}
      <div class="cu-meta">${c.spend ? `<span>💵 up to ${money(c.spend)}/deal</span>` : ''}<span>🗓️ ${esc(when)}</span>${c.police !== undefined && c.orders ? `<span>🚓 ${c.police}% may call police</span>` : ''}</div>
      ${contacts ? `<div class="cu-contacts"><span class="muted">Contacts:</span> ${contacts}</div>` : ''}
      <div class="card-foot"><div class="left">
        <label class="check own"><input type="checkbox" data-cmine="${c.id}" ${mine ? 'checked' : ''}> My customer</label>
        ${c.r !== 'serena' ? `<button class="btn sm" data-cmap="${c.id}" title="Show on the map">📍</button>` : ''}
        <button class="btn sm primary" data-cbest="${c.id}" ${c.fav.some(f => f !== 'lethal') ? '' : 'disabled'}>🧪 Best mix</button></div></div>
    </article>`;
  }
  function toggleMine(id) {
    S.myCust = isMyCust(id) ? S.myCust.filter(x => x !== id) : S.myCust.concat(id);
    saveMe(); render();
  }
  bind.cust = (v) => {
    const q = $('#cuQ', v);
    q.addEventListener('input', () => { S.cust = { ...S.cust, q: q.value }; store.set('custView', S.cust); const pos = q.selectionStart; render(); const n = $('#cuQ'); if (n) { n.focus(); n.setSelectionRange(pos, pos); } });
    $('#cuSort', v).onchange = (e) => { S.cust = { ...S.cust, sort: e.target.value }; store.set('custView', S.cust); render(); };
    $('#cuNotMine', v).onchange = (e) => { S.cust = { ...S.cust, notMine: e.target.checked }; store.set('custView', S.cust); render(); };
    v.addEventListener('change', (e) => { if (e.target.dataset.cmine) toggleMine(e.target.dataset.cmine); });
    v.addEventListener('click', (e) => {
      const t = e.target.closest('button'); if (!t) return; const d = t.dataset;
      if (d.cr) { S.cust = { ...S.cust, r: d.cr }; store.set('custView', S.cust); render(); }
      if (d.cgo) goCustomer(d.cgo);
      if (d.cbest) openCustBest(d.cbest);
      if (d.cmap) showCustOnMap(d.cmap);
    });
    if (S.custFocus) {
      const el = document.getElementById('cu-' + S.custFocus); S.custFocus = null;
      if (el) setTimeout(() => { el.scrollIntoView({ behavior: 'smooth', block: 'center' }); setTimeout(() => el.classList.remove('flash'), 1800); }, 60);
    }
  };
  function showCustOnMap(id) {
    const c = CUBY[id]; if (!c) return;
    S.mapKind = 'cust'; S.mapZoom = c.r; S.mapSel = 'c:' + id; S.guideQuery = '';
    if (location.hash === '#/guide') render(); else location.hash = '#/guide';
    setTimeout(() => { const m = $('#g-map'); if (m) m.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 120);
  }

  // Best mix for one customer: hits all their (mixable) favorites, falling back to the best 2.
  function openCustBest(id, productId) {
    const c = CUBY[id]; if (!c) return;
    const favs = c.fav.filter(f => f !== 'lethal');
    const prods = Object.keys(G.PRODUCTS).sort((a, b) => (unlocked(G.PRODUCTS[b].rank) - unlocked(G.PRODUCTS[a].rank)) || ((affOf(c, b) ?? 0) - (affOf(c, a) ?? 0)));
    const pid = productId || prods[0];
    const chips = prods.map(p => { const a = affOf(c, p), lk = !unlocked(G.PRODUCTS[p].rank); return `<button class="chip ${p === pid ? 'on' : ''}" data-cbp="${p}" ${lk ? 'title="Not unlocked at your rank"' : ''}>${gi(p, 18)} ${esc(G.PRODUCTS[p].name)}${lk ? ' 🔒' : ''}${a !== null ? ` <small class="${a >= 0.2 ? 'up' : a <= -0.2 ? 'down' : ''}">${esc(affWord(a))}</small>` : ''}</button>`; }).join('');
    modal(`<h2>🧪 Best mix for ${esc(c.name)}</h2>
      <p class="muted" style="margin:0 0 8px">Favorites: ${c.fav.map(f => f === 'lethal' ? 'Lethal (can\'t be mixed)' : esc(G.EFFECTS[f].name)).join(', ')} · ${esc(CU.stdNames[c.std])} standards (${esc(qualityName(c.std))}+ quality).</p>
      <div class="chips" style="margin-bottom:10px">${chips}</div>
      <div id="cbOut"><div class="muted" style="padding:14px 2px">Working it out…</div></div>
      <div class="actions"><button class="btn" data-close>Close</button></div>`, (m, close) => {
      m.addEventListener('click', (e) => {
        const b = e.target.closest('[data-cbp]'); if (b) { openCustBest(id, b.dataset.cbp); return; }
        const l = e.target.closest('[data-cbload]'); if (l) {
          const [p, i] = l.dataset.cbload.split('|'); close();
          S.lab = { product: p, ings: i ? i.split(',') : [] }; S.prevEffects = []; saveLab();
          if (location.hash === '#/lab') render(); else location.hash = '#/lab'; window.scrollTo({ top: 0 }); toast('Loaded into Mix Lab');
        }
      });
      setTimeout(() => {
        const out = $('#cbOut'); if (!out) return;
        const allowed = Object.keys(G.INGREDIENTS).filter(i => unlocked(G.INGREDIENTS[i].rank));
        let res = favs.length ? E.findTargets(pid, favs, { limit: 3, allowed }) : [], partial = '';
        if (!res.length && favs.length > 1) {
          const pairs = favs.length === 3 ? [[0, 1], [0, 2], [1, 2]] : [[0, 1]];
          for (const pr of pairs) { const sub = pr.map(i => favs[i]); const r2 = E.findTargets(pid, sub, { limit: 2, allowed }); if (r2.length) { res = r2; partial = sub; break; } }
        }
        if (!res.length) { out.innerHTML = `<div class="empty"><b>No mix found</b>Nothing within 6 mixes${S.rank !== null ? ' using what you\'ve unlocked' : ''} hits their favorites on ${esc(G.PRODUCTS[pid].name)}. Try another product.</div>`; return; }
        out.innerHTML = (partial ? `<p class="muted" style="font-size:13px">No mix hits all ${favs.length}, so these hit ${partial.map(f => esc(G.EFFECTS[f].name)).join(' + ')}.</p>` : '')
          + res.map(x => `<div class="cb-row"><div class="cb-steps">${gi(x.product, 22)}${x.ingredients.map(i => `<span class="cb-arrow">→</span>${gi(i, 22)}`).join('') || '<span class="muted">no mixing needed</span>'}</div>
            <div class="pills">${x.effects.map(e => c.fav.includes(e) ? favPill(e, true) : pill(e, { mult: false })).join('')}</div>
            <div class="cb-foot"><span>Sells ${money(x.price)} · costs ${money(x.cost)}/unit · ${x.ingredients.length} mix${x.ingredients.length === 1 ? '' : 'es'}</span><button class="btn sm primary" data-cbload="${x.product}|${x.ingredients.join(',')}">Load in Lab</button></div></div>`).join('')
          + (c.fav.includes('lethal') ? `<p class="muted" style="font-size:12px;margin-top:8px">⚠️ ${esc(LETHAL_TIP)}</p>` : '');
      }, 30);
    });
  }

  // Mix Lab: which customers like the current mix.
  function renderWhoPanel(productId, r) {
    if (!CU.list.length) return '';
    const head = (extra) => `<div class="section-title fold-title" ${foldAttrs('who')}><span>${foldChev('who')} 👥 Who likes this mix</span>${extra}</div>`;
    if (!r.effects.length) return folded('who') ? `<section class="panel panel-pad fold-sec is-folded">${head('')}</section>` : `<section class="panel panel-pad fold-sec">${head('')}<div class="muted" style="font-size:13px">Add ingredients to see which customers like the effects.</div></section>`;
    const ms = CU.list.filter(c => c.r !== 'serena').map(c => ({ c, m: custMatch(c, r.effects, productId) })).filter(x => x.m.hits > 0)
      .sort((a, b) => b.m.hits - a.m.hits || (b.m.aff ?? -2) - (a.m.aff ?? -2) || a.c.name.localeCompare(b.c.name));
    const n3 = ms.filter(x => x.m.hits >= 3).length, n2 = ms.filter(x => x.m.hits === 2).length;
    const summary = `<span class="muted" style="text-transform:none;letter-spacing:0;font-weight:400">${ms.length} customer${ms.length === 1 ? '' : 's'}</span>`;
    if (folded('who')) return `<section class="panel panel-pad fold-sec is-folded">${head(summary)}</section>`;
    if (!ms.length) return `<section class="panel panel-pad fold-sec">${head(summary)}<div class="muted" style="font-size:13px">None of these effects are anyone's favorite yet.</div></section>`;
    const rows = ms.slice(0, 8).map(({ c, m }) => `<button class="who-row" data-cgo="${c.id}"><span class="who-n">${isMyCust(c.id) ? '✅ ' : ''}${esc(c.name)}<small>${esc(CU.regions[c.r])} · ${esc(CU.stdNames[c.std])}${m.aff !== null ? ' · ' + esc(affWord(m.aff)) + ' ' + esc(TYPE_NAME[G.PRODUCTS[productId].type]) : ''}</small></span>${hitDots(m)}</button>`).join('');
    return `<section class="panel panel-pad fold-sec who">${head(summary)}
      <div class="muted" style="font-size:12.5px;margin-bottom:6px">${n3 ? `<b style="color:var(--green)">${n3}</b> love all 3 · ` : ''}${n2 ? `${n2} like 2 · ` : ''}dots = favorites this mix hits</div>
      <div class="who-list">${rows}</div>
      <button class="btn sm" data-whoall style="margin-top:8px">See all${ms.length > 8 ? ` ${ms.length}` : ''} in Customers →</button></section>`;
  }

  /* ---------------- Dealers ---------------- */
  const DEALERS = [
    { id: 'benji', name: 'Benji Coleman', r: 'northtown', rank: 'Start', cost: 500, icon: '🧢' },
    { id: 'molly', name: 'Molly Presley', r: 'westville', rank: 'Hoodlum I', cost: 1000, icon: '💁' },
    { id: 'brad', name: 'Brad Crosby', r: 'downtown', rank: 'Hustler I', cost: 2000, icon: '⛺' },
    { id: 'jane', name: 'Jane Lucero', r: 'docks', rank: 'Enforcer I', cost: 3000, icon: '🚐' },
    { id: 'wei', name: 'Wei Long', r: 'suburbia', rank: 'Block Boss I', cost: 4000, icon: '🛖' },
    { id: 'leo', name: 'Leo Rivers', r: 'uptown', rank: 'Baron I', cost: 5000, icon: '⛪' },
  ];
  const DEAL_CAP = 10, DRUGS = ['weed', 'meth', 'shrooms', 'cocaine'];
  const DRUG_LABEL = { weed: '🌿 Weed', meth: '💎 Meth', shrooms: '🍄 Shrooms', cocaine: '❄️ Cocaine' };
  const weekly = (c) => (c.spend || 0) * (c.orders ? (c.orders[0] + c.orders[1]) / 2 : 2);
  const dealerLocked = (d) => S.rank !== null && d.rank !== 'Start' && G.rankIndex(d.rank) > S.rank;
  // How a region feels about each drug: average liking, fans (liking >= 0.2), haters, weekly spend of fans.
  function regionStats(r) {
    const L = CU.list.filter(c => c.r === r && c.aff);
    return Object.fromEntries(DRUGS.map((t, i) => {
      const fans = L.filter(c => c.aff[i] >= 0.2);
      return [t, { avg: L.length ? L.reduce((s, c) => s + c.aff[i], 0) / L.length : 0, fans: fans.length, hate: L.filter(c => c.aff[i] <= -0.2).length, n: L.length, money: fans.reduce((s, c) => s + weekly(c), 0) }];
    }));
  }
  const REGION_IDS = () => Object.keys(CU.regions).filter(r => r !== 'serena');
  function bestRegionFor(t, by) {
    const rs = REGION_IDS().map(r => [r, regionStats(r)[t]]);
    return rs.sort((a, b) => (by === 'money' ? b[1].money - a[1].money : b[1].avg - a[1].avg))[0][0];
  }
  function bestDrugFor(r, by) { const st = regionStats(r); return DRUGS.slice().sort((a, b) => (by === 'money' ? st[b].money - st[a].money : st[b].avg - st[a].avg))[0]; }
  function plannedElsewhere(dealerId) { const out = new Set(); Object.entries(S.dealerPlan).forEach(([k, p]) => { if (k !== dealerId) (p.ids || []).forEach(id => out.add(id)); }); return out; }
  function dealerSuggest(d, drug) {
    const V = S.dealView, i = DRUGS.indexOf(drug), taken = plannedElsewhere(d.id);
    return CU.list.filter(c => c.aff && c.r !== 'serena' && !taken.has(c.id) && regionOpen(c.r) && c.aff[i] > 0.05 && (!V.mineOnly || isMyCust(c.id)) && (!V.homeOnly || c.r === d.r))
      .map(c => ({ c, a: c.aff[i], w: weekly(c), score: c.aff[i] * weekly(c) * (c.r === d.r ? 1.1 : 1) }))
      .sort((a, b) => b.score - a.score).slice(0, DEAL_CAP);
  }
  // Regions above your rank are left out of suggestions (customers you can't reach yet).
  function regionOpen(r) { const rg = (window.HYLAND_MAP ? HYLAND_MAP.regions : []).find(x => x.id === r); return !rg || S.rank === null || rg.rank === 'Start' || G.rankIndex(rg.rank) <= S.rank; }
  function groupEffects(ids) {
    const cnt = {}; ids.forEach(id => (CUBY[id] ? CUBY[id].fav : []).forEach(f => { if (f !== 'lethal') cnt[f] = (cnt[f] || 0) + 1; }));
    return Object.entries(cnt).sort((a, b) => b[1] - a[1]).slice(0, 4);
  }
  function heatCell(s, best) {
    const a = s.avg, col = a >= 0.2 ? '70,209,106' : a <= -0.2 ? '255,107,107' : '150,160,170', alpha = Math.min(0.55, 0.12 + Math.abs(a) * 0.6);
    return `<td class="heat ${best ? 'best' : ''}" style="background:rgba(${col},${alpha.toFixed(2)})" title="Average liking ${a > 0 ? '+' : ''}${a.toFixed(2)} · ${s.fans} of ${s.n} like it · ${s.hate} dislike · fans spend ~${money(Math.round(s.money))}/week">
      <b>${best ? '★ ' : ''}${a > 0 ? '+' : ''}${a.toFixed(2)}</b><small>${s.fans}/${s.n} like${S.dealView.by === 'money' ? ` · ${money(Math.round(s.money / 1000))}k/wk` : ''}</small></td>`;
  }
  function renderDealers() {
    const V = S.dealView, by = V.by;
    const regions = REGION_IDS(), best = Object.fromEntries(DRUGS.map(t => [t, bestRegionFor(t, by)]));
    const rows = regions.map(r => { const st = regionStats(r), d = DEALERS.find(x => x.r === r); return `<tr><th scope="row">${esc(CU.regions[r])}<small>${d ? esc(d.name) : ''}</small></th>${DRUGS.map(t => heatCell(st[t], best[t] === r)).join('')}<td class="bestdrug">${DRUG_LABEL[bestDrugFor(r, by)]}</td></tr>`; }).join('');
    const cards = DEALERS.map(d => dealerCard(d)).join('');
    const planned = Object.values(S.dealerPlan).reduce((n, p) => n + (p.ids || []).length, 0);
    return `<div class="page-head"><div><h1>Dealers</h1><p>Which drug sells best where, and which customers to give each dealer.</p></div>
        <div class="chips"><span class="chip on" style="cursor:default">📌 ${planned} customers planned</span></div></div>
      <section class="panel panel-pad">
        <div class="section-title"><span>Where each drug sells best</span><div class="tabs" style="margin:0"><button class="${by !== 'money' ? 'on' : ''}" data-dby="like">By liking</button><button class="${by === 'money' ? 'on' : ''}" data-dby="money">By money</button></div></div>
        <div class="tbl-wrap"><table class="tbl heat-tbl"><thead><tr><th>Region</th>${DRUGS.map(t => `<th>${DRUG_LABEL[t]}</th>`).join('')}<th>Best drug</th></tr></thead><tbody>${rows}</tbody></table></div>
        <p class="muted" style="font-size:12.5px;margin:8px 0 0">${by === 'money'
          ? 'By money: how much the customers who like each drug spend in a week (budget × orders). Bigger regions win here.'
          : 'By liking: the average of how much that region\'s customers like each drug, from −1 (hate) to +1 (love). ★ = best region for that drug.'}
          Best regions right now: ${DRUGS.map(t => `${DRUG_LABEL[t]} ${esc(CU.regions[best[t]])}`).join(' · ')}.</p>
      </section>
      <section class="panel panel-pad" style="margin-top:16px">
        <div class="section-title"><span>Dealer planner</span><span class="muted" style="text-transform:none;letter-spacing:0;font-weight:400">each dealer takes up to ${DEAL_CAP} customers</span></div>
        <div class="cu-row" style="margin-bottom:4px">
          <label class="check"><input type="checkbox" id="dMine" ${V.mineOnly ? 'checked' : ''}> Only my customers</label>
          <label class="check"><input type="checkbox" id="dHome" ${V.homeOnly ? 'checked' : ''}> Dealer's own region only</label>
        </div>
        <p class="muted" style="font-size:12.5px;margin:0">Customers can go to any dealer, but each customer can only have one. Pick a drug for a dealer to get the 10 best customers for it (liking × weekly spend, home region gets a small boost). Regions above your rank are left out. 📌 Save plan to keep a customer off the other dealers' lists.</p>
      </section>
      <div class="cards deal-cards" style="margin-top:12px">${cards}</div>
      <section class="g-section" style="margin-top:16px"><h2>💡 Dealer tips</h2><ul>
        <li>Give each dealer the drug their customers like, and a mix that hits their favorite effects. Use 🎯 Find a mix for the group's top effects.</li>
        <li>A dealer only sells what's in their inventory, so stock them with the drug you planned.</li>
        <li>Dealers keep a cut (about 20%), so customers you can reach yourself pay more if you deliver in person.</li>
        <li>Unlock a dealer by getting on good terms with one of their contacts (listed on each card).</li>
      </ul></section>
      <p class="muted photo-note">Region numbers come from each customer's drug likes on the <a href="https://schedule-1.fandom.com/wiki/Customers" target="_blank" rel="noopener">Schedule 1 Wiki</a> (CC BY-SA). Prologue customers aren't included.</p>`;
  }
  function dealerCard(d) {
    const V = S.dealView, plan = S.dealerPlan[d.id] || {}, drug = (V.drug || {})[d.id] || plan.drug || bestDrugFor(d.r, 'like');
    const ids = plan.ids || [], hasPlan = ids.length > 0;
    const sug = dealerSuggest(d, drug), lk = dealerLocked(d);
    const unlockers = CU.list.filter(c => (c.rel || []).includes(d.name));
    const list = hasPlan
      ? ids.map(id => CUBY[id]).filter(Boolean).map(c => { const a = c.aff ? c.aff[DRUGS.indexOf(plan.drug)] : null; return `<div class="dl-row"><button class="dl-name" data-cgo="${c.id}">${isMyCust(c.id) ? '✅ ' : ''}${esc(c.name)}<small>${esc(CU.regions[c.r])}${a !== null ? ' · ' + esc(affWord(a)) + ' ' + plan.drug : ''}</small></button><span class="dl-w">${money(Math.round(weekly(c)))}/wk</span><button class="btn sm ghost" data-dunplan="${d.id}|${c.id}" title="Take off this plan">✕</button></div>`; }).join('')
      : sug.map(({ c, a, w }) => `<div class="dl-row"><button class="dl-name" data-cgo="${c.id}">${isMyCust(c.id) ? '✅ ' : ''}${esc(c.name)}<small>${esc(CU.regions[c.r])} · ${esc(affWord(a))} ${drug}</small></button><span class="dl-w">${money(Math.round(w))}/wk</span></div>`).join('');
    const total = (hasPlan ? ids.map(id => CUBY[id]).filter(Boolean).map(weekly) : sug.map(x => x.w)).reduce((s, x) => s + x, 0);
    const fx = groupEffects(hasPlan ? ids : sug.map(x => x.c.id));
    return `<article class="card deal-card ${lk ? 'locked' : ''}" id="dl-${d.id}">
      <div class="card-top"><div><div class="card-title">${d.icon} ${esc(d.name)}${lk ? ' 🔒' : ''}</div><div class="card-sub">${esc(CU.regions[d.r])} · ${money(d.cost)} to sign · ${esc(d.rank)}</div></div></div>
      ${unlockers.length ? `<div class="cu-contacts"><span class="muted">Unlock via:</span> ${unlockers.map(c => `<button class="chip sm" data-cgo="${c.id}">${isMyCust(c.id) ? '✅ ' : ''}${esc(c.name)}</button>`).join('')}</div>` : ''}
      <div class="chips">${DRUGS.map(t => `<button class="chip ${t === (hasPlan ? plan.drug : drug) ? 'on' : ''}" data-ddrug="${d.id}|${t}" ${hasPlan ? 'disabled' : ''}>${DRUG_LABEL[t]}</button>`).join('')}</div>
      <div class="dl-head"><b>${hasPlan ? `📌 Plan: ${ids.length}/${DEAL_CAP} on ${plan.drug}` : `Best ${sug.length} for ${drug}`}</b><span class="muted">~${money(Math.round(total))}/week</span></div>
      <div class="dl-list">${list || '<div class="muted" style="font-size:13px">Nobody left who likes this. Try another drug, or untick the filters.</div>'}</div>
      ${fx.length ? `<div class="dl-fx"><span class="muted">Their top effects:</span> ${fx.map(([f, n]) => `<span class="pill" style="--c:${G.EFFECTS[f].color}">${esc(G.EFFECTS[f].name)} <small>×${n}</small></span>`).join('')}</div>` : ''}
      <div class="card-foot"><div class="left">
        ${hasPlan ? `<button class="btn sm" data-dclear="${d.id}">Clear plan</button>` : `<button class="btn sm primary" data-dsave="${d.id}|${drug}" ${sug.length ? '' : 'disabled'}>📌 Save plan</button>`}
        <button class="btn sm" data-dfind="${d.id}|${hasPlan ? plan.drug : drug}" ${fx.length ? '' : 'disabled'}>🎯 Find a mix</button></div></div>
    </article>`;
  }
  bind.deal = (v) => {
    const setV = (o) => { S.dealView = { ...S.dealView, ...o }; store.set('dealView', S.dealView); render(); };
    $('#dMine', v).onchange = (e) => setV({ mineOnly: e.target.checked });
    $('#dHome', v).onchange = (e) => setV({ homeOnly: e.target.checked });
    const savePlan = () => store.set('dealerPlan', S.dealerPlan);
    v.addEventListener('click', (e) => {
      const t = e.target.closest('button'); if (!t) return; const d = t.dataset;
      if (d.dby) setV({ by: d.dby });
      if (d.cgo) goCustomer(d.cgo);
      if (d.ddrug) { const [id, drug] = d.ddrug.split('|'); setV({ drug: { ...(S.dealView.drug || {}), [id]: drug } }); }
      if (d.dsave) {
        const [id, drug] = d.dsave.split('|'), dl = DEALERS.find(x => x.id === id);
        S.dealerPlan = { ...S.dealerPlan, [id]: { drug, ids: dealerSuggest(dl, drug).map(x => x.c.id) } }; savePlan(); render(); toast(`Saved ${dl.name}'s plan`);
      }
      if (d.dclear) {
        const id = d.dclear, old = S.dealerPlan[id]; const np = { ...S.dealerPlan }; delete np[id]; S.dealerPlan = np; savePlan(); render();
        toastUndo('Plan cleared', () => { S.dealerPlan = { ...S.dealerPlan, [id]: old }; savePlan(); render(); });
      }
      if (d.dunplan) { const [id, cid] = d.dunplan.split('|'), p = S.dealerPlan[id]; if (!p) return; const ids = p.ids.filter(x => x !== cid); const np = { ...S.dealerPlan }; if (ids.length) np[id] = { ...p, ids }; else delete np[id]; S.dealerPlan = np; savePlan(); render(); }
      if (d.dfind) {
        const [id, drug] = d.dfind.split('|'), dl = DEALERS.find(x => x.id === id), p = S.dealerPlan[id];
        const fx = groupEffects(p && p.ids.length ? p.ids : dealerSuggest(dl, drug).map(x => x.c.id)).slice(0, 3).map(x => x[0]);
        const prod = Object.keys(G.PRODUCTS).filter(k => G.PRODUCTS[k].type === drug).sort((a, b) => unlocked(G.PRODUCTS[b].rank) - unlocked(G.PRODUCTS[a].rank))[0];
        if (prod && S.lab.product !== prod) { S.lab = { product: prod, ings: [] }; S.prevEffects = []; saveLab(); }
        S.tool = 'find'; S.finder.targets = fx; S.toolResults = null; if (S.fold.tools) { S.fold = { ...S.fold, tools: false }; store.set('fold', S.fold); }
        location.hash = '#/lab'; setTimeout(() => { const el = $('#tools'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 150);
        toast(`Finder set to ${fx.map(f => G.EFFECTS[f].name).join(', ')}: tap Find`);
      }
    });
  };

  /* ---------------- Guide ---------------- */
  function hl(text, q) {
    const safe = esc(text);
    if (!q) return safe;
    const re = new RegExp('(' + q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig');
    return safe.replace(re, '<mark>$1</mark>');
  }
  function renderGuide() {
    const q = S.guideQuery.trim().toLowerCase();
    const match = (s) => !q || String(s).toLowerCase().includes(q);
    const sections = GUIDE.map(sec => {
      const blocks = (sec.blocks || []).map(b => {
        const items = b.list.filter(match);
        if (!items.length && !(q && match(b.h))) return '';
        return `<h3>${hl(b.h, q)}</h3><ul>${(items.length ? items : b.list).map(li => `<li>${hl(li, q)}</li>`).join('')}</ul>`;
      }).join('');
      let table = '';
      if (sec.table) {
        const rows = sec.table.rows.filter(r => r.some(match));
        if (rows.length) table = `<div class="tbl-wrap" style="margin-bottom:6px"><table class="tbl"><thead><tr>${sec.table.head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${hl(c, q)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
      }
      if (!blocks && !table && !(q && match(sec.title))) return '';
      const open = !!q || S.guideOpen.has(sec.id);
      return `<section class="g-section g-fold ${open ? 'open' : ''}" id="g-${sec.id}"><h2 data-gfold="${sec.id}" role="button" tabindex="0" aria-expanded="${open}"><span>${sec.icon}</span>${hl(sec.title, q)}<span class="g-chev" aria-hidden="true">${open ? '▾' : '▸'}</span></h2>${open ? table + blocks : ''}</section>`;
    }).join('');
    const allOpen = GUIDE.every(sec => S.guideOpen.has(sec.id));
    return `<div class="page-head"><div><h1>Guide</h1><p>Ranks, regions, dealers, suppliers, properties and how to make each product.</p></div>
      <input type="search" id="guideQ" placeholder="Search the guide…" value="${esc(S.guideQuery)}" style="max-width:280px"></div>
      <div class="guide">
        <nav class="toc"><a href="#/guide" data-goto="g-next">🧭 Your next steps</a><a href="#/guide" data-goto="g-map">📍 Map</a>${GUIDE.map(s => `<a href="#/guide" data-goto="g-${s.id}">${s.icon} ${esc(s.title)}</a>`).join('')}</nav>
        <div>
          ${q ? '' : renderRoadmap() + renderMap()}
          <div class="ver-note">Checked against game patches up to ${G.VERSION}. Schedule I is in Early Access, so things can change. Found something wrong? Post it in <a href="#/crew">Crew → Tips</a> as a Guide correction.</div>
          ${q ? '' : `<div class="g-foldbar"><span class="muted">Tap a section to open it.</span><button class="btn sm" data-gall="${allOpen ? 'close' : 'open'}">${allOpen ? '▴ Collapse all' : '▾ Expand all'}</button></div>`}
          ${sections || '<div class="empty"><b>No matches</b>Try another word.</div>'}
        </div>
      </div>`;
  }
  bind.guide = (v) => {
    v.addEventListener('click', (e) => {
      const pin = e.target.closest('[data-pin]'); if (pin) { const pv = pin.dataset.pin; S.mapSel = /^\d+$/.test(pv) ? +pv : pv; render(); return; }
      const zm = e.target.closest('[data-mapzoom]'); if (zm) { S.mapZoom = zm.dataset.mapzoom || null; if (!S.mapZoom) S.mapSel = null; render(); const m = $('#g-map'); if (m) m.scrollIntoView({ block: 'start' }); return; }
      const gf = e.target.closest('[data-gfold]'); if (gf) { if (S.guideQuery.trim()) return; toggleGuide(gf.dataset.gfold); return; }
      const ga = e.target.closest('[data-gall]'); if (ga) { S.guideOpen = new Set(ga.dataset.gall === 'open' ? GUIDE.map(x => x.id) : []); store.set('guideOpen', [...S.guideOpen]); render(); return; }
      const mk = e.target.closest('[data-mapkind]'); if (mk) { S.mapKind = mk.dataset.mapkind; S.mapSel = null; render(); return; }
      const nx = e.target.closest('[data-nextgo]'); if (nx) { e.preventDefault(); location.hash = nx.dataset.nextgo; return; }
      const a = e.target.closest('[data-goto]'); if (!a) return;
      e.preventDefault(); openGuideTo(a.dataset.goto);
    });
    v.addEventListener('keydown', (e) => { const h = e.target.closest && e.target.closest('[data-gfold],[data-pin],[data-mapzoom]'); if (h && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); h.dispatchEvent(new MouseEvent('click', { bubbles: true })); } });
    const q = $('#guideQ', v);
    q.oninput = () => { S.guideQuery = q.value; const pos = q.selectionStart; render(); const n = $('#guideQ'); n.focus(); n.setSelectionRange(pos, pos); };
  };

  function toggleGuide(id) {
    if (S.guideOpen.has(id)) S.guideOpen.delete(id); else S.guideOpen.add(id);
    store.set('guideOpen', [...S.guideOpen]); render();
  }
  // Opens a guide section (if it is one) and scrolls to it.
  function openGuideTo(anchor) {
    const id = String(anchor || '').replace(/^g-/, '');
    if (GUIDE.some(x => x.id === id) && !S.guideOpen.has(id)) { S.guideOpen.add(id); store.set('guideOpen', [...S.guideOpen]); if (S.route === 'guide') render(); }
    setTimeout(() => { const el = document.getElementById(anchor); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 30);
  }

  /* ---------------- Roadmap ---------------- */
  function roadmap() {
    const out = [], R = S.rank, ri = (l) => G.rankIndex(l);
    if (R === null) { out.push({ icon: '⭐', t: 'Set your rank', d: 'Tap ⭐ My rank at the top so these steps fit where you are.', go: null }); }
    const regions = [['Westville', 'Hoodlum I'], ['Downtown', 'Hustler I'], ['Docks', 'Enforcer I'], ['Suburbia', 'Block Boss I'], ['Uptown', 'Baron I']];
    if (R !== null) { const nr = regions.find(([, l]) => ri(l) > R); if (nr) out.push({ icon: '🗺️', t: `Next region: ${nr[0]}`, d: `Opens at ${nr[1]}. New customers, a new dealer and (if you refused the Benzies) cartel influence to push back.`, go: '#/guide' }); }
    const drugs = [['meth', 'Hoodlum I', 'Start meth: Shirley Watts\' Pseudo plus a Chemistry Station and Lab Oven from Oscar.'], ['shrooms', 'Hustler I', 'Start shrooms: Fungal Phil\'s supplies, a Spawn Station, beds and an AC unit.'], ['cocaine', 'Enforcer I', 'Start cocaine: coca seeds from Salvador Moreno, a Drying Rack, Cauldron and Lab Oven.']];
    if (R !== null) for (const [d, l, txt] of drugs) { if (ri(l) <= R) continue; out.push({ icon: '🧪', t: `Coming up at ${l}`, d: txt, go: '#/prod' }); break; }
    const props = RE.properties.filter(p => p.id !== 'manor');
    const ownedProps = props.filter(p => owns(p.id)), best = ownedProps.length ? Math.max(...ownedProps.map(p => props.indexOf(p))) : -1;
    const nextP = props.slice(best + 1).find(p => p.price);
    if (nextP) out.push({ icon: '🏠', t: `Next property: ${nextP.name} (${money(nextP.price)})`, d: `${nextP.employees ? nextP.employees + ' workers' : 'No workers'}${nextP.bays ? ', ' + nextP.bays + ' loading bay' + (nextP.bays > 1 ? 's' : '') : ''}. Check its startup cost in Production → Layouts.`, go: '#/prod' });
    const nextB = RE.businesses.find(b => !owns(b.id));
    if (nextB) out.push({ icon: '💵', t: `Next business: ${nextB.name} (${money(nextB.price)})`, d: `Launders ${money(nextB.launder)} a day, so you can spend more at Ray's and Hyland Auto.`, go: '#/estate' });
    if (!RE.vehicles.some(v => owns(v.id))) out.push({ icon: '🚐', t: 'Get a car: Veeper ($9,000)', d: '16-slot trunk for hauling supplies and product. Paid from the bank.', go: '#/estate' });
    if (!S.recipes.length) out.push({ icon: '💾', t: 'Save your go-to mix', d: 'Build it in the Mix Lab and tap 💾 Save so it\'s one tap away (and synced if you\'re signed in).', go: '#/lab' });
    if (R !== null && ri('Hoodlum I') <= R) out.push({ icon: '🎪', t: 'Be ready for special customers', d: 'Use 🏆 Best for… in the Mix Lab to keep a mix ready for each group that might visit.', go: '#/lab' });
    if (!S.crew) out.push({ icon: '👥', t: 'Join the crew', d: 'Share mixes and tips, and sync your recipes, layouts and owned list across devices.', go: '#/crew' });
    return out.slice(0, 5);
  }
  function renderRoadmap() {
    const steps = roadmap();
    return `<section class="g-section next-card" id="g-next"><h2><span>🧭</span>Your next steps</h2>
      <p class="muted" style="margin:-4px 0 8px;font-size:13px">Based on ${S.rank === null ? 'no rank set' : esc(G.RANK_LIST[S.rank])} and what you've ticked as owned in Property.</p>
      <div class="next-list">${steps.map((x, i) => `<a class="next-step" ${x.go ? `href="${x.go}" data-nextgo="${x.go}"` : ''}><span class="n">${i + 1}</span><span class="ic">${x.icon}</span><span><b>${esc(x.t)}</b><small>${esc(x.d)}</small></span>${x.go ? '<span class="go">›</span>' : ''}</a>`).join('')}</div></section>`;
  }

  /* ---------------- Map ---------------- */
  const MAPK = { all: 'All', cust: '👤 Customers', shop: '🛒 Shops', supplier: '📦 Suppliers', dealer: '🤝 Dealers', property: '🏠 Properties', business: '💵 Businesses', special: '🎪 Special', other: '🎰 Other' };
  function renderMap() {
    const M = window.HYLAND_MAP; if (!M) return '';
    const CUST = S.mapKind === 'cust';
    const places = CUST
      ? CU.list.filter(c => c.r !== 'serena').map(c => ({ r: c.r, kind: 'cust', icon: isMyCust(c.id) ? '✅' : '👤', name: c.name, i: 'c:' + c.id }))
      : M.places.map((p, i) => ({ ...p, i })).filter(p => S.mapKind === 'all' || p.kind === S.mapKind);
    const locked = (rg) => S.rank !== null && rg.rank !== 'Start' && G.rankIndex(rg.rank) > S.rank;
    const Z = S.mapZoom ? M.regions.find(r => r.id === S.mapZoom) : null;
    const small = window.innerWidth < 600;
    let svg;
    if (Z) {
      // Zoomed into one region: bigger pins with names under them.
      const ps = places.filter(p => p.r === Z.id), cw = 150, ch = 118, cols = Math.max(1, Math.floor((Z.w * 1.6 - 20) / cw));
      const W = Math.max(Z.w * 1.6, Math.min(ps.length, cols) * cw + 20), rows = Math.ceil(ps.length / cols) || 1, H = Math.max(200, 70 + rows * ch);
      const short = (t) => t.length > 18 ? t.slice(0, 17) + '…' : t;
      const pins = ps.map((p, k) => { const cx = 10 + cw / 2 + (k % cols) * cw, cy = 100 + Math.floor(k / cols) * ch; return `<g class="pin ${S.mapSel === p.i ? 'sel' : ''}" data-pin="${p.i}" tabindex="0" role="button" aria-label="${esc(p.name)}"><circle cx="${cx}" cy="${cy}" r="30"/><text x="${cx}" y="${cy + 10}" text-anchor="middle" font-size="28">${p.icon}</text><text x="${cx}" y="${cy + 56}" text-anchor="middle" class="plabel">${esc(short(p.name))}</text></g>`; }).join('');
      svg = `<svg viewBox="0 0 ${W} ${H}" class="hmap zoomed" role="img" aria-label="Map of ${esc(Z.name)}">
        <g class="region ${locked(Z) ? 'locked' : ''}"><rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="18" style="--c:${Z.color}"/><text x="20" y="40" class="rname">${esc(Z.name)}${locked(Z) ? ' 🔒' : ''}</text><text x="${W - 18}" y="40" text-anchor="end" class="rrank">${esc(Z.rank)}</text></g>
        ${pins || `<text x="${W / 2}" y="${H / 2 + 20}" text-anchor="middle" class="rrank">Nothing of this type here</text>`}</svg>`;
    } else {
      const r = CUST ? (small ? 21 : 15) : (small ? 27 : 19), gap = CUST ? (small ? 48 : 36) : (small ? 62 : 46), fs = CUST ? (small ? 21 : 15) : (small ? 27 : 19);
      const pins = M.regions.map(rg => {
        const ps = places.filter(p => p.r === rg.id), cols = Math.max(1, Math.floor((rg.w - 20) / gap));
        return ps.map((p, k) => { const cx = rg.x + 14 + r + (k % cols) * gap, cy = rg.y + 50 + r + Math.floor(k / cols) * gap; return `<g class="pin ${S.mapSel === p.i ? 'sel' : ''}" data-pin="${p.i}" tabindex="0" role="button" aria-label="${esc(p.name)}"><circle cx="${cx}" cy="${cy}" r="${r}"/><text x="${cx}" y="${cy + fs * .37}" text-anchor="middle" font-size="${fs}">${p.icon}</text></g>`; }).join('');
      }).join('');
      svg = `<svg viewBox="0 0 1000 690" class="hmap" role="img" aria-label="Simplified map of Hyland Point">
        <path d="M330 0 C 335 120, 325 230, 332 350 S 330 560, 334 690" class="river"/>
        ${M.regions.map(rg => `<g class="region ${locked(rg) ? 'locked' : ''}" data-mapzoom="${rg.id}" role="button" tabindex="0" aria-label="Zoom into ${esc(rg.name)}"><rect x="${rg.x}" y="${rg.y}" width="${rg.w}" height="${rg.h}" rx="18" style="--c:${rg.color}"/><text x="${rg.x + 16}" y="${rg.y + 30}" class="rname">${esc(rg.name)}${locked(rg) ? ' 🔒' : ''} <tspan class="rzoom">⤢</tspan></text><text x="${rg.x + rg.w - 14}" y="${rg.y + 30}" text-anchor="end" class="rrank">${esc(rg.rank)}</text></g>`).join('')}
        ${pins}</svg>`;
    }
    const selC = typeof S.mapSel === 'string' && S.mapSel.startsWith('c:') ? CUBY[S.mapSel.slice(2)] : null;
    const sel = selC ? null : (typeof S.mapSel === 'number' ? M.places[S.mapSel] : null), selR = sel ? M.regions.find(r => r.id === sel.r) : null;
    const labMix = selC ? E.mix(S.lab.product, S.lab.ings) : null;
    const custDetail = selC ? `<div class="map-detail"><div class="md-text"><div><b>${isMyCust(selC.id) ? '✅' : '👤'} ${esc(selC.name)}</b> <span class="muted">· ${esc(CU.regions[selC.r])}${selC.at ? ' · ' + esc(selC.at) : ''} · ${esc(CU.stdNames[selC.std])} standards (${esc(qualityName(selC.std))}+)</span></div>
      <div class="pills">${selC.fav.map(f => favPill(f, labMix.effects.includes(f))).join('')}</div>
      <div><button class="btn sm" data-cgo="${selC.id}">Open in Customers</button></div></div></div>` : '';
    return `<section class="g-section" id="g-map"><h2><span>📍</span>Map of Hyland Point</h2>
      <div class="chips" style="margin-bottom:8px">${Object.entries(MAPK).map(([k, n]) => `<button class="chip ${S.mapKind === k ? 'on' : ''}" data-mapkind="${k}">${n}</button>`).join('')}</div>
      ${Z ? `<div class="map-zoombar"><button class="btn sm" data-mapzoom="">← Whole map</button><div class="chips">${M.regions.filter(r => r.id !== Z.id).map(r => `<button class="chip" data-mapzoom="${r.id}">${esc(r.name)}</button>`).join('')}</div></div>` : ''}
      <div class="map-wrap">${svg}</div>
      ${custDetail}${CUST && !selC ? `<div class="muted" style="font-size:13px;margin-top:6px">Tap a customer to see what they like${Z ? '' : ', or a region to zoom in'}. ✅ = already yours.</div>` : ''}${CUST ? '' : sel ? `<div class="map-detail ${PLACE_PHOTO[sel.name] ? 'has-photo' : ''}">${PLACE_PHOTO[sel.name] ? photo(PLACE_PHOTO[sel.name], 'md-photo') : ''}<div class="md-text"><div><b>${sel.icon} ${esc(sel.name)}</b> <span class="muted">· ${esc(selR.name)}${sel.hours ? ' · ' + esc(sel.hours) : ''}</span></div><div>${esc(sel.what)}</div></div></div>` : `<div class="muted" style="font-size:13px;margin-top:6px">Tap a pin to see what's there${Z ? '' : ', or a region to zoom in'}.</div>`}
      <p class="muted" style="font-size:12px;margin-top:8px">${esc(M.note)} Not pinned: ${M.unpinned.map(esc).join('; ')}.</p></section>`;
  }

  /* ---------------- Search everything ---------------- */
  function searchIndex() {
    const idx = [];
    const add = (icon, title, sub, go, extra) => idx.push({ icon, title, sub, go, extra, key: (title + ' ' + sub).toLowerCase() });
    Object.entries(G.EFFECTS).forEach(([id, e]) => add('✨', e.name, `Effect · +${Math.round(e.mult * 100)}% · ${Math.round((e.add || 0) * 100)}% addictive`, '#/ref', { effect: id }));
    Object.entries(G.INGREDIENTS).forEach(([id, i]) => add('🧂', i.name, `Ingredient · ${money(i.price)} · adds ${G.EFFECTS[i.effect] ? G.EFFECTS[i.effect].name : ''}`, '#/ref'));
    Object.entries(G.PRODUCTS).forEach(([id, p]) => add(p.icon, p.name, `Product · ${money(p.base)} base`, '#/lab', { product: id }));
    LIB.forEach(m => add('📒', m.name, `Best Mix · ${G.PRODUCTS[m.product].name}`, '#/lab', { product: m.product, ings: m.ings }));
    S.recipes.forEach(m => add('💾', m.name, `My Recipe · ${G.PRODUCTS[m.product].name}`, '#/lab', { product: m.product, ings: m.ings }));
    RE.properties.forEach(p => add('🏠', p.name, `Property · ${p.price ? money(p.price) : 'see Ray\'s'}`, '#/estate'));
    RE.businesses.forEach(b => add('💵', b.name, `Business · launders ${money(b.launder)}/day`, '#/estate'));
    RE.vehicles.forEach(c => add('🚗', c.name, `Car · ${money(c.price)}`, '#/estate'));
    RE.skateboards.forEach(c => add(artFor(c.id, '', 22, '🛹'), c.name, `Skateboard · ${money(c.price)}`, '#/estate'));
    DEALERS.forEach(d => add(d.icon, d.name, `Dealer · ${CU.regions[d.r]} · sells best: ${bestDrugFor(d.r, 'like')}`, '#/deal', { dealer: d.id }));
    CU.list.forEach(c => add('👤', c.name, `Customer · ${CU.regions[c.r]} · ${CU.stdNames[c.std]} · likes ${c.fav.map(f => f === 'lethal' ? 'Lethal' : G.EFFECTS[f].name).join(', ') || '?'}`, '#/cust', { cust: c.id }));
    Object.entries(PR.equip).forEach(([id, e]) => add(artFor(id, '', 22, '🛠️'), e.name, `Equipment · ${money(e.price)}`, '#/prod'));
    PR.workers.forEach(w => add(w.icon, w.name, `Worker · ${money(w.fee)} to hire + ${money(w.wage)}/day`, '#/prod'));
    SC.groups.forEach(g => add(g.icon, g.name, `Special customers · ${g.where}`, '#/guide', { goto: 'g-special' }));
    (window.HYLAND_MAP.places).forEach((p, i) => add('📍', p.name, `Map · ${p.what}`, '#/guide', { pin: i }));
    GUIDE.forEach(sec => { add(sec.icon, sec.title, 'Guide section', '#/guide', { goto: 'g-' + sec.id }); (sec.blocks || []).forEach(b => add(sec.icon, b.h, `Guide · ${sec.title}`, '#/guide', { goto: 'g-' + sec.id, text: b.list.join(' ') })); });
    return idx;
  }
  function openSearch() {
    const idx = searchIndex();
    modal(`<h2>🔍 Search everything</h2><input type="search" id="sq" placeholder="Effects, ingredients, recipes, places, cars…" autocomplete="off"><div id="sres" class="sres"></div><div class="actions"><button class="btn primary" data-close>Close</button></div>`, (m, close) => {
      const q = $('#sq', m), out = $('#sres', m);
      const draw = () => {
        const t = q.value.trim().toLowerCase();
        if (!t) {
          const recent = store.get('recentSearch', []).map(k => idx.findIndex(x => x.title + '|' + x.sub === k)).filter(i => i >= 0);
          const jumps = [['g-next', '🧭 Next steps'], ['g-map', '📍 Map'], ['mine', '💾 My Recipes'], ...(S.cook ? [['cook', '🛒 Shopping list']] : []), ...(S.compare.length ? [['compare', '⚖️ Compare']] : []), ['backup', '💾 Backup']];
          out.innerHTML = `<div class="section-title" style="margin:6px 0">Jump to</div><div class="chips">${jumps.map(([k, n]) => `<button class="chip" data-jump="${k}">${n}</button>`).join('')}</div>`
            + (recent.length ? `<div class="section-title" style="margin:14px 0 4px"><span>Recent</span><button class="btn sm ghost" data-jump="clearrecent" style="height:24px">Clear</button></div>` + recent.map(i => { const x = idx[i]; return `<button class="sres-row" data-si="${i}"><span class="ic">${x.icon}</span><span><b>${esc(x.title)}</b><small>${esc(x.sub)}</small></span></button>`; }).join('')
              : '<div class="muted" style="font-size:13px;padding:12px 2px 0">Try "zombifying", "veeper", "fungal", "barn" or "pseudo".</div>');
          return;
        }
        const words = t.split(/\s+/);
        const hits = idx.map(x => { const hay = x.key + ' ' + ((x.extra && x.extra.text) || '').toLowerCase(); if (!words.every(w => hay.includes(w))) return null; return { x, score: (x.title.toLowerCase().startsWith(t) ? 0 : x.title.toLowerCase().includes(t) ? 1 : 2) }; }).filter(Boolean).sort((a, b) => a.score - b.score).slice(0, 40);
        out.innerHTML = hits.length ? hits.map(({ x }, i) => `<button class="sres-row" data-si="${idx.indexOf(x)}"><span class="ic">${x.icon}</span><span><b>${esc(x.title)}</b><small>${esc(x.sub)}</small></span></button>`).join('') : '<div class="muted" style="padding:8px 2px">Nothing found.</div>';
      };
      q.addEventListener('input', draw); draw(); setTimeout(() => q.focus(), 50);
      out.addEventListener('click', (e) => {
        const j = e.target.closest('[data-jump]');
        if (j) {
          const k = j.dataset.jump;
          if (k === 'clearrecent') { store.set('recentSearch', []); draw(); return; }
          close();
          if (k === 'cook') { openCook(); return; }
          if (k === 'compare') { openCompare(); return; }
          if (k === 'backup') { openHelp(false); setTimeout(() => { const b = $('#bkExport'); if (b) b.scrollIntoView({ block: 'center' }); }, 60); return; }
          if (k === 'mine') { S.libTab = 'mine'; if (location.hash === '#/mixes') render(); else location.hash = '#/mixes'; window.scrollTo({ top: 0 }); return; }
          S.guideQuery = ''; if (location.hash === '#/guide') render(); else location.hash = '#/guide';
          setTimeout(() => openGuideTo(k), 120); return;
        }
        const b = e.target.closest('[data-si]'); if (!b) return;
        const x = idx[+b.dataset.si], ex = x.extra || {}; close();
        const rk = x.title + '|' + x.sub; store.set('recentSearch', [rk, ...store.get('recentSearch', []).filter(k => k !== rk)].slice(0, 6));
        if (ex.ings) { S.lab = { product: ex.product, ings: ex.ings.slice() }; S.prevEffects = []; saveLab(); }
        else if (ex.product) { S.lab = { product: ex.product, ings: [] }; S.prevEffects = []; saveLab(); }
        if (ex.cust) { goCustomer(ex.cust); return; }
        if (ex.dealer) { if (location.hash === '#/deal') render(); else location.hash = '#/deal'; setTimeout(() => { const el = document.getElementById('dl-' + ex.dealer); if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'center' }); el.classList.add('flash'); setTimeout(() => el.classList.remove('flash'), 1800); } }, 150); return; }
        if (ex.pin !== undefined) { S.mapSel = ex.pin; S.mapKind = 'all'; S.guideQuery = ''; }
        if (ex.pin !== undefined) S.mapZoom = null;
        if (ex.goto) { S.guideQuery = ''; const gid = ex.goto.replace(/^g-/, ''); if (GUIDE.some(g => g.id === gid)) { S.guideOpen.add(gid); store.set('guideOpen', [...S.guideOpen]); } }
        if (location.hash === x.go) render(); else location.hash = x.go;
        setTimeout(() => { const el = document.getElementById(ex.pin !== undefined ? 'g-map' : ex.goto || ''); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); else window.scrollTo({ top: 0 }); }, 120);
      });
    });
  }

  /* ---------------- Backup ---------------- */
  const BACKUP_KEYS = ['recipes', 'myLayouts', 'owned', 'myCustomers', 'custView', 'dealerPlan', 'dealView', 'rank', 'lab', 'prod', 'setup', 'setupChecks', 'qplan', 'cook', 'cookUnits', 'compare', 'quality'];
  function exportBackup() {
    const data = { app: 'hyland-cookbook', version: APP_VERSION, saved: new Date().toISOString(), data: {} };
    BACKUP_KEYS.forEach(k => { const v = store.get(k, undefined); if (v !== undefined) data.data[k] = v; });
    const blob = new Blob([JSON.stringify(data, null, 1)], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `hyland-cookbook-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
    toast('Backup downloaded');
  }
  function importBackup(file) {
    const rd = new FileReader();
    rd.onload = () => {
      try {
        const j = JSON.parse(rd.result);
        if (!j || j.app !== 'hyland-cookbook' || typeof j.data !== 'object') throw new Error('bad');
        const keys = Object.keys(j.data).filter(k => BACKUP_KEYS.includes(k));
        if (!confirm(`Restore ${keys.length} saved items from ${j.saved ? j.saved.slice(0, 10) : 'this backup'}? Your recipes and layouts are merged; other settings are replaced.`)) return;
        for (const k of keys) {
          const v = j.data[k];
          if (k === 'recipes' && Array.isArray(v)) { const have = new Set(S.recipes.map(r => r.id)); S.recipes = S.recipes.concat(v.filter(r => r && !have.has(r.id))); store.set('recipes', S.recipes); }
          else if (k === 'myLayouts' && v && typeof v === 'object') { S.myLayouts = { ...v, ...S.myLayouts }; store.set('myLayouts', S.myLayouts); }
          else if (k === 'owned' && Array.isArray(v)) { S.owned = [...new Set([...S.owned, ...v])]; store.set('owned', S.owned); }
          else { store.set(k, v); if (k in S) S[k] = v; }
        }
        if (typeof saveMe === 'function') try { saveMe(); } catch {}
        toast('Backup restored. Reloading…'); setTimeout(() => location.reload(), 900);
      } catch { toast('That file isn\'t a Hyland Cookbook backup', true); }
    };
    rd.readAsText(file);
  }

  /* ---------------- Rank, help, clock ---------------- */
  function renderRankBtn() {
    const b = $('#rankBtn');
    b.innerHTML = S.rank === null ? '⭐ <span class="rb-label">My rank: </span><b>All</b>' : `⭐ <span class="rb-label">My rank: </span><b>${esc(G.RANK_LIST[S.rank])}</b>`;
  }
  function openRank() {
    const groups = G.RANKS.map((r, gi) => `<div class="rank-group">${esc(r)}</div>${G.RANK_LIST.slice(gi * 5, gi * 5 + 5).map((label, k) => { const idx = gi * 5 + k; return `<button class="${S.rank === idx ? 'on' : ''}" data-rank="${idx}">${esc(label)}</button>`; }).join('')}`).join('');
    modal(`<h2>Your rank</h2><p class="lead">Set your current rank and anything you haven't unlocked gets dimmed with a 🔒. The tools can also stick to what you can buy right now. Each player sets their own.</p>
      <button class="btn ${S.rank === null ? 'primary' : ''}" data-rank="all" style="width:100%">Show everything</button>
      <div class="rank-list">${groups}</div>
      <div class="actions"><button class="btn" data-close>Done</button></div>`,
    (m, close) => {
      $('.sheet', m).addEventListener('click', (e) => {
        const t = e.target.closest('[data-rank]'); if (!t) return;
        S.rank = t.dataset.rank === 'all' ? null : +t.dataset.rank; store.set('rankChosen', true); saveMe();
        close(); render(); toast(S.rank === null ? 'Showing everything' : 'Rank set to ' + G.RANK_LIST[S.rank]);
      });
    });
  }
  function openHelp(onlyNew) {
    const seen = store.get('seenVersion', null);
    const news = WHATS_NEW.map(w => `<h3 style="font-size:14px;margin-top:10px">v${w.v} <span class="muted" style="font-weight:400">· ${w.date}</span></h3><ul>${w.items.map(i => `<li>${esc(i)}</li>`).join('')}</ul>`).join('');
    modal(onlyNew ? `<h2>What's new</h2>${news}<div class="actions"><button class="btn primary" data-close>Got it</button></div>` : `
      <h2>How to use Hyland Cookbook</h2>
      <ul>
        <li><b>Mix Lab</b>: pick a product, then tap ingredients in the order you'll mix them. Each tile shows how much it would change the price.</li>
        <li>Drag ⋮⋮ (or ▲▼) in <b>Step by step</b> to change the order. <b>🍳 Cook this</b> makes a shopping list for any recipe (🛒 at the top), and <b>⚖️ Compare</b> puts up to 3 recipes side by side.</li>
        <li>Tap a step in the recipe to remove it. <b>🔗 Link</b> copies a link that opens the same mix for anyone.</li>
        <li><b>Find a recipe</b>: pick the effects a customer likes and get the cheapest way to make them.</li>
        <li><b>Max profit</b>: finds the most valuable mix for the product you picked.</li>
        <li><b>🏭 Production</b>: how to make each drug, a calculator for plants/batches/workers, and floor-plan layouts you can edit, save and share.</li>
        <li><b>🏠 Property</b>: every property and business, a laundering calculator, and a ✅ list of what you own.</li>
        <li><b>⭐ My rank</b> (top right): dims what you haven't unlocked yet. <b>🔍</b> searches everything in the app.</li>
        <li><b>🗺️ Guide</b>: your next steps, a map of Hyland Point, quality and addiction, special customers and the quests.</li>
        <li><b>💾 Save</b> keeps a mix in <b>My Recipes</b> (Best Mixes tab) with your own name and note. Open one, change the steps and tap <b>Save changes</b> to update it.</li>
        <li><b>Crew</b>: join with the crew code and your own passcode to share mixes and tips. Use <b>I've joined before</b> on a new device to bring your recipes and rank over.</li>
        <li>Add it to your phone's home screen: browser menu → <b>Add to Home screen</b>. It works offline too.</li>
      </ul>
      <h2 style="font-size:16px;margin-top:8px">What's new</h2>${news}
      <h2 style="font-size:16px;margin-top:8px">Aa Text size</h2>
      <div class="tabs" style="margin:4px 0 6px"><button class="${S.textSize !== 'large' ? 'on' : ''}" data-tsize="normal">Normal</button><button class="${S.textSize === 'large' ? 'on' : ''}" data-tsize="large">Large</button></div>
      <h2 style="font-size:16px;margin-top:8px">💾 Backup</h2>
      <p class="muted" style="font-size:13px;margin:4px 0 8px">Save your recipes, layouts, owned list and settings to a file, or load one back (merges with what's here).</p>
      <div class="tool-row"><button class="btn sm" id="bkExport">⬇️ Export backup</button><label class="btn sm" style="cursor:pointer">⬆️ Import backup<input type="file" id="bkImport" accept="application/json,.json" hidden></label></div>
      <p class="muted" style="font-size:12.5px;margin-top:14px">App v${APP_VERSION} · Game data ${G.VERSION} · Fan-made, not affiliated with TVGS. Item art © TVGS. Property, business and car photos: <a href="https://schedule-1.fandom.com" target="_blank" rel="noopener">Schedule 1 Wiki</a> contributors, CC BY-SA.</p>
      <div class="actions"><button class="btn primary" data-close>Close</button></div>`);
    store.set('seenVersion', APP_VERSION);
    const ex = $('#bkExport'), im = $('#bkImport');
    if (ex) ex.onclick = exportBackup;
    if (im) im.onchange = () => { if (im.files[0]) importBackup(im.files[0]); };
    $$('#modal [data-tsize]').forEach(b => b.onclick = () => { setTextSize(b.dataset.tsize); $$('#modal [data-tsize]').forEach(x => x.classList.toggle('on', x === b)); });
    return seen;
  }
  function setTextSize(v) { S.textSize = v === 'large' ? 'large' : 'normal'; store.set('textSize', S.textSize); document.body.classList.toggle('big-text', S.textSize === 'large'); }

  /* ---------------- More menu (phones) ---------------- */
  function openMore() {
    modal(`<h2>More</h2><div class="more-grid">
      <a class="more-item" href="#/ref" data-close><span class="app-ico" style="--a:#c77dff;--b:#7b3fd1">📚</span><span><b>Reference</b><small>Every effect, ingredient and product</small></span></a>
      <a class="more-item" href="#/estate" data-close><span class="app-ico" style="--a:#5fd3b0;--b:#1f8f78">🏠</span><span><b>Property</b><small>Properties, businesses, vehicles, laundering</small></span></a>
      <a class="more-item" href="#/cust" data-close><span class="app-ico" style="--a:#ffd166;--b:#c98a12">🤝</span><span><b>Customers</b><small>What every customer likes, and who's yours</small></span></a>
      <a class="more-item" href="#/deal" data-close><span class="app-ico" style="--a:#ff8fab;--b:#c2335c">🧢</span><span><b>Dealers</b><small>Where each drug sells best, and who to give each dealer</small></span></a>
      <button class="more-item" data-more="search"><span class="app-ico" style="--a:#7fa8c9;--b:#3d5f7d">🔍</span><span><b>Search</b><small>Find anything in the app</small></span></button>
      <button class="more-item" data-more="help"><span class="app-ico" style="--a:#9aa7b5;--b:#56616e">?</span><span><b>Help, backup & text size</b><small>How to use, what's new</small></span></button>
    </div>
    <div class="actions"><button class="btn primary" data-close>Close</button></div>`, (m, close) => {
      m.addEventListener('click', (e) => { const b = e.target.closest('[data-more]'); if (!b) return; close(); if (b.dataset.more === 'search') openSearch(); else openHelp(false); });
    });
  }

  /* ---------------- Swipe between tabs (phones) ---------------- */
  const SWIPE_ORDER = ['lab', 'mixes', 'crew', 'cust', 'deal', 'ref', 'prod', 'estate', 'guide'];
  let sw = null;
  function noSwipe(el) {
    if (!el || !el.closest || !el.closest('#view')) return true;
    for (let n = el; n && n.id !== 'view'; n = n.parentElement) {
      if (n.matches('input, textarea, select, .mini-bar, .plan, .steps, [data-noswipe]')) return true;
      if (n.scrollWidth > n.clientWidth + 4) { const ox = getComputedStyle(n).overflowX; if (ox === 'auto' || ox === 'scroll') return true; }
    }
    return false;
  }
  document.addEventListener('touchstart', (e) => {
    sw = null;
    if (window.innerWidth > 900 || e.touches.length !== 1 || !$('#modal').hidden || S.layoutEdit) return;
    const t = e.touches[0]; sw = { x: t.clientX, y: t.clientY, at: Date.now(), el: e.target };
  }, { passive: true });
  document.addEventListener('touchend', (e) => {
    if (!sw) return; const s0 = sw; sw = null;
    const t = e.changedTouches[0], dx = t.clientX - s0.x, dy = t.clientY - s0.y;
    if (Date.now() - s0.at > 700 || Math.abs(dx) < 80 || Math.abs(dx) < Math.abs(dy) * 2 || noSwipe(s0.el)) return;
    const i = SWIPE_ORDER.indexOf(S.route), j = i + (dx < 0 ? 1 : -1);
    if (j < 0 || j >= SWIPE_ORDER.length) return;
    S.slideDir = dx < 0 ? 1 : -1; location.hash = '#/' + SWIPE_ORDER[j]; window.scrollTo({ top: 0 });
  }, { passive: true });

  /* ---------------- Folding + first-run clicks (any tab) ---------------- */
  document.addEventListener('click', (e) => {
    const f = e.target.closest && e.target.closest('[data-fold]');
    if (f && f.closest('#view')) {
      e.stopPropagation(); const k = f.dataset.fold; S.fold = { ...S.fold, [k]: !S.fold[k] }; store.set('fold', S.fold); render(); return;
    }
    const wg = e.target.closest && e.target.closest('#view .who [data-cgo], #view [data-whoall], #view .map-detail [data-cgo]');
    if (wg) {
      e.stopPropagation();
      if (wg.dataset.whoall !== undefined) { S.cust = { ...S.cust, r: 'all', q: '', notMine: false, sort: 'match' }; store.set('custView', S.cust); location.hash = '#/cust'; window.scrollTo({ top: 0 }); }
      else goCustomer(wg.dataset.cgo);
      return;
    }
    const fr = e.target.closest && e.target.closest('[data-fr]');
    if (fr && fr.closest('#view')) {
      e.stopPropagation(); const k = fr.dataset.fr;
      if (k === 'dismiss') { store.set('checklistOff', true); render(); }
      if (k === 'rank') openRank();
      if (k === 'crew') location.hash = '#/crew';
      if (k === 'save') {
        if (S.lab.ings.length) { const b = $('[data-act="save"]'); if (b) b.click(); }
        else { const g = $('.ing-grid'); if (g) g.scrollIntoView({ behavior: 'smooth', block: 'start' }); toast('Tap a few ingredients, then 💾 Save'); }
      }
    }
  }, true);
  document.addEventListener('keydown', (e) => {
    const f = e.target.closest && e.target.closest('[data-fold]');
    if (f && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); f.click(); }
  });

  function tickClock() {
    const d = new Date();
    $('#clock').textContent = d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  }

  /* ---------------- Boot ---------------- */
  $('#rankBtn').onclick = openRank;
  $('#helpBtn').onclick = () => openHelp(false);
  $('#searchBtn').onclick = openSearch;
  $('#moreBtn').onclick = (e) => { e.preventDefault(); openMore(); };
  setTextSize(S.textSize);
  document.addEventListener('keydown', (e) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openSearch(); } });
  $('#cookBtn').onclick = openCook;
  $('#cmpBtn').onclick = openCompare;
  renderTopBtns();
  setTimeout(checkPatch, 1500);
  window.addEventListener('hashchange', onRoute);
  tickClock(); setInterval(tickClock, 15000);
  computeVid().then(() => { if (S.route === 'crew') render(); });
  if (signedIn()) pullMe(false);
  setSync(S.crew ? '' : '');
  onRoute();
  if (S.crew) loadCrew(true);

  const seen = store.get('seenVersion', null);
  if (seen === null) setTimeout(() => openHelp(false), 400);
  else if (seen !== APP_VERSION) setTimeout(() => openHelp(true), 400);

  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
})();
