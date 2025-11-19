import React from 'react';

const VisionPanel = ({ visionLog }) => {
  return (
    <div>
      <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-4">
        <p className="text-sm text-amber-800">
          ⚠️ Sistema respeita privacidade - não identifica rostos individuais
        </p>
      </div>
      <div className="space-y-2 max-h-96 overflow-y-auto">
        {visionLog.length === 0 && (
          <p className="text-gray-500 text-center py-8">Nenhum evento detectado</p>
        )}
        {visionLog.map((log, idx) => (
          <div key={idx} className="bg-gray-50 rounded p-3 border border-gray-200 slide-in">
            <p className="text-sm font-medium text-gray-800">{log.event}</p>
            <p className="text-xs text-gray-500">{log.timestamp}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VisionPanel;
