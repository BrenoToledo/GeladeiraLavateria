# Evolution API - Guia Completo

## 🎯 O que é Evolution API?

A **Evolution API** é uma solução open-source que permite conectar ao WhatsApp usando:

- ✅ **WhatsApp pessoal** (não precisa de conta Business)
- ✅ **QR Code** para autenticação (como WhatsApp Web)
- ✅ **API REST** completa e documentada
- ✅ **Webhooks automáticos**
- ✅ **Multi-instâncias** (vários números)
- ✅ **Gratuito** e self-hosted

## 📊 Comparação: Meta API vs Evolution API

| Recurso | Meta WhatsApp API | Evolution API |
|---------|-------------------|---------------|
| **Conta** | Business obrigatória | WhatsApp pessoal |
| **Autenticação** | Tokens, validação | QR Code |
| **Setup** | Complexo | Simples |
| **Custo** | Pago após limite | Gratuito |
| **Self-hosted** | Não | Sim |
| **Multi-device** | Não | Sim |
| **Facilidade** | ⭐⭐⭐ | ⭐⭐⭐⭐⭐ |

---

## 🚀 Configuração Rápida (5 minutos)

### 1️⃣ Iniciar Evolution API

```bash
# Iniciar com Docker
docker-compose -f docker-compose-evolution.yml up -d

# Aguardar inicialização (~30 segundos)
```

### 2️⃣ Configurar Instância

```bash
python3 setup_evolution.py
```

Vai exibir um QR Code - escaneie com WhatsApp!

### 3️⃣ Testar Integração

```bash
python3 test_evolution.py
```

### 4️⃣ Iniciar Servidor

```bash
python3 start.py
```

### 5️⃣ Testar!

Envie uma foto para seu WhatsApp pessoal!

---

## ⚙️ Configuração Detalhada

### Variáveis de Ambiente

Adicione ao arquivo `.env`:

```env
# Evolution API
EVOLUTION_API_URL=http://localhost:8080
EVOLUTION_API_KEY=sua_chave_segura_123
EVOLUTION_INSTANCE_NAME=lavateria_bot
EVOLUTION_WEBHOOK_URL=http://localhost:8000/evolution/webhook

# Tuya (já configurado)
TUYA_CLIENT_ID=seu_client_id
TUYA_SECRET=seu_secret
TUYA_DEVICE_ID=eb70145e7f6bcbeb81goe0
TUYA_REGION=us

# Configurações
RELAY_ON_DURATION=30
```

### Docker Compose

O arquivo `docker-compose-evolution.yml` inclui:

- **Evolution API** (porta 8080)
- **PostgreSQL** (banco de dados)
- **Webhook** configurado automaticamente

---

## 🔄 Fluxo de Funcionamento

```
1. Você envia foto no WhatsApp
   ↓
2. Evolution API recebe
   ↓
3. Evolution API envia webhook → Seu servidor
   ↓
4. Servidor identifica mídia
   ↓
5. Liga o relé Tuya
   ↓
6. Envia confirmação via Evolution API
   ↓
7. Você recebe mensagem no WhatsApp
   ↓
8. Após 30s, relé desliga
   ↓
9. Você recebe confirmação
```

---

## 📱 Como Autenticar

### 1. Executar Setup

```bash
python3 setup_evolution.py
```

### 2. Escanear QR Code

1. Abra o WhatsApp no celular
2. Toque em **Menu** (3 pontos)
3. **Dispositivos conectados**
4. **Conectar um dispositivo**
5. Escaneie o QR Code exibido

### 3. Aguardar Conexão

O script aguarda automaticamente a conexão.

---

## 🧪 Testes Disponíveis

### Teste Completo

```bash
python3 test_evolution.py
```

Testa:
- ✅ Conexão Evolution API
- ✅ Status WhatsApp
- ✅ Controle Tuya
- ✅ Envio de mensagem (opcional)

### Teste Individual

```bash
# Apenas Tuya
python3 test_switch.py

# Apenas conexão
python3 test_connection_simple.py
```

---

## 📊 Endpoints da API

### Evolution API (Porta 8080)

- `GET /instance/connectionState/{instance}` - Status da conexão
- `GET /instance/qrcode/{instance}` - Obter QR Code
- `POST /instance/create` - Criar instância
- `POST /message/sendText/{instance}` - Enviar mensagem
- `POST /webhook/set/{instance}` - Configurar webhook

### Seu Servidor (Porta 8000)

- `POST /evolution/webhook` - Receber mensagens
- `GET /evolution/status` - Status da instância
- `POST /evolution/qrcode` - Obter QR Code
- `POST /evolution/create` - Criar instância

---

## 🔍 Monitoramento

