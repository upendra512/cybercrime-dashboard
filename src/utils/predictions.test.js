import { buildHourlyPredictions } from './predictions';

test('hourly predictions stay within valid risk and incident bounds', () => {
  const rows = buildHourlyPredictions(() => 0.5);
  expect(rows).toHaveLength(24);
  expect(rows.map(row => row.hour)).toEqual([...Array(24).keys()]);
  expect(rows.every(row => row.risk_level >= 0 && row.risk_level <= 1)).toBe(true);
  expect(rows.every(row => Number.isInteger(row.predicted_incidents) && row.predicted_incidents >= 0)).toBe(true);
  expect(rows.every(row => Math.abs(row.confidence - 0.8) < 1e-12)).toBe(true);
});
