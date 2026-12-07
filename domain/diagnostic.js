import { containedSegment } from './shape.js';

export function inspect(needle, ring, fabric) {
  if (needle.length < fabric.minSpan) return 'short';
  if (needle.length > fabric.maxSpan) return 'long';
  if (!containedSegment(ring,needle.from,needle.to)) return 'exterior';
  return null;
}
