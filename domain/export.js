export function machine(sequence) {
  if (sequence.issues.length) return null;
  return sequence.operations.map((operation,index) => ({ step:index + 1,...operation }));
}
