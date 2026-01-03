import { Plus } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="card group">
      {/* Product Emoji/Icon */}
      {/* Product Image or Emoji */}
      <div className="mb-4 flex justify-center group-hover:scale-105 transition-transform duration-300">
        {(product.image && (product.image.startsWith('http') || product.image.startsWith('/'))) ? (
          <img 
            src={product.image} 
            alt={product.name} 
            className="h-32 w-auto object-cover rounded-xl shadow-lg"
          />
        ) : (
          <div className="text-6xl">{product.image || '📦'}</div>
        )}
      </div>

      {/* Product Info */}
      <div className="text-center mb-4">
        <h3 className="text-xl font-bold mb-1">{product.name}</h3>
        <p className="text-white/60 text-sm mb-2">{product.description}</p>
        <div className="inline-block px-3 py-1 bg-blue-500/30 rounded-full text-xs font-semibold">
          {product.category}
        </div>
      </div>

      {/* Price and Add Button */}
      <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/10">
        <div>
          <div className="text-2xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
            R$ {product.price.toFixed(2)}
          </div>
        </div>
        
        <button
          onClick={() => addToCart(product)}
          className="btn-primary flex items-center gap-2 py-2 px-4"
        >
          <Plus size={20} />
          Adicionar
        </button>
      </div>
    </div>
  );
}
