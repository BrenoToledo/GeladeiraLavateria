import axios from 'axios';
import readline from 'readline';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const API_URL = 'http://localhost:8000/api/sales';

console.log('🛒 TESTE COMPLETO: VENDA -> PAGAMENTO -> TUYA');
console.log('═'.repeat(50));

async function startTest() {
  try {
    // 1. Criar Checkout
    console.log('1️⃣  Criando link de pagamento (R$ 0,10)...');
    const checkoutRes = await axios.post(`${API_URL}/checkout`, {
      items: [
        { 
          name: 'Credito 15 Minutos', 
          price: 0.10, 
          quantity: 1 
        }
      ],
      customer_name: 'Cliente Teste',
      customer_email: 'teste@exemplo.com',
      customer_phone: '11999999999'
    });


    const { payment_url, order_id } = checkoutRes.data;
    
    console.log('\n✅ Link Gerado com Sucesso!');
    console.log(`🔗 URL: ${payment_url}`);
    console.log(`🆔 ID do Pedido: ${order_id}`);
    console.log('\n' + '─'.repeat(50));
    console.log('PASSO A PASSO AGORA:');
    console.log('1. Abra o link acima no seu celular ou navegador.');
    console.log('2. Faça o pagamento (Pix ou Cartão).');
    console.log('3. Após pagar, a Infinity Pay vai te redirecionar para a página de sucesso.');
    console.log('4. O backend receberá a confirmação e ligará a geladeira.');
    console.log('─'.repeat(50));

    // 2. Simular ou Aguardar
    rl.question('\n❓ Deseja que eu TENTE SIMULAR a confirmação sem você pagar realmente? (s/n): ', async (answer) => {
      if (answer.toLowerCase() === 's') {
        console.log('\n🧪 Simulando aprovação para o pedido:', order_id);
        
        // Aqui simulamos o que o frontend faria ao voltar da Infinity Pay
        // Nota: Isso só funciona se o backend permitir o bypass ou se usarmos os dados mockados
        try {
            // Pegamos o slug do link (é a última parte da URL)
            const slug = payment_url.split('/').pop();
            
            console.log('📡 Enviando comando de liberação via bypass de teste...');
            const confirmRes = await axios.post(`${API_URL}/check-payment`, {
                order_nsu: order_id,
                slug: slug,
                transaction_nsu: 'MOCK-TRANS-' + Date.now()
            });

            console.log('\n📊 Resposta do Backend:', confirmRes.data);
            if (confirmRes.data.success) {
                console.log('\n🚀 SUCESSO! O relé deve ter sido acionado agora por 30 segundos.');
            }
        } catch (e) {
            console.log('\n❌ Erro na simulação:', e.response?.data?.error || e.message);
            console.log('💡 Dica: O backend provavelmente bloqueou a simulação porque o pagamento real não consta na Infinity Pay ainda.');
        }
      } else {
        console.log('\n⏳ Aguardando você realizar o pagamento real no link acima...');
        console.log('Assim que você pagar e cair na tela de sucesso do frontend, o relé será ativado.');
      }
      rl.close();
    });

  } catch (error) {
    console.error('\n❌ Erro no teste:', error.response?.data || error.message);
    rl.close();
  }
}

startTest();
