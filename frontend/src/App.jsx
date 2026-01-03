import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Layout from './components/Layout'; // Público
import Home from './pages/Home';
import Cart from './pages/Cart';
import Success from './pages/Success';

// Admin Imports
import AdminLogin from './pages/admin/Login';
import AdminLayout from './pages/admin/Layout';
import AdminDashboard from './pages/admin/Dashboard';
import AdminProducts from './pages/admin/Products';

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Routes>
          {/* Rotas Públicas */}
          <Route path="/" element={<Layout><Home /></Layout>} />
          <Route path="/cart" element={<Layout><Cart /></Layout>} />
          <Route path="/success" element={<Layout><Success /></Layout>} />

          {/* Rota de Login Admin (Sem Layout) */}
          <Route path="/admin/login" element={<AdminLogin />} />

          {/* Rotas Protegidas Admin */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="products" element={<AdminProducts />} />
            {/* Redirecionar /admin para /admin/dashboard? */}
            <Route index element={<AdminDashboard />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;
