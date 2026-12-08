import { example } from './example.js';
import { run } from './run.js';
import { ticket } from './production-ticket.js';
import { cutSegments } from './needle-segments.js';
import { schedule } from './spool-scheduler.js';

export function planProduction(input) {
  const { proof, spools, stop, tail } = ticket(input);
  const result = run(proof);
  if (!result.commands) return { state: 'geometry-rejected', issues: result.issues, cuts: [], commands: [] };
  const segments = cutSegments(result.commands, tail);
  const { cuts, blocked, remaining } = schedule(segments, spools, stop);
  const state = blocked ? blocked.reason : 'ready';
  return { state, totalSegments: segments.length, cuts, blocked, remaining,
    checkpoint: cuts.at(-1)?.end ?? null, commands: result.commands.slice(0, cuts.at(-1)?.end ?? 0) };
}

export function productionSample() {
  return { proof: example(), tail: 3, spools: [
    { id: 'rose-a', ink: '#973557', mm: 640 }, { id: 'rose-b', ink: '#b14a61', mm: 640 },
    { id: 'olive-a', ink: '#567148', mm: 640 },
  ] };
}
