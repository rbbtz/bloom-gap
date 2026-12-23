(() => {
  const B = window.Bloom,
    D = window.Draw,
    all = B.usable(window.BLOOMS.plants),
    $ = (id) => document.getElementById(id),
    KEY = 'bloom-gap-v2',
    FROM = 10,
    TO = 48;
  const START = [
      'Echinacea purpurea',
      'Rudbeckia hirta',
      'Asclepias tuberosa',
      'Asclepias syriaca',
      'Monarda fistulosa',
    ],
    byLatin = () => new Set(all.filter((p) => START.includes(p.latin)).map((p) => p.id));
  const el = (tag, text, cls) => {
    const n = document.createElement(tag);
    if (text !== undefined && text !== null) n.textContent = text;
    if (cls) n.className = cls;
    return n;
  };
  const name = (p) =>
    p.name.charAt(0).toUpperCase() +
    p.name
      .slice(1)
      .replace(/ Aster$/, ' aster')
      .replace(/ (Mountainmint|Pepperbush)/, (m) => m.toLowerCase())
      .replace('Blue Wood', 'blue wood');
  const date = (week, end, short) =>
    new Date(2026, 0, (week - 1) * 7 + (end ? 4 : -2)).toLocaleDateString('en-US', {
      month: short ? 'short' : 'long',
      day: 'numeric',
    });
  let chosen = byLatin(),
    want = 1,
    week = 17,
    timer = 0;
  const valid = (a) => new Set(a.map(Number).filter((id) => all.some((p) => p.id === id)));
  try {
    const h = location.hash.slice(1);
    if (h) {
      const [w, ids] = h.split('_');
      const s = valid((ids || '').split('.'));
      if (s.size) {
        chosen = s;
        want = Math.min(3, Math.max(1, Number(w) || 1));
      }
    } else {
      const s = JSON.parse(localStorage.getItem(KEY));
      if (s && Array.isArray(s.ids)) {
        chosen = valid(s.ids);
        want = s.want || 1;
      }
    }
  } catch (_e) {
    /* use the starting garden */
  }
  const mine = () => all.filter((p) => chosen.has(p.id)).sort((a, b) => a.bloom.from - b.bloom.from);
  const state = (p, w) => {
    const { from, to, peak } = p.bloom,
      on = w >= from && w <= to;
    const half = w <= peak ? (w - from + 1) / (peak - from + 1) : (to - w + 1) / (to - peak + 1);
    return {
      grow:
        Math.min(1, Math.max(0, (w - 11) / Math.max(4, Math.min(12, from - 9)))) *
        (w > 44 ? Math.max(0, (49 - w) / 5) : 1),
      bloom: on ? Math.max(0.3, half) : 0,
      fade: w > to ? Math.min(1, (w - to) / 5) : 0,
    };
  };
  const SKY = [
    [10, [216, 226, 232]],
    [16, [214, 235, 236]],
    [24, [196, 231, 241]],
    [32, [250, 236, 196]],
    [40, [250, 217, 178]],
    [48, [216, 214, 220]],
  ];
  function sky(w) {
    let k = 0;
    while (k < SKY.length - 2 && w > SKY[k + 1][0]) k++;
    const [a, A] = SKY[k],
      [b, C] = SKY[k + 1],
      t = Math.min(1, Math.max(0, (w - a) / (b - a)));
    return `rgb(${A.map((v, i) => Math.round(v + (C[i] - v) * t)).join(',')})`;
  }

  function bed(w) {
    const c = $('bed'),
      g = c.getContext('2d'),
      plants = mine(),
      base = 588;
    g.clearRect(0, 0, c.width, c.height);
    document.querySelector('.garden').style.setProperty('--sky', sky(w));
    // Tall plants go at the back. Each plant keeps its place as the weeks change.
    const order = [...plants].sort((a, b) => (D.LOOK[b.name]?.[1] || 0.5) - (D.LOOK[a.name]?.[1] || 0.5)),
      n = order.length || 1,
      spots = order.map((_, i) => i).sort((a, b) => ((a * 7) % n) - ((b * 7) % n) || a - b);
    const copies = Math.max(1, Math.min(3, Math.floor(13 / n))),
      slots = n * copies;
    g.fillStyle = '#4a3526';
    g.beginPath();
    g.moveTo(0, base - 6);
    for (let x = 0; x <= c.width; x += 40) g.lineTo(x, base - 8 - 4 * Math.sin(x * 0.02));
    g.lineTo(c.width, c.height);
    g.lineTo(0, c.height);
    g.fill();
    order.forEach((p, i) => {
      for (let k = 0; k < copies; k++)
        D.plant(g, p.name, ((spots[i] + k * n + 0.5) / slots) * (c.width - 120) + 60, base, 430, state(p, w));
    });
    const on = plants.filter((p) => B.inBloom(p, w));
    c.setAttribute(
      'aria-label',
      `The garden in the week of ${date(w)}. In flower: ${on.map(name).join(', ') || 'nothing'}.`,
    );
    $('now').textContent =
      `Week of ${date(w)}: ${on.length ? `${on.length > 4 ? `${on.length} plants in flower` : on.map(name).join(', ')}` : 'nothing in flower'}`;
    document
      .querySelectorAll('.row i')
      .forEach((n2) => n2.classList.toggle('here', Number(n2.dataset.w) === w));
  }
  function packet(p, note) {
    const b = el('button', null, 'packet'),
      c = el('canvas'),
      light = ['#ffffff', '#f4f1e4', '#f7f3ea', '#f1f1ea', '#e9e9e2'].includes(D.LOOK[p.name]?.[2]);
    b.type = 'button';
    c.width = 300;
    c.height = 200;
    b.style.setProperty('--bg', light ? '#8db5a1' : ['#f7e3a8', '#cfe3ea', '#f6d3c6', '#dfe8c8'][p.id % 4]);
    D.icon(c, p.name);
    b.append(
      c,
      el('b', name(p)),
      el('em', p.latin),
      el('small', note || `${date(p.bloom.from, 0, 1)} to ${date(p.bloom.to, 1, 1)}`),
    );
    if (p.status === 'introduced') b.append(el('small', 'Listed as introduced in New York'));
    b.setAttribute('aria-pressed', String(chosen.has(p.id)));
    b.onclick = () => {
      if (chosen.has(p.id)) chosen.delete(p.id);
      else chosen.add(p.id);
      done();
      const again = document.querySelector(`#list [data-id="${p.id}"]`);
      if (b.closest('#list') && again) again.focus();
    };
    b.dataset.id = p.id;
    return b;
  }
  function render() {
    const m = mine(),
      cover = B.coverage(m),
      holes = B.gaps(m),
      empty = cover.filter((c) => !c.count).length,
      short = cover.filter((c) => c.count < want).length,
      big = [...holes].sort((a, b) => b.to - b.from - (a.to - a.from))[0];
    $('want').value = want;
    $('headline').textContent = !m.length
      ? 'Pick a packet to start planting'
      : empty
        ? `${empty} ${empty === 1 ? 'week' : 'weeks'} with nothing in flower`
        : 'Something is in flower every week';
    $('sub').textContent = !m.length
      ? 'The seed rack is below.'
      : empty
        ? `The longest gap in this garden runs from ${date(big.from)} to ${date(big.to, true)}. Bees that are out then have to look elsewhere.`
        : `${m.length} plants carry this garden from April into November.`;
    $('strip').replaceChildren(
      ...Array.from({ length: TO - FROM + 1 }, (_, i) => {
        const w = FROM + i,
          c = cover.find((x) => x.week === w);
        return el('i', null, !c ? 'off' : !c.count ? 'zero' : c.count < want ? 'thin' : '');
      }),
    );
    const [worst] = m.length > 1 ? B.losses(m) : [];
    $('weak').textContent = !m.length
      ? ''
      : worst?.weeks
        ? `This garden leans on ${name(worst.plant)}. If it dies, ${worst.weeks} more ${worst.weeks === 1 ? 'week goes' : 'weeks go'} empty.`
        : m.length > 1
          ? 'You could lose any one plant without opening a new gap.'
          : 'One plant is carrying the whole garden.';
    $('nexttitle').textContent = short
      ? want === 1
        ? 'What to plant for the gap'
        : `${short} ${short === 1 ? 'week falls' : 'weeks fall'} short of ${want} in flower`
      : 'Good backups for the thin weeks';
    $('suggest').replaceChildren(
      ...B.suggest(m, all, want)
        .slice(0, 4)
        .map(({ plant, helps, backs }) =>
          packet(
            plant,
            helps
              ? `Helps ${helps} short ${helps === 1 ? 'week' : 'weeks'}`
              : `Backs up ${backs} ${backs === 1 ? 'week' : 'weeks'}`,
          ),
        ),
    );
    $('rows').replaceChildren(
      ...m.map((p) => {
        const row = el('div', null, 'row'),
          top = Math.max(...p.weeks);
        row.append(el('b', name(p)));
        for (let w = FROM; w <= TO; w++) {
          const c = el('i');
          c.dataset.w = w;
          if (B.inBloom(p, w)) {
            c.className = 'on';
            c.style.setProperty(
              '--c',
              {
                '#ffffff': '#a9b8a4',
                '#f4f1e4': '#a9b8a4',
                '#f7f3ea': '#a9b8a4',
                '#f1f1ea': '#a9b8a4',
                '#e9e9e2': '#a9b8a4',
              }[D.LOOK[p.name]?.[2]] ||
                D.LOOK[p.name]?.[2] ||
                '#6f9a78',
            );
            c.style.setProperty('--o', 0.4 + 0.6 * (p.weeks[w - 1] / top));
            c.title = `${name(p)}, week of ${date(w)}: ${p.weeks[w - 1]} sightings`;
          }
          row.append(c);
        }
        return row;
      }),
    );
    rack();
    bed(week);
  }
  function rack() {
    const m = $('season').value;
    $('list').replaceChildren(
      ...[...all]
        .sort((a, b) => a.bloom.from - b.bloom.from)
        .filter((p) => {
          if (m === '') return true;
          const a = Math.ceil((new Date(2026, Number(m), 1) - new Date(2025, 11, 29)) / 6048e5) + 1;
          return p.bloom.from <= a + 3 && p.bloom.to >= a;
        })
        .map((p) => packet(p)),
    );
  }
  function done() {
    try {
      localStorage.setItem(KEY, JSON.stringify({ ids: [...chosen], want }));
    } catch (_e) {
      /* kept until the page closes */
    }
    render();
  }
  const stop = () => {
    clearInterval(timer);
    timer = 0;
    $('play').textContent = 'Play the year';
  };
  const play = (until) => {
    $('play').textContent = 'Pause';
    timer = setInterval(() => {
      week++;
      $('week').value = week;
      bed(week);
      if (week >= until) stop();
    }, 260);
  };
  $('play').onclick = () => {
    if (timer) {
      stop();
      return;
    }
    if (week >= TO) week = FROM;
    play(TO);
  };
  $('week').value = week;
  $('week').oninput = (e) => {
    stop();
    week = Number(e.target.value);
    bed(week);
  };
  $('want').onchange = (e) => {
    want = Number(e.target.value);
    done();
  };
  $('season').onchange = rack;
  for (let m = 2; m <= 10; m++) {
    const o = el('option', new Date(2026, m, 1).toLocaleDateString('en-US', { month: 'long' }));
    o.value = m;
    $('season').append(o);
    const s = el('span', new Date(2026, m, 1).toLocaleDateString('en-US', { month: 'short' }));
    s.style.gridColumn = `${Math.max(1, Math.floor((new Date(2026, m, 1) - new Date(2025, 11, 29)) / 6048e5) + 1 - FROM + 1)} / span 3`;
    s.style.gridRow = 1;
    $('months').append(s);
  }
  $('fewest').onclick = () => {
    const f = B.fewest(all, want);
    if (f) {
      chosen = new Set(f.map((p) => p.id));
      done();
      scrollTo({ top: 0, behavior: 'smooth' });
    }
  };
  $('reset').onclick = () => {
    chosen = byLatin();
    want = 1;
    history.replaceState(null, '', location.pathname);
    done();
  };
  $('print').onclick = () => window.print();
  $('share').onclick = async () => {
    const u = `${location.href.split('#')[0]}#${want}_${[...chosen].join('.')}`;
    try {
      await navigator.clipboard.writeText(u);
      $('done').textContent = 'Link copied';
    } catch (_e) {
      history.replaceState(null, '', u);
      $('done').textContent = 'The link is in the address bar';
    }
    setTimeout(() => {
      $('done').textContent = '';
    }, 3500);
  };
  $('foot').textContent =
    `${all.reduce((n, p) => n + p.records, 0).toLocaleString('en-US')} flowering records from iNaturalist, within 100 km of Prospect Park, collected ${window.BLOOMS.fetched}. Volunteers take more photos on nice weekends and of showy flowers, so treat the edges of each band as approximate. Bloom time shifts with the year, the site and the sun.`;
  render();
  // Open in the empty weeks, then move into summer once, so the gap is seen before it is read about.
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
    setTimeout(() => {
      if (!timer && week === 17) play(28);
    }, 1400);
})();
