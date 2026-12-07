import { along, arc } from './arclength.js';
import { requireValue } from './validate.js';

export function pairs(panel, fabric, remaining) {
  const left = arc(panel.left);
  const right = arc(panel.right);
  const count = Math.max(1, Math.ceil(Math.max(left.length,right.length) * panel.density / fabric.spacing));
  requireValue(count + 1 <= remaining,'整稿的下针数量超出上限');
  return Array.from({ length:count + 1 },(_,i) => ({ t:i / count, left:along(left,i / count), right:along(right,i / count) }));
}
