# Modularização, Componentes e Microsserviços

Aplicação didática feita com HTML, CSS e JavaScript puro para explicar, de forma visual e navegável, a diferença entre modularização, componentes e microsserviços.

## Objetivo

Este projeto foi criado para acompanhar um artigo técnico e transformar os conceitos em uma experiência prática. A interface segue uma estética simples, próxima de um wireframe navegável, com textos explicativos e exemplos de código dentro das páginas.

## O Que o Projeto Demonstra

### Modularização
O código foi dividido por responsabilidade.

- `router.js` trata a rota atual.
- `state.js` guarda o estado simples da aplicação.
- `views.js` monta as páginas.
- `services/` separa os serviços simulados.
- `components/` guarda blocos visuais reutilizáveis.

### Componentes
Os cartões e blocos de conteúdo são gerados por funções reutilizáveis em JavaScript puro.

### Microsserviços
Os arquivos em `js/services` simulam serviços independentes de negócio.

- Autenticação
- Pedidos
- Pagamentos
- Notificações

Em um cenário real, esses serviços poderiam estar em APIs ou containers separados. Aqui eles foram simulados para manter o projeto leve e fácil de executar.

## Estrutura do Projeto

```text
modularizacao-componentes-microservicos-demo/
├── index.html
├── styles.css
├── README.md
├── LICENSE
└── js/
    ├── app.js
    ├── router.js
    ├── state.js
    ├── views.js
    ├── components/
    │   ├── cards.js
    │   └── codeBlock.js
    └── services/
        ├── authService.js
        ├── ordersService.js
        ├── paymentsService.js
        └── notificationsService.js
```

## Como Executar

Como o projeto usa módulos ES, abra com um servidor local.

### Opção, VS Code Live Server

Abra a pasta no VS Code e rode com a extensão Live Server.

## Rotas da Aplicação

- `#/` Visão geral
- `#/modularizacao` Explicação e exemplo de modularização
- `#/componentes` Explicação e exemplo de componentes
- `#/microservicos` Explicação e exemplo de microsserviços
- `#/codigo` Estrutura do projeto e leitura orientada do código

## Tecnologias

- HTML5
- CSS3
- JavaScript ES Modules

## Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE`.
