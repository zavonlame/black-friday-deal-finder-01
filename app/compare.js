// Same product, another store: groups deals by their exact title so
// the detail page can show a shopper the cheaper place to buy it.

export function compareGroups(deals) {
  const byTitle = new Map();
  for (const d of deals) {
    if (!byTitle.has(d.title)) byTitle.set(d.title, []);
    byTitle.get(d.title).push(d);
  }
  const groups = new Map();
  for (const [title, rows] of byTitle) {
    if (rows.length < 2) continue;
    const sorted = [...rows].sort((a, b) => a.price - b.price);
    groups.set(title, sorted);
  }
  return groups;
}
