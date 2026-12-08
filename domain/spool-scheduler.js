export function schedule(segments, initial, stop) {
  const spools = initial.map(spool => ({ ...spool }));
  const cuts = [];
  let blocked = null;
  for (const segment of segments) {
    if (cuts.length === stop) {
      blocked = { reason: 'operator-pause', segment: segment.id };
      break;
    }
    const matching = spools.filter(spool => spool.ink === segment.ink);
    const current = matching.find(spool => spool.id === cuts.at(-1)?.spool && spool.mm >= segment.need);
    const choice = current ?? matching.filter(spool => spool.mm >= segment.need)
      .sort((a,b) => a.mm - b.mm || (a.id < b.id ? -1 : 1))[0];
    if (!choice) {
      const longest = Math.max(0, ...matching.map(spool => spool.mm));
      blocked = { reason: 'spool-shortage', segment: segment.id, ink: segment.ink, minimum: segment.need,
        longestAvailable: longest, shortage: segment.need - longest };
      break;
    }
    choice.mm -= segment.need;
    cuts.push({ ...segment, spool: choice.id, remaining: choice.mm });
  }
  return { cuts, blocked, remaining: spools };
}
