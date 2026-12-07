import { cross, distance } from './vector.js';

const epsilon = 1e-8;
export function onEdge(a,b,c) {
  return Math.abs(cross(a,b,c)) < epsilon && c[0] >= Math.min(a[0],b[0]) - epsilon &&
    c[0] <= Math.max(a[0],b[0]) + epsilon && c[1] >= Math.min(a[1],b[1]) - epsilon && c[1] <= Math.max(a[1],b[1]) + epsilon;
}

export function segmentTouches(a,b,c,d) {
  if (onEdge(a,b,c) || onEdge(a,b,d) || onEdge(c,d,a) || onEdge(c,d,b)) return true;
  return cross(a,b,c) * cross(a,b,d) < 0 && cross(c,d,a) * cross(c,d,b) < 0;
}

export function simpleRing(points) {
  for (let i = 0; i < points.length; i++) {
    const a = points[i];
    const b = points[(i + 1) % points.length];
    if (distance(a,b) < epsilon) return false;
    for (let j = i + 2; j < points.length; j++) {
      if (i === 0 && j === points.length - 1) continue;
      if (segmentTouches(a,b,points[j],points[(j + 1) % points.length])) return false;
    }
  }
  return true;
}

export function contains(ring, point) {
  let inside = false;
  for (let index = 0; index < ring.length; index++) {
    const a = ring[index];
    const b = ring[(index + 1) % ring.length];
    if (onEdge(a,b,point)) return true;
    if ((a[1] > point[1]) !== (b[1] > point[1]) &&
      point[0] < (b[0] - a[0]) * (point[1] - a[1]) / (b[1] - a[1]) + a[0]) inside = !inside;
  }
  return inside;
}

export function containedSegment(ring,a,b) {
  const cut = [0,1];
  const [dx,dy] = [b[0] - a[0],b[1] - a[1]];
  if (!contains(ring,a) || !contains(ring,b)) return false;
  for (let i = 0; i < ring.length; i++) {
    const c = ring[i];
    const d = ring[(i + 1) % ring.length];
    const [ex,ey] = [d[0] - c[0],d[1] - c[1]];
    const determinant = dx * ey - dy * ex;
    if (Math.abs(determinant) < epsilon) {
      const squared = dx * dx + dy * dy;
      if (squared > epsilon) for (const p of [c,d]) {
        if (onEdge(a,b,p)) cut.push(((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / squared);
      }
      continue;
    }
    const [rx,ry] = [c[0] - a[0],c[1] - a[1]];
    const t = (rx * ey - ry * ex) / determinant;
    const u = (rx * dy - ry * dx) / determinant;
    if (t > 0 && t < 1 && u >= -epsilon && u <= 1 + epsilon) cut.push(t);
  }
  cut.sort((x,y) => x-y);
  return cut.slice(1).every((value,index) => {
    const mid = (value + cut[index]) / 2;
    return contains(ring,[a[0] + mid * dx,a[1] + mid * dy]);
  });
}
