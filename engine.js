/* Hyland Cookbook — mixing engine.
   Matches the game's mixing order: each ingredient first converts effects already in
   the mix (checked against the mix as it was before this ingredient), then adds its own
   effect if there are fewer than 8 effects. */

window.ENGINE = (() => {
  const G = window.GAME;
  const MAX = 8;

  function applyIngredient(effects, ingId) {
    const ing = G.INGREDIENTS[ingId];
    const before = effects.slice();
    const out = effects.slice();
    const removed = new Set();
    const added = new Set();
    const changes = [];
    for (const [from, to] of ing.rules) {
      const idx = before.indexOf(from);
      if (idx === -1) continue;
      if (added.has(to)) continue;
      if (before.includes(to) && !removed.has(to)) continue;
      out[idx] = to;
      removed.add(from);
      added.add(to);
      changes.push([from, to]);
    }
    let addedBase = false;
    if (!out.includes(ing.effect) && out.length < MAX) { out.push(ing.effect); addedBase = true; }
    return { effects: out, changes, addedBase };
  }

  /* Addictiveness (0–1): product base + each effect's addictiveness, about +5% once mixed, capped at 100%.
     Effect values come from the game files; the +5% mixing bump matches in-game readings but isn't documented. */
  function addiction(productId, effects, mixed) {
    const p = G.PRODUCTS[productId];
    const base = p.type === 'weed' ? 0 : (G.BASE_ADDICTION[p.type] || 0);
    const sum = effects.reduce((t, e) => t + ((G.EFFECTS[e] || {}).add || 0), 0);
    return Math.min(1, base + sum + (mixed ? 0.05 : 0));
  }
  function value(productId, effects) {
    const p = G.PRODUCTS[productId];
    const m = effects.reduce((s, e) => s + G.EFFECTS[e].mult, 0);
    return { mult: m, price: Math.round(p.base * (1 + m)) };
  }

  function mix(productId, ingIds) {
    const p = G.PRODUCTS[productId];
    let effects = p.effect ? [p.effect] : [];
    const steps = [];
    let cost = 0;
    for (const id of ingIds) {
      const r = applyIngredient(effects, id);
      cost += G.INGREDIENTS[id].price;
      effects = r.effects;
      steps.push({ ing: id, effects: effects.slice(), changes: r.changes, addedBase: r.addedBase, ...value(productId, effects), cost });
    }
    const v = value(productId, effects);
    const rankNeeded = Math.max(G.rankIndex(p.rank), ...ingIds.map(i => G.rankIndex(G.INGREDIENTS[i].rank)), 0);
    return { product: productId, ingredients: ingIds.slice(), effects, steps, cost, ...v, profit: v.price - cost, rankNeeded };
  }

  const keyOf = (effects) => effects.slice().sort().join('|');

  /* Beam search for the most profitable recipe.
     opts: { maxSteps, allowed: [ingIds], width, avoidBad, priceFn(effects, marketPrice) → price to optimise for } */
  function bestProfit(productId, opts = {}) {
    const allowed = opts.allowed || Object.keys(G.INGREDIENTS);
    const maxSteps = opts.maxSteps || 8;
    const width = opts.width || 600;
    const p = G.PRODUCTS[productId];
    let frontier = [{ effects: p.effect ? [p.effect] : [], ings: [], cost: 0 }];
    let best = mix(productId, []);
    let bestVal = opts.priceFn ? opts.priceFn(best.effects, best.price) - best.cost : best.profit;
    const seen = new Map();
    for (let d = 0; d < maxSteps; d++) {
      const next = [];
      for (const s of frontier) {
        for (const id of allowed) {
          const r = applyIngredient(s.effects, id);
          const cost = s.cost + G.INGREDIENTS[id].price;
          const k = keyOf(r.effects);
          if (seen.has(k) && seen.get(k) <= cost) continue;
          seen.set(k, cost);
          const node = { effects: r.effects, ings: s.ings.concat(id), cost };
          const v = value(productId, r.effects);
          const price = opts.priceFn ? opts.priceFn(r.effects, v.price) : v.price;
          node.profit = price - cost;
          node.score = node.profit + price * 0.02 * r.effects.length;
          next.push(node);
          if (opts.avoidBad && r.effects.some(e => G.EFFECTS[e].bad)) continue;
          if (node.profit > bestVal || (node.profit === bestVal && node.ings.length < best.ingredients.length)) { best = mix(productId, node.ings); bestVal = node.profit; }
        }
      }
      next.sort((a, b) => b.score - a.score);
      frontier = next.slice(0, width);
      if (!frontier.length) break;
    }
    return best;
  }

  /* Breadth-first search for the cheapest recipe that contains every target effect.
     opts: { maxSteps, allowed, limit } — returns up to `limit` recipes sorted by cost. */
  function findTargets(productId, targets, opts = {}) {
    const allowed = opts.allowed || Object.keys(G.INGREDIENTS);
    const maxSteps = opts.maxSteps || 6;
    const limit = opts.limit || 5;
    const p = G.PRODUCTS[productId];
    const start = p.effect ? [p.effect] : [];
    const has = (eff) => targets.every(t => eff.includes(t));
    if (has(start)) return [mix(productId, [])];
    const results = [];
    const bestCost = new Map([[keyOf(start), 0]]);
    let frontier = [{ effects: start, ings: [], cost: 0 }];
    const budget = opts.budget || 400000;
    let work = 0;
    for (let d = 0; d < maxSteps && frontier.length; d++) {
      const next = [];
      for (const s of frontier) {
        for (const id of allowed) {
          if (++work > budget) break;
          const r = applyIngredient(s.effects, id);
          const cost = s.cost + G.INGREDIENTS[id].price;
          const k = keyOf(r.effects);
          if (bestCost.has(k) && bestCost.get(k) <= cost) continue;
          bestCost.set(k, cost);
          const node = { effects: r.effects, ings: s.ings.concat(id), cost };
          if (has(r.effects)) {
            if (!(opts.avoidBad && r.effects.some(e => G.EFFECTS[e].bad))) results.push(node);
            else next.push(node);
          } else next.push(node);
        }
      }
      if (results.length >= limit && d >= 1) break;
      // keep the frontier manageable: prefer states sharing more targets
      next.sort((a, b) => targets.filter(t => b.effects.includes(t)).length - targets.filter(t => a.effects.includes(t)).length || a.cost - b.cost);
      frontier = next.slice(0, opts.width || 6000);
    }
    return results
      .map(n => mix(productId, n.ings))
      .sort((a, b) => a.cost - b.cost || b.price - a.price)
      .filter((r, i, arr) => arr.findIndex(x => keyOf(x.effects) === keyOf(r.effects)) === i)
      .slice(0, limit);
  }

  /* Which ingredients and conversions produce an effect. */
  function sourcesOf(effectId) {
    const base = Object.entries(G.INGREDIENTS).filter(([, i]) => i.effect === effectId).map(([id]) => id);
    const conv = [];
    for (const [id, i] of Object.entries(G.INGREDIENTS)) for (const [f, t] of i.rules) if (t === effectId) conv.push({ ing: id, from: f });
    const prods = Object.entries(G.PRODUCTS).filter(([, p]) => p.effect === effectId).map(([id]) => id);
    return { base, conv, prods };
  }

  /* Share codes: product.ing1.ing2... using short indexes */
  const PKEYS = Object.keys(G.PRODUCTS);
  const IKEYS = Object.keys(G.INGREDIENTS);
  const ALPHA = '0123456789abcdefghijklmnopqrstuvwxyz';
  const encode = (productId, ings) => ALPHA[PKEYS.indexOf(productId)] + ings.map(i => ALPHA[IKEYS.indexOf(i)]).join('');
  const decode = (code) => {
    if (!code || code.length < 1) return null;
    const p = PKEYS[ALPHA.indexOf(code[0])];
    const ings = code.slice(1).split('').map(c => IKEYS[ALPHA.indexOf(c)]);
    if (!p || ings.some(i => !i) || ings.length > 30) return null;
    return { product: p, ingredients: ings };
  };

  return { mix, applyIngredient, value, addiction, bestProfit, findTargets, sourcesOf, encode, decode, MAX };
})();
