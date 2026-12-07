import { mix } from './vector.js';
import { stitch } from './stitch.js';

export function underlay(panel, samples) {
  if (!panel.underlay) return [];
  const center = samples.map(({left,right}) => mix(left,right,.5));
  return center.slice(1).map((point,index) => stitch(panel,'underlay',center[index],point));
}
