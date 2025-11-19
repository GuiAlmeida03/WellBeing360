import React from 'react';

const CalendarPanel = ({ events, onReschedule }) => {
  return (
    <div>
      <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 mb-4">
        <p className="text-sm text-purple-800">
          Sistema inteligente de reagendamento baseado em prioridades de wellbeing
        </p>
      </div>
      <div className="space-y-3">
        {events.map((event) => (
          <div
            key={event.id}
            className={`rounded-lg p-4 border-2 ${
              event.status === 'reagendada'
                ? 'bg-emerald-50 border-emerald-300'
                : 'bg-white border-gray-200'
            }`}
          >
            <div className="flex items-start justify-between mb-2">
              <div>
                <h3 className="font-semibold text-gray-800">{event.title}</h3>
                <p className="text-sm text-gray-600 mt-1">
                  {event.status === 'reagendada' ? (
                    <>
                      <span className="line-through">{event.originalTime}</span>
                      <span className="ml-2 text-emerald-600 font-medium">→ {event.time}</span>
                    </>
                  ) : (
                    event.time
                  )}
                </p>
              </div>
              <span
                className={`text-xs font-medium px-2 py-1 rounded ${
                  event.status === 'reagendada'
                    ? 'bg-emerald-200 text-emerald-800'
                    : 'bg-gray-200 text-gray-700'
                }`}
              >
                {event.status}
              </span>
            </div>
            {event.participants && (
              <p className="text-xs text-gray-500 mb-2">Participantes: {event.participants}</p>
            )}
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={onReschedule}
        className="w-full mt-4 bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-lg font-medium transition-colors"
      >
        Forçar Reagendamento (Demo)
      </button>
    </div>
  );
};

export default CalendarPanel;