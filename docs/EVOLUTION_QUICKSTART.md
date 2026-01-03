# Evolution API - Início Rápido ⚡

Configure WhatsApp pessoal em 5 minutos!

## 🎯 Por que Evolution API?

✅ **WhatsApp pessoal** (não precisa Business)  
✅ **QR Code** simples (como WhatsApp Web)  
✅ **Gratuito** e open-source  
✅ **Mais fácil** que Meta API  

---

## 🚀 Setup em 5 Passos

### 1️⃣ Iniciar Evolution API (1 min)

```bash
docker-compose -f docker-compose-evolution.yml up -d
```

Aguarde ~30 segundos para inicializar.

### 2️⃣ Configurar Instância (2 min)

```bash
python3 setup_evolution.py
```

**Escaneie o QR Code** com seu WhatsApp:
1. WhatsApp → Menu → Dispositivos conectados
2. Conectar um dispositivo
3. Escanear código

### 3️⃣ Testar (1 min)

```bash
python3 test_evolution.py
```

Deve mostrar:
```
✅ Evolution API conectada!
✅ WhatsApp conectado e pronto!
✅ Tuya conectado!
```

### 4️⃣ Iniciar Servidor (30 seg)

```bash
python3 start.py
```

### 5️⃣ Testar! (30 seg)

📸 **Envie uma foto** para seu WhatsApp pessoal!

**Resultado:**
- ⚡ Relé liga automaticamente
- 📱 Você recebe confirmação
- ⏱️ Após 30s, relé desliga
- 📱 Você recebe segunda confirmação

---

## ⚙️ Configuração .env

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

---

## 🔄 Fluxo Simples

```
📱 Você → 📸 Foto → Evolution API → Seu Servidor
                                    ↓
                               ⚡ Relé LIGA
                                    ↓
                               📱 Confirmação
                                    ↓
                               ⏱️ 30 segundos
                                    ↓
                               🔌 Relé DESLIGA
                                    ↓
                               📱 Confirmação
```

---

## 🆚 Evolution vs Meta API

| Tarefa | Meta API | Evolution API |
|--------|----------|---------------|
| **Setup** | 15-20 min | 5 min |
| **Conta** | Business | Pessoal |
| **QR Code** | Não | Sim |
| **Custo** | Pago | Gratuito |
| **Facilidade** | ⭐⭐⭐ | ⭐⭐⭐⭐⭐ |

---

## 🐛 Problemas Comuns

### QR Code não aparece
```bash
# Recriar instância
curl -X DELETE http://localhost:8080/instance/delete/lavateria_bot
python3 setup_evolution.py
```

### WhatsApp não conecta
- QR Code expirado → Execute setup novamente
- Número já conectado → Desconecte outros dispositivos

### Relé não liga
```bash
python3 test_switch.py  # Teste direto
```

---

## 📊 Monitorar

### Logs do Servidor
```bash
python3 start.py
```

### Status Evolution
```bash
curl http://localhost:8000/evolution/status
```

---

## 🎉 Pronto!

**Agora você tem:**
- ✅ WhatsApp pessoal funcionando
- ✅ Telegram funcionando  
- ✅ Relé Tuya controlado
- ✅ Sistema completo!

**Envie fotos pelo WhatsApp e veja a mágica acontecer!** 🚀

---

## 📖 Documentação Completa

Veja: **EVOLUTION_SETUP.md**

---

**Evolution API é muito mais simples!** 🎯

