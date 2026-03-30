import { InfoCard, ServiceCard, LevelBox } from './components/cards.js';
import { CodeBlock } from './components/codeBlock.js';

export function homeView(services) {
  return `
    <section class="panel">
      <div class="hero-grid">
        <div>
          <h2>Resumo didático</h2>
          <p>Os três conceitos partem da mesma lógica, dividir para organizar melhor. A diferença está no nível da divisão. Modularização separa o código. Componentes se concentram na interface. Microsserviços separam capacidades de negócio em serviços independentes.</p>
          <div class="callout">
            <strong>Leitura rápida</strong>
            <p>Nem toda aplicação modular precisa de microsserviços. E todo microsserviço ainda precisa ser bem modularizado por dentro.</p>
          </div>
        </div>
        <div class="panel">
          <strong>O que esta aplicação demonstra</strong>
          <div class="explanation-list">
            <div class="explanation-item">A navegação é modular, com rotas simples baseadas em hash.</div>
            <div class="explanation-item">Os blocos visuais foram criados como componentes em JavaScript puro.</div>
            <div class="explanation-item">Os microsserviços são simulados com funções independentes no diretório <code>js/services</code>.</div>
          </div>
        </div>
      </div>
    </section>

    <section class="panel">
      <div class="diagram">
        <div class="diagram-column">
          <span class="label blue">FRONT-END</span>
          <div class="stack" style="margin-top:16px;">
            <div>
              <span class="diagram-title">MODULARIZAÇÃO</span>
              <p class="muted">Organização do código</p>
              <div class="file-list">
                <div class="file"><strong>auth.js</strong><p>Responsável por login e sessão.</p></div>
                <div class="file"><strong>api.js</strong><p>Centraliza chamadas ou regras de integração.</p></div>
                <div class="file"><strong>utils.js</strong><p>Funções auxiliares reutilizáveis.</p></div>
              </div>
            </div>
            <div>
              <span class="diagram-title">COMPONENTES</span>
              <p class="muted">Blocos de interface</p>
              <div class="component-list">
                ${InfoCard({ title: '<Card />', text: 'Bloco de conteúdo reutilizável.' })}
                ${InfoCard({ title: '<Button />', text: 'Botão reutilizado em diferentes telas.', tone: 'highlight' })}
                ${InfoCard({ title: '<Header />', text: 'Cabeçalho padronizado da aplicação.' })}
              </div>
            </div>
          </div>
        </div>

        <div class="arrow">→</div>

        <div class="diagram-column right">
          <span class="label yellow">BACK-END</span>
          <div class="stack" style="margin-top:16px;">
            <div>
              <span class="diagram-title">MICROSSERVIÇOS</span>
              <p class="muted">Serviços independentes de negócio</p>
              <div class="service-list">
                ${services.map((service) => ServiceCard({ title: service.service, text: service.detail })).join('')}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="panel">
      <h2>Nível de divisão</h2>
      <div class="levels">
        ${LevelBox({ title: 'Código', subtitle: 'Dentro da aplicação', className: 'code' })}
        ${LevelBox({ title: 'Interface', subtitle: 'Camada visual', className: 'interface' })}
        ${LevelBox({ title: 'Serviços', subtitle: 'Arquitetura distribuída', className: 'services' })}
      </div>
    </section>
  `;
}

export function modularizacaoView() {
  const code = `// auth.js\nexport function login(user) {\n  return { name: user, authenticated: true };\n}\n\n// utils.js\nexport function formatName(name) {\n  return name.toUpperCase();\n}\n\n// app.js\nimport { login } from './auth.js';\nimport { formatName } from './utils.js';\n\nconst user = login('Sandro');\nconsole.log(formatName(user.name));`;

  return `
    <section class="panel">
      <h2>Modularização em JavaScript puro</h2>
      <p>Modularização significa dividir responsabilidades. Em vez de colocar tudo em um arquivo gigante, cada parte do sistema ganha um arquivo próprio e um papel claro. Neste projeto, isso aparece em <code>router.js</code>, <code>state.js</code>, <code>views.js</code> e nos arquivos de serviços.</p>
      <div class="grid-2">
        <div>
          <h3>Vantagens práticas</h3>
          <div class="explanation-list">
            <div class="explanation-item">Facilita encontrar onde uma regra foi implementada.</div>
            <div class="explanation-item">Reduz repetição de código.</div>
            <div class="explanation-item">Melhora manutenção e testes.</div>
          </div>
        </div>
        <div>
          <h3>Exemplo simples</h3>
          ${CodeBlock(code)}
        </div>
      </div>
    </section>
  `;
}

