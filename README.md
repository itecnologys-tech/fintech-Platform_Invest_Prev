# Plataforma de Investimentos

Uma aplicação web para simulação e gerenciamento de investimentos, desenvolvida com Node.js, React, PostgreSQL e Docker.

## Funcionalidades

- Registro e autenticação de usuários
- Verificação de email
- Redefinição de senha
- Configuração de parâmetros de investimento
- Simulação de investimentos
- Relatórios de desempenho
- Dashboard com métricas

## Tecnologias Utilizadas

- **Frontend**: React, React Router, Axios, React-Toastify
- **Backend**: Node.js, Express, Sequelize ORM
- **Banco de Dados**: PostgreSQL
- **Containerização**: Docker e Docker Compose

## Estrutura do Projeto

```
projeto-investimentos/
├── frontend/             # Aplicação React
├── backend/              # API Node.js/Express
│   ├── src/
│   │   ├── models/       # Modelos Sequelize
│   │   ├── routes/       # Rotas da API
│   │   ├── middleware/   # Middlewares
│   │   ├── services/     # Serviços
│   │   └── index.js      # Ponto de entrada
│   └── db/               # Scripts de banco de dados
└── docker-compose.yml    # Configuração Docker Compose
```

## Como Executar

### Pré-requisitos

- Docker e Docker Compose instalados

### Passos para Execução

1. Clone o repositório:
   ```
   git clone https://github.com/seu-usuario/plataforma-investimentos.git
   cd plataforma-investimentos
   ```

2. Inicie os containers:
   ```
   docker-compose up
   ```

3. Acesse a aplicação:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:3001

### Usuário Administrador Padrão

- **Email**: admin@example.com
- **Senha**: abc@1234

## Desenvolvimento

Para desenvolvimento local sem Docker:

1. Configure o banco de dados PostgreSQL
2. No diretório backend:
   ```
   npm install
   npm run dev
   ```
3. No diretório frontend:
   ```
   npm install
   npm start
   ```

## Licença

Este projeto está licenciado sob a licença MIT - veja o arquivo LICENSE para detalhes. 