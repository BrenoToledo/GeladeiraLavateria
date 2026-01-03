import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ArrowLeft, CreditCard } from 'lucide-react';
import { useCart } from '../context/CartContext';

const API_URL = 'http://localhost:8000';

export default function Cart() {
  const navigate = useNavigate();
  const { cart, removeFromCart, updateQuantity, getTotal, clearCart } = useCart();
  
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    phone: '',
    email: ''
  });
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const total = getTotal();

  const handleCheckout = async () => {
    // Validação
    if (!customerInfo.name || !customerInfo.phone || !customerInfo.email) {
      setError('Por favor, preencha todos os campos');
      return;
    }

    if (cart.length === 0) {
      setError('Seu carrinho está vazio');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch(`${API_URL}/api/sales/checkout`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          items: cart,
          customer_name: customerInfo.name,
          customer_phone: customerInfo.phone,
          customer_email: customerInfo.email,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Erro ao processar checkout');
      }

      const data = await response.json();
      
      // Redirecionar para o link de pagamento
      if (data.payment_url) {
        window.location.href = data.payment_url;
      } else {
        throw new Error('URL de pagamento não recebida');
      }
      
    } catch (err) {
      console.error('Erro no checkout:', err);
      setError(err.message || 'Erro ao processar pagamento. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="glass rounded-3xl p-12 inline-block">
          <div className="text-8xl mb-6">🛒</div>
          <h2 className="text-3xl font-bold mb-4">Carrinho Vazio</h2>
          <p className="text-white/70 mb-6">Adicione produtos para continuar</p>
          <button
            onClick={() => navigate('/')}
            className="btn-primary flex items-center gap-2 mx-auto"
          >
            <ArrowLeft size={20} />
            Voltar às Compras
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <button
        onClick={() => navigate('/')}
        className="btn-secondary flex items-center gap-2 mb-6"
      >
        <ArrowLeft size={20} />
        Continuar Comprando
      </button>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Cart Items */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold mb-4">Seu Carrinho</h2>
          
          {cart.map(item => (
            <div key={item.id} className="glass rounded-xl p-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 flex-shrink-0 flex items-center justify-center bg-white/5 rounded-lg overflow-hidden">
                  {(item.image && (item.image.startsWith('http') || item.image.startsWith('/'))) ? (
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="text-4xl">{item.image || '📦'}</div>
                  )}
                </div>
                
                <div className="flex-1">
                  <h3 className="font-bold">{item.name}</h3>
                  <p className="text-sm text-white/60">
                    R$ {item.price.toFixed(2)} cada
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="glass-dark p-2 rounded-lg hover:bg-white/20 transition"
                  >
                    <Minus size={16} />
                  </button>
                  
                  <span className="w-8 text-center font-bold">{item.quantity}</span>
                  
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="glass-dark p-2 rounded-lg hover:bg-white/20 transition"
                  >
                    <Plus size={16} />
                  </button>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="glass-dark p-2 rounded-lg hover:bg-red-500/30 transition ml-2"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
              
              <div className="mt-2 text-right">
                <span className="text-green-400 font-bold">
                  R$ {(item.price * item.quantity).toFixed(2)}
                </span>
              </div>
            </div>
          ))}

          {/* Total */}
          <div className="glass rounded-xl p-6 bg-gradient-to-r from-blue-500/20 to-purple-500/20">
            <div className="flex justify-between items-center text-2xl font-bold">
              <span>Total:</span>
              <span className="bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
                R$ {total.toFixed(2)}
              </span>
            </div>
          </div>
        </div>

        {/* Checkout Form */}
        <div className="glass rounded-xl p-6">
          <h2 className="text-2xl font-bold mb-6">Finalizar Compra</h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold mb-2">Nome Completo</label>
              <input
                type="text"
                value={customerInfo.name}
                onChange={(e) => setCustomerInfo({ ...customerInfo, name: e.target.value })}
                className="input-field"
                placeholder="Seu nome"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Telefone</label>
              <input
                type="tel"
                value={customerInfo.phone}
                onChange={(e) => setCustomerInfo({ ...customerInfo, phone: e.target.value })}
                className="input-field"
                placeholder="(00) 00000-0000"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">E-mail</label>
              <input
                type="email"
                value={customerInfo.email}
                onChange={(e) => setCustomerInfo({ ...customerInfo, email: e.target.value })}
                className="input-field"
                placeholder="seu@email.com"
              />
            </div>

            {error && (
              <div className="bg-red-500/20 border border-red-500/50 rounded-xl p-3 text-sm">
                {error}
              </div>
            )}

            <button
              onClick={handleCheckout}
              disabled={loading}
              className="btn-primary w-full flex items-center justify-center gap-2"
            >
              <CreditCard size={20} />
              {loading ? 'Processando...' : 'Pagar com Infinity Pay'}
            </button>

            <p className="text-xs text-white/50 text-center">
              Você será redirecionado para o aplicativo Infinity Pay
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
