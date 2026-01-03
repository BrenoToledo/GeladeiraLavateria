# Guia de Troubleshooting

Este guia ajuda a resolver problemas comuns durante a configuração e uso do sistema.

## 🔍 Diagnóstico Inicial

### Executar Teste de Conexão

```bash
python test_connection.py
```

Este script verifica:
- ✅ Configurações da aplicação
- ✅ Credenciais do WhatsApp
- ✅ Conexão com Tuya

## ❌ Problemas Comuns

### 1. Erro: "No module named 'app'"

**Causa**: Python não encontra o módulo

**Solução**:
```bash
# Certifique-se de estar no diretório raiz do projeto
cd /caminho/para/lavateria

# Execute com módulo
python -m uvicorn app.main:app --reload

# Ou use o script de inicialização
python start.py
```

### 2. Erro: "ValidationError" ao iniciar

**Causa**: Variáveis de ambiente não configuradas

**Solução**:
```bash
# Verifique se o arquivo .env existe
ls -la .env

# Se não existir, copie o template
cp .env.template .env

# Edite e adicione suas credenciais
nano .env
```

### 3. Webhook não valida no Meta

**Sintomas**:
- Meta retorna erro ao configurar webhook
- Erro: "URL couldn't be validated"

**Causa**: URL não acessível ou verify token incorreto

**Solução**:
```bash
# 1. Verifique se o servidor está rodando
curl http://localhost:8000/health

# 2. Verifique se o ngrok está ativo
ngrok http 8000

# 3. Teste manualmente o endpoint de verificação
curl "https://sua-url.ngrok.io/webhook?hub.mode=subscribe&hub.verify_token=seu_token&hub.challenge=teste123"

# Deve retornar: teste123

# 4. Verifique os logs
# Se ver "Token de verificação inválido", o VERIFY_TOKEN está errado
```

**Checklist**:
- [ ] Servidor rodando
- [ ] ngrok ativo
- [ ] URL correta no Meta (incluindo /webhook)
- [ ] VERIFY_TOKEN no .env igual ao configurado no Meta
- [ ] HTTPS (ngrok fornece automaticamente)

### 4. Relé não liga

**Sintomas**:
- Mensagem recebida mas relé não responde
- Erro nos logs: "Erro ao ligar relé"

**Causas e Soluções**:

#### A) Credenciais Tuya incorretas

```bash
# Execute o teste de conexão
python test_connection.py

# Se falhar, verifique:
# 1. TUYA_CLIENT_ID - deve começar com letras/números
# 2. TUYA_SECRET - string longa
# 3. TUYA_DEVICE_ID - ID específico do dispositivo
# 4. TUYA_REGION - us, eu, cn, etc.
```

#### B) Dispositivo não vinculado ao Cloud Project

