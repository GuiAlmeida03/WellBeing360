<div align="center">

# 🏥 WellBeing360 Demo Frontend

### Sistema Inteligente de Monitoramento de Bem-Estar Corporativo

[![Node Version](https://img.shields.io/badge/node-%3E%3D18.x-brightgreen)](https://nodejs.org/)
[![npm Version](https://img.shields.io/badge/npm-%3E%3D9.x-blue)](https://www.npmjs.com/)
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-Latest-646CFF?logo=vite)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.x-38B2AC?logo=tailwind-css)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/license-Demo%2FPOC-orange)](LICENSE)

[🚀 Quick Start](#-quick-start) • [📖 Documentação](#-estrutura-do-projeto) • [🧪 Testes](#-testes) • [🤝 Contribuir](#-contribuindo)

</div>

---

## 📑 Índice

- [Sobre o Projeto](#-sobre-o-projeto)
- [Funcionalidades](#-funcionalidades-principais)
- [Tecnologias](#️-stack-tecnológica)
- [Pré-requisitos](#-pré-requisitos)
- [Quick Start](#-quick-start)
- [Estrutura do Projeto](#-estrutura-do-projeto)
- [Configurações](#-configurações-avançadas)
- [Testes](#-testes)
- [Scripts Disponíveis](#-scripts-npm-disponíveis)
- [Design e Acessibilidade](#-design-e-acessibilidade)
- [Troubleshooting](#-troubleshooting--debug)
- [Critérios de Aceite](#-critérios-de-aceite-qa)
- [Contribuindo](#-contribuindo)
- [Contato](#-contato)

---

## 🎯 Sobre o Projeto

O **WellBeing360** é uma **prova de conceito (POC)** que demonstra como tecnologias emergentes podem ser integradas para criar um ecossistema inteligente de monitoramento de saúde física e mental no ambiente corporativo.

### 💡 Proposta de Valor

Este sistema demonstra a convergência de múltiplas tecnologias para:

- ⚡ **Identificar situações de risco em tempo real** através de análise multimodal
- 🤖 **Automatizar triagem e resposta** com Processamento de Linguagem Natural
- 🧠 **Suportar emocionalmente colaboradores** com IA empática
- 📊 **Otimizar rotinas corporativas** baseado em indicadores de bem-estar
- 🔒 **Garantir privacidade** através de processamento neuromórfico edge

> **⚠️ Importante**: Este é um **sistema demonstrativo**. Todos os dados são simulados/emulados. Não há hardware real conectado.

---

## 🌟 Funcionalidades Principais

<table>
<tr>
<td width="50%">

### 📱 IoT Wearables
Monitoramento contínuo de métricas vitais:
- Frequência Cardíaca (BPM)
- Variabilidade da FC (HRV)
- Contador de Passos
- Análise Postural em Tempo Real

</td>
<td width="50%">

### 👁️ Visão Computacional
Detecção automática de eventos críticos:
- Quedas e Desmaios
- Comportamentos Anormais
- Análise de Expressões Faciais
- Alerta Automático de Emergência

</td>
</tr>
<tr>
<td width="50%">

### ⚡ Processamento Neuromórfico
Análise edge com ultra-baixa latência:
- Inferência < 110ms
- Eficiência Energética
- Processamento Local (Privacidade)
- Dashboards de Performance

</td>
<td width="50%">

### 🤖 RPA + NLP
Triagem inteligente de comunicações:
- Classificação Automática (P1/P2/P4)
- Detecção de Sinais de Alerta
- Roteamento por Prioridade
- Fila Inteligente de Casos

</td>
</tr>
<tr>
<td width="50%">

### 💬 IA Mentor
Assistente empático 24/7:
- Suporte Emocional Personalizado
- Conversação Natural
- Recursos de Autocuidado
- Escalação para Profissionais

</td>
<td width="50%">

### 📅 SmartMeeting
Gestão inteligente de agenda:
- Reagendamento Baseado em Bem-Estar
- Priorização Automática
- Sugestão de Pausas
- Otimização de Carga Cognitiva

</td>
</tr>
</table>

---

## 🛠️ Stack Tecnológica

### Core
- **[Vite](https://vitejs.dev/)** - Build tool com HMR ultra-rápido
- **[React 18](https://react.dev/)** - Framework UI com Concurrent Features
- **[JavaScript ESM](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules)** - Módulos nativos

### Styling
- **[Tailwind CSS](https://tailwindcss.com/)** - Utility-first CSS framework
- **[PostCSS](https://postcss.org/)** - Transformação de CSS

### Quality Assurance
- **[Jest](https://jestjs.io/)** - Framework de testes unitários
- **[React Testing Library](https://testing-library.com/react)** - Testes de componentes
- **[Playwright](https://playwright.dev/)** - Testes end-to-end
- **[ESLint](https://eslint.org/)** - Linting de código
- **[Prettier](https://prettier.io/)** - Formatação de código

---

## ⚙️ Pré-requisitos

Certifique-se de ter instalado:

| Ferramenta | Versão Mínima | Verificar Versão |
|------------|---------------|------------------|
| **Node.js** | 18.x | `node --version` |
| **npm** | 9.x | `npm --version` |

### Instalação Recomendada

```bash
# Via nvm (Node Version Manager)
nvm install 18
nvm use 18

# Verificar instalação
node --version  # deve exibir v18.x.x
npm --version   # deve exibir 9.x.x
```

---

## 🚀 Quick Start

### Instalação e Execução (3 passos)

```bash
# 1️⃣ Clonar o repositório (ou extrair o ZIP)
git clone <repository-url>
cd wellbeing360-demo

# 2️⃣ Instalar dependências
npm install

# 3️⃣ Iniciar servidor de desenvolvimento
npm run dev
```

🎉 **Pronto!** Acesse: **http://localhost:3000**

### Build de Produção

```bash
# Criar build otimizado
npm run build

# Testar build localmente
npm run preview
```

O build será gerado na pasta `dist/` pronto para deploy.

---

## 📂 Estrutura do Projeto

```
wellbeing360-demo/
│
├── 📁 public/                        # Assets estáticos (ícones, imagens)
│
├── 📁 src/                           # Código-fonte da aplicação
│   ├── 📁 components/                # Componentes React
│   │   ├── SectionCard.jsx          # 🎴 Container genérico para seções
│   │   ├── Sidebar.jsx              # 🧭 Barra de navegação lateral
│   │   ├── SensorsPanel.jsx         # 📱 Painel de sensores IoT
│   │   ├── VisionPanel.jsx          # 👁️ Painel de visão computacional
│   │   ├── NeuromorphicPanel.jsx    # ⚡ Métricas de processamento
│   │   ├── RpaPanel.jsx             # 🤖 Triagem RPA/NLP
│   │   ├── PriorityPanel.jsx        # 📋 Fila prioritária de casos
│   │   ├── MentorPanel.jsx          # 💬 Chat com mentor IA
│   │   ├── CalendarPanel.jsx        # 📅 Sistema SmartMeeting
│   │   └── Toast.jsx                # 🔔 Sistema de notificações
│   │
│   ├── 📁 mocks/                     # Dados simulados
│   │   └── sensors.js               # 📊 Gerador de dados de sensores
│   │
│   ├── App.jsx                      # 🏠 Componente raiz da aplicação
│   ├── main.jsx                     # 🚪 Entry point do React
│   └── index.css                    # 🎨 Estilos globais + Tailwind
│
├── 📁 tests/                         # Suíte de testes
│   ├── 📁 unit/                      # Testes unitários (Jest)
│   └── 📁 e2e/                       # Testes end-to-end (Playwright)
│
├── 📄 package.json                   # Dependências e scripts
├── 📄 vite.config.js                 # Configuração do Vite
├── 📄 tailwind.config.cjs            # Configuração do Tailwind
├── 📄 playwright.config.js           # Configuração do Playwright
├── 📄 .eslintrc.js                   # Regras de linting
├── 📄 .prettierrc                    # Regras de formatação
└── 📄 README.md                      # 📖 Este arquivo
```

### Componentes Principais

| Componente | Responsabilidade | Props Principais |
|------------|------------------|------------------|
| `App.jsx` | Orquestração geral, state management | - |
| `SectionCard` | Layout reutilizável para seções | `title`, `icon`, `children` |
| `SensorsPanel` | Display de métricas IoT | `data` |
| `VisionPanel` | Feed de eventos de visão | `events` |
| `RpaPanel` | Interface de triagem de mensagens | `onClassify` |
| `PriorityPanel` | Fila ordenada por score | `queue`, `onAction` |
| `MentorPanel` | Chat conversacional | `messages`, `onSend` |
| `CalendarPanel` | Gestão de reuniões | `meetings`, `onReschedule` |

---

## 🔧 Configurações Avançadas

### Constantes Configuráveis

Localizadas em `src/App.jsx` para fácil ajuste:

```javascript
// Scores de priorização (0-100)
const SCORES = {
  vision_fall: 95,      // ⚠️ Detecção de queda (Crítico)
  hr_spike: 88,         // 💓 Pico anormal de FC (Alto)
  message_P1: 90,       // 🚨 Mensagem urgente (Alto)
  posture_risk: 45,     // 🪑 Risco postural (Médio)
};

// Performance do sistema neuromórfico
const LATENCY_MIN = 50;       // Latência mínima (ms)
const LATENCY_MAX = 110;      // Latência máxima (ms)

// Gerenciamento de fila
const MAX_QUEUE_LENGTH = 10;  // Máximo de casos simultâneos
```

### Sistema de Classificação RPA/NLP

O sistema analisa mensagens e classifica automaticamente:

<table>
<thead>
<tr>
<th>Prioridade</th>
<th>Palavras-chave</th>
<th>Score</th>
<th>Ação Automática</th>
</tr>
</thead>
<tbody>
<tr>
<td>🔴 <strong>P1 - Urgente</strong></td>
<td>
"não dou conta"<br>
"choro"<br>
"suicid"<br>
"quero desistir"
</td>
<td>90</td>
<td>
✅ Contato RH imediato<br>
✅ Notificação de supervisor<br>
✅ Protocolo de crise
</td>
</tr>
<tr>
<td>🟡 <strong>P2 - Importante</strong></td>
<td>
"cansad"<br>
"folga"<br>
"estress"<br>
"sobrecarregad"
</td>
<td>60-70</td>
<td>
💡 Sugestão de pausa<br>
💡 Recursos de autocuidado<br>
💡 Agendamento mentor
</td>
</tr>
<tr>
<td>⚪ <strong>P4 - Normal</strong></td>
<td>Demais mensagens</td>
<td>10-30</td>
<td>
📧 Resposta automática<br>
📧 FAQ e recursos
</td>
</tr>
</tbody>
</table>

### Arquivo de Referência Local

O sistema faz referência à documentação técnica completa:

**📁 Caminho**: `/mnt/data/Resumao.txt`

> Um link para este arquivo está disponível na sidebar da aplicação para consulta rápida.

---

## 🧪 Testes

### Testes Unitários (Jest + React Testing Library)

```bash
# Executar todos os testes unitários
npm run test

# Modo watch (re-executa em mudanças)
npm run test:watch

# Com cobertura de código
npm run test:coverage
```

**Cobertura**: Componentes individuais, funções utilitárias, lógica de negócio

### Testes End-to-End (Playwright)

```bash
# Executar testes E2E
npm run e2e

# Com interface visual
npm run e2e:ui

# Modo debug
npm run e2e:debug
```

**Cobertura**: Fluxos completos de usuário, integrações entre componentes

> 💡 **Nota**: Os testes E2E iniciam automaticamente o servidor de desenvolvimento na porta configurada.

### Estrutura de Testes

```
tests/
├── unit/
│   ├── components/
│   │   ├── SensorsPanel.test.jsx
│   │   ├── RpaPanel.test.jsx
│   │   └── ...
│   └── utils/
│       └── calculations.test.js
└── e2e/
    ├── user-flow.spec.js
    ├── alerts.spec.js
    └── accessibility.spec.js
```

---

## 📜 Scripts NPM Disponíveis

| Comando | Descrição | Quando Usar |
|---------|-----------|-------------|
| `npm run dev` | Inicia servidor de desenvolvimento | Desenvolvimento local |
| `npm run build` | Cria build de produção otimizado | Deploy para produção |
| `npm run preview` | Preview do build de produção | Testar antes do deploy |
| `npm test` | Executa testes unitários (uma vez) | CI/CD, validação |
| `npm run test:watch` | Testes em modo watch | Desenvolvimento TDD |
| `npm run test:coverage` | Testes com relatório de cobertura | Análise de qualidade |
| `npm run e2e` | Executa testes end-to-end | Validação de fluxos |
| `npm run e2e:ui` | Testes E2E com interface | Debug de testes |
| `npm run lint` | Verifica código com ESLint | Code review, CI |
| `npm run lint:fix` | Corrige problemas automaticamente | Limpeza de código |
| `npm run format` | Formata código com Prettier | Padronização |
| `npm run format:check` | Verifica formatação | CI/CD |

---

## 🎨 Design e Acessibilidade

### Princípios de Design

- **🎨 Paleta de Cores Suave**: Sky/Amber/Emerald para reduzir fadiga visual
- **🔲 Cards com Hierarquia Visual**: Sombras suaves e bordas arredondadas
- **✨ Micro-animações**: Fade-in/slide-in para feedback visual suave
- **📱 Mobile-First**: Layout responsivo com breakpoints Tailwind

### Acessibilidade (WCAG 2.1 AA)

✅ **Conformidades Implementadas**:

- Navegação completa por teclado (Tab, Enter, Esc)
- Atributos ARIA para leitores de tela
- Contraste de cores adequado (mínimo 4.5:1)
- Todos os botões com `type="button"` explícito
- Foco visível em todos os elementos interativos
- Labels descritivos em formulários
- Textos alternativos em ícones

### Temas de Cores

```css
/* Primárias */
--primary-light: theme('colors.sky.100')
--primary: theme('colors.sky.500')
--primary-dark: theme('colors.sky.700')

/* Status */
--success: theme('colors.emerald.500')
--warning: theme('colors.amber.500')
--danger: theme('colors.red.500')
--info: theme('colors.blue.500')
```

---

## 🐛 Troubleshooting & Debug

### Logs de Debug

O sistema inclui logs detalhados no console do navegador:

```javascript
// Eventos processados
console.debug('Evento processado:', { 
  eventType, 
  score, 
  latency,
  timestamp 
});

// Estado da aplicação
console.debug('Estado atualizado:', { 
  queueLength, 
  activeAlerts 
});
```

### Problemas Comuns

<details>
<summary><strong>❌ Erro: "Cannot find module" ao executar npm run dev</strong></summary>

**Solução**: 
```bash
# Limpar cache e reinstalar
rm -rf node_modules package-lock.json
npm install
```
</details>

<details>
<summary><strong>❌ Porta 3000 já está em uso</strong></summary>

**Solução**:
```bash
# Opção 1: Encerrar processo na porta
lsof -ti:3000 | xargs kill -9

# Opção 2: Usar porta alternativa
PORT=3001 npm run dev
```
</details>

<details>
<summary><strong>❌ Testes E2E falhando</strong></summary>

**Solução**:
```bash
# Reinstalar browsers do Playwright
npx playwright install

# Verificar se o servidor dev está rodando
npm run dev & npm run e2e
```
</details>

<details>
<summary><strong>⚠️ Performance ruim no navegador</strong></summary>

**Checklist**:
- ✅ Usar Chrome/Edge em modo normal (não incógnito)
- ✅ Desabilitar extensões desnecessárias
- ✅ Verificar `console.debug` - remover em produção
- ✅ Atualizar para build de produção (`npm run build`)
</details>

### Modo de Desenvolvimento Avançado

```bash
# Com debug verbose
DEBUG=* npm run dev

# Com source maps inline
npm run dev -- --sourcemap

# Analisar bundle size
npm run build -- --report
```

---

## ✅ Critérios de Aceite (QA)

### Checklist de Qualidade

#### Funcionalidade
- [x] `npm run dev` inicia sem erros no console
- [x] UI carrega completamente em < 3 segundos
- [x] Todas as Ações Rápidas funcionam e exibem toast
- [x] Dados dos sensores atualizam automaticamente (~3.5s)
- [x] Classificação de mensagens funciona corretamente (P1/P2/P4)
- [x] Fila prioritária ordena por score descendente
- [x] Chat do Mentor IA responde adequadamente
- [x] SmartMeeting permite reagendamento

#### Qualidade de Código
- [x] Testes unitários passam (`npm run test`)
- [x] Testes E2E passam (`npm run e2e`)
- [x] Sem erros de sintaxe JSX no build
- [x] ESLint passa sem warnings
- [x] Prettier formatação consistente

#### UX/UI
- [x] Layout responsivo (mobile, tablet, desktop)
- [x] Animações suaves sem jank
- [x] Feedback visual em todas as ações
- [x] Estados de loading visíveis

#### Acessibilidade
- [x] Navegação por teclado funcional
- [x] Leitores de tela compatíveis
- [x] Contraste de cores adequado
- [x] Foco visível em elementos interativos

#### Performance
- [x] Lighthouse score > 90
- [x] First Contentful Paint < 1.5s
- [x] Time to Interactive < 3s
- [x] Bundle size < 500KB (gzipped)

---

## 🤝 Contribuindo

Este é um projeto demonstrativo, mas contribuições são bem-vindas para melhorias!

### Como Contribuir

1. **🍴 Fork** o projeto

2. **🌿 Crie uma branch** para sua feature
   ```bash
   git checkout -b feature/minha-nova-feature
   ```

3. **💻 Desenvolva** seguindo as convenções do projeto
   - Use Prettier para formatação
   - Escreva testes para novas funcionalidades
   - Atualize a documentação se necessário

4. **✅ Teste** suas mudanças
   ```bash
   npm run test
   npm run e2e
   npm run lint
   ```

5. **📝 Commit** suas mudanças
   ```bash
   git commit -m 'feat: adiciona nova feature X'
   ```
   
   Convenção de commits:
   - `feat:` Nova funcionalidade
   - `fix:` Correção de bug
   - `docs:` Alterações na documentação
   - `style:` Formatação de código
   - `refactor:` Refatoração de código
   - `test:` Adição/alteração de testes
   - `chore:` Mudanças em build/config

6. **🚀 Push** para sua branch
   ```bash
   git push origin feature/minha-nova-feature
   ```

7. **🔀 Abra um Pull Request** descrevendo:
   - O que foi alterado
   - Por que foi alterado
   - Como testar

### Code Review

Todos os PRs passam por:
- ✅ Revisão de código
- ✅ Execução de testes automatizados
- ✅ Verificação de acessibilidade
- ✅ Análise de performance

---

## 📝 Licença

Este projeto é um **demo/POC** para fins de apresentação e demonstração acadêmica.

**Uso**: Livre para fins educacionais e de demonstração.

---

## 📧 Contato

### Suporte e Dúvidas

- 📖 **Documentação Interna**: Consulte `/mnt/data/Resumao.txt`
- 💬 **Issues**: Abra uma issue no repositório para reportar bugs ou sugerir melhorias
- 📧 **Email**: Entre em contato com a equipe de desenvolvimento

### Equipe de Desenvolvimento

Para mais informações sobre o projeto WellBeing360, entre em contato com o time responsável.

---

<div align="center">

### 🌟 Projeto desenvolvido para demonstração de integração de tecnologias emergentes em saúde corporativa

**Última atualização**: Novembro 2024

---

**[⬆ Voltar ao topo](#-wellbeing360-demo-frontend)**

</div>
