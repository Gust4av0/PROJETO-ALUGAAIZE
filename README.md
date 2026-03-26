# ALUGA AÍ ZÉ - SISTEMA DE ALUGUÉIS DE CARRO

## 📌 Visão Geral
Aluga Aí Zé é um sistema completo de gerenciamento de aluguel de veículos. A aplicação permite:
- cadastrar categorias de veículos
- cadastrar locadoras
- cadastrar veículos
- gerenciar usuários
- realizar login e operações de aluguel (flujo admin atual)

Perfis suportados (planejado):
- ADMIN: gera registros de veículos, categorias e locadoras, além de operações de aluguel.
- CLIENTE: acesso para consultar e alugar veículos (ainda em evolução).

## 🖥️ Arquitetura
- `backend/`: API REST em Node.js + Express + TypeScript
- `frontend/`: SPA com React + TypeScript + Vite
- `docker-compose.yml`: orquestra backend + frontend + banco de dados

## 🛠️ Tecnologias
### Backend
- Node.js, Express, TypeScript
- Sequelize, MySQL
- JWT, bcrypt
- Jest (testes)
- dotenv

### Frontend
- React 18
- TypeScript
- Vite
- React Router
- Axios
- Context API
- Lucide React
- CSS (estilização por página)

## 🚀 Preparar o ambiente
### 1) Clonar repositório
```bash
git clone <url-do-repo>
cd PROJETO-ALUGAAIZE
```

### 2) Variáveis de ambiente
Crie arquivos `.env` em `backend/` com algo similar (ajuste conforme seu banco):
```
DB_HOST=localhost
DB_USER=root
DB_PASS=senha
DB_NAME=alugaaize
DB_PORT=3306
JWT_SECRET=sua_chave_secreta
PORT=3000
```

---
## 🧩 Rodando localmente (manual)
### Backend
```bash
cd backend
npm install
npm run dev
```
A API deve subir em `http://localhost:3000` (ou porta configurada). 

### Frontend
```bash
cd frontend
npm install
npm run dev
```
A app acessível em `http://localhost:5173` ou URL gerada.

---
## 🐳 Rodando com Docker Compose (recomendado)
```bash
docker-compose up --build
```
Com isso:
- backend em `http://localhost:3000` (se mapeado)
- frontend em `http://localhost:5173`
- MySQL com dados iniciais (sigas config `docker-compose.yml`)

---
## 🧪 Testes backend
```bash
cd backend
npm test
```

## 🔧 Endpoints principais (backend)
Vejas as rotas em `backend/src/routes/`:
- `/login` (POST)
- `/usuarios`
- `/categorias`
- `/locadoras`
- `/veiculos`
- `/aluguel`

Middleware de autenticação: `backend/src/middleware/authMiddleware.ts`

## 🎯 Fluxo de uso
1. Cadastro/Login de usuário em `frontend/src/pages/Login.tsx`.
2. Criar categorias e locadoras.
3. Cadastrar veículos.
4. Alugar veículo.
5. Acompanhar histórico em `Minha Conta`.

## 📝 Notas
- O projeto já implementa a maior parte das telas: login, cadastro, home, minha conta, categorias, locadoras e veículos.
- Melhoria futura: separar guias ADMIN/CLIENTE, validação mais robusta, uploads e filtros avançados.

---
## 📄 Contato
Se precisar, altere valores de configuração em `backend/src/config/database.ts` e `frontend/src/services/api.ts`.
