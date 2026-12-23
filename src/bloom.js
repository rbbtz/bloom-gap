/* Turns weekly flowering counts into bloom windows, gaps and suggestions. No page code. */
(function (root) {
  const SEASON = { from: 14, to: 44 }; // about April 1 to November 4
  const MIN_RECORDS = 50;
  // Average each week with its neighbors, then call a plant in bloom while it is above a tenth of its busiest week.
  function window_(weeks) {
    const smooth = weeks.map((_, i) => { const near = weeks.slice(Math.max(0, i - 1), i + 2); return near.reduce((a, b) => a + b, 0) / near.length; });
    const peak = smooth.indexOf(Math.max(...smooth)), floor = smooth[peak] * 0.1;
    let a = peak, b = peak;
    while (a > 0 && smooth[a - 1] >= floor) a--;
    while (b < smooth.length - 1 && smooth[b + 1] >= floor) b++;
    return { from: a + 1, to: b + 1, peak: peak + 1 };
  }
  const usable = (plants) => plants.filter((p) => p.weeks.reduce((a, b) => a + b, 0) >= MIN_RECORDS).map((p) => ({ ...p, records: p.weeks.reduce((a, b) => a + b, 0), bloom: window_(p.weeks) }));
  const inBloom = (p, w) => w >= p.bloom.from && w <= p.bloom.to;
  const season = () => Array.from({ length: SEASON.to - SEASON.from + 1 }, (_, i) => SEASON.from + i);
  const coverage = (plants) => season().map((week) => ({ week, count: plants.filter((p) => inBloom(p, week)).length }));
  function gaps(plants) {
    const out = [];
    for (const { week, count } of coverage(plants)) { if (count) continue; const last = out[out.length - 1]; if (last && last.to === week - 1) last.to = week; else out.push({ from: week, to: week }); }
    return out;
  }
  // What to plant next: fill empty weeks first, then weeks that rely on a single plant.
  function suggest(chosen, all) {
    const cover = coverage(chosen), empty = cover.filter((c) => c.count === 0).map((c) => c.week), thin = cover.filter((c) => c.count === 1).map((c) => c.week);
    return all.filter((p) => !chosen.some((c) => c.id === p.id)).map((plant) => ({ plant, fills: empty.filter((w) => inBloom(plant, w)).length, backs: thin.filter((w) => inBloom(plant, w)).length }))
      .filter((s) => s.fills || s.backs).sort((a, b) => b.fills - a.fills || b.backs - a.backs || b.plant.records - a.plant.records);
  }
  // The fewest plants that cover the season: always take the one that reaches furthest from the first uncovered week.
  function fewest(all) {
    const picked = [];
    for (let week = SEASON.from; week <= SEASON.to;) {
      const best = all.filter((p) => inBloom(p, week)).sort((a, b) => b.bloom.to - a.bloom.to)[0];
      if (!best) return null;
      picked.push(best); week = best.bloom.to + 1;
    }
    return picked;
  }
  const api = { SEASON, bloomWindow: window_, usable, inBloom, coverage, gaps, suggest, fewest };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.Bloom = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
