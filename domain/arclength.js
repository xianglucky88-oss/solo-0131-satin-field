import { distance, mix } from './vector.js';

export function arc(points) {
  const lengths = [0];
  for (let i = 1; i < points.length; i++) lengths.push(lengths.at(-1) + distance(points[i - 1],points[i]));
  return { points, lengths, length:lengths.at(-1) };
}

export function along(curve,t) {
  const position = t * curve.length;
  const end = Math.max(1, curve.lengths.findIndex(value => value >= position));
  const start = end - 1;
  return mix(curve.points[start],curve.points[end],(position - curve.lengths[start]) / (curve.lengths[end] - curve.lengths[start]));
}
