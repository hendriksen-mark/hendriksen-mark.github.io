export function formatNumber(value) {
  if (!Number.isFinite(value)) return '';
  if (value !== 0 && (Math.abs(value) >= 1000000 || Math.abs(value) < 0.0001)) {
    return value.toExponential(6).replace(/\.?0+e/, 'e');
  }
  return Number(value.toPrecision(9)).toString();
}
