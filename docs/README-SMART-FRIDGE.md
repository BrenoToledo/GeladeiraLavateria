# Smart Fridge 🥤❄️

Aplicação web completa para geladeira inteligente com pagamento via Infinity Pay e controle via Tuya.

## 🎯 Funcionalidades

- ✅ Catálogo de produtos com design moderno
- ✅ Carrinho de compras interativo
- ✅ Integração com Infinity Pay para pagamentos
- ✅ Desbloqueio automático da geladeira via Tuya após pagamento
- ✅ Interface responsiva e intuitiva

## 🛠️ Stack Tecnológica

### Frontend
- **React** - Biblioteca UI
- **Vite** - Build tool
- **TailwindCSS** - Estilização
- **Lucide React** - Ícones
- **React Router** - Roteamento

### Backend
- **Node.js** - Runtime
- **Express** - Framework web
- **Tuya SDK** - Controle de dispositivos IoT

## 📋 Pré-requisitos

- Node.js 16+ instalado
- Conta Tuya Cloud com credenciais
- Dispositivo Tuya configurado (relé/smart switch)

## 🚀 Instalação e Configuração

### 1. Backend

```bash
cd backend
npm install
```

Crie um arquivo `.env` baseado no `.env.example`:

```env
TUYA_CLIENT_ID=your_client_id_here
TUYA_SECRET=your_secret_here
TUYA_DEVICE_ID=your_device_id_here
TUYA_REGION=us

PORT=8000
FRONTEND_URL=http://localhost:5173
```

### 2. Frontend

```bash
cd frontend
npm install
```

## 🎮 Executando o Projeto

### Opção 1: Desenvolvimento (2 terminais)

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

Acesse: http://localhost:5173

### Opção 2: Script único (recomendado)

Crie um arquivo `start-dev.bat` na raiz do projeto:

```batch
@echo off
start cmd /k "cd backend && npm run dev"
timeout /t 2 /nobreak
start cmd /k "cd frontend && npm run dev"
```

Execute: `start-dev.bat`

## 📱 Fluxo de Uso

1. **Escaneie o QR Code** que aponta para a URL da aplicação
2. **Escolha os produtos** e adicione ao carrinho
3. **Preencha seus dados** (nome, telefone, email)
4. **Clique em "Pagar"** - será redirecionado para o app Infinity Pay
5. **Complete o pagamento** no Infinity Pay
6. **Retorna automaticamente** para a tela de sucesso
7. **Geladeira é desbloqueada** automaticamente via Tuya
8. **Retire seus produtos!**

## 🔐 Segurança

⚠️ **Nota de Segurança (MVP)**: 
Na versão atual, o desbloqueio ocorre quando o usuário acessa a página de sucesso. Em produção, implemente:

- Webhook do Infinity Pay para verificar pagamento
- Token único por transação
- Validação server-side antes de desbloquear

## 📦 Deploy

### Vercel (Recomendado)

**Frontend:**
```bash
cd frontend
npm run build
vercel deploy
```

**Backend:**
```bash
cd backend
vercel deploy
```

Configure as variáveis de ambiente no painel da Vercel.

### Outras opções
- Railway
- Render
- Heroku
- Digital Ocean

## 🎨 Customização

### Adicionar/Remover Produtos

Edite `frontend/src/data/products.js`:

```javascript
{
  id: 'produto-id',
  name: 'Nome do Produto',
  price: 10.00,
  category: 'Categoria',
  image: '🎉',
  description: 'Descrição'
}
```

### Personalizar Cores

Edite `frontend/tailwind.config.js` para ajustar o tema de cores.

## 🐛 Troubleshooting

### Erro: "Tuya connection failed"
- Verifique as credenciais no `.env`
- Confirme a região correta (us, eu, cn, in)
- Teste a conexão com a Tuya Cloud

### Erro: "Payment URL not working"
- Verifique se o app Infinity Pay está instalado
- Teste o deeplink em um dispositivo móvel

### CORS Error
- Confirme que `FRONTEND_URL` no backend está correto
- Verifique se ambos servidores estão rodando

## 📄 Licença

MIT

## 👨‍💻 Autor

Desenvolvido com ❤️ para facilitar vendas em geladeiras inteligentes.
