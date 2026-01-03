import { useEffect, useState, useRef } from 'react';
import { CheckCircle, Loader } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const API_URL = 'http://localhost:8000';

export default function Success() {
  const navigate = useNavigate();
  const { clearCart } = useCart();
  const [unlocking, setUnlocking] = useState(true);
  const [error, setError] = useState('');
  const hasChecked = useRef(false);

  useEffect(() => {
    const checkPaymentAndUnlock = async () => {
      if (hasChecked.current) return;
      hasChecked.current = true;

      // 1. Pegar parâmetros da URL (retorno da Infinity Pay)
      const params = new URLSearchParams(window.location.search);
      const order_nsu = params.get('order_nsu');
      const slug = params.get('slug');
      const transaction_nsu = params.get('transaction_nsu');

      // Se não tiver parâmetros, pode ser acesso direto (erro)
      if (!order_nsu && !slug) {
        setError('Acesso inválido. Nenhum dado de pagamento encontrado.');
        setUnlocking(false);
        return;
      }

      try {
        console.log('Verificando pagamento...', { order_nsu, slug });
        
        // 2. Chamar o backend para verificar status real
        const response = await fetch(`${API_URL}/api/sales/check-payment`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ order_nsu, slug, transaction_nsu }),
        });

        if (!response.ok) {
          throw new Error('Falha na comunicação com o servidor');
        }

        const data = await response.json();
        
        if (data.success) {
          console.log('Sucesso:', data);
          clearCart(); // Limpar carrinho apenas se sucesso confirmado
        } else {
          console.error('Falha no pagamento:', data);
          throw new Error(data.message || 'Pagamento não confirmado pela operadora.');
        }
        
      } catch (err) {
        console.error('Erro ao verificar:', err);
        setError(err.message || 'Erro ao validar o pagamento.');
      } finally {
        setUnlocking(false);
      }
    };

    checkPaymentAndUnlock();
  }, [clearCart]);

  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="glass rounded-3xl p-12 text-center max-w-md mx-auto">
        {unlocking ? (
          <>
            <div className="animate-spin text-6xl mb-6 inline-block">
              <Loader size={64} />
            </div>
            <h2 className="text-3xl font-bold mb-4">Desbloqueando...</h2>
            <p className="text-white/70">
              Aguarde enquanto liberamos sua geladeira
            </p>
          </>
        ) : error ? (
          <>
            <div className="text-6xl mb-6">❌</div>
            <h2 className="text-3xl font-bold mb-4 text-red-400">Erro!</h2>
            <p className="text-white/70 mb-6">{error}</p>
            <button
              onClick={() => navigate('/')}
              className="btn-secondary"
            >
              Voltar ao Início
            </button>
          </>
        ) : (
          <>
            <div className="text-6xl mb-6 animate-bounce">
              <CheckCircle size={64} className="inline text-green-400" />
            </div>
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
              Pagamento Confirmado! 🎉
            </h2>
            <p className="text-xl text-white/80 mb-6">
              A geladeira foi desbloqueada!
            </p>
            <div className="glass-dark rounded-xl p-6 mb-6">
              <p className="text-white/90 mb-2">
                ✅ Você já pode retirar seus produtos
              </p>
              <p className="text-sm text-white/60">
                Não esqueça de fechar a porta após retirar os itens
              </p>
            </div>
            <button
              onClick={() => navigate('/')}
              className="btn-primary"
            >
              Fazer Nova Compra
            </button>
          </>
        )}
      </div>
    </div>
  );
}
