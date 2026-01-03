# 🧪 Arquivos de Teste - Usando Variáveis de Ambiente

Sistema completo de testes que usa as variáveis de ambiente para configuração automática.

## 📁 Arquivos de Teste

### 1. **test_env.py** - Teste de Configuração
```bash
python3 test_env.py
```
**O que testa:**
- ✅ Arquivo `.env` existe
- ✅ Todas as variáveis obrigatórias configuradas
- ✅ Valores não são padrão/placeholder
- ✅ Exibe configurações (mascarando dados sensíveis)

### 2. **test_tuya_env.py** - Teste Tuya
```bash
python3 test_tuya_env.py
```
**O que testa:**
- ✅ Variáveis Tuya configuradas
- ✅ Conexão com Tuya API
- ✅ Status do dispositivo
- ✅ Controle do relé (ligar/desligar)

### 3. **test_evolution_env.py** - Teste Evolution API
```bash
python3 test_evolution_env.py
```
**O que testa:**
- ✅ Variáveis Evolution configuradas
- ✅ Conexão com Evolution API
- ✅ API key válida
- ✅ Status da instância WhatsApp
- ✅ Configuração do webhook
- ✅ Envio de mensagem (opcional)

### 4. **test_integration.py** - Teste Completo
```bash
python3 test_integration.py
```
**O que testa:**
- ✅ Todas as variáveis de ambiente
- ✅ Evolution API completa
- ✅ Tuya completa
- ✅ Configuração de webhook
- ✅ Endpoints do servidor
- ✅ Fluxo completo (simulação)
- ✅ Envio de mensagem (opcional)

## 🎯 Como Usar

### Passo 1: Verificar Configuração
```bash
python3 test_env.py
```
**Resultado esperado:**
```
✅ TODAS AS VARIÁVEIS OBRIGATÓRIAS CONFIGURADAS!
```

### Passo 2: Testar Componentes Individuais
```bash
# Teste apenas Tuya
python3 test_tuya_env.py

# Teste apenas Evolution API
python3 test_evolution_env.py
```

### Passo 3: Teste Completo
```bash
python3 test_integration.py
```

## 📊 Exemplo de Saída

### test_env.py
```
============================================================
   TESTE DE VARIÁVEIS DE AMBIENTE
============================================================

✅ Arquivo .env encontrado

📋 Variáveis Obrigatórias:
   ✅ EVOLUTION_API_URL: http://192.168.0.123:8080
   ✅ EVOLUTION_API_KEY: l51vmtzuywxg...
   ✅ EVOLUTION_INSTANCE_NAME: lavateria_bot
   ✅ EVOLUTION_WEBHOOK_URL: http://192.168.0.123:8000/evolution/webhook
   ✅ TUYA_CLIENT_ID: abcdefghijklmnop...
   ✅ TUYA_SECRET: xxxxxxxxxxxxxxxxxx...
   ✅ TUYA_DEVICE_ID: eb70145e7f6bcbeb81goe0
   ✅ TUYA_REGION: us
   ✅ RELAY_ON_DURATION: 30

📋 Variáveis Opcionais:
   ⏭️ WHATSAPP_TOKEN: Não configurada
   ⏭️ TELEGRAM_TOKEN: Não configurada

============================================================
✅ TODAS AS VARIÁVEIS OBRIGATÓRIAS CONFIGURADAS!
```

### test_integration.py
```
============================================================
   TESTE DE INTEGRAÇÃO COMPLETO
============================================================

[01] ✅ PASS - Variável EVOLUTION_API_URL
[02] ✅ PASS - Variável EVOLUTION_API_KEY
[03] ✅ PASS - Evolution API Online
[04] ✅ PASS - API Key Evolution
[05] ✅ PASS - Instância Evolution
[06] ✅ PASS - Conexão Tuya
[07] ✅ PASS - Ligar Relé
[08] ✅ PASS - Desligar Relé
[09] ✅ PASS - Configuração Webhook
[10] ✅ PASS - Health Check
[11] ✅ PASS - Fluxo Completo

============================================================
   RESUMO DOS TESTES
============================================================
Total de testes: 11
✅ Aprovados: 11
❌ Falharam: 0
Taxa de sucesso: 100.0%

============================================================
🎉 TODOS OS TESTES PASSARAM!
   Sistema pronto para uso!
============================================================
```

## 🔧 Configuração .env

Certifique-se de que seu `.env` tem:

```env
# Evolution API
EVOLUTION_API_URL=http://192.168.0.123:8080
EVOLUTION_API_KEY=sua_chave_real_aqui
EVOLUTION_INSTANCE_NAME=lavateria_bot
EVOLUTION_WEBHOOK_URL=http://192.168.0.123:8000/evolution/webhook

# Tuya
TUYA_CLIENT_ID=seu_client_id_real
TUYA_SECRET=seu_secret_real
TUYA_DEVICE_ID=eb70145e7f6bcbeb81goe0
TUYA_REGION=us

# Configurações
RELAY_ON_DURATION=30

# Opcionais
WHATSAPP_TOKEN=
TELEGRAM_TOKEN=
```

## 🎯 Vantagens dos Testes

### ✅ **Usam Variáveis de Ambiente**
- Não precisam de configuração manual
- Lêem automaticamente do `.env`
- Testam configuração real

### ✅ **Testes Específicos**
- `test_env.py` - Apenas configuração
- `test_tuya_env.py` - Apenas Tuya
- `test_evolution_env.py` - Apenas Evolution
- `test_integration.py` - Tudo junto

### ✅ **Diagnóstico Detalhado**
- Mostram exatamente o que está falhando
- Exibem valores configurados (mascarados)
- Sugerem próximos passos

### ✅ **Fácil de Usar**
- Um comando por teste
- Saída clara e colorida
- Códigos de saída para automação

## 🚀 Fluxo Recomendado

```bash
# 1. Verificar configuração
python3 test_env.py

# 2. Testar componentes
python3 test_tuya_env.py
python3 test_evolution_env.py

# 3. Teste completo
python3 test_integration.py

# 4. Se tudo OK, iniciar servidor
python3 start.py
```

## 🐛 Troubleshooting

### Erro: "ModuleNotFoundError"
```bash
pip install -r requirements.txt
```

### Erro: "FileNotFoundError: .env"
```bash
# Criar arquivo .env
cp .env.template .env
# Editar com suas credenciais
```

### Erro: "401 Unauthorized"
- Verifique API key do Evolution API
- Confirme se Evolution API está rodando

### Erro: "No permission. The data center is suspended"
- Habilite o data center no Tuya IoT Platform
- Verifique região (`TUYA_REGION`)

## 📝 Logs de Teste

Os testes salvam logs detalhados em `test_results.log`:

```bash
python3 test_integration.py > test_results.log 2>&1
```

## 🎉 Resultado Final

Após todos os testes passarem:

1. ✅ **Configuração OK**
2. ✅ **Evolution API funcionando**
3. ✅ **Tuya conectado**
4. ✅ **Webhook configurado**
5. ✅ **Sistema pronto!**

**Execute `python3 start.py` e envie uma foto pelo WhatsApp!** 🚀


