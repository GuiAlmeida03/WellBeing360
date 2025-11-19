import React from 'react';

const NeuromorphicPanel = ({ stats }) => {
  return (
    <div>
      <div className="bg-sky-50 border border-sky-200 rounded-lg p-4 mb-4">
        <p className="text-sm text-sky-800">
          Processamento neuromórfico simulado - latência 50-110ms por evento
        </p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <p className="text-sm text-gray-600">Eventos Processados</p>
          <p className="text-3xl font-bold text-sky-600">{stats.eventsProcessed}</p>
        </div>
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <p className="text-sm text-gray-600">Latência Média</p>
          <p className="text-3xl font-bold text-emerald-600">{stats.avgLatency}ms</p>
        </div>
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <p className="text-sm text-gray-600">Score Médio</p>
          <p className="text-3xl font-bold text-amber-600">{stats.avgScore}</p>
        </div>
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <p className="text-sm text-gray-600">Casos Gerados</p>
          <p className="text-3xl font-bold text-purple-600">{stats.casesGenerated}</p>
        </div>
      </div>
    </div>
  );
};

export default NeuromorphicPanel;