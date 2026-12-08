import { planProduction, productionSample } from '../domain/production-order.js';
import assert from 'node:assert/strict';
import { run } from '../domain/run.js';
import { example } from '../domain/example.js';

function proof(alter = () => {}) {
  const input = example();
  alter(input);
  return run(input);
}

export const scenarios = {
  spool_shortage() {
    const input = productionSample();
    const full = planProduction(input);
    const color = full.cuts[0].ink;
    const nextDifferent = full.cuts.find(row => row.ink !== color);
    const piece = nextDifferent.need * .6;
    input.spools = input.spools.filter(spool => spool.ink !== nextDifferent.ink);
    input.spools.push({ id:'split-a',ink:nextDifferent.ink,mm:piece },{ id:'split-b',ink:nextDifferent.ink,mm:piece });
    const result = planProduction(input);
    assert.equal(result.state,'spool-shortage');
    assert.equal(result.blocked.segment,nextDifferent.id);
    assert.equal(result.commands.at(-1).kind,'trim');
    assert.equal(result.remaining.find(row => row.id === 'split-a').mm,piece);
  },
  spool_pause() {
    const input = productionSample();
    const full = planProduction(input);
    assert.equal(full.state,'ready');
    const paused = planProduction({ ...input,stopAfter:1 });
    assert.equal(paused.state,'operator-pause');
    assert.deepEqual(paused.commands,full.commands.slice(0,paused.checkpoint));
    assert.equal(paused.commands.at(-1).kind,'trim');
    input.proof.fabric.maxSpan = 2;
    assert.equal(planProduction(input).state,'geometry-rejected');
    assert.deepEqual(planProduction(input).commands,[]);
  },
  rails() {
    assert.equal(proof().panels[0].ring.length,8);
    assert.throws(() => proof(input => input.panels[0].right.reverse()),/边线交叉/);
  },
  spacing() {
    const dense = proof(input => { input.fabric.spacing = .75; input.fabric.minSpan = .1; });
    assert.ok(dense.summary[0].satin > proof().summary[0].satin);
    assert.throws(() => proof(input => { input.fabric.spacing = 0; }),/下针间距/);
  },
  stitch() {
    const result = proof();
    const panel = result.panels[0];
    const stitches = result.front.filter(row => row.panel === panel.id && row.kind === 'satin');
    assert.deepEqual(stitches[0].from,panel.left[0]);
    assert.deepEqual(stitches[0].to,panel.right[0]);
    assert.notEqual(stitches[1].from[1],stitches[0].from[1]);
  },
  underlay() {
    assert.ok(proof().summary[0].underlay > 0);
    assert.equal(proof(input => { input.panels[0].underlay = false; }).summary[0].underlay,0);
  },
  travel() {
    const cut = proof(input => { input.fabric.travel = 0; });
    assert.equal(cut.back.length,0);
    assert.ok(cut.summary[0].trims > proof().summary[0].trims);
  },
  passes() {
    const result = proof();
    assert.equal(result.front[0].kind,'underlay');
    assert.ok(result.back.length > 0 && result.back.every(item => item.kind === 'travel'));
    assert.deepEqual(result.front.map(row => row.id),result.front.map((_,i) => i + 1));
  },
  coverage() {
    const result = proof();
    assert.ok(result.coverage.inside > result.coverage.covered);
    assert.ok(result.coverage.covered > 0);
    assert.equal(result.coverage.cells.filter(value => value > 0).length,result.coverage.inside);
  },
  materials() {
    const result = proof(input => { input.fabric.maxSpan = 3; });
    assert.ok(result.issues.some(item => item.reason === 'long'));
    assert.equal(result.commands,null);
  },
  proof() {
    const result = proof();
    assert.equal(result.summary.reduce((total,row) => total + row.satin + row.underlay,0),result.front.length);
    assert.equal(result.summary.reduce((total,row) => total + row.issues,0),result.issues.length);
  },
  export() {
    const result = proof();
    assert.ok(result.commands,JSON.stringify(result.issues.slice(0,5)));
    assert.deepEqual(result.commands.filter(op => op.kind === 'satin').map(op => op.id),result.front.filter(op => op.kind === 'satin').map(op => op.id));
    assert.equal(result.commands.at(-1).kind,'trim');
  },
};
