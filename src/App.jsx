import React, { useState, useEffect, useCallback } from 'react';
import Sidebar from './components/Sidebar';
import SectionCard from './components/SectionCard';
import SensorsPanel from './components/SensorsPanel';
import VisionPanel from './components/VisionPanel';
import NeuromorphicPanel from './components/NeuromorphicPanel';
import RpaPanel from './components/RpaPanel';
import PriorityPanel from './components/PriorityPanel';
import MentorPanel from './components/MentorPanel';
import CalendarPanel from './components/CalendarPanel';
import Toast from './components/Toast';
import { randomSensorReading } from './mocks/sensors';

// Constantes configuráveis
const SCORES = {
  vision_fall: 95,
  hr_spike: 88,
  message_P1: 90,
  posture_risk: 45,
};

const LATENCY_MIN = 50;
const LATENCY_MAX = 110;
const MAX_QUEUE_LENGTH = 10;

const INITIAL_CALENDAR = [
  {
    id: 1,
    title: 'Reunião de Equipe',
    time: '15:00',
    originalTime: '15:00',
    status: 'agendada',
    participants: 'Toda equipe',
  },
  {
    id: 2,
    title: 'Review Trimestral',
    time: '17:00',
    originalTime: '17:00',
    status: 'agendada',
    participants: 'Gestão',
  },
];

