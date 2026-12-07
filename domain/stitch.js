import { distance } from './vector.js';

export function stitch(panel, kind, from, to) {
  return { panel:panel.id, ink:panel.ink, kind, from, to, length:distance(from,to) };
}

export function satin(panel, samples) {
  return samples.map((pair,index) => index % 2 ?
    stitch(panel,'satin',pair.right,pair.left) : stitch(panel,'satin',pair.left,pair.right));
}
