export function download(name, content) {
  const blob = content instanceof Blob ? content : new Blob([JSON.stringify(content, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.download = name;
  anchor.href = url;
  anchor.click();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

export function exportProduction(value) {
  return download('satin-production.json', { checkpoint:value.checkpoint, segments:value.cuts, commands:value.commands });
}
