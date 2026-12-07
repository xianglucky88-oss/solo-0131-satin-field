import { number, requireValue } from './validate.js';

export function material(raw) {
  requireValue(raw && typeof raw === 'object','缺少布料参数');
  const minSpan = number(raw.minSpan,.1,3,'最短针跨');
  const maxSpan = number(raw.maxSpan,2,30,'最长针跨');
  requireValue(minSpan < maxSpan,'最长针跨须比最短针跨大');
  return {
    minSpan,maxSpan,
    spacing:number(raw.spacing,.35,5,'下针间距'),
    travel:number(raw.travel,0,30,'免剪跨距'),
    threadWidth:number(raw.threadWidth,.2,3,'线宽'),
  };
}
