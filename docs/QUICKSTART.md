# Guia de Início Rápido ⚡

Comece a usar o sistema em menos de 10 minutos!

## 📋 Pré-requisitos

Antes de começar, você precisa de:

- ✅ Python 3.8 ou superior instalado
- ✅ Relé inteligente Tuya funcionando
- ✅ Conta no Meta for Developers
- ✅ Conta no Tuya IoT Platform

## 🚀 Configuração em 5 Passos

### 1️⃣ Clone e Instale (2 minutos)

```bash
# Clone o repositório
git clone seu-repositorio.git
cd lavateria

# Crie ambiente virtual
python -m venv venv

# Ative o ambiente virtual
# Windows:
venv\Scripts\activate
# Linux/Mac:
source venv/bin/activate

# Instale dependências
pip install -r requirements.txt
```

### 2️⃣ Configure Credenciais (3 minutos)

```bash
# Copie o template
cp .env.template .env

# Edite o arquivo (use seu editor favorito)
nano .env
```

Preencha com suas credenciais:

```env
# WhatsApp - Obtenha em developers.facebook.com
WHATSAPP_TOKEN=EAAxxxxxxxxxxxxxxx
WHATSAPP_PHONE_NUMBER_ID=123456789012345
VERIFY_TOKEN=escolha_um_token_secreto

# Tuya - Obtenha em iot.tuya.com
TUYA_CLIENT_ID=seu_client_id
TUYA_SECRET=seu_secret
TUYA_DEVICE_ID=seu_device_id
TUYA_REGION=us

# Configuração
RELAY_ON_DURATION=30
```

### 3️⃣ Teste a Conexão (1 minuto)

```bash
python test_connection.py
```

Se tudo estiver OK, você verá:

```
✅ Todos os testes passaram! Sistema pronto para uso.
```

Se houver erros, consulte o [TROUBLESHOOTING.md](TROUBLESHOOTING.md)

### 4️⃣ Inicie o Servidor (1 minuto)

```bash
python start.py
```

Você verá:

```
INFO:     Started server process
INFO:     Uvicorn running on http://0.0.0.0:8000
```

### 5️⃣ Configure o Webhook (3 minutos)

**Em outro terminal**, inicie o ngrok:

```bash
ngrok http 8000
```

Copie a URL gerada (ex: `https://abc123.ngrok.io`)

**No Meta for Developers**:

1. Acesse seu app
2. WhatsApp > Configuration
3. Webhook > Edit
4. Cole a URL: `https://abc123.ngrok.io/webhook`
5. Verify Token: O mesmo do seu `.env`
6. Verify and Save
7. Subscribe to: **messages** ✅

## 🎉 Teste Final!

1. Abra o WhatsApp no celular
2. Envie uma **foto** ou **documento** para o número de teste
3. Observe o relé ligar
4. Receba confirmação no WhatsApp
5. Após 30 segundos, relé desliga automaticamente

## 📱 Exemplos de Uso

### Enviar Imagem

1. Tire uma foto
2. Envie para o número WhatsApp
3. ✅ Relé liga por 30 segundos

### Enviar Documento

1. Escolha um PDF, DOC, etc.
2. Envie para o número WhatsApp
3. ✅ Relé liga por 30 segundos

### Alterar Duração

No arquivo `.env`:

```env
RELAY_ON_DURATION=60  # Liga por 60 segundos
```

Reinicie o servidor para aplicar.

## 🎯 Próximos Passos

### Para Desenvolvimento

- ✅ Sistema rodando localmente
- ✅ Usando ngrok para tunnel
- ✅ Testando com número de teste do WhatsApp

### Para Produção

1. **Deploy** - Siga [DEPLOY.md](DEPLOY.md)
2. **Domínio** - Configure um domínio próprio
3. **SSL** - Ative HTTPS
4. **Monitoramento** - Configure alerts
5. **Número Real** - Configure número Business oficial

## 🆘 Problemas?

### Servidor não inicia

```bash
# Verifique se a porta 8000 está livre
# Windows:
netstat -ano | findstr :8000

# Linux/Mac:
lsof -i :8000

# Se estiver em uso, mate o processo ou use outra porta
python -m uvicorn app.main:app --port 8001
```

### Webhook não valida

```bash
# Teste manualmente
curl "https://sua-url.ngrok.io/webhook?hub.mode=subscribe&hub.verify_token=seu_token&hub.challenge=teste"

# Deve retornar: teste

# Se não retornar, verifique:
# 1. Servidor está rodando?
# 2. ngrok está ativo?
# 3. URL está correta?
```

### Relé não liga

```bash
# Execute o teste de conexão novamente
python test_connection.py

# Se falhar, revise suas credenciais Tuya
```

## 📚 Documentação Completa

- [README.md](README.md) - Documentação completa
- [DEPLOY.md](DEPLOY.md) - Guias de deploy
- [TROUBLESHOOTING.md](TROUBLESHOOTING.md) - Resolução de problemas

## 💡 Dicas

### Desenvolvimento Eficiente

```bash
# Terminal 1 - Servidor com reload automático
python start.py

# Terminal 2 - ngrok (deixe rodando)
ngrok http 8000

# Terminal 3 - Logs em tempo real
tail -f logs/app.log  # Se configurar logs em arquivo
```

### Atalhos Úteis

```bash
# Ver status do relé
curl http://localhost:8000/health

# Ver logs do servidor
# Ctrl+C para parar o servidor

# Recarregar configurações
# Basta salvar o arquivo .env e o uvicorn recarrega automaticamente
```

## 🎊 Pronto!

Seu sistema está configurado e funcionando!

Agora você pode:
- ✅ Receber imagens/documentos no WhatsApp
- ✅ Ligar o relé automaticamente
- ✅ Desligar após tempo configurado
- ✅ Receber confirmações

## 📞 Suporte

Encontrou algum problema? Consulte:

1. [TROUBLESHOOTING.md](TROUBLESHOOTING.md) - Problemas comuns
2. Logs do servidor - Sempre verifique os logs
3. `python test_connection.py` - Teste diagnóstico

## 🌟 Funcionalidades Futuras

Ideias para expandir o sistema:

- 🔔 Notificações por email
- 📊 Dashboard de uso
- 🕒 Agendamento de ativações
- 👥 Múltiplos usuários
- 🔐 Autenticação por PIN
- 📸 Salvar imagens recebidas
- 📈 Histórico de ativações
- 🤖 Comandos de voz
- 🌐 Interface web

---

**Feito com ❤️ para facilitar sua vida!**

Se este guia foi útil, considere dar uma ⭐ no repositório!

