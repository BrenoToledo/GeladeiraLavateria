import { Link, Outlet, useNavigate } from 'react-router-dom';
import { ShoppingCart, Zap } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Layout({ children }) {
  const { getItemCount } = useCart();
  const navigate = useNavigate();
  const itemCount = getItemCount();

  return (
    <div className="min-h-screen p-4 md:p-8">
      {/* Header */}
      <header className="glass sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2">
            <div className="relative p-2 rounded-lg bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 shadow-lg">
              <Zap size={24} className="text-white drop-shadow-lg" />
            </div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-cyan-300 via-blue-300 to-purple-300 bg-clip-text text-transparent hidden sm:block">
              Smart Fridge
            </h1>
          </Link>
          
          {/* Cart Button */}
          <button
            onClick={() => navigate('/cart')}
            className="relative btn-secondary"
          >
            <ShoppingCart size={24} />
            {itemCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-gradient-to-r from-pink-500 to-purple-500 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center animate-pulse">
                {itemCount}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 relative z-10 flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="mt-12 text-center text-white/50 text-sm">
        <p>Smart Fridge © 2025 - Tecnologia Tuya & Infinity Pay</p>
      </footer>
    </div>
  );
}
