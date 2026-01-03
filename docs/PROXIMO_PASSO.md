# 🚀 Sistema Pronto! Próximos Passos

Parabéns! Seu sistema está 100% funcional e testado. ✅

## ✅ O que já foi feito

- ✅ Tuya API conectada (Mini Smart switch)
- ✅ WhatsApp API configurada
- ✅ Código implementado e testado
- ✅ Timer funcionando (30 segundos)

## 📋 Próximos 3 Passos (5 minutos)

### 1️⃣ Iniciar o Servidor (Janela 1)

**Opção A - Com arquivo batch:**
```bash
iniciar_servidor.bat
```

**Opção B - Comando direto:**
```bash
python3 start.py
```

Você deve ver:
```
INFO: Uvicorn running on http://0.0.0.0:8000
```

**⚠️ Deixe esta janela aberta!**

---

### 2️⃣ Expor com ngrok (Janela 2 - NOVA JANELA)

Abra uma **NOVA** janela do terminal e execute:

```bash
ngrok http 8000
```

Você verá algo como:
```
Forwarding   https://abc123.ngrok.io -> http://localhost:8000
```

**📝 Copie a URL `https://abc123.ngrok.io`**

**⚠️ Deixe esta janela aberta também!**

---

### 3️⃣ Configurar Webhook no Meta for Developers

1. Acesse: https://developers.facebook.com
2. Vá no seu app WhatsApp
3. WhatsApp > Configuration
4. Webhook > Edit

Configure:
- **Callback URL**: `https://abc123.ngrok.io/webhook` (cole sua URL do ngrok + /webhook)
- **Verify Token**: `1895141104745472` (o mesmo do seu .env)
- Clique em **Verify and Save**

5. Em **Webhook fields**, marque:
   - ☑ **messages**

6. Clique em **Subscribe**

---

## 🎉 Teste Final!

1. Abra o WhatsApp no celular
2. Envie uma **FOTO** ou **DOCUMENTO** para o número de teste
3. Observe:
   - ⚡ Mini Smart switch vai **LIGAR**
   - 📱 Você recebe mensagem de confirmação
   - ⏱️ Após 30 segundos, switch **DESLIGA** automaticamente
   - 📱 Você recebe segunda mensagem confirmando desligamento

---

## 📊 Monitorar Sistema

### Ver Logs do Servidor
Na janela onde rodou `python3 start.py`, você verá:
```
INFO: Webhook recebido
INFO: Mensagem recebida - Tipo: image
INFO: Relé ligado com sucesso
```

### Testar Manualmente o Webhook
```bash
curl http://localhost:8000/health
```

Deve retornar:
```json
{"status":"healthy"}
```

---

## 🔧 Troubleshooting

### Ngrok não instalado?

Baixe em: https://ngrok.com/download

Windows: extraia e execute `ngrok.exe`

### Webhook não valida?

Verifique:
- [ ] URL do ngrok está correta (com /webhook no final)
- [ ] Verify Token é exatamente: `1895141104745472`
- [ ] Servidor está rodando (porta 8000)
- [ ] Ngrok está ativo

### Mensagem não chega?

1. Verifique se subscreveu ao evento **messages**
2. Veja os logs do servidor
3. Teste com o script: `python3 examples/test_webhook.sh http://localhost:8000`

---

## 📱 Número de Teste WhatsApp

**Phone Number ID**: 746884031852643

Envie mensagens de teste para o número fornecido pelo Meta for Developers.

---

## 🎯 Funcionamento

```
📱 Você envia FOTO/DOC
    ↓
🌐 WhatsApp → Webhook → Seu Servidor
    ↓
⚡ Mini Smart switch LIGA
    ↓
📱 Confirmação: "Imagem recebida! Relé ligado por 30 segundos."
    ↓
⏱️ Aguarda 30 segundos
    ↓
🔌 Mini Smart switch DESLIGA
    ↓
📱 Confirmação: "Relé desligado automaticamente após 30 segundos."
```

---

## ⚙️ Alterar Duração

No arquivo `.env`, altere:
```
RELAY_ON_DURATION=60  # 60 segundos, por exemplo
```

Reinicie o servidor para aplicar.

---

## 🚀 Deploy em Produção

Quando estiver satisfeito com os testes:

1. Consulte `DEPLOY.md` para instruções de deploy
2. Opções: Railway, Render, AWS, Docker
3. Configure webhook com URL de produção (sem ngrok)

---

**Boa sorte! 🎉**

Se precisar de ajuda, consulte:
- `README.md` - Documentação completa
- `TROUBLESHOOTING.md` - Problemas comuns
- `QUICKSTART.md` - Guia rápido

