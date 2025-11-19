import React, { useState } from 'react';

const RpaPanel = ({ onMessageSent }) => {
  const [message, setMessage] = useState('');

  const handleSend = () => {
    if (message.trim()) {
      onMessageSent(message);
      setMessage('');
    }
  };

  return (
    <div>
      <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4 mb-4">
        <p className="text-sm text-emerald-800">
          Sistema classifica mensagens automaticamente em P1 (urgente), P2 (importante) ou P4
          (normal)
        </p>
      </div>
      <div className="space-y-4">
        <div>
          <label htmlFor="rpa-message" className="block text-sm font-medium text-gray-700 mb-2">
            Simular Mensagem de Colaborador
          </label>
          <textarea
            id="rpa-message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent"
            rows="4"
            placeholder='Ex: "Estou me sentindo muito cansado e não dou conta do trabalho..."'
          />
        </div>
        <button
          type="button"
          onClick={handleSend}
          className="w-full bg-sky-500 hover:bg-sky-600 text-white px-4 py-2 rounded-lg font-medium transition-colors"
        >
          Enviar Mensagem para Triagem
        </button>
      </div>
      <div className="mt-6">
        <h3 className="text-sm font-semibold text-gray-700 mb-2">Classificação Automática:</h3>
        <ul className="space-y-2 text-sm text-gray-600">
          <li className="flex items-start">
            <span className="font-bold text-red-600 mr-2">P1:</span>
            <span>Palavras-chave: "não dou conta", "choro", "suicid" → Contato RH imediato</span>
          </li>
          <li className="flex items-start">
            <span className="font-bold text-amber-600 mr-2">P2:</span>
            <span>Palavras-chave: "cansad", "folga", "estress" → Sugestão de pausa</span>
          </li>
          <li className="flex items-start">
            <span className="font-bold text-gray-600 mr-2">P4:</span>
            <span>Demais mensagens → Resposta automática padrão</span>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default RpaPanel;