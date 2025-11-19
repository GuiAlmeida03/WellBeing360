# WellBeing360 Demo Frontend

## 📋 Objetivo do Projeto

O **WellBeing360** é um sistema demonstrativo (POC) de monitoramento integrado de bem-estar físico e saúde mental no ambiente de trabalho. O projeto combina múltiplas tecnologias para identificar situações de risco e promover um ambiente corporativo mais saudável:

- **IoT Wearables**: Monitoramento de frequência cardíaca, HRV, passos e postura
- **Visão Computacional**: Detecção de eventos críticos (quedas, comportamentos anormais)
- **Processamento Neuromórfico**: Análise em tempo real com baixa latência
- **RPA + NLP**: Triagem automática de mensagens por prioridade
- **IA Mentor**: Assistente empático para suporte emocional
- **SmartMeeting**: Reagendamento inteligente baseado em prioridades de wellbeing

**Importante**: Todos os dados são simulados/emulados. Não há hardware real conectado.

---

## 🛠️ Tecnologias Utilizadas

- **Vite** - Build tool rápido
- **React 18** - Framework UI
- **JavaScript (ESM)** - Linguagem
- **Tailwind CSS** - Estilização utility-first
- **Jest + React Testing Library** - Testes unitários
- **Playwright** - Testes E2E
- **ESLint + Prettier** - Code quality

---

## ⚙️ Pré-requisitos

- **Node.js** >= 18.x
- **npm** >= 9.x

---

## 🚀 Como Rodar Localmente

### 1. Instalar Dependências

```bash
npm install
```

### 2. Iniciar Servidor de Desenvolvimento

```bash
npm run dev
```

O aplicativo estará disponível em: **http://localhost:3000**

### 3. Build para Produção

```bash
npm run build
```

### 4. Preview do Build

```bash
npm run preview
```

---

## 🧪 Executar Testes

### Testes Unitários (Jest)

```bash
npm run test
```

### Testes Unitários em Modo Watch

```bash
npm run test:watch
```

### Testes E2E (Playwright)

```bash
npm run e2e
```

**Nota**: Os testes E2E iniciam automaticamente o servidor de desenvolvimento.

---

## 📖 Uso na Apresentação

### Sequência Recomendada para Demonstração

1. **Visão Geral (Overview)**
   - Mostre os números gerais do sistema
   - Explique a arquitetura integrada

2. **Simular Queda**
   - Clique em "Simular Queda" na sidebar
   - Navegue para "Visão Computacional" e mostre o log
   - Vá para "Fila Prioritária" e destaque o caso de alta prioridade (score ~95)

3. **Trigger HR Spike**
   - Clique em "Trigger HR Spike"
   - Mostre em "Sensores IoT" que a FC subiu para ~135 bpm
   - Volte para "Fila Prioritária" e mostre o novo caso

4. **Triagem Automática (RPA)**
   - Navegue para "Triagem (RPA/NLP)"
   - Digite uma mensagem crítica: *"Não dou conta mais, estou chorando no trabalho"*
   - Mostre a classificação automática como **P1** e a ação sugerida

5. **Mentor IA**
   - Vá para "Mentor IA"
   - Envie uma mensagem como: *"Estou me sentindo sobrecarregado"*
   - Mostre a resposta empática automática

6. **SmartMeeting**
   - Navegue para "SmartMeeting Assistant"
   - Clique em "Forçar Reagendamento"
   - Mostre a reunião sendo remarcada de 15:00 para 16:30

7. **Processamento Neuromórfico**
   - Vá para "Neuromórfico"
   - Mostre as estatísticas: eventos processados, latência média, score médio

8. **Resetar Demo**
   - Clique em "Resetar Demo" para limpar todos os dados
   - Sistema volta ao estado inicial

---

## 📂 Estrutura do Projeto

