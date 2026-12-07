export function distance(a,b) {
  return Math.hypot(b[0] - a[0], b[1] - a[1]);
}

export function mix(a,b,t) {
  return [a[0] + (b[0] - a[0]) * t,a[1] + (b[1] - a[1]) * t];
}

export function cross(a,b,c) {
  return (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
}
