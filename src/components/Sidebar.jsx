import React from 'react';

const Sidebar = ({ activeSection, onSectionChange, onAction }) => {
  const sections = [
    { id: 'overview', label: 'Overview' },
    { id: 'sensors', label: 'Sensores IoT' },
    { id: 'vision', label: 'Visão' },
    { id: 'neuromorphic', label: 'Neuromórfico' },
    { id: 'rpa', label: 'Triagem (RPA/NLP)' },
    { id: 'queue', label: 'Fila Prioritária' },
    { id: 'mentor', label: 'Mentor IA' },
    { id: 'calendar', label: 'SmartMeeting' },
  ];

  const actions = [
    { id: 'fall', label: 'Simular Queda', color: 'bg-red-500 hover:bg-red-600' },
    { id: 'hr', label: 'Trigger HR Spike', color: 'bg-orange-500 hover:bg-orange-600' },
    { id: 'posture', label: 'Trigger Posture', color: 'bg-yellow-500 hover:bg-yellow-600' },
    { id: 'reset', label: 'Resetar Demo', color: 'bg-gray-500 hover:bg-gray-600' },
  ];

  return (
    <aside className="w-64 bg-white shadow-lg h-screen sticky top-0 flex flex-col">
      <div className="p-6 border-b">
        <h1 className="text-2xl font-bold text-sky-600">WellBeing360</h1>
        <p className="text-xs text-gray-500 mt-1">Sistema Demo</p>
      </div>

      <nav className="flex-1 overflow-y-auto p-4">
        <div className="space-y-1">
          {sections.map((section) => (
            <button
              key={section.id}
              type="button"
              onClick={() => onSectionChange(section.id)}
              className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                activeSection === section.id
                  ? 'bg-sky-100 text-sky-700 font-medium'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {section.label}
            </button>
          ))}
        </div>
      </nav>

      <div className="p-4 border-t">
        <h3 className="text-sm font-semibold text-gray-700 mb-2">Ações Rápidas</h3>
        <div className="space-y-2">
          {actions.map((action) => (
            <button
              key={action.id}
              type="button"
              onClick={() => onAction(action.id)}
              className={`w-full px-3 py-2 rounded text-white text-sm font-medium transition-colors ${action.color}`}
            >
              {action.label}
            </button>
          ))}
        </div>
        <a
          href="/mnt/data/Resumao.txt"
          target="_blank"
          rel="noopener noreferrer"
          className="block mt-4 text-xs text-center text-sky-600 hover:text-sky-700 underline"
        >
          Ver Resumão (local)
        </a>
      </div>
    </aside>
  );
};

export default Sidebar;
