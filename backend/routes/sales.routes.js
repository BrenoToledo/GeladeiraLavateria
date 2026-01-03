import express from 'express';
import axios from 'axios'; // Importar axios
import { tuyaService } from '../services/tuya.service.js';
import Order from '../models/Order.js'; // Importar Model

const router = express.Router();

/**
 * POST /api/sales/checkout
 * Cria um link de pagamento via API da Infinity Pay
 */
router.post('/checkout', async (req, res) => {
  try {
    const { items, customer_name, customer_phone, customer_email } = req.body;

    // 1. Validação Básica
    if (!items || !items.length) {
      return res.status(400).json({ success: false, error: 'Carrinho vazio' });
    }

    if (!customer_name || customer_name.trim().length < 3) {
        return res.status(400).json({ success: false, error: 'Nome do cliente inválido (mínimo 3 caracteres)' });
    }

    if (!customer_email || !customer_email.includes('@')) {
        return res.status(400).json({ success: false, error: 'Email inválido' });
    }

    if (!process.env.INFINITE_PAY_HANDLE) {
      console.error('❌ ERRO: INFINITE_PAY_HANDLE não configurado no .env');
      return res.status(500).json({ success: false, error: 'Configuração de pagamento incompleta no servidor' });
    }

    // Limpar handle (remover @ e $)
    const infiniteHandle = process.env.INFINITE_PAY_HANDLE.replace(/[@$]/g, '').trim();
    // Documentação: https://api.infinitepay.io/invoices/public/checkout/links
    
    // Mapear itens para o formato da API (centavos)
    const apiItems = items.map(item => ({
      description: item.name,
      quantity: item.quantity,
      price: Math.round(item.price * 100) // Converter para centavos
    }));

    // Calcular total apenas para log (a API calcula sozinha baseada nos items)
    const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const redirectUrl = `${process.env.FRONTEND_URL || 'http://localhost:5173'}/success`;
    
    // ID único do pedido (pode vir do banco de dados futuramente)
    const orderId = `ORDER-${Date.now()}`; 

    // Formatar telefone para +55 se necessário (E.164)
    // Formatar telefone para +55 se necessário (E.164)
    let formattedPhone = customer_phone.replace(/\D/g, ''); // Remove não-números
    
    // Validar comprimento (10 ou 11 dígitos para BR)
    if (formattedPhone.length < 10 || formattedPhone.length > 11) {
       return res.status(400).json({ success: false, error: 'Telefone inválido. Use o formato (DD) 9XXXX-XXXX' });
    }

    if (!formattedPhone.startsWith('55')) {
       formattedPhone = `+55${formattedPhone}`;
    } else {
       formattedPhone = `+${formattedPhone}`;
    }

    const payload = {
      handle: infiniteHandle,
      order_nsu: orderId,
      redirect_url: redirectUrl,
      items: apiItems,
      customer: {
        name: customer_name,
        email: customer_email,
        phone_number: formattedPhone
      }
    };

    // 2. Salvar Pedido no Banco (Pendente)
    await Order.create({
      order_nsu: orderId, // Usamos o ID gerado como NSU do pedido
      customer_name,
      customer_email,
      customer_phone: formattedPhone,
      total,
      items, // Sequelize converte para JSON string automaticamente via Setter
      status: 'pending'
    });

    console.log(`💳 Criando Link de Pagamento para ${customer_name}...`);
    console.log(`📦 Payload:`, JSON.stringify(payload, null, 2));

    // 3. Fazer requisição para API Infinity Pay
    const response = await axios.post(
      'https://api.infinitepay.io/invoices/public/checkout/links',
      payload,
      {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        }
      }
    );

    // 4. Retornar URL gerada
    if (response.data && response.data.url) {
      console.log(`✅ Link gerado com sucesso: ${response.data.url}`);
      
      res.json({
        payment_url: response.data.url,
        total: total,
        order_id: orderId
      });
    } else {
      console.error('❌ Resposta inesperada da Infinity Pay:', response.data);
      throw new Error('Não foi possível gerar o link de pagamento');
    }

  } catch (error) {
    console.error('❌ Erro no checkout:', error.response?.data || error.message);
    
    res.status(500).json({
      success: false,
      error: 'Erro ao processar pagamento. Verifique o console do servidor.',
      details: error.response?.data
    });
  }
});

