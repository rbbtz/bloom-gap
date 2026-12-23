/* Draws each plant from a few shapes. Habit and height are for telling plants apart on screen and are not to scale. */
(() => {
  const LOOK = {
    // habit, height, flower color, center color
    'red maple': ['tree', 1, '#c43d3d'],
    'northern spicebush': ['shrub', 0.66, '#dcc51a'],
    bloodroot: ['low', 0.2, '#ffffff', '#efb921'],
    'eastern redbud': ['tree', 0.86, '#cf559f'],
    'red columbine': ['bell', 0.4, '#d9482b', '#f3c93b'],
    'wild geranium': ['low', 0.3, '#b877cc', '#f1e3f5'],
    'golden Alexanders': ['umbel', 0.4, '#e6bd13'],
    'foxglove beardtongue': ['spike', 0.5, '#ffffff'],
    'butterfly milkweed': ['umbel', 0.36, '#ee7a1a'],
    'common milkweed': ['ball', 0.56, '#c97a9b'],
    'swamp milkweed': ['umbel', 0.6, '#d4548a'],
    'wild bergamot': ['shag', 0.56, '#a874c9'],
    'Clustered Mountainmint': ['umbel', 0.46, '#e9e9e2'],
    'purple coneflower': ['daisy', 0.54, '#cc5a97', '#a34a1c'],
    'black-eyed Susan': ['daisy', 0.44, '#f2b310', '#3d2417'],
    buttonbush: ['shrubball', 0.7, '#f4f1e4'],
    'Sweet Pepperbush': ['shrubspike', 0.68, '#f7f3ea'],
    'common boneset': ['umbel', 0.58, '#f1f1ea'],
    'cardinal flower': ['spike', 0.56, '#d31f35'],
    'great blue lobelia': ['spike', 0.52, '#4a62c9'],
    'New York ironweed': ['umbel', 0.74, '#8a35a8'],
    'bluestem goldenrod': ['plume', 0.44, '#e0b010'],
    'northern seaside goldenrod': ['plume', 0.56, '#e8b90c'],
    'common wrinkle-leaved goldenrod': ['plume', 0.66, '#d6a60a'],
    'New England aster': ['daisy', 0.62, '#7d46b8', '#efb51f'],
    'Common Blue Wood Aster': ['daisies', 0.44, '#8d9ddf', '#e6c34a'],
    'smooth blue aster': ['daisies', 0.5, '#5f7ad1', '#efc23a'],
    'common witch-hazel': ['shrub', 0.74, '#e3bd1c'],
  };
  const rnd = (i, k) => {
    const s = Math.sin(i * 91.7 + k * 47.3) * 43758.5453;
    return s - Math.floor(s);
  };
  const dot = (g, x, y, r, c) => {
    g.fillStyle = c;
    g.beginPath();
    g.arc(x, y, Math.max(0, r), 0, 7);
    g.fill();
  };
  function daisy(g, x, y, r, c, mid, n = 11, fat = 0.17) {
    g.fillStyle = c;
    for (let k = 0; k < n; k++) {
      g.save();
      g.translate(x, y);
      g.rotate((k / n) * 6.283);
      g.beginPath();
      g.ellipse(0, -r * 0.6, r * fat, r * 0.42, 0, 0, 7);
      g.fill();
      g.restore();
    }
    dot(g, x, y, r * 0.32, mid);
  }
  function head(g, habit, x, y, r, c, mid, k) {
    if (habit === 'low')
      return daisy(g, x, y, r, c, mid, c === '#ffffff' ? 8 : 5, c === '#ffffff' ? 0.2 : 0.34);
    if (habit === 'daisy') return daisy(g, x, y, r, c, mid || '#e8c13a');
    if (habit === 'daisies') {
      for (let i = 0; i < 6; i++)
        daisy(g, x + (rnd(k, i) - 0.5) * r * 2.6, y + (rnd(k, i + 9) - 0.4) * r * 2.2, r * 0.55, c, mid);
      return;
    }
    if (habit === 'umbel') {
      for (let i = 0; i < 15; i++)
        dot(
          g,
          x + (rnd(k, i) - 0.5) * r * 2.3,
          y + Math.abs(rnd(k, i) - 0.5) * r * 0.6 + (rnd(k, i + 20) - 0.5) * r * 0.5,
          r * 0.2,
          c,
        );
      return;
    }
    if (habit === 'ball') {
      for (let i = 0; i < 20; i++) {
        const a = i * 2.4,
          q = r * 0.85 * Math.sqrt(i / 20);
        dot(g, x + Math.cos(a) * q, y + Math.sin(a) * q, r * 0.2, c);
      }
      return;
    }
    if (habit === 'shag') {
      g.strokeStyle = c;
      g.lineWidth = r * 0.14;
      g.lineCap = 'round';
      for (let i = 0; i < 17; i++) {
        const a = Math.PI + (i / 16) * Math.PI,
          q = r * (0.75 + rnd(k, i) * 0.35);
        g.beginPath();
        g.moveTo(x, y);
        g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q);
        g.stroke();
      }
      return;
    }
    if (habit === 'spike') {
      for (let i = 0; i < 13; i++)
        dot(
          g,
          x + ((i % 2) - 0.5) * r * 0.5 * (1 - i / 17),
          y + r * 2.4 - i * r * 0.3,
          r * (0.25 - i * 0.01),
          c,
        );
      return;
    }
    if (habit === 'plume') {
      for (let i = 0; i < 24; i++) {
        const t = i / 24;
        dot(g, x + (rnd(k, i) - 0.35) * r * 2.2 * t, y - r * 0.6 + t * r * 2.2, r * 0.16, c);
      }
      return;
    }
    if (habit === 'bell') {
      g.fillStyle = c;
      g.beginPath();
      g.moveTo(x - r * 0.5, y - r * 0.5);
      g.lineTo(x - r * 0.35, y + r * 0.4);
      g.lineTo(x + r * 0.35, y + r * 0.4);
      g.lineTo(x + r * 0.5, y - r * 0.5);
      g.quadraticCurveTo(x, y - r * 0.1, x - r * 0.5, y - r * 0.5);
      g.fill();
      g.fillStyle = mid;
      g.fillRect(x - r * 0.32, y + r * 0.4, r * 0.64, r * 0.28);
    }
  }
  // grow runs 0 to 1 as leaves come in, bloom 0 to 1 at the peak, fade 0 to 1 after flowering.
  function plant(g, name, x, base, H, state) {
    const [habit, tall, c, mid] = LOOK[name] || ['daisy', 0.5, '#c77', '#dc4'],
      id = name.length * 7 + name.charCodeAt(1),
      woody = habit === 'tree' || habit.startsWith('shrub'),
      { grow, bloom, fade } = state;
    const h = H * tall * (woody ? 1 : 0.12 + 0.88 * grow),
      green = fade > 0.5 ? '#9a8f55' : ['#3f7a45', '#5a8d49', '#2f6a4c'][id % 3];
    g.lineCap = 'round';
    if (woody) {
      const n = habit === 'tree' ? 9 : 13;
      g.strokeStyle = '#6b5547';
      for (let i = 0; i < n; i++) {
        const a = (i / (n - 1) - 0.5) * (habit === 'tree' ? 1.5 : 1.7),
          y0 = habit === 'tree' ? base - h * 0.38 : base,
          L = (habit === 'tree' ? h * 0.6 : h) * (0.8 + rnd(id, i) * 0.22),
          x1 = x + Math.sin(a) * L * 0.62,
          y1 = y0 - Math.cos(a) * L;
        g.lineWidth = habit === 'tree' ? 3.5 : 2.6;
        g.beginPath();
        g.moveTo(x, y0);
        g.quadraticCurveTo(x + Math.sin(a) * L * 0.2, y0 - L * 0.5, x1, y1);
        g.stroke();
        for (let k = 0; k < 7; k++) {
          const t = 0.35 + k / 10,
            px = x + (x1 - x) * t + (rnd(id + i, k) - 0.5) * 24,
            py = y0 + (y1 - y0) * t + (rnd(id + i, k + 9) - 0.5) * 20;
          if (grow > 0.15) dot(g, px, py, 10 * Math.min(1, grow * 1.3), green);
        }
      }
      if (habit === 'tree') {
        g.lineWidth = 9;
        g.beginPath();
        g.moveTo(x, base);
        g.lineTo(x, base - h * 0.4);
        g.stroke();
      }
      if (bloom > 0)
        for (let i = 0; i < 46; i++) {
          const a = (rnd(id, i) - 0.5) * 1.7,
            L = h * (0.45 + rnd(id, i + 60) * 0.55),
            px = x + Math.sin(a) * L * 0.6,
            py = base - Math.cos(a) * L;
          if (rnd(id, i + 99) > bloom) continue;
          if (habit === 'shrubball') dot(g, px, py, 7.5, c);
          else if (habit === 'shrubspike') {
            g.strokeStyle = c;
            g.lineWidth = 7;
            g.beginPath();
            g.moveTo(px, py);
            g.lineTo(px + 2, py - 17);
            g.stroke();
          } else dot(g, px, py, 5, c);
        }
      return;
    }
    const stems = habit === 'low' ? 7 : 6;
    for (let i = 0; i < stems; i++) {
      const lean = (i / (stems - 1) - 0.5) * (habit === 'low' ? 66 : 58),
        hh = h * (0.78 + rnd(id, i) * 0.3),
        x1 = x + lean,
        y1 = base - hh;
      g.strokeStyle = green;
      g.lineWidth = 2.6;
      g.beginPath();
      g.moveTo(x + lean * 0.25, base);
      g.quadraticCurveTo(x + lean * 0.35, base - hh * 0.5, x1, y1);
      g.stroke();
      g.fillStyle = green;
      for (let k = 1; k < 5; k++) {
        const t = k / 6,
          lx = x + lean * (0.25 + t * 0.6),
          ly = base - hh * t;
        g.beginPath();
        g.ellipse(lx + (k % 2 ? 9 : -9), ly, 10 * Math.min(1, 0.3 + grow), 3.6, k % 2 ? -0.5 : 0.5, 0, 7);
        g.fill();
      }
      if (bloom > 0 && rnd(id, i + 40) < 0.25 + bloom)
        head(g, habit, x1, y1, 9 + 9 * Math.min(1, 0.5 + bloom), c, mid, id + i);
      else if (fade > 0) dot(g, x1, y1, 4.5, '#6d5637');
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
      if (habit === 'tree' || habit.startsWith('shrub')) {
        plant(g, name, w / 2, h + 26, h * (habit === 'tree' ? 1.1 : 1.45), { grow: 0.1, bloom: 1, fade: 0 });
        return;
      }
      g.strokeStyle = '#2f6a4c';
      g.lineWidth = 5;
      g.beginPath();
      g.moveTo(w / 2, h);
      g.lineTo(w / 2, h * 0.55);
      g.stroke();
      head(
        g,
        habit,
        w / 2,
        h * (habit === 'spike' ? 0.36 : habit === 'plume' ? 0.3 : habit === 'shag' ? 0.56 : 0.42),
        h * (habit === 'spike' ? 0.19 : habit === 'plume' ? 0.26 : 0.33),
        c,
        mid,
        5,
      );
    },
  };
})();
