import { weaveView } from './weave-view.js';
import { stitchSheet } from './stitch-sheet.js';
import { fabricFields,configure } from './fabric-fields.js';

export const filename = 'satin-field-stitch-plan.json';
export const nextInput = configure;

export function setup(form,picker,input) {
  picker.accept = '.json,application/json';
  fabricFields(form,input);
}

export async function importAsset(file) {
  if (file.size > 2 * 1024 * 1024) throw new Error('针稿超过 2 MiB');
  return JSON.parse(await file.text());
}

export function present({view,evidence,result}) {
  const proof = weaveView(view,result);
  stitchSheet(evidence,proof,result);
  const covered = result.coverage.inside ? (100 * result.coverage.covered / result.coverage.inside).toFixed(1) : '0';
  return { status:`${result.front.length} 针 · ${covered}% 采样覆盖 · ${result.commands ? '机读针路可用' : `${result.issues.length} 处待返修，暂停交付机读指令`}` };
}
