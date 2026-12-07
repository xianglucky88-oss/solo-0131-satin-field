export class InputError extends Error {}

export function requireValue(condition, message) {
  if (!condition) throw new InputError(message);
}

export function number(value, min, max, label) {
  requireValue(Number.isFinite(value) && value >= min && value <= max, `${label}须在 ${min} 至 ${max} 范围内`);
  return value;
}