```
wellbeing360-demo/
├── public/                    # Arquivos estáticos
├── src/
│   ├── components/           # Componentes React
│   │   ├── SectionCard.jsx   # Card container genérico
│   │   ├── Sidebar.jsx       # Navegação lateral
│   │   ├── SensorsPanel.jsx  # Painel de sensores IoT
│   │   ├── VisionPanel.jsx   # Painel de visão computacional
│   │   ├── NeuromorphicPanel.jsx  # Stats neuromórfico
│   │   ├── RpaPanel.jsx      # Triagem RPA/NLP
│   │   ├── PriorityPanel.jsx # Fila prioritária
│   │   ├── MentorPanel.jsx   # Chat com mentor IA
│   │   ├── CalendarPanel.jsx # SmartMeeting
│   │   └── Toast.jsx         # Notificações
│   ├── mocks/
│   │   └── sensors.js        # Dados simulados de sensores
│   ├── App.jsx               # Componente principal
│   ├── main.jsx              # Entry point
│   └── index.css             # Estilos globais
├── tests/
│   ├── unit/                 # Testes unitários
│   └── e2e/                  # Testes end-to-end
├── package.json
├── vite.config.js
├── tailwind.config.cjs
├── playwright.config.js
└── README.md
```

---

## 🔧 Configurações Importantes

### Constantes Configuráveis (src/App.jsx)

```javascript
const SCORES = {
  vision_fall: 95,      // Score para quedas
  hr_spike: 88,         // Score para pico de FC
  message_P1: 90,       // Score para mensagens P1
  posture_risk: 45,     // Score para risco postural
};

const LATENCY_MIN = 50;       // Latência mínima (ms)
const LATENCY_MAX = 110;      // Latência máxima (ms)
const MAX_QUEUE_LENGTH = 10;  // Máximo de casos na fila
```

### Classificação de Mensagens (RPA/NLP)

- **P1 (Urgente)**: Palavras-chave → "não dou conta", "choro", "suicid"
  - Ação: Contato RH imediato
  
- **P2 (Importante)**: Palavras-chave → "cansad", "folga", "estress"
  - Ação: Sugestão de pausa

- **P4 (Normal)**: Demais mensagens
  - Ação: Resposta automática

---

## 📄 Arquivo de Referência Local

O sistema faz referência ao arquivo local de documentação:

**Caminho**: `/mnt/data/Resumao.txt`

Um link para este arquivo está disponível na sidebar do aplicativo.

---

## ✅ Critérios de Aceite (QA)

- [x] `npm run dev` inicia sem erros no console
- [x] UI carrega corretamente e é responsiva
- [x] Todas as Ações Rápidas funcionam e exibem toast
- [x] Dados dos sensores atualizam automaticamente (~3.5s)
- [x] Classificação de mensagens funciona corretamente (P1/P2/P4)
- [x] Fila prioritária ordena por score descendente
- [x] Testes unitários passam (`npm run test`)
- [x] Testes E2E passam (`npm run e2e`)
- [x] Nenhum erro de sintaxe JSX no build
- [x] Acessibilidade: navegação por teclado funcional

---

## 🎨 Design e Acessibilidade

- Paleta de cores suave (Sky/Amber/Emerald)
- Cards com sombra suave e bordas arredondadas
- Animações CSS (fade-in/slide-in) para feedback visual
- Todos os botões têm `type="button"` explícito
- Foco visível para navegação por teclado
- Contraste adequado para legibilidade

---

## 🐛 Debug

O sistema inclui logs de debug no console do navegador:

```javascript
console.debug('Evento processado:', { eventType, score, latency });
```

Útil para desenvolvimento e troubleshooting.

---

## 📦 Scripts Disponíveis

| Script | Descrição |
|--------|-----------|
| `npm run dev` | Inicia servidor de desenvolvimento |
| `npm run build` | Cria build de produção |
| `npm run preview` | Preview do build |
| `npm run test` | Executa testes unitários |
| `npm run test:watch` | Testes em modo watch |
| `npm run e2e` | Executa testes E2E |
| `npm run lint` | Verifica código com ESLint |
| `npm run format` | Formata código com Prettier |

---

## 🤝 Contribuindo

Este é um projeto demonstrativo. Para sugestões ou melhorias:

1. Faça fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/nova-feature`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova feature'`)
4. Push para a branch (`git push origin feature/nova-feature`)
5. Abra um Pull Request

---

## 📝 Licença

Este projeto é um demo/POC para fins de apresentação e demonstração.

---

## 📧 Contato

Para dúvidas ou mais informações sobre o projeto, consulte a documentação interna ou entre em contato com a equipe de desenvolvimento.

---

**Última atualização**: Novembro 2024