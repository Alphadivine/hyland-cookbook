/* Hyland Cookbook — app */
(() => {
  'use strict';
  const APP_VERSION = '1.1.0';
  const WHATS_NEW = [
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

  const G = window.GAME, E = window.ENGINE, LIB = window.LIBRARY, GUIDE = window.GUIDE, CFG = window.CONFIG || {};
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
    crewLoaded: false, crewLoading: false, crewError: '',
    crewTab: 'mixes', crewProduct: 'all', crewSort: 'new',
    libProduct: 'all', libTier: 'all', libSort: 'default', libCanMake: false,
    refTab: 'effects', refQuery: '', refSort: { key: 'mult', dir: -1 },
    guideQuery: '',
    tool: 'find',
    finder: { targets: [], steps: 6, avoidBad: true, onlyUnlocked: true },
    best: { steps: 8, onlyUnlocked: true },
    toolResults: null, toolBusy: false,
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
    return { route: ['lab', 'mixes', 'crew', 'ref', 'guide'].includes(path) ? path : 'lab', params };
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
      if (G.EFFECTS[eff]) { S.tool = 'find'; S.finder.targets = [eff]; S.toolResults = null; }
      history.replaceState(null, '', '#/lab');
      setTimeout(() => { const el = $('#tools'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 50);
    }
    if (route === 'mixes' && params.get('p')) { S.libProduct = params.get('p'); history.replaceState(null, '', '#/mixes'); }
    $$('#dock a').forEach(a => a.classList.toggle('active', a.dataset.route === route));
    render();
    if (route === 'crew' && S.crew && !S.crewLoaded && !S.crewLoading) loadCrew();
  }
  function render() {
    const old = $('#view');
    const v = old.cloneNode(false);
    old.replaceWith(v);
    const fn = { lab: renderLab, mixes: renderMixes, crew: renderCrew, ref: renderRef, guide: renderGuide }[S.route];
    v.innerHTML = fn();
    bind[S.route] && bind[S.route](v);
    renderRankBtn();
  }
  const bind = {};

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

    const ingTiles = IIDS.map(id => {
      const ing = G.INGREDIENTS[id];
      const a = E.applyIngredient(r.effects, id);
      const nv = E.value(L.product, a.effects).price;
      const d = nv - r.price;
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
      return `<div class="step"><span class="n">${n + 1}</span><div><div class="what">${gi(s.ing)} ${esc(ing.name)}</div><div class="chg">${chg}</div></div><div class="p">${money(s.price)}<small>${money(s.cost)} in</small></div></div>`;
    }).join('');

    S.prevEffects = r.effects.slice();

    return `
      <div class="page-head">
        <div><h1>Mix Lab</h1><p>Pick a product, then tap ingredients in the order you'll mix them.</p></div>
      </div>
      <div class="lab">
        <div class="lab-left">
          <section class="panel panel-pad">
            <div class="section-title">Base product</div>
            <div class="product-grid">${productTiles}</div>
          </section>
          <section class="panel panel-pad">
            <div class="section-title"><span>Add an ingredient</span><span class="muted hide-sm" style="text-transform:none;letter-spacing:0;font-weight:400">green = how much the sell price changes</span></div>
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
            ${badCount ? `<div class="i-conv" style="margin:-4px 0 10px;font-size:12.5px">⚠ ${badCount} bad effect${badCount > 1 ? 's' : ''}: worth $0 and customers dislike them</div>` : ''}
            <div class="section-title" style="margin-top:4px">Recipe ${L.ings.length ? '<span class="muted" style="text-transform:none;letter-spacing:0;font-weight:400">tap a step to remove it</span>' : ''}</div>
            ${L.ings.length ? chain(L.product, L.ings, { removable: true }) : '<div class="empty-chain">Tap an ingredient to start mixing.</div>'}
            <div class="result-actions">
              <button class="btn sm" data-act="undo" ${L.ings.length ? '' : 'disabled'}>↶ Undo</button>
              <button class="btn sm" data-act="clear" ${L.ings.length ? '' : 'disabled'}>Clear</button>
              <button class="btn sm" data-act="copy" ${L.ings.length ? '' : 'disabled'}>Copy recipe</button>
              <button class="btn sm" data-act="link" ${L.ings.length ? '' : 'disabled'}>🔗 Link</button>
              <button class="btn sm primary" data-act="share" ${L.ings.length ? '' : 'disabled'}>Share with crew</button>
            </div>
          </section>
          ${r.steps.length ? `<section class="panel panel-pad"><div class="section-title">Step by step</div><div class="steps">${steps}</div></section>` : ''}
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
      <section class="panel panel-pad" id="tools">
        <div class="tabs" role="tablist">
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
          </div>`}
      </section>`;
  }

  bind.lab = (v) => {
    v.onclick = (e) => {
      const t = e.target.closest('button'); if (!t) return;
      if (t.dataset.product) { S.lab.product = t.dataset.product; S.prevEffects = []; S.toolResults = null; saveLab(); render(); return; }
      if (t.dataset.add) {
        if (S.lab.ings.length >= 20) { toast('That\'s a lot of mixing. 20 steps max.', true); return; }
        S.lab.ings.push(t.dataset.add); saveLab(); render(); return;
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
      if (act === 'share') shareToCrew(S.lab.product, S.lab.ings);
    };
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
        <div class="left">${extra.buttons || ''}<button class="btn sm" data-copy-recipe="${esc(m.product)}|${m.ings.join(',')}">Copy</button><button class="btn sm primary" data-load="${esc(m.product)}|${m.ings.join(',')}">Open in Lab</button></div>
      </div>
    </article>`;
  }
  function bindCardButtons(v) {
    v.addEventListener('click', (e) => {
      const t = e.target.closest('button'); if (!t) return;
      if (t.dataset.load) {
        const [p, i] = t.dataset.load.split('|');
        S.lab = { product: p, ings: i ? i.split(',') : [] }; S.prevEffects = []; saveLab();
        location.hash = '#/lab'; window.scrollTo({ top: 0 }); toast('Loaded into Mix Lab');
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
    return `
      <div class="page-head"><div><h1>Best Mixes</h1><p>Tested recipes for every product, from your first mixing station to endgame. Mix in the order shown.</p></div></div>
      <div class="filters">${productChips(S.libProduct, 'lp')}</div>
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
      const t = e.target.closest('button'); if (!t || !t.dataset.lp) return;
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

  /* ---------------- Crew ---------------- */
  async function api(path, opts = {}) {
    if (!CFG.syncUrl) throw new Error('Sync is not set up');
    const res = await fetch(CFG.syncUrl.replace(/\/$/, '') + '/api/' + path, {
      method: opts.method || 'GET',
      headers: { 'Content-Type': 'application/json', 'X-Crew-Code': (opts.code ?? S.crew?.code) || '', 'X-Owner-Token': S.owner },
      body: opts.body ? JSON.stringify(opts.body) : undefined,
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      const msg = { bad_crew_code: 'That crew code isn\'t right.', not_yours: 'Only the person who posted it can delete it.', full: 'The crew list is full. Delete some old ones.', origin_not_allowed: 'The sync server doesn\'t allow this site yet.' }[data.error] || data.error || ('Error ' + res.status);
      const err = new Error(msg); err.code = data.error; throw err;
    }
    setSync('ok');
    return data;
  }
  function setSync(state) { const d = $('#syncDot'); d.className = 'sync-dot ' + (state || ''); d.title = state === 'ok' ? 'Crew sync connected' : state === 'err' ? 'Crew sync offline' : 'Crew sync not set up'; }

  async function loadCrew(quiet) {
    if (!S.crew) return;
    S.crewLoading = true; S.crewError = ''; if (!quiet && S.route === 'crew') render();
    try {
      const [m, t] = await Promise.all([api('mixes'), api('tips')]);
      S.crewMixes = (m.items || []).filter(x => G.PRODUCTS[x.p] && x.i.every(i => G.INGREDIENTS[i]));
      S.crewTips = t.items || [];
      store.set('crewMixesCache', S.crewMixes); store.set('crewTipsCache', S.crewTips);
      S.crewLoaded = true;
    } catch (err) {
      S.crewError = err.message === 'Failed to fetch' ? 'Can\'t reach the crew server. Showing your saved copy.' : err.message;
      setSync('err');
    }
    S.crewLoading = false;
    if (S.route === 'crew') render();
  }

  function joinCrew(after) {
    const c = S.crew || {};
    modal(`
      <h2>Join your crew</h2>
      <p class="lead">Your crew code is the shared word everyone types to see and post mixes. Ask whoever set up the app.</p>
      <label class="field"><span>Your name (what the crew sees)</span><input type="text" id="cName" maxlength="24" value="${esc(c.name || '')}" placeholder="e.g. Quentin"></label>
      <label class="field"><span>Crew code</span><input type="text" id="cCode" maxlength="60" value="${esc(c.code || '')}" placeholder="the secret word" autocomplete="off"></label>
      <div class="actions">${S.crew ? '<button class="btn ghost danger" id="cLeave">Leave crew</button>' : ''}<button class="btn" data-close>Cancel</button><button class="btn primary" id="cSave">Join</button></div>`,
    (m, close) => {
      const save = async () => {
        const name = $('#cName', m).value.trim(), code = $('#cCode', m).value.trim();
        if (!name || !code) { toast('Fill in both boxes', true); return; }
        const btn = $('#cSave', m); btn.disabled = true; btn.innerHTML = '<span class="spinner"></span>';
        try {
          await api('ping', { code });
          S.crew = { name, code }; store.set('crew', S.crew);
          close(); toast('You\'re in, ' + name + '!');
          S.crewLoaded = false; await loadCrew(); if (after) after();
        } catch (err) {
          btn.disabled = false; btn.textContent = 'Join';
          toast(err.message === 'Failed to fetch' ? 'Can\'t reach the crew server' : err.message, true);
        }
      };
      $('#cSave', m).onclick = save;
      m.querySelectorAll('input').forEach(i => i.onkeydown = (e) => { if (e.key === 'Enter') save(); });
      const leave = $('#cLeave', m);
      if (leave) leave.onclick = () => { S.crew = null; store.set('crew', null); setSync(''); close(); render(); };
    });
  }

  function shareToCrew(product, ings) {
    if (!S.crew) { joinCrew(() => shareToCrew(product, ings)); return; }
    const r = E.mix(product, ings);
    modal(`
      <h2>Share with crew</h2>
      <p class="lead">${esc(G.PRODUCTS[product].name)} · ${ings.length} mixes · <b class="money">${money(r.price)}</b></p>
      ${pills(r.effects)}
      <div style="height:14px"></div>
      <label class="field"><span>Name it</span><input type="text" id="sName" maxlength="40" placeholder="e.g. Zombie Kush"></label>
      <label class="field"><span>Note (optional)</span><textarea id="sNote" maxlength="200" placeholder="Who buys it, tips, etc."></textarea></label>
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

  function renderCrew() {
    if (!CFG.syncUrl) return `<div class="empty"><b>Crew sync isn't set up</b>Add the Worker address to config.js.</div>`;
    const head = `<div class="page-head"><div><h1>Crew</h1><p>Mixes and tips shared by your friends.</p></div>
      <div class="chips">${S.crew ? `<button class="btn sm" data-c="refresh">${S.crewLoading ? '<span class="spinner"></span>' : '⟳'} Refresh</button><button class="btn sm" data-c="join">👤 ${esc(S.crew.name)}</button>` : ''}</div></div>`;
    if (!S.crew) return head + `<div class="crew-banner"><div><h3>Join your crew</h3><p>Enter your name and the crew code to see everyone's mixes and share your own.</p></div><button class="btn primary" data-c="join">Join crew</button></div>
      <div class="empty"><b>Nothing to show yet</b>Once you join, shared mixes and tips show up here.</div>`;
    const err = S.crewError ? `<div class="ver-note" style="border-color:#7a3438;color:#ffb0b0">${esc(S.crewError)}</div>` : '';
    const tabs = `<div class="filters"><div class="tabs"><button class="${S.crewTab === 'mixes' ? 'on' : ''}" data-ct="mixes">🧪 Mixes (${S.crewMixes.length})</button><button class="${S.crewTab === 'tips' ? 'on' : ''}" data-ct="tips">💬 Tips (${S.crewTips.length})</button></div></div>`;
    if (S.crewTab === 'tips') return head + err + tabs + renderTips();

    let list = S.crewMixes.filter(m => S.crewProduct === 'all' || m.p === S.crewProduct);
    const val = (m) => E.mix(m.p, m.i);
    const sorts = { new: (a, b) => b.t - a.t, top: (a, b) => (b.v - a.v) || (b.t - a.t), price: (a, b) => val(b).price - val(a).price, profit: (a, b) => val(b).profit - val(a).profit };
    list = list.slice().sort(sorts[S.crewSort] || sorts.new);
    const cards = list.map(m => {
      const voted = S.voted.has(m.id);
      const buttons = `<button class="btn sm vote ${voted ? 'on' : ''}" data-vote="${m.id}" title="Vote">👍 ${m.v || 0}</button>${S.mine.has(m.id) ? `<button class="btn sm danger" data-del="${m.id}" title="Delete">🗑</button>` : ''}<button class="btn sm" data-clink="${m.p}|${m.i.join(',')}" title="Copy link">🔗</button>`;
      return mixCard({ product: m.p, ings: m.i, name: m.n, note: m.note }, { sub: `<span>by <b style="color:var(--text)">${esc(m.a)}</b> · ${timeAgo(m.t)}</span>`, buttons });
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
        <div class="left"><button class="btn sm vote ${S.voted.has(t.id) ? 'on' : ''}" data-tvote="${t.id}">👍 ${t.v || 0}</button>${S.mine.has(t.id) ? `<button class="btn sm danger" data-tdel="${t.id}">🗑</button>` : ''}</div></div></div>`).join('')}</div>`
        : `<div class="empty"><b>No tips yet</b>Be the first.</div>`}`;
  }
  bind.crew = (v) => {
    bindCardButtons(v);
    v.addEventListener('click', async (e) => {
      const t = e.target.closest('button'); if (!t) return;
      const d = t.dataset;
      if (d.c === 'join') joinCrew();
      if (d.c === 'refresh') loadCrew();
      if (d.ct) { S.crewTab = d.ct; render(); }
      if (d.cp) { S.crewProduct = d.cp; render(); }
      if (d.clink) { const [p, i] = d.clink.split('|'); copy(shareLink(p, i.split(',')), 'Link copied'); }
      const vote = async (kind, id, listKey) => {
        t.disabled = true;
        try {
          const { item, voted } = await api(`${kind}/${id}/vote`, { method: 'POST' });
          voted ? S.voted.add(id) : S.voted.delete(id); store.set('voted', [...S.voted]);
          const arr = S[listKey]; const i = arr.findIndex(x => x.id === id); if (i >= 0) arr[i] = item;
          render();
        } catch (err) { t.disabled = false; toast(err.message, true); }
      };
      const del = async (kind, id, listKey) => {
        if (!confirm('Delete this for the whole crew?')) return;
        try {
          await api(`${kind}/${id}`, { method: 'DELETE' });
          S[listKey] = S[listKey].filter(x => x.id !== id); S.mine.delete(id); store.set('mine', [...S.mine]);
          render(); toast('Deleted');
        } catch (err) { toast(err.message, true); }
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
      ids.sort((a, b) => k.key === 'name' ? G.EFFECTS[a].name.localeCompare(G.EFFECTS[b].name) * k.dir : (G.EFFECTS[a].mult - G.EFFECTS[b].mult) * k.dir || G.EFFECTS[a].name.localeCompare(G.EFFECTS[b].name));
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
          <td class="src">${src}</td>
          <td>${e.bad ? '' : `<a class="btn sm" href="#/lab?find=${id}">🎯 Recipe</a>`}</td></tr>`;
      }).join('');
      const arrow = (key) => S.refSort.key === key ? (S.refSort.dir > 0 ? ' ▲' : ' ▼') : '';
      body = `<div class="tbl-wrap"><table class="tbl"><thead><tr><th class="sort" data-sort="name">Effect${arrow('name')}</th><th class="sort" data-sort="mult">Value${arrow('mult')}</th><th>On weed</th><th>How to get it</th><th></th></tr></thead><tbody>${rows}</tbody></table></div>`;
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
      return `<section class="g-section" id="g-${sec.id}"><h2><span>${sec.icon}</span>${hl(sec.title, q)}</h2>${table}${blocks}</section>`;
    }).join('');
    return `<div class="page-head"><div><h1>Guide</h1><p>Ranks, regions, dealers, suppliers, properties and how to make each product.</p></div>
      <input type="search" id="guideQ" placeholder="Search the guide…" value="${esc(S.guideQuery)}" style="max-width:280px"></div>
      <div class="guide">
        <nav class="toc">${GUIDE.map(s => `<a href="#/guide" data-goto="g-${s.id}">${s.icon} ${esc(s.title)}</a>`).join('')}</nav>
        <div>
          <div class="ver-note">Checked against game patches up to ${G.VERSION} (July 2026). Schedule I is in Early Access, so things can change. Found something wrong? Post it in <a href="#/crew">Crew → Tips</a> as a Guide correction.</div>
          ${sections || '<div class="empty"><b>No matches</b>Try another word.</div>'}
        </div>
      </div>`;
  }
  bind.guide = (v) => {
    v.addEventListener('click', (e) => {
      const a = e.target.closest('[data-goto]'); if (!a) return;
      e.preventDefault(); const el = document.getElementById(a.dataset.goto); if (el) el.scrollIntoView({ behavior: 'smooth' });
    });
    const q = $('#guideQ', v);
    q.oninput = () => { S.guideQuery = q.value; const pos = q.selectionStart; render(); const n = $('#guideQ'); n.focus(); n.setSelectionRange(pos, pos); };
  };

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
        S.rank = t.dataset.rank === 'all' ? null : +t.dataset.rank; store.set('rank', S.rank);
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
        <li>Tap a step in the recipe to remove it. <b>🔗 Link</b> copies a link that opens the same mix for anyone.</li>
        <li><b>Find a recipe</b>: pick the effects a customer likes and get the cheapest way to make them.</li>
        <li><b>Max profit</b>: finds the most valuable mix for the product you picked.</li>
        <li><b>⭐ My rank</b> (top right): dims what you haven't unlocked yet.</li>
        <li><b>Crew</b>: join with the crew code to share mixes and tips with friends.</li>
        <li>Add it to your phone's home screen: browser menu → <b>Add to Home screen</b>. It works offline too.</li>
      </ul>
      <h2 style="font-size:16px;margin-top:8px">What's new</h2>${news}
      <p class="muted" style="font-size:12.5px;margin-top:14px">App v${APP_VERSION} · Game data ${G.VERSION} · Fan-made, not affiliated with TVGS. Item art © TVGS.</p>
      <div class="actions"><button class="btn primary" data-close>Close</button></div>`);
    store.set('seenVersion', APP_VERSION);
    return seen;
  }
  function tickClock() {
    const d = new Date();
    $('#clock').textContent = d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  }

  /* ---------------- Boot ---------------- */
  $('#rankBtn').onclick = openRank;
  $('#helpBtn').onclick = () => openHelp(false);
  window.addEventListener('hashchange', onRoute);
  tickClock(); setInterval(tickClock, 15000);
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
