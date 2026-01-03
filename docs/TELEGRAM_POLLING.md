# 🤖 Telegram Bot - Modo Polling

## 🎯 O que é Polling?

**Polling** = O bot busca novas mensagens periodicamente na API do Telegram

**Webhook** = O Telegram envia mensagens para seu servidor

## ✅ Vantagens do Polling

✅ **Não precisa de ngrok** - funciona direto no localhost  
✅ **Mais simples** para desenvolvimento  
✅ **Sem configurar webhook** - só rodar o script  
✅ **Funciona em qualquer rede** - não precisa de IP público  
✅ **Ideal para testes** locais  

## ❌ Desvantagens do Polling

❌ **Não serve para produção** (use webhook)  
❌ **Consome mais recursos** (requisições constantes)  
❌ **Pequeno delay** nas respostas (1-2 segundos)  

---

## 🚀 Como Usar (3 passos)

### 1️⃣ Configurar Token

Edite o arquivo `.env` e adicione:

```env
TELEGRAM_TOKEN=1234567890:ABCdefGHIjklMNOpqrsTUVwxyz
```

**Ainda não tem o token?**
1. Abra o Telegram
2. Procure `@BotFather`
3. Envie `/newbot`
4. Copie o token

### 2️⃣ Iniciar o Bot

**Opção A - Windows (Duplo clique):**
```
iniciar_telegram_polling.bat
```

**Opção B - Linha de comando:**
```bash
python3 telegram_bot_polling.py
```

### 3️⃣ Testar!

1. Procure seu bot no Telegram
2. Envie uma **foto** 📸
3. Relé liga por 30 segundos!

---

## 📊 Comparação: Polling vs Webhook

| Característica | Polling | Webhook |
|----------------|---------|---------|
| **Setup** | Muito simples | Precisa ngrok |
| **Desenvolvimento** | ✅ Ideal | Possível |
| **Produção** | ❌ Não recomendado | ✅ Recomendado |
| **Recursos** | Mais uso | Menos uso |
| **Delay** | ~1-2s | Instantâneo |
| **IP Público** | Não precisa | Precisa |

---

## 🔄 Quando Usar Cada Modo?

### Use Polling quando:
- ✅ Testando localmente
- ✅ Desenvolvimento rápido
- ✅ Não quer configurar ngrok
- ✅ Prototipando

### Use Webhook quando:
- ✅ Deploy em produção
- ✅ Precisa de resposta instantânea
- ✅ Múltiplos bots
- ✅ Alto volume de mensagens

---

## 🛠️ ENV Necessário

Para **polling**, você precisa apenas:

```env
# Telegram Bot API
TELEGRAM_TOKEN=seu_token_aqui

# Tuya (já configurado)
TUYA_CLIENT_ID=seu_client_id
TUYA_SECRET=seu_secret
TUYA_DEVICE_ID=eb70145e7f6bcbeb81goe0
TUYA_REGION=us

# Configurações
RELAY_ON_DURATION=30
```

**NÃO** precisa de:
- ❌ ngrok
- ❌ Webhook URL
- ❌ Servidor FastAPI rodando
- ❌ IP público

---

## 🔍 Como Funciona?

### Polling (modo atual)
```
Bot → "Tem mensagem nova?" → API Telegram
         ↓
     "Sim! Aqui está"
         ↓
    Bot processa mensagem
         ↓
      Liga o relé
```

Isso acontece a cada 30 segundos automaticamente.

### Webhook (modo produção)
```
Usuário envia foto → API Telegram → Seu servidor
                                          ↓
                                    Liga o relé
```

---

## ⚙️ Personalizações

### Alterar tempo de polling

Edite `telegram_bot_polling.py` linha ~45:

```python
async def get_updates(self, timeout: int = 30):  # 30 segundos
```

Troque `30` por outro valor (em segundos).

### Alterar duração do relé

No arquivo `.env`:
```env
RELAY_ON_DURATION=60  # 60 segundos
```

---

## 🐛 Troubleshooting

### Bot não responde

1. **Verifique o token:**
```bash
python3 test_telegram.py
```

2. **Veja os logs:**
O script mostra todas as mensagens recebidas

3. **Teste o relé:**
```bash
python3 test_switch.py
```

### "Token inválido"

- Copie o token novamente do BotFather
- Verifique se não tem espaços extras no .env
- Token deve ter formato: `1234567890:ABCdefGHI...`

### Bot recebe mensagem mas relé não liga

- Execute `python3 test_switch.py` para testar o relé
- Verifique credenciais Tuya no .env
- Veja os logs para mensagens de erro

---

## 🚀 Migrar para Webhook (Produção)

Quando estiver pronto para produção:

1. **Pare o bot polling** (Ctrl+C)

2. **Inicie o servidor FastAPI:**
```bash
python3 start.py
```

3. **Configure o webhook:**

Consulte `TELEGRAM_SETUP.md` para instruções completas.

---

## 📝 Logs

O bot mostra logs em tempo real:

```
2024-01-15 10:30:00 - INFO - Foto recebido do chat 123456789
2024-01-15 10:30:00 - INFO - Relé ligado - Timer de 30s iniciado
2024-01-15 10:30:00 - INFO - Mensagem enviada para chat 123456789
2024-01-15 10:30:30 - INFO - Relé desligado automaticamente
```

---

## 🎯 Resumo

**Para desenvolvimento/testes:**
```bash
python3 telegram_bot_polling.py
```

**Para produção:**
```bash
python3 start.py
# + configurar webhook
```

---

## 📚 Documentação Completa

- **TELEGRAM_QUICKSTART.md** - Início rápido
- **TELEGRAM_SETUP.md** - Setup completo com webhook
- **TELEGRAM_POLLING.md** - Este arquivo (polling)

---

**Polling é perfeito para começar! 🎉**

Teste, desenvolva e quando estiver pronto, migre para webhook!


