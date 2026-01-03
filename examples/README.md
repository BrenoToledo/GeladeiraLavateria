# Exemplos e Testes

Esta pasta contém exemplos de payloads e scripts para testar o sistema.

## 📁 Arquivos

### webhook_payloads.json

Exemplos de payloads do WhatsApp para referência e testes manuais.

**Conteúdo**:
- `image_message` - Exemplo de mensagem com imagem
- `document_message` - Exemplo de mensagem com documento
- `text_message` - Exemplo de mensagem de texto (não aciona relé)
- `status_update` - Exemplo de update de status (ignorado)

### test_webhook.sh

Script bash para testar os endpoints do webhook.

**Uso**:
```bash
# Tornar executável
chmod +x examples/test_webhook.sh

# Executar (servidor local)
./examples/test_webhook.sh

# Executar com URL customizada
./examples/test_webhook.sh https://sua-url.ngrok.io
```

**O que testa**:
- ✅ Health check
- ✅ Verificação do webhook (GET)
- ✅ Mensagem com imagem (POST)
- ✅ Mensagem com documento (POST)
- ✅ Mensagem de texto (POST)

### manual_test.py

Script Python para testar o controle do relé diretamente, sem precisar do WhatsApp.

**Uso**:
```bash
python examples/manual_test.py
```

**Modos disponíveis**:

1. **Teste automático** - Executa sequência completa:
   - Ver status inicial
   - Ligar relé
   - Aguardar duração configurada
   - Desligar relé
   - Ver status final

2. **Modo interativo** - Controle manual via comandos:
   - `1` - Ligar relé
   - `0` - Desligar relé
   - `s` - Ver status
   - `t` - Teste completo
   - `q` - Sair

3. **Apenas status** - Mostra status atual do relé

## 🧪 Testando Localmente

### 1. Teste o Relé Tuya

```bash
# Execute o teste manual
python examples/manual_test.py

# Escolha opção 1 para teste automático
# Observe o relé ligar e desligar
```

### 2. Teste o Webhook

```bash
# Em um terminal, inicie o servidor
python start.py

# Em outro terminal, execute os testes
./examples/test_webhook.sh
```

### 3. Teste com cURL

```bash
# Health check
curl http://localhost:8000/health

# Webhook verification
curl "http://localhost:8000/webhook?hub.mode=subscribe&hub.verify_token=seu_token&hub.challenge=teste123"

# Enviar mensagem com imagem
curl -X POST http://localhost:8000/webhook \
  -H "Content-Type: application/json" \
  -d @examples/webhook_payloads.json
```

### 4. Teste com Postman/Insomnia

1. Importe o arquivo `webhook_payloads.json`
2. Crie requisições POST para `http://localhost:8000/webhook`
3. Use os payloads de exemplo como body
4. Observe os logs do servidor

## 📊 Exemplos de Respostas

### Sucesso

```json
{
  "status": "success"
}
```

### Erro

```json
{
  "status": "error",
  "message": "Falha ao ligar relé"
}
```

### Sem mídia

```json
{
  "status": "ok"
}
```

## 🐛 Debug

### Ver Logs Detalhados

```bash
# Execute com logs debug
LOG_LEVEL=DEBUG python start.py
```

### Testar Componentes Individualmente

```python
# Teste apenas o serviço Tuya
from app.services.tuya_service import tuya_service
import asyncio

async def test():
    status = await tuya_service.get_relay_status()
    print(status)

asyncio.run(test())
```

```python
# Teste apenas o serviço WhatsApp
from app.services.whatsapp_service import whatsapp_service

service = whatsapp_service
print(f"Token configurado: {len(service.token) > 0}")
print(f"Phone Number ID: {service.phone_number_id}")
```

## 💡 Dicas

### Teste sem Webhook

Use o `manual_test.py` para verificar se o relé está respondendo corretamente antes de configurar o webhook.

### Simule Mensagens

Use o `test_webhook.sh` para simular mensagens do WhatsApp sem precisar enviar mensagens reais.

### Debug de Payloads

Se receber um payload inesperado do WhatsApp, adicione log no webhook:

```python
# Em app/routers/webhook_routes.py
import json

@router.post("/webhook")
async def receive_webhook(payload: WebhookPayload):
    # Adicione esta linha
    logger.debug(f"Payload: {json.dumps(payload.dict(), indent=2)}")
    # ... resto do código
```

### Teste de Carga

Para testar múltiplas requisições simultâneas:

```bash
# Instale apache bench
sudo apt install apache2-utils

# Teste 100 requisições, 10 simultâneas
ab -n 100 -c 10 -H "Content-Type: application/json" \
   -p examples/webhook_payloads.json \
   http://localhost:8000/webhook
```

## 🔍 Troubleshooting

### Script não executa

```bash
# Verifique permissões
ls -l examples/test_webhook.sh

# Torne executável
chmod +x examples/test_webhook.sh
```

### Relé não responde no teste manual

```bash
# Verifique conexão primeiro
python test_connection.py

# Se falhar, revise credenciais no .env
```

### Erro de import

```bash
# Execute do diretório raiz do projeto
cd /caminho/para/lavateria
python examples/manual_test.py
```

## 📚 Recursos Adicionais

- [Postman Collection](https://www.postman.com/downloads/) - Ferramenta para testar APIs
- [Insomnia](https://insomnia.rest/) - Alternativa ao Postman
- [ngrok](https://ngrok.com/) - Tunnel para expor localhost
- [httpie](https://httpie.io/) - Cliente HTTP amigável

## 🎯 Próximos Passos

Após testar com sucesso:

1. Configure o webhook no Meta for Developers
2. Teste com mensagens reais do WhatsApp
3. Monitore os logs em produção
4. Configure alertas para erros
5. Implemente testes automatizados (pytest)