/**
 * POST /api/sales/check-payment
 * Verifica se o pagamento foi aprovado na Infinity Pay e libera a geladeira
 */
router.post('/check-payment', async (req, res) => {
  try {
    const { order_nsu, slug, transaction_nsu } = req.body;

    if (!order_nsu && !slug) {
      return res.status(400).json({ success: false, error: 'Dados do pedido ausentes' });
    }

    const infiniteHandle = process.env.INFINITE_PAY_HANDLE.replace(/[@$]/g, '').trim();

    console.log(`🔍 Verificando pagamento para Order: ${order_nsu}, Slug: ${slug}`);

    // 1. Consultar API da Infinity Pay para confirmar status
    // Doc: https://api.infinitepay.io/invoices/public/checkout/payment_check
    const checkPayload = {
      handle: infiniteHandle,
      order_nsu: order_nsu,
      slug: slug,
      transaction_nsu: transaction_nsu
    };

    try {
      const response = await axios.post(
        'https://api.infinitepay.io/invoices/public/checkout/payment_check',
        checkPayload,
        {
          headers: { 'Content-Type': 'application/json' }
        }
      );

      const statusData = response.data;
      console.log('💳 Status Pagamento:', statusData);

      // 2. Verificar se está pago
      if (statusData.paid === true) {
        console.log('✅ Pagamento CONFIRMADO! Liberando geladeira...');
        
        // 3. Liberar Geladeira (Pulso conforme RELAY_ON_DURATION no .env)
        const duration = parseInt(process.env.RELAY_ON_DURATION, 10) || 30;
        console.log(`⏱️ Acionando relé por ${duration} segundos...`);
        
        // Não usamos await aqui para não travar a resposta HTTP
        tuyaService.pulseRelay(duration).catch(e => console.error(`Erro no ciclo de ${duration}s:`, e));

        
        // 4. Atualizar status no Banco
        const order = await Order.findOne({ where: { order_nsu } });
        if (order) {
            order.status = 'paid';
            order.transaction_nsu = transaction_nsu;
            await order.save();
        }

        return res.json({
            success: true,
            status: 'paid_and_unlocked',
            message: `Pagamento confirmado! Geladeira aberta por ${duration} segundos.`
        });

      } else {
        console.warn('⚠️ Pagamento ainda não confirmado ou falhou.');
        return res.json({
          success: false,
          status: 'pending_or_failed',
          message: 'Pagamento ainda não foi confirmado.'
        });
      }

    } catch (apiError) {
      console.error('❌ Erro ao consultar Infinity Pay:', apiError.response?.data || apiError.message);
      // Fallback para testes (se quiser permitir bypass em dev, descomente abaixo)
      // throw apiError;
      return res.status(502).json({ success: false, error: 'Erro ao verificar pagamento na operadora' });
    }

  } catch (error) {
    console.error('❌ Erro interno:', error);
    res.status(500).json({ success: false, error: 'Erro interno ao processar validação' });
  }
});


// Rota /unlock removida por segurança. Use o fluxo de pagamento para acionar o dispositivo.


/**
 * GET /api/sales/status
 * Obtém o status atual da geladeira
 */
router.get('/status', async (req, res) => {
  try {
    const result = await tuyaService.getRelayStatus();

    if (result.success) {
      res.json({
        success: true,
        data: result.data,
      });
    } else {
      res.status(500).json({
        success: false,
        error: result.error,
      });
    }
  } catch (error) {
    console.error('❌ Erro ao obter status:', error);
    res.status(500).json({
      success: false,
      error: 'Erro ao obter status da geladeira',
    });
  }
});

export default router;
