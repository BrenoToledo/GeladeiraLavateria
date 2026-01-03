# Guia de Deploy

Este documento fornece instruções detalhadas para fazer deploy da aplicação em diferentes plataformas.

## 📦 Deploy com Docker

### Pré-requisitos

- Docker instalado
- Docker Compose instalado (opcional)

### Build e Execução

```bash
# Build da imagem
docker build -t whatsapp-tuya-integration .

# Executar container
docker run -d \
  --name whatsapp-tuya \
  -p 8000:8000 \
  --env-file .env \
  whatsapp-tuya-integration
```

### Usando Docker Compose

```bash
# Iniciar serviços
docker-compose up -d

# Ver logs
docker-compose logs -f

# Parar serviços
docker-compose down
```

## 🚂 Deploy no Railway

### Passo a Passo

1. Crie uma conta no [Railway](https://railway.app)
2. Clique em "New Project" > "Deploy from GitHub repo"
3. Conecte seu repositório
4. Railway detectará automaticamente o Python
5. Configure as variáveis de ambiente:
   - Vá em "Variables"
   - Adicione todas as variáveis do arquivo `.env`
6. Deploy será feito automaticamente
7. Copie a URL gerada
8. Configure o webhook no Meta for Developers

### Variáveis de Ambiente no Railway

```
WHATSAPP_TOKEN=seu_token
WHATSAPP_PHONE_NUMBER_ID=seu_id
VERIFY_TOKEN=seu_verify_token
TUYA_CLIENT_ID=seu_client_id
TUYA_SECRET=seu_secret
TUYA_DEVICE_ID=seu_device_id
TUYA_REGION=us
RELAY_ON_DURATION=30
```

## 🎨 Deploy no Render

### Passo a Passo

1. Crie uma conta no [Render](https://render.com)
2. Clique em "New +" > "Web Service"
3. Conecte seu repositório GitHub
4. Configure:
   - **Name**: whatsapp-tuya-integration
   - **Environment**: Python 3
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
5. Adicione as variáveis de ambiente
6. Clique em "Create Web Service"
7. Aguarde o deploy (pode levar alguns minutos)
8. Copie a URL gerada
9. Configure o webhook no Meta for Developers

### Configuração render.yaml (Opcional)

Crie um arquivo `render.yaml` na raiz:

```yaml
services:
  - type: web
    name: whatsapp-tuya-integration
    env: python
    buildCommand: pip install -r requirements.txt
    startCommand: uvicorn app.main:app --host 0.0.0.0 --port $PORT
    envVars:
      - key: WHATSAPP_TOKEN
        sync: false
      - key: WHATSAPP_PHONE_NUMBER_ID
        sync: false
      - key: VERIFY_TOKEN
        sync: false
      - key: TUYA_CLIENT_ID
        sync: false
      - key: TUYA_SECRET
        sync: false
      - key: TUYA_DEVICE_ID
        sync: false
      - key: TUYA_REGION
        value: us
      - key: RELAY_ON_DURATION
        value: 30
```

## ☁️ Deploy na AWS EC2

### Pré-requisitos

- Conta AWS
- Instância EC2 configurada (Ubuntu 20.04 ou superior)
- Chave SSH para acessar a instância

### Passo a Passo

```bash
# 1. Conecte à instância EC2
ssh -i sua-chave.pem ubuntu@seu-ip-ec2

# 2. Atualize o sistema
sudo apt update && sudo apt upgrade -y

# 3. Instale Python e pip
sudo apt install python3.11 python3.11-venv python3-pip -y

# 4. Clone o repositório
git clone seu-repositorio.git
cd lavateria

# 5. Crie ambiente virtual
python3.11 -m venv venv
source venv/bin/activate

# 6. Instale dependências
pip install -r requirements.txt

# 7. Configure o .env
nano .env
# Cole suas credenciais e salve (Ctrl+X, Y, Enter)

# 8. Teste a aplicação
python test_connection.py

# 9. Instale o PM2 (gerenciador de processos)
sudo apt install npm -y
sudo npm install -g pm2

# 10. Crie arquivo de configuração do PM2
cat > ecosystem.config.js << EOF
module.exports = {
  apps: [{
    name: 'whatsapp-tuya',
    script: 'venv/bin/uvicorn',
    args: 'app.main:app --host 0.0.0.0 --port 8000',
    cwd: '/home/ubuntu/lavateria',
    env: {
      PYTHONUNBUFFERED: '1'
    }
  }]
}
EOF

# 11. Inicie a aplicação
pm2 start ecosystem.config.js

# 12. Configure para iniciar no boot
pm2 startup
pm2 save

# 13. Configure nginx como proxy reverso (opcional)
sudo apt install nginx -y
sudo nano /etc/nginx/sites-available/whatsapp-tuya

# Cole esta configuração:
server {
    listen 80;
    server_name seu-dominio.com;

    location / {
        proxy_pass http://127.0.0.1:8000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}

# Ative o site
sudo ln -s /etc/nginx/sites-available/whatsapp-tuya /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx

# 14. Configure SSL com Let's Encrypt (recomendado)
sudo apt install certbot python3-certbot-nginx -y
sudo certbot --nginx -d seu-dominio.com
```

### Segurança na AWS

Configure o Security Group da EC2:

- **Porta 22**: SSH (apenas seu IP)
- **Porta 80**: HTTP (0.0.0.0/0)
- **Porta 443**: HTTPS (0.0.0.0/0)
- **Porta 8000**: Aplicação (apenas se não usar nginx)

## 🌐 Deploy no Vercel

**Nota**: Vercel é mais adequado para aplicações serverless. Para este projeto, Railway ou Render são mais recomendados.

## 📊 Monitoramento em Produção

### Logs

```bash
# Railway
railway logs

# Render
# Ver logs na dashboard

# AWS EC2 com PM2
pm2 logs whatsapp-tuya

# Docker
docker logs -f whatsapp-tuya
```

### Health Check

Configure um serviço de monitoramento (ex: UptimeRobot, Pingdom):

- URL: `https://sua-url.com/health`
- Intervalo: 5 minutos
- Alerta: Email/SMS quando down

## 🔒 Segurança em Produção

1. **Use HTTPS sempre**
   - Configure SSL/TLS
   - Use Let's Encrypt (gratuito)

2. **Variáveis de Ambiente**
   - Nunca commite o arquivo `.env`
   - Use secrets managers em produção

3. **Rate Limiting**
   - Configure limites no nginx ou CloudFlare

4. **Firewall**
   - Bloqueie portas desnecessárias
   - Use Security Groups (AWS)

5. **Atualizações**
   - Mantenha dependências atualizadas
   - `pip install --upgrade`

## 🔄 CI/CD com GitHub Actions

Crie `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v3
    
    - name: Deploy to Railway
      uses: bervProject/railway-deploy@main
      with:
        railway_token: ${{ secrets.RAILWAY_TOKEN }}
        service: whatsapp-tuya-integration
```

## 📈 Escalabilidade

Para maior volume de mensagens:

1. **Use Redis** para cache e fila de mensagens
2. **Load Balancer** para múltiplas instâncias
3. **Banco de Dados** para logs e histórico
4. **Workers** separados para processamento assíncrono

## 💰 Custos Estimados

- **Railway**: $5/mês (hobby plan)
- **Render**: Gratuito (com limitações) ou $7/mês
- **AWS EC2**: $5-20/mês (t2.micro-small)
- **Docker** (self-hosted): Apenas custos de servidor

## 🆘 Suporte

Se encontrar problemas no deploy:

1. Verifique os logs
2. Teste localmente primeiro
3. Confirme que todas as variáveis estão configuradas
4. Verifique a conectividade com APIs externas

## 📝 Checklist de Deploy

- [ ] Código testado localmente
- [ ] Arquivo `.env` configurado
- [ ] Test de conexão executado com sucesso
- [ ] Plataforma de deploy escolhida
- [ ] Variáveis de ambiente configuradas na plataforma
- [ ] Deploy realizado
- [ ] URL obtida
- [ ] Webhook configurado no Meta
- [ ] Teste end-to-end realizado
- [ ] Monitoramento configurado
- [ ] SSL/HTTPS ativado

