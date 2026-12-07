import { stitch } from './stitch.js';

export function planTravel(last,next,fabric) {
  if (!last) return { operations:[{ kind:'start', at:next.from, panel:next.panel, ink:next.ink }], back:[] };
  const connector = stitch({id:next.panel,ink:next.ink},'travel',last.to,next.from);
  if (last.ink !== next.ink || connector.length > fabric.travel) {
    return { operations:[{ kind:'trim', at:last.to, panel:last.panel, ink:last.ink },
      { kind:'start', at:next.from, panel:next.panel, ink:next.ink }], back:[] };
  }
  return { operations:connector.length > 1e-8 ? [connector] : [], back:connector.length > 1e-8 ? [connector] : [] };
}
