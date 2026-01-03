# Smart Fridge & Lavateria Control System

Sistema completo para gerenciamento de geladeiras e dispensers inteligentes com pagamento via PIX/Cartão (Infinity Pay) e controle via IoT (Tuya Cloud).

## 🚀 Arquitetura

O projeto é dividido em três camadas principais:
- **Frontend**: Aplicação React com Vite e TailwindCSS para interface do usuário.
- **Backend**: Servidor Node.js com Express e SQLite para gestão de pedidos e integração.
- **IoT Control**: Integração com a Tuya Cloud API para acionamento de relés físicos.

## 🛠️ Tecnologias Utilizadas

- **Core**: Node.js, React, JavaScript (ESM)
- **Estilização**: Tailwind CSS, Lucide React
- **Banco de Dados**: SQLite3, Sequelize (ORM)
- **Pagamentos**: Infinity Pay API
- **IoT**: Tuya Cloud SDK / OpenAPI
- **Testes**: Vitest (Backend)
- **CI/CD**: GitHub Actions

## 📦 Estrutura do Projeto

```text
├── backend/            # Servidor Express e Modelos
├── frontend/           # Aplicação React (interface cliente)
├── tools/              # Scripts de diagnóstico e utilitários
├── docs/               # Documentação detalhada e guias
└── legacy/             # Código legado e versões anteriores
```

## ⚙️ Configuração

### 1. Backend
Navegue até a pasta `backend/`, crie um arquivo `.env` baseado no `.env.example` e preencha as credenciais:
```bash
cd backend
npm install
npm run dev
```

### 2. Frontend
Navegue até a pasta `frontend/`, instale as dependências e inicie o ambiente de desenvolvimento:
```bash
cd frontend
npm install
npm run dev
```

## 🔒 Variáveis de Ambiente Necessárias

Certifique-se de configurar as seguintes variáveis no seu `backend/.env`:
- `TUYA_CLIENT_ID`: ID do projeto no portal Tuya IoT.
- `TUYA_SECRET`: Secret do projeto Tuya.
- `TUYA_DEVICE_ID`: ID do relé inteligente vinculado à conta Tuya.
- `INFINITE_PAY_HANDLE`: Seu handle da Infinity Pay para geração de links.
- `RELAY_ON_DURATION`: Tempo (em segundos) que a geladeira deve permanecer aberta após o pagamento.

## 🧪 Camada de Testes

O projeto conta com testes unitários no backend para validar o cálculo de assinaturas e lógica de controle.
Execute os testes com:
```bash
cd backend
npm test
```

## 🔄 CI/CD

O projeto utiliza **GitHub Actions** para:
1. Validar a instalação de dependências.
2. Executar testes automatizados no backend.
3. Verificar a integridade do build do frontend.

O workflow é disparado automaticamente em cada `push` ou `pull request` para as branches `main` ou `master`.

## 📄 Licença

Este projeto é de uso exclusivo e privado.
