# 🤖 Configuração do Telegram Bot

Guia completo para integrar o Telegram com o Mini Smart switch Tuya.

## 🎯 Vantagens do Telegram

✅ **Mais simples** que WhatsApp (sem necessidade de conta Business)  
✅ **Gratuito** e sem limitações  
✅ **API poderosa** e bem documentada  
✅ **Webhook fácil** de configurar  
✅ **Sem necessidade** de ngrok para testes (pode usar polling)  

---

## 📋 Passo 1: Criar um Bot no Telegram

### 1.1 Abra o Telegram

Abra o Telegram no celular ou desktop.

### 1.2 Encontre o BotFather

Procure por `@BotFather` ou acesse: https://t.me/botfather

### 1.3 Crie um Novo Bot

Envie o comando:
```
/newbot
```

### 1.4 Configure o Bot

O BotFather vai fazer algumas perguntas:

**Nome do Bot:**
```
Lavateria Control Bot
```
(pode ser qualquer nome)

**Username do Bot:**
```
lavateria_control_bot
```
(deve terminar com `_bot` ou `Bot` e ser único)

### 1.5 Obtenha o Token

O BotFather responderá com algo como:

```
Done! Congratulations on your new bot.
You will find it at t.me/lavateria_control_bot.
You can now add a description, about section and profile picture.

Use this token to access the HTTP API:
1234567890:ABCdefGHIjklMNOpqrsTUVwxyz1234567

Keep your token secure and store it safely...
```

**📝 Copie o token**: `1234567890:ABCdefGHIjklMNOpqrsTUVwxyz1234567`

---

## ⚙️ Passo 2: Configurar o .env

Adicione o token no arquivo `.env`:

```env
# Telegram Bot API
TELEGRAM_TOKEN=1234567890:ABCdefGHIjklMNOpqrsTUVwxyz1234567
```

Arquivo `.env` completo:

```env
# WhatsApp Business API (opcional se usar só Telegram)
WHATSAPP_TOKEN=
WHATSAPP_PHONE_NUMBER_ID=
VERIFY_TOKEN=

# Telegram Bot API
TELEGRAM_TOKEN=1234567890:ABCdefGHIjklMNOpqrsTUVwxyz1234567

# Tuya Smart Platform
TUYA_CLIENT_ID=seu_client_id
TUYA_SECRET=seu_secret
TUYA_DEVICE_ID=eb70145e7f6bcbeb81goe0
TUYA_REGION=us

# Configurações da Aplicação
RELAY_ON_DURATION=30
```

---

## 🧪 Passo 3: Testar o Bot

### 3.1 Teste de Conexão

Execute o teste para verificar se o token está correto:

```bash
python3 test_telegram.py
```

### 3.2 Inicie o Servidor

```bash
python3 start.py
```

Ou no Windows:
```bash
iniciar_servidor.bat
```

---

## 🌐 Passo 4: Configurar Webhook

Você tem 2 opções:

### Opção A: Com ngrok (Desenvolvimento)

#### 1. Inicie o ngrok
```bash
ngrok http 8000
```

Copie a URL gerada (ex: `https://abc123.ngrok.io`)

#### 2. Configure o webhook automaticamente

Acesse no navegador:
```
http://localhost:8000/telegram/set-webhook?webhook_url=https://abc123.ngrok.io/telegram/webhook
```

Ou use cURL:
```bash
curl -X POST "http://localhost:8000/telegram/set-webhook?webhook_url=https://abc123.ngrok.io/telegram/webhook"
```

#### 3. Verifique o webhook
```
http://localhost:8000/telegram/webhook-info
```

### Opção B: Produção (sem ngrok)

Após fazer deploy do servidor:

```bash
curl -X POST "https://seu-servidor.com/telegram/set-webhook?webhook_url=https://seu-servidor.com/telegram/webhook"
```

---

## 🎉 Passo 5: Testar!

### 5.1 Encontre seu Bot

No Telegram, procure por seu bot pelo username: `@lavateria_control_bot`

### 5.2 Inicie uma Conversa

Clique em **Start** ou envie `/start`

### 5.3 Envie uma Foto

📸 Tire uma foto e envie para o bot

**Resultado esperado:**
1. ⚡ Mini Smart switch **LIGA**
2. 💬 Bot responde: "✅ Foto recebido! Relé ligado por 30 segundos."
3. ⏱️ Aguarda 30 segundos
4. 🔌 Switch **DESLIGA** automaticamente
5. 💬 Bot responde: "✅ Relé desligado automaticamente após 30 segundos."

