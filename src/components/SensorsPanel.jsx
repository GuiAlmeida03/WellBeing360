import React from 'react';

const SensorsPanel = ({ sensors }) => {
  const metrics = [
    { label: 'Frequência Cardíaca', value: `${sensors.hr} bpm`, color: 'text-red-600' },
    { label: 'HRV', value: `${sensors.hrv} ms`, color: 'text-green-600' },
    { label: 'Passos (última hora)', value: sensors.stepsLastHour, color: 'text-blue-600' },
    {
      label: 'Postura Curvada',
      value: `${sensors.postureMinutesCurved} min`,
      color: 'text-amber-600',
    },
    { label: 'Temperatura', value: `${sensors.temp}°C`, color: 'text-purple-600' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {metrics.map((metric, idx) => (
        <div key={idx} className="bg-gray-50 rounded-lg p-4 border border-gray-200">
          <p className="text-sm text-gray-600 mb-1">{metric.label}</p>
          <p className={`text-2xl font-bold ${metric.color}`}>{metric.value}</p>
        </div>
      ))}
    </div>
  );
};

export default SensorsPanel;
