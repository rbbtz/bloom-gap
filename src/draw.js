/* Draws every plant from circles, half circles, quarter circles and triangles. Habit and height are for telling plants apart on screen and are not to scale. */
(() => {
  const LOOK = {
    // habit, height, flower color, center color
    'red maple': ['tree', 1, '#e3202b'],
    'northern spicebush': ['shrub', 0.66, '#ffd400'],
    bloodroot: ['low', 0.2, '#ffffff', '#ffb400'],
    'eastern redbud': ['tree', 0.86, '#f0509b'],
    'red columbine': ['bell', 0.4, '#e3202b', '#ffd400'],
    'wild geranium': ['low', 0.3, '#a45ee0', '#ffffff'],
    'golden Alexanders': ['umbel', 0.4, '#ffd400'],
    'foxglove beardtongue': ['spike', 0.5, '#ffffff'],
    'butterfly milkweed': ['umbel', 0.36, '#ff6a13'],
    'common milkweed': ['ball', 0.56, '#ef7fae'],
    'swamp milkweed': ['umbel', 0.6, '#f0509b'],
    'wild bergamot': ['shag', 0.56, '#a45ee0'],
    'Clustered Mountainmint': ['umbel', 0.46, '#ffffff'],
    'purple coneflower': ['daisy', 0.54, '#f0509b', '#ff6a13'],
    'black-eyed Susan': ['daisy', 0.44, '#ffb400', '#111111'],
    buttonbush: ['shrubball', 0.7, '#ffffff'],
    'Sweet Pepperbush': ['shrubspike', 0.68, '#ffffff'],
    'common boneset': ['umbel', 0.58, '#ffffff'],
    'cardinal flower': ['spike', 0.56, '#e3202b'],
    'great blue lobelia': ['spike', 0.52, '#1f4fe0'],
    'New York ironweed': ['umbel', 0.74, '#7a2bd0'],
    'bluestem goldenrod': ['plume', 0.44, '#ffc400'],
    'northern seaside goldenrod': ['plume', 0.56, '#ffc400'],
    'common wrinkle-leaved goldenrod': ['plume', 0.66, '#ffc400'],
    'New England aster': ['daisy', 0.62, '#7a2bd0', '#ffb400'],
    'Common Blue Wood Aster': ['daisies', 0.44, '#6f8cff', '#ffd400'],
    'smooth blue aster': ['daisies', 0.5, '#1f4fe0', '#ffd400'],
    'common witch-hazel': ['shrub', 0.74, '#ffd400'],
  };
  const LEAF = ['#0a7a45', '#13984f', '#075c3b'],
    DRY = '#c2a15a',
    INK = '#111111',
    TAU = Math.PI * 2;

  const dot = (g, x, y, r, c) => {
    g.fillStyle = c;
    g.beginPath();
    g.arc(x, y, Math.max(0, r), 0, TAU);
    g.fill();
  };
  // A half or quarter disc. "from" is where it starts, in quarter turns from three o'clock.
  const slice = (g, x, y, r, from, c, turns = 2) => {
    g.fillStyle = c;
    g.beginPath();
    g.moveTo(x, y);
    g.arc(x, y, Math.max(0, r), (from * Math.PI) / 2, ((from + turns) * Math.PI) / 2);
    g.fill();
  };
  const tri = (g, x, y, w, h, c) => {
    g.fillStyle = c;
    g.beginPath();
    g.moveTo(x - w / 2, y);
    g.lineTo(x + w / 2, y);
    g.lineTo(x, y - h);
    g.fill();
  };

  function daisy(g, x, y, r, c, mid) {
    g.fillStyle = c;
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * TAU;
      g.beginPath();
      g.moveTo(x, y);
      g.arc(x, y, r, a, a + TAU / 13);
      g.fill();
    }
    dot(g, x, y, r * 0.62, c);
    dot(g, x, y, r * 0.36, mid);
  }
  function head(g, habit, x, y, r, c, mid) {
    if (habit === 'low') {
      for (const [a, b] of [
        [-1, -1],
        [1, -1],
        [1, 1],
        [-1, 1],
      ])
        dot(g, x + a * r * 0.45, y + b * r * 0.45, r * 0.52, c);
      return dot(g, x, y, r * 0.34, mid);
    }
    if (habit === 'daisy') return daisy(g, x, y, r, c, mid);
    if (habit === 'daisies') {
      for (const [a, b] of [
        [0, -0.75],
        [-0.8, 0.35],
        [0.8, 0.35],
      ])
        daisy(g, x + a * r, y + b * r, r * 0.62, c, mid);
      return;
    }
    if (habit === 'umbel') {
      slice(g, x, y + r * 0.45, r * 1.15, 2, c);
      for (const k of [-0.6, 0, 0.6]) dot(g, x + k * r, y + r * (k ? 0.12 : -0.15), r * 0.13, INK);
      return;
    }
    if (habit === 'ball') {
      dot(g, x, y, r, c);
      dot(g, x, y, r * 0.62, '#ffffff');
      return dot(g, x, y, r * 0.34, c);
    }
    if (habit === 'shag') {
      g.fillStyle = c;
      for (let k = 0; k < 7; k++) {
        const a = Math.PI + (k / 7) * Math.PI;
        g.beginPath();
        g.moveTo(x, y + r * 0.4);
        g.lineTo(x + Math.cos(a) * r * 1.25, y + r * 0.4 + Math.sin(a) * r * 1.25);
        g.lineTo(x + Math.cos(a + 0.3) * r * 1.25, y + r * 0.4 + Math.sin(a + 0.3) * r * 1.25);
        g.fill();
      }
      return slice(g, x, y + r * 0.4, r * 0.45, 2, INK);
    }
    if (habit === 'spike') {
      for (let k = 0; k < 6; k++)
        slice(g, x, y + r * 2 - k * r * 0.62, r * (0.62 - k * 0.06), k % 2 ? 3 : 1, c);
      return;
    }
    if (habit === 'plume') {
      for (let k = 0; k < 4; k++) tri(g, x, y + r * 1.7 - k * r * 0.72, r * (1.5 - k * 0.3), r * 0.95, c);
      return;
    }
    if (habit === 'bell') {
      slice(g, x, y, r * 0.8, 2, c);
      for (const k of [-0.53, 0, 0.53]) tri(g, x + k * r, y, r * 0.53, -r * 0.6, mid);
    }
  }
  // Trees and shrubs are stacks of leaf tiles. A tile turns to flower color as bloom rises.
  function woody(g, habit, x, base, h, c, id, { grow, bloom, fade }) {
    const tree = habit === 'tree',
      rows = tree ? [2, 3, 3, 2] : [3, 3, 2],
      s = tree ? h * 0.155 : Math.min(h * 0.24, 46),
      foot = tree ? h * 0.36 : h * 0.12;
    g.fillStyle = INK;
    g.fillRect(x - (tree ? 6 : 4), base - foot - s, tree ? 12 : 8, foot + s);
    let n = 0;
    rows.forEach((count, row) => {
      for (let k = 0; k < count; k++, n++) {
        const cx = x + (k - (count - 1) / 2) * s,
          cy = base - foot - row * s - s / 2,
          turn = (n * 3 + id + row) % 4,
          corner = [
            [-1, -1],
            [1, -1],
            [1, 1],
            [-1, 1],
          ][turn];
        if (grow > 0.12)
          slice(
            g,
            cx + (corner[0] * s) / 2,
            cy + (corner[1] * s) / 2,
            s * Math.min(1, grow * 1.4),
            turn,
            fade > 0.5 ? DRY : LEAF[(n + id) % 3],
            1,
          );
        else {
          g.fillStyle = INK;
          g.fillRect(cx - s / 2, cy - 1.5, s, 3);
        }
        if (bloom > 0 && ((n * 7) % 10) / 10 < 0.35 + bloom * 0.65) {
          const r = s * (0.2 + 0.18 * bloom);
          if (habit === 'shrubball') {
            dot(g, cx, cy, r, c);
            dot(g, cx, cy, r * 0.4, INK);
          } else if (habit === 'shrubspike') {
            tri(g, cx, cy + r, r * 1.5, r * 2.3, c);
          } else if (tree) dot(g, cx, cy, r, c);
          else slice(g, cx, cy, r * 1.15, turn, c);
        }
      }
    });
  }
  // grow runs 0 to 1 as leaves come in, bloom 0 to 1 at the peak, fade 0 to 1 after flowering.
  function plant(g, name, x, base, H, state) {
    const [habit, tall, c, mid] = LOOK[name] || ['daisy', 0.5, '#f0509b', '#ffd400'],
      id = name.length * 7 + name.charCodeAt(1),
      { grow, bloom, fade } = state;
    if (habit === 'tree' || habit.startsWith('shrub'))
      return woody(g, habit, x, base, H * tall, c, id, state);
    const h = H * tall * (0.12 + 0.88 * grow),
      green = fade > 0.5 ? DRY : LEAF[id % 3],
      stems = [
        [-30, 0.8],
        [30, 0.68],
        [0, 1],
      ];
    for (const [dx, k] of stems) {
      const top = base - h * k,
        r = 11 + 10 * Math.min(1, 0.4 + bloom);
      g.fillStyle = green;
      g.fillRect(x + dx - 2.5, top, 5, h * k);
      for (let q = 0; q < Math.max(1, Math.floor((h * k) / 52)); q++) {
        const y = base - 12 - q * 44;
        if (y - 20 < top) break;
        slice(g, x + dx, y, 21 * Math.min(1, 0.35 + grow), q % 2 ? 2 : 3, green, 1);
      }
      if (bloom > 0) head(g, habit, x + dx, top - (habit === 'spike' ? r : 0), r, c, mid || INK);
      else if (fade > 0) slice(g, x + dx, top + 4, 9, 2, INK);
    }
  }
  window.Draw = {
    LOOK,
    plant,
    icon(canvas, name) {
      const g = canvas.getContext('2d'),
        [habit, , c, mid] = LOOK[name] || [];
      if (!habit) return;
      const w = canvas.width,
        h = canvas.height;
      if (habit === 'tree' || habit.startsWith('shrub'))
        return woody(g, habit, w / 2, h, h * (habit === 'tree' ? 0.98 : 1.02), c, name.length, {
          grow: 1,
          bloom: 1,
          fade: 0,
        });
      g.fillStyle = LEAF[0];
      g.fillRect(w / 2 - 5, h * 0.5, 10, h * 0.5);
      slice(g, w / 2, h, 42, 3, LEAF[0], 1);
      slice(g, w / 2, h, 42, 2, LEAF[1], 1);
      head(
        g,
        habit,
        w / 2,
        h *
          (habit === 'spike'
            ? 0.34
            : habit === 'plume'
              ? 0.44
              : habit === 'umbel' || habit === 'shag'
                ? 0.5
                : 0.42),
        h * (habit === 'spike' ? 0.22 : habit === 'plume' ? 0.21 : 0.33),
        c,
        mid || INK,
      );
    },
  };
})();
