import { contains } from './shape.js';

function needleDistance(point,needle) {
  const [ax,ay] = needle.from;
  const [dx,dy] = [needle.to[0] - ax,needle.to[1] - ay];
  const projection = ((point[0] - ax) * dx + (point[1] - ay) * dy) / Math.max(1e-12,dx * dx + dy * dy);
  const t = Math.max(0,Math.min(1,projection));
  return Math.hypot(point[0] - (ax + t * dx),point[1] - (ay + t * dy));
}

export function coverage(canvas,panels,front,fabric) {
  const width = 64;
  const height = Math.max(8,Math.min(64,Math.round(width * canvas.height / canvas.width)));
  const faces = new Map(panels.map(panel => [panel.id,front.filter(needle => needle.panel === panel.id && needle.kind === 'satin')]));
  let covered = 0;
  let inside = 0;
  const cells = Array.from({length:width * height},(_,i) => {
    const point = [((i % width) + .5) * canvas.width / width,(Math.floor(i / width) + .5) * canvas.height / height];
    const panel = panels.findLast(item => contains(item.ring,point));
    if (!panel) return 0;
    inside++;
    const hit = faces.get(panel.id).some(needle => needleDistance(point,needle) <= fabric.threadWidth / 2);
    if (hit) covered++;
    return hit ? 2 : 1;
  });
  return { width,height,cells,covered,inside };
}
