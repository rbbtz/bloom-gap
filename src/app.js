(function () {
  const B = window.Bloom, all = B.usable(window.BLOOMS.plants), $ = (id) => document.getElementById(id), KEY = 'bloom-gap-v1';
  const START = ['Echinacea purpurea', 'Rudbeckia hirta', 'Asclepias tuberosa', 'Asclepias syriaca', 'Monarda fistulosa'];
  const COLORS = { 'red maple': '#c43d3d', 'northern spicebush': '#c9b400', 'eastern redbud': '#c94f9b', 'red columbine': '#d9482b', 'wild geranium': '#b06ac4', 'golden Alexanders': '#dcae00', 'butterfly milkweed': '#ee7a1a', 'common milkweed': '#c97a9b', 'swamp milkweed': '#d4548a', 'wild bergamot': '#a874c9', 'purple coneflower': '#c4508f', 'black-eyed Susan': '#eba800', 'cardinal flower': '#d31f35', 'great blue lobelia': '#4a62c9', 'New York ironweed': '#8a35a8', 'bluestem goldenrod': '#d9a800', 'northern seaside goldenrod': '#e0b000', 'common wrinkle-leaved goldenrod': '#cf9f00', 'New England aster': '#7d46b8', 'Common Blue Wood Aster': '#7d8fd6', 'smooth blue aster': '#5f7ad1', 'common witch-hazel': '#cda200' };
  const el = (tag, text, cls) => { const n = document.createElement(tag); if (text !== undefined) n.textContent = text; if (cls) n.className = cls; return n; };
  const name = (p) => p.name.charAt(0).toUpperCase() + p.name.slice(1).replace(/ Aster$/, ' aster').replace(/ (Mountainmint|Pepperbush)/, (m) => m.toLowerCase());
  const date = (week, end) => new Date(2026, 0, (week - 1) * 7 + (end ? 4 : -2)).toLocaleDateString('en-US', { month: 'long', day: 'numeric' });
  let chosen = new Set(all.filter((p) => START.includes(p.latin)).map((p) => p.id));
  try { const s = JSON.parse(localStorage.getItem(KEY)); if (Array.isArray(s)) chosen = new Set(s.filter((id) => all.some((p) => p.id === id))); } catch (e) { /* use the starting set */ }
  const plants = () => all.filter((p) => chosen.has(p.id)).sort((a, b) => a.bloom.from - b.bloom.from);

  function render() {
    const mine = plants(), cover = B.coverage(mine), holes = B.gaps(mine), empty = cover.filter((c) => !c.count).length;
    const big = [...holes].sort((a, b) => (b.to - b.from) - (a.to - a.from))[0];
    $('headline').textContent = !mine.length ? 'Pick some plants to start' : empty ? `${empty} ${empty === 1 ? 'week' : 'weeks'} with nothing in flower` : 'Something is in flower every week';
    $('sub').textContent = !mine.length ? 'Check the plants in your garden below.' : empty ? `With these ${mine.length} ${mine.length === 1 ? 'plant' : 'plants'}, the longest gap runs from ${date(big.from)} to ${date(big.to, true)}. Bees that are out then have to look elsewhere.` : `These ${mine.length} plants cover April through October. Weeks that show a 1 depend on a single plant.`;
    const months = $('months'); months.replaceChildren(el('span'));
    for (let m = 3; m <= 9; m++) { const s = el('span', new Date(2026, m, 1).toLocaleDateString('en-US', { month: 'short' })); const w = Math.max(14, Math.floor((new Date(2026, m, 1) - new Date(2025, 11, 29)) / 6048e5) + 1); s.style.gridColumn = `${w - 14 + 2} / span 3`; s.style.gridRow = 1; months.append(s); }
    $('rows').replaceChildren(...mine.map((p) => {
      const row = el('div', undefined, 'row'); row.append(el('b', name(p))); const top = Math.max(...p.weeks);
      cover.forEach(({ week }) => { const c = el('i'); if (B.inBloom(p, week)) { c.classList.add('on'); if (week === Math.max(14, p.bloom.from)) c.classList.add('first'); if (week === Math.min(44, p.bloom.to)) c.classList.add('last'); c.style.setProperty('--c', COLORS[p.name] || '#6f9a78'); c.style.setProperty('--o', 0.35 + 0.65 * (p.weeks[week - 1] / top)); c.title = `${name(p)}, week of ${date(week)}: ${p.weeks[week - 1]} records`; } row.append(c); });
      return row; }));
    $('cover').replaceChildren(el('b', 'Plants in bloom'), ...cover.map((c) => { const i = el('i', c.count, c.count ? '' : 'zero'); i.title = `Week of ${date(c.week)}`; return i; }));
    const next = B.suggest(mine, all).slice(0, 4);
    $('nexttitle').textContent = empty ? 'What would fill the gap' : 'What would back up the thin weeks';
    $('suggest').replaceChildren(...next.map(({ plant, fills, backs }) => { const li = el('li'), d = el('div', name(plant)); d.append(el('small', `${fills ? `Fills ${fills} empty ${fills === 1 ? 'week' : 'weeks'}` : `Backs up ${backs} ${backs === 1 ? 'week' : 'weeks'}`}, ${date(plant.bloom.from)} to ${date(plant.bloom.to, true)}`)); const b = el('button', 'Add'); b.type = 'button'; b.setAttribute('aria-label', `Add ${name(plant)}`); b.onclick = () => { chosen.add(plant.id); done(); }; li.append(d, b); return li; }));
    $('list').querySelectorAll('input').forEach((i) => { i.checked = chosen.has(Number(i.value)); });
  }
  function done() { try { localStorage.setItem(KEY, JSON.stringify([...chosen])); } catch (e) { /* kept until the page closes */ } render(); }
  $('list').append(...[...all].sort((a, b) => a.bloom.from - b.bloom.from).map((p) => { const l = el('label'), i = el('input'); i.type = 'checkbox'; i.value = p.id; i.onchange = () => { if (i.checked) chosen.add(p.id); else chosen.delete(p.id); done(); }; l.append(i, name(p)); const s = el('small'); s.append(el('em', p.latin), p.status === 'introduced' ? ', listed as introduced in New York' : ''); l.append(s); return l; }));
  $('fewest').onclick = () => { chosen = new Set(B.fewest(all).map((p) => p.id)); done(); scrollTo({ top: 0 }); };
  $('reset').onclick = () => { chosen = new Set(all.filter((p) => START.includes(p.latin)).map((p) => p.id)); done(); };
  $('foot').textContent = `${all.reduce((n, p) => n + p.records, 0).toLocaleString('en-US')} flowering records from iNaturalist, within 100 km of Prospect Park, collected ${window.BLOOMS.fetched}. Volunteers take more photos on nice weekends and of showy flowers, so treat the edges of each band as approximate. Bloom time shifts with the year, the site and the sun.`;
  render();
})();
