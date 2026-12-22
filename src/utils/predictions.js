export function buildHourlyPredictions(random = Math.random) {
  return Array.from({ length: 24 }, (_, hour) => {
    const cycle = Math.sin((hour - 6) * Math.PI / 12);
    return {
      hour,
      risk_level: Math.max(0, Math.min(1, 0.3 + 0.4 * cycle)),
      predicted_incidents: Math.max(0, Math.floor(5 + 10 * cycle)),
      confidence: 0.7 + 0.2 * random()
    };
  });
}
