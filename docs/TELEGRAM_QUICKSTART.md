# 🚀 Telegram - Início Rápido (5 minutos)

Configure o Telegram Bot em 5 passos simples!

## 1️⃣ Criar o Bot (2 minutos)

1. Abra o Telegram
2. Procure por `@BotFather`
3. Envie: `/newbot`
4. Nome: `Lavateria Control Bot`
5. Username: `lavateria_control_bot`
6. **Copie o token** que o BotFather enviar

## 2️⃣ Configurar o Token (30 segundos)

Edite o arquivo `.env` e adicione:

```env
TELEGRAM_TOKEN=1234567890:ABCdefGHIjklMNOpqrsTUVwxyz
```

## 3️⃣ Testar (30 segundos)

```bash
python3 test_telegram.py
```

Deve mostrar:
```
[OK] Token valido!
     Bot: @lavateria_control_bot
     Nome: Lavateria Control Bot
```

## 4️⃣ Iniciar Servidor (30 segundos)

```bash
python3 start.py
```

## 5️⃣ Usar! (1 minuto)

1. No Telegram, procure: `@lavateria_control_bot`
2. Clique em **Start**
3. Envie uma **foto** 📸
4. Switch liga automaticamente! ⚡

---

## ⚡ Mais Simples que WhatsApp!

| Tarefa | WhatsApp | Telegram |
|--------|----------|----------|
| Criar conta | Meta for Developers | BotFather |
| Tempo setup | 10-15 min | 5 min |
| Webhook | Precisa validar | Automático |
| Token | Expira em 24h | Permanente |

---

## 🎯 Funcionamento

```
📱 Você → 📸 Foto → 🤖 Bot
         ↓
    ⚡ Switch LIGA (30s)
         ↓
    🔌 Switch DESLIGA
         ↓
    💬 "Relé desligado"
```

---

## 📖 Documentação Completa

Veja: **TELEGRAM_SETUP.md**

---

**Pronto! Simples assim! 🎉**


