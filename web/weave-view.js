import { element } from './elements.js';

const sides = { front:'正面缎针',back:'反面走线',coverage:'线面覆盖' };

export function weaveView(view, result) {
  const controls = element('div',undefined,view);
  const canv = element('canvas',undefined, view);
  const ratio = Math.min(9,700 / result.canvas.width,510 / result.canvas.height);
  canv.width = Math.ceil(result.canvas.width * ratio + 40);
  canv.height = Math.ceil(result.canvas.height * ratio + 40);
  canv.setAttribute('aria-label','绣片线迹校样');
  const ctx = canv.getContext('2d');
  const buttons = [];
  const issues = new Set(result.issues.map(row => row.id));
  function paint(side) {
    canv.dataset.side = side;
    ctx.setTransform(1,0,0,1,0,0);
    ctx.fillStyle = '#e7d0ad';
    ctx.fillRect(0,0,canv.width,canv.height);
    ctx.translate(side === 'back' ? canv.width - 20 : 20,20);
    ctx.scale(side === 'back' ? -ratio : ratio,ratio);
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    for (const panel of result.panels) {
      ctx.beginPath();
      ctx.moveTo(...panel.ring[0]);
      for (const p of panel.ring.slice(1)) ctx.lineTo(...p);
      ctx.closePath();
      ctx.lineWidth = .24;
      ctx.fillStyle = '#f4dfbc';
      ctx.fill();
      ctx.strokeStyle = '#896450';
      ctx.stroke();
    }
    if (side === 'coverage') {
      const {cells,width,height} = result.coverage;
      cells.forEach((value,i) => {
        if (value === 0) return;
        const w = result.canvas.width / width;
        const h = result.canvas.height / height;
        ctx.fillStyle = value === 1 ? '#d28f60' : '#688d6e';
        ctx.fillRect(i % width * w, Math.floor(i / width) * h,w,h);
      });
      return;
    }
    for (const needle of side === 'back' ? result.back : result.front) {
      ctx.beginPath();
      ctx.moveTo(...needle.from);
      ctx.lineTo(...needle.to);
      ctx.strokeStyle = issues.has(needle.id) ? '#b4151a' : needle.ink;
      ctx.globalAlpha = needle.kind === 'underlay' ? .42 : .95;
      ctx.lineWidth = needle.kind === 'satin' ? result.fabric.threadWidth : .43;
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }
  for (const [side,label] of Object.entries(sides)) {
    const button = element('button',label,controls);
    buttons.push(button);
    button.setAttribute('aria-pressed',String(side === 'front'));
    button.addEventListener('click',() => {
      buttons.forEach(other => other.setAttribute('aria-pressed',String(other === button)));
      paint(side);
    });
  }
  paint('front');
  return canv;
}
