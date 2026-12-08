import { element,stitchTable } from './elements.js';
import { download } from './download.js';

const causes = {short:'短于下限',long:'超过跨距',exterior:'走出边线'};

export function stitchSheet(evidence,canvas,result) {
  element('h2','绣片校样',evidence);
  stitchTable(evidence,['片名','表针','底针','背线毫米','剪线'],result.summary.map(row => [
    row.panel,row.satin,row.underlay,row.travel.toFixed(1),row.trims,
  ]));
  if (result.issues.length) {
    element('h2','需返修的针位',evidence);
    stitchTable(evidence,['绣片','针位','原因','跨距'],result.issues.slice(0,20).map(row => [row.panel,row.id,causes[row.reason],row.length.toFixed(2)]));
  }
  const save = element('button','保存当前校样 PNG',evidence);
  save.addEventListener('click',() => canvas.toBlob(blob => { if (blob) download('satin-field-proof.png',blob); }));
}
