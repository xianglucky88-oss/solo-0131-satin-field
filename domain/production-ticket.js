import { number, requireValue } from './validate.js';

export function ticket(input) {
  requireValue(input?.proof && Array.isArray(input.spools) && input.spools.length <= 24, '工单须提供针稿及最多 24 卷线');
  const ids = new Set();
  const spools = input.spools.map(row => {
    const id = row?.id;
    requireValue(typeof id === 'string' && /^[a-zA-Z0-9-]{1,24}$/.test(id) && !ids.has(id), '线卷编号无效或重复');
    requireValue(typeof row.ink === 'string' && /^#[0-9a-f]{6}$/i.test(row.ink), '线卷须提供六位线色');
    ids.add(id);
    return { id, ink: row.ink.toLowerCase(), mm: number(row.mm, 0, 1000000, '余线毫米') };
  });
  const stop = input.stopAfter ?? 2400;
  requireValue(Number.isInteger(stop) && stop >= 0 && stop <= 2400, '停机段数须为 0 至 2400 的整数');
  return { proof: input.proof, spools, stop, tail: number(input.tail ?? 3, 0, 30, '剪线和引线余量') };
}
