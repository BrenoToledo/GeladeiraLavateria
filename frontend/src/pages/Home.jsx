import { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';

const API_URL = 'http://localhost:8000';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_URL}/api/products`)
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          // Ajustar URL da imagem se necessário
          const formatted = data.data.map(p => ({
            ...p,
            // Se tiver imagem e for caminho relativo, adicionar host do backend
            // Se for nulo, o ProductCard deve tratar ou mandamos placeholder
            image: p.image 
              ? (p.image.startsWith('http') ? p.image : `${API_URL}${p.image}`)
              : '⚡' // Placeholder emoji para compatibilidade
          }));
          setProducts(formatted);
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <div className="glass rounded-3xl p-8 mb-8 text-center shadow-2xl">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
          Bem-vindo! 🎉
        </h2>
        <p className="text-lg text-white/80 mb-2">
          Escolha seus produtos favoritos da nossa geladeira inteligente
        </p>
        <p className="text-white/60">
          Adicione ao carrinho, pague com Infinity Pay e retire seus produtos!
        </p>
      </div>

      {/* Products Grid */}
      {loading ? (
        <p className="text-center text-white/50">Carregando produtos...</p>
      ) : products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 glass rounded-2xl">
          <p className="text-xl font-bold mb-2">Nenhum produto encontrado</p>
          <p className="text-white/60">Acesse o painel administrativo para cadastrar.</p>
        </div>
      )}
    </div>
  );
}
