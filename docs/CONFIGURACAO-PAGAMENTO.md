# 💳 Configuração do Link de Pagamento

Para que o link de pagamento funcione, você precisa fornecer o seu **InfiniteHandle** (o nome de usuário da sua loja na Infinity Pay).

## 🛠️ Passo a Passo

1. **Abra o arquivo `.env`** na pasta `backend/`.
2. **Localize a variável** `INFINITE_PAY_HANDLE`.
3. **Preencha com seu usuário** (sem @ ou $).

Exemplo:
```env
# Se seu link é infinitepay.io/lojadobreno
INFINITE_PAY_HANDLE=lojadobreno
```

## ❓ Onde encontrar meu Handle?

1. Abra o App Infinity Pay.
2. Vá em **Perfil**.
3. Veja seu **InfiniteTag** (ex: $minhaloja).
4. Use apenas o texto: `minhaloja`.

## ⚠️ Testando

Se você tentar fazer uma compra sem configurar isso, receberá o erro:
> "Configuração de pagamento incompleta no servidor"

Após configurar, não esqueça de reiniciar o backend:
1. Feche o terminal do backend.
2. Rode `npm run dev` novamente (ou use o `start-smart-fridge.bat`).
