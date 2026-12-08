export function cutSegments(commands, tail) {
  const segments = [];
  let first = 0;
  let length = 0;
  for (const [index, command] of commands.entries()) {
    length += command.length ?? 0;
    if (command.kind !== 'trim') continue;
    const sequence = commands.slice(first, index + 1);
    segments.push({ id: segments.length + 1, ink: sequence[0].ink.toLowerCase(), start: sequence[0].step,
      end: command.step, panels: [...new Set(sequence.map(row => row.panel))], length, need: length + 2 * tail });
    first = index + 1;
    length = 0;
  }
  return segments;
}
