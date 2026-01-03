# 🔧 Configuração do Backend

## Passo 1: Copiar credenciais Tuya

Você já tem um arquivo `.env` na raiz do projeto com as credenciais Tuya.
Copie essas credenciais para `backend/.env`:

```bash
# Windows PowerShell
Copy-Item .env backend/.env

# Ou manualmente:
# 1. Abra o arquivo .env na raiz
# 2. Copie TUYA_CLIENT_ID, TUYA_SECRET, TUYA_DEVICE_ID, TUYA_REGION
# 3. Cole em backend/.env
```

## Passo 2: Verificar backend/.env

O arquivo `backend/.env` deve conter:

```env
# Tuya Configuration
TUYA_CLIENT_ID=<seu_valor_aqui>
TUYA_SECRET=<seu_valor_aqui>
TUYA_DEVICE_ID=<seu_valor_aqui>
TUYA_REGION=us

# Server Configuration
PORT=8000
NODE_ENV=development

# Frontend URL (para CORS)
FRONTEND_URL=http://localhost:5173
```

## Passo 3: Testar conexão

Após configurar, rode:

```bash
cd backend
npm run dev
```

Se aparecer:
```
🚀 Smart Fridge API rodando em http://localhost:8000
```

Está funcionando! ✅

## Testes de API

### Teste 1: Health Check
```bash
curl http://localhost:8000/health
```

Resposta esperada:
```json
{"status":"healthy"}
```

### Teste 2: Status da Geladeira
```bash
curl http://localhost:8000/api/sales/status
```

Deve retornar o status do dispositivo Tuya.

### Teste 3: Desbloquear (cuidado!)
```bash
curl -X POST http://localhost:8000/api/sales/unlock
```

Isso vai REALMENTE ligar o relé!

## Problemas Comuns

### Erro: "No module named uvicorn"
Você está na pasta errada ou tentando rodar o backend Python antigo.
Use o **NOVO backend Node.js** em `backend/`!

### Erro: "Tuya authentication failed"
Credenciais inválidas. Verifique:
1. TUYA_CLIENT_ID correto
2. TUYA_SECRET correto
3. TUYA_REGION correto (us, eu, cn, in)

### Erro: "Device not found"
TUYA_DEVICE_ID incorreto. Verifique no Tuya Developer Console.

---

✅ **Tudo configurado? Execute:**
```bash
.\start-smart-fridge.bat
```
