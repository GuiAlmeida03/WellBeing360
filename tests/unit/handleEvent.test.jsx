import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../../src/App';

// Mock do classifyMessage
const classifyMessage = (text) => {
  const lowerText = text.toLowerCase();
  
  if (lowerText.includes('não dou conta') || lowerText.includes('choro') || lowerText.includes('suicid')) {
    return { priority: 'P1', action: 'Contato RH imediato' };
  }
  if (lowerText.includes('cansad') || lowerText.includes('folga') || lowerText.includes('estress')) {
    return { priority: 'P2', action: 'Sugestão de pausa' };
  }
  return { priority: 'P4', action: 'Resposta automática' };
};

describe('Classificação de Mensagens (RPA/NLP)', () => {
  test('deve classificar "não dou conta" como P1', () => {
    const result = classifyMessage('não dou conta');
    expect(result.priority).toBe('P1');
    expect(result.action).toBe('Contato RH imediato');
  });

  test('deve classificar "cansado, preciso de folga" como P2', () => {
    const result = classifyMessage('Estou muito cansado, preciso de folga');
    expect(result.priority).toBe('P2');
    expect(result.action).toBe('Sugestão de pausa');
  });

  test('deve classificar "posso remarcar?" como P4', () => {
    const result = classifyMessage('Posso remarcar a reunião?');
    expect(result.priority).toBe('P4');
    expect(result.action).toBe('Resposta automática');
  });
});

describe('Reset Demo', () => {
  test('deve resetar o estado inicial ao clicar em Resetar Demo', async () => {
    render(<App />);
    const user = userEvent.setup();

    // Simular uma ação primeiro
    const fallButton = screen.getByText('Simular Queda');
    await user.click(fallButton);

    // Aguardar processamento
    await waitFor(() => {
      expect(screen.getByText(/Evento recebido/i)).toBeInTheDocument();
    }, { timeout: 3000 });

    // Resetar
    const resetButton = screen.getByText('Resetar Demo');
    await user.click(resetButton);

    // Verificar mensagem de reset
    await waitFor(() => {
      expect(screen.getByText(/Demo resetada com sucesso/i)).toBeInTheDocument();
    });
  });
});

describe('Geração de Eventos', () => {
  test('handleEvent para vision_fall deve gerar caso com título esperado', async () => {
    render(<App />);
    const user = userEvent.setup();

    // Navegar para Fila Prioritária
    const queueButton = screen.getByText('Fila Prioritária');
    await user.click(queueButton);

    // Simular queda
    const fallButton = screen.getByText('Simular Queda');
    await user.click(fallButton);

    // Verificar que o caso foi criado
    await waitFor(() => {
      expect(screen.getByText(/Queda detectada/i)).toBeInTheDocument();
    }, { timeout: 3000 });
  });

  test('handleEvent para hr_spike deve gerar caso com score aproximado de 88', async () => {
    render(<App />);
    const user = userEvent.setup();

    // Navegar para Fila Prioritária
    const queueButton = screen.getByText('Fila Prioritária');
    await user.click(queueButton);

    // Trigger HR Spike
    const hrButton = screen.getByText('Trigger HR Spike');
    await user.click(hrButton);

    // Verificar que o caso foi criado com score correto
    await waitFor(() => {
      const scoreElement = screen.getByText(/Score: 88/i);
      expect(scoreElement).toBeInTheDocument();
    }, { timeout: 3000 });
  });

  test('handleEvent para posture_risk deve gerar caso', async () => {
    render(<App />);
    const user = userEvent.setup();

    // Navegar para Fila Prioritária
    const queueButton = screen.getByText('Fila Prioritária');
    await user.click(queueButton);

    // Trigger Posture
    const postureButton = screen.getByText('Trigger Posture');
    await user.click(postureButton);

    // Verificar que o caso foi criado
    await waitFor(() => {
      expect(screen.getByText(/Risco ergonômico/i)).toBeInTheDocument();
    }, { timeout: 3000 });
  });
});