### Logs do Servidor

```bash
# Iniciar servidor e ver logs
python3 start.py
```

Logs importantes:
```
INFO: Webhook Evolution API recebido
INFO: Mensagem recebida de: 5511999999999
INFO: Mídia detectada - Tipo: image
INFO: Relé ligado com sucesso - Timer de 30s iniciado
```

### Status da Instância

```bash
curl http://localhost:8000/evolution/status
```

Resposta:
```json
{
  "status": "ok",
  "data": {
    "state": "open",
    "instance": "lavateria_bot"
  }
}
```

---

## 🐛 Troubleshooting

### Evolution API não inicia

```bash
# Verificar logs
docker-compose -f docker-compose-evolution.yml logs

# Reiniciar
docker-compose -f docker-compose-evolution.yml restart
```

### QR Code não aparece

1. Verifique se Evolution API está rodando:
```bash
curl http://localhost:8080/instance/connectionState/lavateria_bot
```

2. Recrie a instância:
```bash
curl -X DELETE http://localhost:8080/instance/delete/lavateria_bot
python3 setup_evolution.py
```

### WhatsApp não conecta

1. **QR Code expirado**: Execute `python3 setup_evolution.py` novamente
2. **Número já conectado**: Desconecte outros dispositivos no WhatsApp
3. **Problema de rede**: Verifique se Evolution API está acessível

### Relé não liga

1. Teste o relé diretamente:
```bash
python3 test_switch.py
```

2. Verifique credenciais Tuya no `.env`

### Webhook não recebe mensagens

1. Verifique se webhook está configurado:
```bash
curl http://localhost:8000/evolution/status
```

2. Teste webhook manualmente:
```bash
curl -X POST http://localhost:8000/evolution/webhook \
  -H "Content-Type: application/json" \
  -d '{"event": "messages.upsert", "data": {...}}'
```

---

## 🔐 Segurança

### API Key

Use uma chave forte no `.env`:
```env
EVOLUTION_API_KEY=minha_chave_super_segura_123456789
```

### Webhook

Em produção, configure HTTPS:
```env
EVOLUTION_WEBHOOK_URL=https://seu-dominio.com/evolution/webhook
```

### Firewall

Bloqueie porta 8080 para acesso externo em produção.

---

## 🚀 Deploy em Produção

### Opção 1: Servidor Próprio

1. **Servidor VPS** (DigitalOcean, Linode, etc.)
2. **Evolution API** em Docker
3. **Seu servidor** FastAPI
4. **HTTPS** com Let's Encrypt

### Opção 2: Cloud

1. **Railway/Render** para seu servidor
2. **Evolution API** em servidor separado
3. **Webhook** apontando para cloud

### Opção 3: Evolution API Hospedada

1. Use serviço Evolution API hospedado
2. Configure apenas webhook
3. Mais simples, mas menos controle

---

## 📚 Recursos Úteis

### Documentação Oficial

- **Evolution API**: https://doc.evolution-api.com
- **GitHub**: https://github.com/EvolutionAPI/evolution-api
- **Discord**: Comunidade Evolution API

### Comandos Úteis

```bash
# Ver logs Evolution API
docker-compose -f docker-compose-evolution.yml logs -f

# Parar Evolution API
docker-compose -f docker-compose-evolution.yml down

# Reiniciar Evolution API
docker-compose -f docker-compose-evolution.yml restart

# Ver status da instância
curl http://localhost:8080/instance/connectionState/lavateria_bot

# Deletar instância
curl -X DELETE http://localhost:8080/instance/delete/lavateria_bot
```

---

## 🎯 Vantagens Evolution API

1. ✅ **Mais simples** que Meta API
2. ✅ **WhatsApp pessoal** (não precisa Business)
3. ✅ **QR Code** fácil de autenticar
4. ✅ **Multi-instâncias** (vários números)
5. ✅ **Open source** e gratuito
6. ✅ **Self-hosted** (total controle)
7. ✅ **Webhooks automáticos**
8. ✅ **Documentação em PT-BR**

---

## 🎉 Resultado Final

Sistema funcionando com:

- ✅ **WhatsApp pessoal** via Evolution API
- ✅ **Telegram** via Bot API (polling ou webhook)
- ✅ **Tuya Mini Smart switch**
- ✅ **Timer configurável**
- ✅ **Múltiplas fontes** (WhatsApp + Telegram)

---

## 📞 Suporte

Se encontrar problemas:

1. **Consulte logs** do servidor e Evolution API
2. **Execute testes** individuais
3. **Verifique configurações** no `.env`
4. **Reinicie serviços** se necessário

**Evolution API é muito mais simples que Meta API!** 🚀

