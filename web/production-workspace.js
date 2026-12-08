import { productionSample, planProduction } from './http.js';
import { exportProduction } from './download.js';
import { element, stitchTable } from './elements.js';

function render(result, _input, target, amend) {
  const status = { ready:'工单可执行', 'operator-pause':'停在剪线点', 'spool-shortage':'余线不足，已在安全点停机', 'geometry-rejected':'针稿存在越界或不合规格的针迹' };
  element('p', `${status[result.state]} · 已配置 ${result.cuts.length} 段 · 剪线点 ${result.checkpoint ?? '未开始'}`, target);
  if (result.blocked?.minimum !== undefined) {
    element('p', `下一段需要 ${result.blocked.ink} 连续 ${result.blocked.minimum.toFixed(1)} mm，现有最长 ${result.blocked.longestAvailable.toFixed(1)} mm。`,target);
  }
  const rows = stitchTable(target,['段号','线卷','步号','剩余线长 mm','安全停机'],result.cuts.map(row => [row.id,row.spool,`${row.start}–${row.end}`,row.remaining.toFixed(1),'']));
  for (const [index,row] of rows.entries()) {
    const stop = element('button','在此停机',row.lastElementChild);
    stop.onclick = () => amend(draft => { draft.stopAfter = index + 1; });
  }
  if (result.state === 'operator-pause') {
    const button = element('button','按原工单继续规划',target);
    button.onclick = () => amend(draft => { delete draft.stopAfter; });
  }
  return result.commands.length ? result : null;
}

export function mountProduction(panel) {
  const select = key => panel.querySelector(`[data-${key}]`);
  const editor = select('input');
  const status = select('status');
  const resultView = select('result');
  const load = select('example');
  const submit = select('run');
  const save = select('export');
  let report;
  let busy = false;
  async function evaluate(read) {
    if (busy) return;
    busy = true;
    load.disabled = submit.disabled = save.disabled = true;
    try {
      const input = await read();
      const result = await planProduction(input);
      const rendered = document.createDocumentFragment();
      const amend = change => evaluate(() => {
        const draft = structuredClone(input);
        change(draft);
        return draft;
      });
      const next = render(result, input, rendered, amend);
      editor.value = JSON.stringify(input,null,2);
      resultView.replaceChildren(rendered);
      report = next;
      status.textContent = '生产工单完成';
    } catch (error) {
      status.textContent = error.message;
    } finally {
      busy = load.disabled = submit.disabled = false;
      save.disabled = !report;
    }
  }
  load.onclick = () => evaluate(productionSample);
  submit.onclick = () => evaluate(() => JSON.parse(editor.value));
  save.onclick = () => { if (report) exportProduction(report); };
}
