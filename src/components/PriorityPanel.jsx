import React from 'react';

const PriorityPanel = ({ queue }) => {
  const getPriorityColor = (score) => {
    if (score >= 90) return 'bg-red-100 border-red-300 text-red-800';
    if (score >= 70) return 'bg-amber-100 border-amber-300 text-amber-800';
    return 'bg-green-100 border-green-300 text-green-800';
  };

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm text-gray-600">
          Mostrando top {Math.min(queue.length, 10)} casos ordenados por score
        </p>
        <span className="text-sm font-medium text-gray-700">
          Total: {queue.length} caso{queue.length !== 1 ? 's' : ''}
        </span>
      </div>
      <div className="space-y-3 max-h-[600px] overflow-y-auto">
        {queue.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            <p className="text-lg">Nenhum caso na fila</p>
            <p className="text-sm mt-2">Use as ações rápidas para gerar eventos</p>
          </div>
        )}
        {queue.map((item, idx) => (
          <div
            key={item.id}
            className={`rounded-lg p-4 border-2 slide-in ${getPriorityColor(item.score)}`}
          >
            <div className="flex items-start justify-between mb-2">
              <h3 className="font-semibold text-sm">#{idx + 1} - {item.title}</h3>
              <span className="text-xs font-bold px-2 py-1 bg-white rounded">
                Score: {item.score}
              </span>
            </div>
            <p className="text-sm mb-2">{item.reason}</p>
            <div className="flex items-center justify-between text-xs">
              <span>{item.timestamp}</span>
              {item.action && (
                <span className="font-medium">Ação: {item.action}</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PriorityPanel;