export function randomSensorReading(base = {}) {
  return {
    hr: base.hr ?? Math.round(60 + Math.random() * 40),
    hrv: base.hrv ?? Math.round(20 + Math.random() * 60),
    stepsLastHour: base.stepsLastHour ?? Math.max(0, Math.round(Math.random() * 600)),
    postureMinutesCurved: base.postureMinutesCurved ?? Math.round(Math.random() * 60),
    temp: base.temp ?? (36 + Math.random() * 1.2).toFixed(1),
  };
}