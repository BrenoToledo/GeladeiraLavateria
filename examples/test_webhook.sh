#!/bin/bash

# Script para testar o webhook localmente
# Uso: ./examples/test_webhook.sh

echo "🧪 Testando Webhook do WhatsApp Tuya Integration"
echo "================================================"
echo ""

# URL base (altere se necessário)
BASE_URL="${1:-http://localhost:8000}"

echo "URL Base: $BASE_URL"
echo ""

# Teste 1: Health Check
echo "1️⃣ Testando Health Check..."
response=$(curl -s -o /dev/null -w "%{http_code}" "$BASE_URL/health")
if [ "$response" -eq 200 ]; then
    echo "   ✅ Health check OK"
else
    echo "   ❌ Health check falhou (HTTP $response)"
    exit 1
fi
echo ""

# Teste 2: Webhook Verification (GET)
echo "2️⃣ Testando Verificação do Webhook..."
verify_token="${VERIFY_TOKEN:-meu_token_secreto_123}"
response=$(curl -s "$BASE_URL/webhook?hub.mode=subscribe&hub.verify_token=$verify_token&hub.challenge=teste123")
if [ "$response" == "teste123" ]; then
    echo "   ✅ Verificação OK"
else
    echo "   ❌ Verificação falhou"
    echo "   Resposta: $response"
fi
echo ""

# Teste 3: Enviar mensagem com imagem
echo "3️⃣ Testando mensagem com IMAGEM..."
curl -X POST "$BASE_URL/webhook" \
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
  }' \
  -s -w "\n   HTTP Status: %{http_code}\n"
echo ""

# Teste 4: Enviar mensagem com documento
echo "4️⃣ Testando mensagem com DOCUMENTO..."
curl -X POST "$BASE_URL/webhook" \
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
            "id": "wamid.456",
            "timestamp": "1234567890",
            "type": "document",
            "document": {
              "id": "456",
              "mime_type": "application/pdf",
              "filename": "documento.pdf"
            }
          }]
        },
        "field": "messages"
      }]
    }]
  }' \
  -s -w "\n   HTTP Status: %{http_code}\n"
echo ""

# Teste 5: Enviar mensagem de texto (não deve acionar relé)
echo "5️⃣ Testando mensagem de TEXTO (não deve acionar relé)..."
curl -X POST "$BASE_URL/webhook" \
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
            "id": "wamid.789",
            "timestamp": "1234567890",
            "type": "text",
            "text": {
              "body": "Olá"
            }
          }]
        },
        "field": "messages"
      }]
    }]
  }' \
  -s -w "\n   HTTP Status: %{http_code}\n"
echo ""

echo "================================================"
echo "✅ Testes concluídos!"
echo ""
echo "💡 Verifique os logs do servidor para mais detalhes"
echo "💡 Se os testes com imagem/documento passaram, o relé deve ter ligado"