### 5.4 Envie um Documento

📎 Envie qualquer arquivo (PDF, DOC, etc.)

O mesmo comportamento deve ocorrer!

---

## 🔍 Verificar Status

### Ver informações do webhook
```bash
curl http://localhost:8000/telegram/webhook-info
```

Resposta esperada:
```json
{
  "webhook_info": {
    "url": "https://abc123.ngrok.io/telegram/webhook",
    "has_custom_certificate": false,
    "pending_update_count": 0,
    "max_connections": 40
  }
}
```

---

## 📊 Diferenças: WhatsApp vs Telegram

| Recurso | WhatsApp | Telegram |
|---------|----------|----------|
| **Configuração** | Complexa (Meta for Developers) | Simples (BotFather) |
| **Custo** | Gratuito (limitado) | Totalmente gratuito |
| **Conta Business** | Necessária | Não necessária |
| **Token** | Temporário (24h) / Permanente | Permanente |
| **Webhook** | Requer validação | Configuração direta |
| **API** | Graph API | Bot API |
| **Facilidade** | ⭐⭐⭐ | ⭐⭐⭐⭐⭐ |

---

## 🐛 Troubleshooting

### Bot não responde

1. **Verifique o token:**
```bash
python3 test_telegram.py
```

2. **Verifique o webhook:**
```bash
curl http://localhost:8000/telegram/webhook-info
```

3. **Veja os logs do servidor:**
Procure por linhas como:
```
INFO: Webhook do Telegram recebido
INFO: Mensagem recebida do chat: 123456789
```

### Webhook não configurado

**Erro comum:** URL do webhook incorreta

**Solução:**
```bash
# Reconfigure o webhook com URL correta
curl -X POST "http://localhost:8000/telegram/set-webhook?webhook_url=https://sua-url.ngrok.io/telegram/webhook"
```

### Switch não liga

1. Verifique se a conexão Tuya está OK:
```bash
python3 test_switch.py
```

2. Veja os logs do servidor para erros

---

## 🔧 Comandos Úteis do BotFather

Envie para `@BotFather`:

```
/mybots           - Ver seus bots
/setdescription   - Definir descrição do bot
/setabouttext     - Definir texto "sobre"
/setuserpic       - Definir foto do perfil
/deletebot        - Deletar bot
/token            - Ver token novamente
```

---

## 🎨 Personalizar o Bot

### Definir Descrição

1. Envie `/setdescription` para BotFather
2. Escolha seu bot
3. Envie:
```
Bot para controlar dispositivos inteligentes através do Telegram.
Envie fotos ou documentos para ativar o relé.
```

### Definir Comandos

1. Envie `/setcommands` para BotFather
2. Escolha seu bot
3. Envie:
```
start - Iniciar o bot
help - Ver ajuda
status - Ver status do dispositivo
```

---

## 🚀 Recursos Avançados

### Adicionar Comandos Personalizados

Edite `app/routers/telegram_routes.py` e adicione:

```python
@router.post("/telegram/webhook")
async def receive_telegram_webhook(request: Request):
    payload = await request.json()
    message = telegram_service.extract_message(payload)
    
    # Verificar comandos
    if "text" in message:
        text = message["text"]
        chat_id = telegram_service.get_chat_id(message)
        
        if text == "/status":
            status = await tuya_service.get_relay_status()
            await telegram_service.send_message(
                chat_id,
                f"Status: {status}"
            )
            return {"ok": True}
    
    # ... resto do código
```

### Adicionar Botões Inline

```python
from app.services.telegram_service import telegram_service

await telegram_service.send_message_with_buttons(
    chat_id,
    "Escolha uma ação:",
    buttons=[
        [{"text": "Ligar", "callback_data": "turn_on"}],
        [{"text": "Desligar", "callback_data": "turn_off"}]
    ]
)
```

---

## 📱 Usar em Grupo

1. Adicione o bot ao grupo do Telegram
2. O bot receberá mensagens do grupo
3. Funcionará da mesma forma!

**Dica:** Configure `/setprivacy` no BotFather para o bot ver todas as mensagens do grupo.

---

## ✅ Conclusão

Telegram Bot configurado! 🎉

**Agora você pode controlar o Mini Smart switch através de:**
- 📱 WhatsApp (se configurado)
- 🤖 Telegram Bot

**Ambos funcionam simultaneamente!**

---

**Precisa de ajuda?**
- Documentação Telegram: https://core.telegram.org/bots/api
- BotFather: @BotFather
- Suporte Tuya: https://developer.tuya.com/

