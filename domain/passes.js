import { pairs } from './spacing.js';
import { satin } from './stitch.js';
import { underlay } from './underlay.js';
import { inspect } from './diagnostic.js';
import { planTravel } from './travel.js';

export function lay(panels,fabric) {
  let remaining = 800;
  let last;
  const front = [];
  const back = [];
  const operations = [];
  const issues = [];
  for (const panel of panels) {
    const samples = pairs(panel,fabric,remaining);
    remaining -= samples.length;
    for (const needle of [...underlay(panel,samples),...satin(panel,samples)]) {
      needle.id = front.length + 1;
      front.push(needle);
      const reason = inspect(needle,panel.ring,fabric);
      if (reason) issues.push({ panel:panel.id, id:needle.id, reason, length:needle.length });
      const connection = planTravel(last,needle,fabric);
      operations.push(...connection.operations,needle);
      back.push(...connection.back);
      last = needle;
    }
  }
  if (last) operations.push({ kind:'trim', at:last.to, panel:last.panel, ink:last.ink });
  return { front,back,operations,issues };
}