**Solução**:
1. Acesse [Tuya IoT Platform](https://iot.tuya.com)
2. Vá no seu Cloud Project
3. Devices > Link Tuya App Account
4. Escaneie QR Code com app Tuya Smart
5. Verifique se o dispositivo aparece na lista

#### C) Código do switch incorreto

**Explicação**: Alguns relés usam códigos diferentes

**Solução**:
```python
# Edite app/services/tuya_service.py
# Linha 28, troque:
"code": "switch_1"  # Pode ser switch, switch_led, etc.

# Para descobrir o código correto, adicione este código temporário:
async def get_relay_status(self) -> dict:
    response = self.api.get(f"/v1.0/devices/{self.device_id}/status")
    print(f"Status completo: {response}")  # Veja o código aqui
    return response.get("result", {})
```

Códigos comuns:
- `switch_1` (padrão)
- `switch`
- `switch_led`
- `relay_status`

### 5. Mensagens não chegam ao webhook

**Sintomas**:
- Envia mensagem no WhatsApp
- Nada acontece
- Logs não mostram mensagem recebida

**Causa**: Webhook não subscrito ou não configurado

**Solução**:
1. Acesse Meta for Developers
2. Seu App > WhatsApp > Configuration
3. Webhook > Subscriptions
4. Verifique se **messages** está marcado
5. Se não estiver, marque e salve

**Teste manual**:
```bash
# Simule uma mensagem (substitua com seu payload real)
curl -X POST https://sua-url.ngrok.io/webhook \
  -H "Content-Type: application/json" \
  -d '{
    "object": "whatsapp_business_account",
    "entry": [{
      "id": "123",
      "changes": [{
        "value": {
          "messaging_product": "whatsapp",
          "metadata": {
            "display_phone_number": "1234567890",
            "phone_number_id": "123456789"
          },
          "messages": [{
            "from": "5511999999999",
            "id": "wamid.123",
            "timestamp": "1234567890",
            "type": "image",
            "image": {
              "id": "123",
              "mime_type": "image/jpeg"
            }
          }]
        },
        "field": "messages"
      }]
    }]
  }'
```

### 6. Relé liga mas não desliga automaticamente

**Sintomas**:
- Relé liga corretamente
- Não desliga após o tempo configurado
- Não recebe segunda mensagem de confirmação

**Causa**: Timer em background não funcionando

**Solução**:
```python
# Verifique os logs para erros no timer
# Se houver erro, pode ser problema com asyncio

# Solução alternativa - use threading ao invés de asyncio
# Em app/routers/webhook_routes.py, adicione no topo:
import threading

# E troque:
asyncio.create_task(relay_timer(duration, message.from_))

# Por:
def timer_sync():
    import asyncio
    asyncio.run(relay_timer(duration, message.from_))
    
threading.Thread(target=timer_sync, daemon=True).start()
```

### 7. Erro: "Connection refused" ao acessar Tuya

**Causa**: Região incorreta ou firewall

**Solução**:
```bash
# Teste conectividade
ping openapi.tuyaus.com  # Para região US
ping openapi.tuyaeu.com  # Para região EU
ping openapi.tuyacn.com  # Para região CN

# Se não pingar, pode ser firewall ou região errada
# Verifique qual região está configurada na Tuya IoT Platform

# Edite .env com a região correta:
TUYA_REGION=us  # ou eu, cn, in
```

### 8. Rate Limit - Muitas requisições

**Sintomas**:
- Erro 429 nos logs
- "Too Many Requests"

**Causa**: Excesso de chamadas à API

**Solução**:
```python
# Implemente rate limiting
# Instale: pip install slowapi

# Em app/main.py, adicione:
from slowapi import Limiter, _rate_limit_exceeded_handler
from slowapi.util import get_remote_address
from slowapi.errors import RateLimitExceeded

limiter = Limiter(key_func=get_remote_address)
app.state.limiter = limiter
app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)

# Em webhook_routes.py:
@router.post("/webhook")
@limiter.limit("10/minute")  # Max 10 requisições por minuto
async def receive_webhook(request: Request, payload: WebhookPayload):
    # ... resto do código
```

### 9. Mensagem de texto aciona o relé (não deveria)

**Causa**: Bug na verificação de mídia

**Solução**:
```python
# Verifique app/services/whatsapp_service.py
# Método has_media deve retornar False para texto

# Adicione log para debug:
def has_media(self, message: MessageContent) -> bool:
    has_img = message.image is not None
    has_doc = message.document is not None
    logger.info(f"Verificando mídia - Image: {has_img}, Document: {has_doc}")
    return has_img or has_doc
```

### 10. Erro ao enviar mensagem de confirmação

**Sintomas**:
- Relé liga
- Não recebe mensagem de confirmação no WhatsApp

**Causa**: Token inválido ou phone_number_id errado

**Solução**:
```bash
# Teste envio manual
curl -X POST \
  "https://graph.facebook.com/v18.0/SEU_PHONE_NUMBER_ID/messages" \
  -H "Authorization: Bearer SEU_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "messaging_product": "whatsapp",
    "to": "5511999999999",
    "type": "text",
    "text": {
      "body": "Teste"
    }
  }'

# Se retornar erro, gere novo token no Meta for Developers
```

## 🔧 Ferramentas de Debug

### Habilitar logs detalhados

```python
# Em app/main.py, altere o nível de log:
logging.basicConfig(
    level=logging.DEBUG,  # Era INFO
    format="%(asctime)s - %(name)s - %(levelname)s - %(message)s"
)
```

### Ver requisições HTTP

```python
# Instale httpx com debug
pip install httpx[cli]

# Em whatsapp_service.py, adicione:
async with httpx.AsyncClient(event_hooks={'request': [log_request]}) as client:
    # ... código

async def log_request(request):
    logger.debug(f"Request: {request.method} {request.url}")
    logger.debug(f"Headers: {request.headers}")
    logger.debug(f"Body: {request.content}")
```

### Verificar payload do WhatsApp

```python
# Em webhook_routes.py, adicione no início do POST:
logger.debug(f"Payload completo: {payload.model_dump_json(indent=2)}")
```

## 📞 Precisa de Ajuda?

### Informações úteis para reportar problemas:

1. **Logs completos**:
```bash
# Redirecione logs para arquivo
python start.py > app.log 2>&1

# Envie os últimos 50 linhas
tail -n 50 app.log
```

2. **Versões**:
```bash
python --version
pip list | grep -E "fastapi|uvicorn|tuya|httpx"
```

3. **Configuração** (sem credenciais!):
```bash
# Mostre apenas nomes das variáveis
cat .env | grep -v "^#" | cut -d= -f1
```

### Recursos Oficiais

- [WhatsApp Business API Docs](https://developers.facebook.com/docs/whatsapp)
- [Tuya IoT Platform Docs](https://developer.tuya.com/)
- [FastAPI Docs](https://fastapi.tiangolo.com/)

## ✅ Checklist de Verificação

Antes de pedir ajuda, verifique:

- [ ] Arquivo .env configurado corretamente
- [ ] Teste de conexão executado (`python test_connection.py`)
- [ ] Servidor rodando sem erros
- [ ] ngrok ativo (em desenvolvimento)
- [ ] Webhook validado no Meta
- [ ] Subscrito ao evento "messages"
- [ ] Dispositivo Tuya vinculado ao Cloud Project
- [ ] Logs verificados para erros específicos

