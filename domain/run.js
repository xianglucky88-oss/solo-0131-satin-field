import { panel } from './panel.js';
import { material } from './materials.js';
import { lay } from './passes.js';
import { coverage } from './coverage.js';
import { measurements } from './proof.js';
import { machine } from './export.js';
import { number,requireValue } from './validate.js';

export function run(input) {
  requireValue(input && input.version === 1 && input.canvas,'需要版本 1 的绣稿与布面');
  const canvas = { width:number(input.canvas.width,8,180,'布面宽'),height:number(input.canvas.height,8,180,'布面高') };
  requireValue(Array.isArray(input.panels) && input.panels.length >= 1 && input.panels.length <= 6,'绣稿须含 1 至 6 块绣片');
  const fabric = material(input.fabric);
  const panels = input.panels.map(item => panel(item,canvas));
  requireValue(new Set(panels.map(item => item.id)).size === panels.length,'绣片名称不可重复');
  const result = lay(panels,fabric);
  return { version:1,unit:'mm',canvas,fabric,panels,front:result.front,back:result.back,issues:result.issues,
    coverage:coverage(canvas,panels,result.front,fabric),summary:measurements(result,panels),commands:machine(result) };
}
