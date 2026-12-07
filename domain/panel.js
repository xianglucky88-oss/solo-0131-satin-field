import { rails } from './rails.js';
import { number, requireValue } from './validate.js';

export function panel(raw, canvas) {
  requireValue(raw && typeof raw.id === 'string' && /^[\p{L}\p{N}_-]{1,25}$/u.test(raw.id),'绣片名称格式错误');
  requireValue(typeof raw.ink === 'string' && /^#[0-9a-f]{6}$/i.test(raw.ink),'线色使用六位色值');
  requireValue(typeof raw.underlay === 'boolean','底针开关须为布尔值');
  return { ...rails(raw,canvas), id:raw.id, ink:raw.ink, underlay:raw.underlay, density:number(raw.density,.75,2,'密度倍率') };
}