function App() {
  const [activeSection, setActiveSection] = useState('overview');
  const [sensors, setSensors] = useState(randomSensorReading());
  const [visionLog, setVisionLog] = useState([]);
  const [priorityQueue, setPriorityQueue] = useState([]);
  const [chatHistory, setChatHistory] = useState([]);
  const [calendarEvents, setCalendarEvents] = useState(INITIAL_CALENDAR);
  const [toastMessage, setToastMessage] = useState('');
  
  const [neuromorphicStats, setNeuromorphicStats] = useState({
    eventsProcessed: 0,
    avgLatency: 0,
    avgScore: 0,
    casesGenerated: 0,
  });

  // Atualização automática dos sensores
  useEffect(() => {
    const interval = setInterval(() => {
      setSensors((prev) => randomSensorReading(prev));
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  // Simulação de processamento neuromórfico
  const simulateNeuromorphicProcessing = useCallback((eventType) => {
    const latency = Math.round(LATENCY_MIN + Math.random() * (LATENCY_MAX - LATENCY_MIN));
    const score = SCORES[eventType] || 50;
    
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ latency, score });
      }, latency);
    });
  }, []);

  // Classificação de mensagem por RPA/NLP
  const classifyMessage = useCallback((text) => {
    const lowerText = text.toLowerCase();
    
    if (lowerText.includes('não dou conta') || lowerText.includes('choro') || lowerText.includes('suicid')) {
      return { priority: 'P1', action: 'Contato RH imediato' };
    }
    if (lowerText.includes('cansad') || lowerText.includes('folga') || lowerText.includes('estress')) {
      return { priority: 'P2', action: 'Sugestão de pausa' };
    }
    return { priority: 'P4', action: 'Resposta automática' };
  }, []);

  // Handler principal de eventos
  const handleEvent = useCallback(async (eventType, data = {}) => {
    const timestamp = new Date().toLocaleTimeString('pt-BR');
    let eventTitle = '';
    let eventReason = '';
    let eventAction = '';

    switch (eventType) {
      case 'vision_fall':
        eventTitle = 'Queda detectada por visão computacional';
        eventReason = 'Sistema detectou possível queda no ambiente de trabalho';
        break;
      case 'hr_spike':
        eventTitle = 'Pico anormal de frequência cardíaca';
        eventReason = `FC atingiu ${data.hr || 135} bpm - acima do normal`;
        break;
      case 'posture_risk':
        eventTitle = 'Risco ergonômico detectado';
        eventReason = `Postura curvada por ${data.minutes || 45} minutos consecutivos`;
        break;
      case 'message_raw':
        const classification = classifyMessage(data.message);
        eventTitle = `Mensagem classificada como ${classification.priority}`;
        eventReason = `Conteúdo: "${data.message.substring(0, 50)}..."`;
        eventAction = classification.action;
        eventType = `message_${classification.priority}`;
        break;
      default:
        return;
    }

    // Processa com neuromórfico
    const { latency, score } = await simulateNeuromorphicProcessing(eventType);

    // Atualiza stats neuromórfico
    setNeuromorphicStats((prev) => {
      const newEventsProcessed = prev.eventsProcessed + 1;
      const newAvgLatency = Math.round(
        (prev.avgLatency * prev.eventsProcessed + latency) / newEventsProcessed
      );
      const newAvgScore = Math.round(
        (prev.avgScore * prev.eventsProcessed + score) / newEventsProcessed
      );
      const newCasesGenerated = prev.casesGenerated + 1;

      return {
        eventsProcessed: newEventsProcessed,
        avgLatency: newAvgLatency,
        avgScore: newAvgScore,
        casesGenerated: newCasesGenerated,
      };
    });

    // Adiciona à fila prioritária
    const newCase = {
      id: Date.now(),
      title: eventTitle,
      reason: eventReason,
      score,
      timestamp,
      action: eventAction,
    };

    setPriorityQueue((prev) => {
      const updated = [newCase, ...prev].sort((a, b) => b.score - a.score);
      return updated.slice(0, MAX_QUEUE_LENGTH);
    });

    console.debug('Evento processado:', { eventType, score, latency });
  }, [classifyMessage, simulateNeuromorphicProcessing]);

  // Ações rápidas
  const handleQuickAction = useCallback((actionId) => {
    switch (actionId) {
      case 'fall':
        setVisionLog((prev) => [
          { event: 'Queda detectada em setor administrativo', timestamp: new Date().toLocaleTimeString('pt-BR') },
          ...prev,
        ]);
        handleEvent('vision_fall');
        setToastMessage('Evento recebido: vision_fall');
        break;

      case 'hr':
        setSensors((prev) => ({ ...prev, hr: 135 }));
        handleEvent('hr_spike', { hr: 135 });
        setToastMessage('Evento recebido: hr_spike');
        break;

      case 'posture':
        setSensors((prev) => ({ ...prev, postureMinutesCurved: 45 }));
        handleEvent('posture_risk', { minutes: 45 });
        setToastMessage('Evento recebido: posture_risk');
        break;

      case 'reset':
        setSensors(randomSensorReading());
        setVisionLog([]);
        setPriorityQueue([]);
        setChatHistory([]);
        setCalendarEvents(INITIAL_CALENDAR);
        setNeuromorphicStats({
          eventsProcessed: 0,
          avgLatency: 0,
          avgScore: 0,
          casesGenerated: 0,
        });
        setToastMessage('Demo resetada com sucesso');
        break;

      default:
        break;
    }
  }, [handleEvent]);

  // Handler de mensagem RPA
  const handleRpaMessage = useCallback((message) => {
    handleEvent('message_raw', { message });
    setToastMessage(`Mensagem enviada para triagem`);
  }, [handleEvent]);

  // Handler de chat mentor
  const handleMentorMessage = useCallback((text) => {
    const timestamp = new Date().toLocaleTimeString('pt-BR');
    
    setChatHistory((prev) => [
      ...prev,
      { sender: 'user', text, timestamp },
    ]);

    // Resposta automática do mentor
    setTimeout(() => {
      const responses = [
        'Sinto que você precisa de um momento de pausa. Que tal uma caminhada de 10 minutos?',
        'Entendo sua preocupação. Vamos trabalhar juntos para encontrar uma solução que funcione para você.',
        'É importante reconhecer seus sentimentos. Você já conversou com seu gestor sobre isso?',
        'Percebo que você está passando por um momento desafiador. Lembre-se: está tudo bem pedir ajuda.',
        'Sua saúde mental é prioridade. Vou sugerir algumas técnicas de respiração que podem ajudar.',
      ];
      
      const response = responses[Math.floor(Math.random() * responses.length)];
      
      setChatHistory((prev) => [
        ...prev,
        { sender: 'mentor', text: response, timestamp: new Date().toLocaleTimeString('pt-BR') },
      ]);
    }, 1000);
  }, []);

  // Handler de reagendamento
  const handleReschedule = useCallback(() => {
    setCalendarEvents((prev) =>
      prev.map((event) => {
        if (event.id === 1 && event.status === 'agendada') {
          return {
            ...event,
            time: '16:30',
            status: 'reagendada',
          };
        }
        return event;
      })
    );
    setToastMessage('Reunião reagendada com sucesso');
  }, []);

  // Renderização da seção ativa
  const renderSection = () => {
    switch (activeSection) {
      case 'overview':
        return (
          <div className="space-y-6">
            <SectionCard title="Visão Geral do Sistema">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-sky-50 rounded-lg p-4 border border-sky-200">
                  <p className="text-sm text-sky-800 font-medium">Casos Ativos</p>
                  <p className="text-3xl font-bold text-sky-600">{priorityQueue.length}</p>
                </div>
                <div className="bg-emerald-50 rounded-lg p-4 border border-emerald-200">
                  <p className="text-sm text-emerald-800 font-medium">Eventos Processados</p>
                  <p className="text-3xl font-bold text-emerald-600">{neuromorphicStats.eventsProcessed}</p>
                </div>
                <div className="bg-amber-50 rounded-lg p-4 border border-amber-200">
                  <p className="text-sm text-amber-800 font-medium">Score Médio</p>
                  <p className="text-3xl font-bold text-amber-600">{neuromorphicStats.avgScore}</p>
                </div>
              </div>
              <div className="mt-6">
                <h3 className="font-semibold text-gray-800 mb-3">Sobre o WellBeing360</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Sistema integrado de monitoramento de bem-estar corporativo que combina IoT, 
                  visão computacional, processamento neuromórfico e IA para identificar situações 
                  de risco e promover um ambiente de trabalho mais saudável e produtivo.
                </p>
              </div>
            </SectionCard>
          </div>
        );

      case 'sensors':
        return <SectionCard title="Sensores IoT em Tempo Real"><SensorsPanel sensors={sensors} /></SectionCard>;

      case 'vision':
        return <SectionCard title="Visão Computacional"><VisionPanel visionLog={visionLog} /></SectionCard>;

      case 'neuromorphic':
        return <SectionCard title="Processamento Neuromórfico"><NeuromorphicPanel stats={neuromorphicStats} /></SectionCard>;

      case 'rpa':
        return <SectionCard title="Triagem Automática (RPA + NLP)"><RpaPanel onMessageSent={handleRpaMessage} /></SectionCard>;

      case 'queue':
        return <SectionCard title="Fila Prioritária de Casos"><PriorityPanel queue={priorityQueue} /></SectionCard>;

      case 'mentor':
        return <SectionCard title="Mentor IA"><MentorPanel chatHistory={chatHistory} onSendMessage={handleMentorMessage} /></SectionCard>;

      case 'calendar':
        return <SectionCard title="SmartMeeting Assistant"><CalendarPanel events={calendarEvents} onReschedule={handleReschedule} /></SectionCard>;

      default:
        return <SectionCard title="Seção não encontrada"><p>Selecione uma seção válida.</p></SectionCard>;
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar
        activeSection={activeSection}
        onSectionChange={setActiveSection}
        onAction={handleQuickAction}
      />
      <main className="flex-1 p-8">
        <div className="max-w-7xl mx-auto">
          {renderSection()}
        </div>
      </main>
      <Toast message={toastMessage} onClose={() => setToastMessage('')} />
    </div>
  );
}

export default App;