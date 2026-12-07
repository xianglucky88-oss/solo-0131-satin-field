export function measurements(sequence,panels) {
  return panels.map(panel => {
    const needles = sequence.front.filter(needle => needle.panel === panel.id);
    return {
      panel:panel.id,
      satin:needles.filter(needle => needle.kind === 'satin').length,
      underlay:needles.filter(needle => needle.kind === 'underlay').length,
      travel:sequence.back.filter(needle => needle.panel === panel.id).reduce((sum,needle) => sum + needle.length,0),
      trims:sequence.operations.filter(operation => operation.panel === panel.id && operation.kind === 'trim').length,
      issues:sequence.issues.filter(row => row.panel === panel.id).length,
    };
  });
}
