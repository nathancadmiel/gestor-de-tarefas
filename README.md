# Gestor de Tarefas

Projeto de gerenciamento de tarefas estruturado em monorepo, dividindo o front-end (Next.js) e o back-end (NestJS) no mesmo repositório.

## Tecnologias utilizadas

**Front-end**
- React / Next.js
- TypeScript

**Back-end**
- NestJS / Node.js
- TypeScript
- JWT (`@nestjs/jwt`) e `bcrypt` para autenticação e criptografia de senhas
- `class-validator` e `class-transformer` para validação dos dados (DTOs)
- `@nestjs/config` para gerenciamento de variáveis de ambiente

**QA e Versionamento**
- Postman (testes manuais de rotas, payloads e status HTTP)
- Git e GitHub (padrão Conventional Commits: `feat`, `fix`, `style`, `chore`)

## O que já foi implementado

### Front-end
- Tela de login com validação de campos e proteção de rotas privadas.
- Listagem e cards de tarefas com etiquetas de prioridade (Alta, Média, Baixa).
- CRUD completo de tarefas via modal (criar, editar, excluir e marcar como concluída).

### Back-end
- Estruturação da API REST em módulos (`Users` e `Tasks`) com resolução de dependência circular (`forwardRef`).
- CRUD de usuários e tarefas (`GET`, `POST`, `PATCH`, `DELETE`) com validação via DTOs.
- Autenticação com hash de senha (`bcrypt`) e geração de token JWT.
- Proteção de rotas privadas usando `AuthGuard` (validação do header `Authorization: Bearer`).
- Configuração de CORS (`enableCors`) e porta dinâmica via arquivo `.env`.

## Estrutura do repositório

```text
gestor-de-tarefas-novo/
├── backend/    # API REST em NestJS
└── frontend/   # Aplicação web em Next.js
```

## Como rodar o projeto localmente

### 1. Clonar o repositório
```bash
git clone https://github.com/nathancadmiel/gestor-de-tarefas-novo.git
cd gestor-de-tarefas-novo
```

### 2. Rodar o Back-end
```bash
cd backend
npm install
```
Crie um arquivo `.env` na raiz da pasta `backend/` com as suas variáveis (ex: `PORT=3000` e `JWT_SECRET=sua_chave`) e inicie o servidor:
```bash
npm run start:dev
```

### 3. Rodar o Front-end
Em outro terminal:
```bash
cd frontend
npm install
npm run dev
```