export function componentesView() {
  const code = `function InfoCard({ title, text }) {\n  return \`\n    <article class="component">\n      <strong>\${title}</strong>\n      <p>\${text}</p>\n    </article>\n  \`;\n}\n\nconst html = InfoCard({\n  title: 'Card de Curso',\n  text: 'Mesmo componente, novo conteúdo.'\n});`;

  return `
    <section class="panel">
      <h2>Componentes com JavaScript puro</h2>
      <p>Componente é um bloco reutilizável de interface. Neste projeto, os cartões visuais são gerados por funções que recebem dados e devolvem HTML. Isso não depende de framework. É apenas JavaScript, organizado com clareza.</p>
      <div class="grid-2">
        <div>
          <h3>Exemplos visuais</h3>
          <div class="component-list">
            ${InfoCard({ title: 'Card de Curso', text: 'Pode aparecer na home, no painel ou na listagem.' })}
            ${InfoCard({ title: 'Card de Serviço', text: 'Mesmo padrão visual, outro conteúdo.', tone: 'highlight' })}
            ${InfoCard({ title: 'Card Explicativo', text: 'Útil para textos didáticos e documentação.' })}
          </div>
        </div>
        <div>
          <h3>Exemplo do componente</h3>
          ${CodeBlock(code)}
        </div>
      </div>
    </section>
  `;
}

export function microservicosView(services) {
  const code = `// ordersService.js\nexport async function getOrdersSummary() {\n  return new Promise((resolve) => {\n    setTimeout(() => {\n      resolve({\n        service: 'Pedidos',\n        status: 'online',\n        detail: '3 pedidos simulados encontrados.'\n      });\n    }, 210);\n  });\n}`;

  return `
    <section class="panel">
      <h2>Microsserviços, explicação simples</h2>
      <p>Nesta demonstração, os microsserviços aparecem como módulos independentes dentro de <code>js/services</code>. Cada arquivo simula um serviço específico de negócio. Em um sistema real, esses serviços poderiam estar em processos, servidores ou containers diferentes.</p>
      <div class="grid-2">
        <div>
          <h3>Serviços simulados ativos</h3>
          <div class="service-list">
            ${services.map((service) => ServiceCard({ title: `${service.service} · ${service.status}`, text: service.detail })).join('')}
          </div>
        </div>
        <div>
          <h3>Exemplo de serviço</h3>
          ${CodeBlock(code)}
        </div>
      </div>
      <div class="callout">
        <strong>Ponto importante</strong>
        <p>Aqui o objetivo é didático. O projeto simula o conceito sem exigir infraestrutura real. Isso permite entender o papel de cada serviço com linguagem simples.</p>
      </div>
    </section>
  `;
}

export function codigoView() {
  return `
    <section class="panel">
      <h2>Como o projeto aplica os 3 conceitos</h2>
      <div class="grid-3">
        <div class="mini-box">
          <strong>1. Modularização</strong>
          <p>O código está separado em arquivos por responsabilidade, como rotas, estado, visualização e serviços.</p>
        </div>
        <div class="mini-box">
          <strong>2. Componentes</strong>
          <p>Os cartões e blocos visuais são gerados por funções reutilizáveis em <code>js/components</code>.</p>
        </div>
        <div class="mini-box">
          <strong>3. Microsserviços</strong>
          <p>Os arquivos em <code>js/services</code> simulam serviços independentes de autenticação, pedidos, pagamentos e notificações.</p>
        </div>
      </div>
    </section>

    <section class="panel">
      <h2>Estrutura do projeto</h2>
      ${CodeBlock(`modularizacao-componentes-microservicos-demo/\n├── index.html\n├── styles.css\n├── README.md\n├── LICENSE\n└── js/\n    ├── app.js\n    ├── router.js\n    ├── state.js\n    ├── views.js\n    ├── components/\n    │   ├── cards.js\n    │   └── codeBlock.js\n    └── services/\n        ├── authService.js\n        ├── ordersService.js\n        ├── paymentsService.js\n        └── notificationsService.js`) }
    </section>

    <section class="panel">
      <h2>Leitura orientada do código</h2>
      <div class="explanation-list">
        <div class="explanation-item"><strong>app.js</strong><br />Carrega os serviços, identifica a rota e renderiza a tela correta.</div>
        <div class="explanation-item"><strong>views.js</strong><br />Concentra o HTML de cada página da aplicação.</div>
        <div class="explanation-item"><strong>components</strong><br />Mantém pequenos blocos reutilizáveis para evitar repetição visual.</div>
        <div class="explanation-item"><strong>services</strong><br />Representa a separação de responsabilidades por domínio de negócio.</div>
      </div>
    </section>
  `;
}
