import { number, requireValue } from './validate.js';
import { simpleRing } from './shape.js';

function boundary(input, name, canvas) {
  requireValue(Array.isArray(input) && input.length >= 2 && input.length <= 24, `${name}须有 2 至 24 个点`);
  return input.map(point => {
    requireValue(Array.isArray(point) && point.length === 2, `${name}点位格式错误`);
    return [number(point[0],0,canvas.width,'横坐标'),number(point[1],0,canvas.height,'纵坐标')];
  });
}

export function rails(input, canvas) {
  const left = boundary(input.left,'左边线',canvas);
  const right = boundary(input.right,'右边线',canvas);
  const ring = [...left,...right.toReversed()];
  requireValue(simpleRing(ring), `绣片 ${input.id} 边线交叉或折叠`);
  return { left, right, ring };
}
