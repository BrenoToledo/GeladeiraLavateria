import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import salesRoutes from './routes/sales.routes.js';
import authRoutes from './routes/auth.routes.js'; // Novo
import productRoutes from './routes/product.routes.js'; // Novo
import sequelize from './database.js'; // Novo

// Carregar variáveis de ambiente
dotenv.config();

const app = express();
const PORT = process.env.PORT || 8000;

// Middlewares
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Servir arquivos estáticos (uploads)
app.use('/uploads', express.static('../frontend/public/uploads'));

// Logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

import dashboardRoutes from './routes/dashboard.routes.js'; // Novo

// ...

// Rotas
app.use('/api/sales', salesRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/dashboard', dashboardRoutes); // Novo

// Rota raiz
app.get('/', (req, res) => {
  res.json({
    status: 'online',
    service: 'Smart Fridge API',
    version: '1.0.0'
  });
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'healthy' });
});

// Error handler
app.use((err, req, res, next) => {
  console.error('❌ Erro não tratado:', err);
  res.status(500).json({ success: false, error: 'Erro interno do servidor' });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, error: 'Rota não encontrada' });
});

// Iniciar servidor APÓS sincronizar
sequelize.sync().then(() => {
  console.log('📦 Banco de dados sincronizado (SQLite)');
  
  app.listen(PORT, () => {
    console.log(`\n🚀 Smart Fridge API rodando em http://localhost:${PORT}`);
    console.log(`📱 Frontend URL: ${process.env.FRONTEND_URL || 'http://localhost:5173'}`);
    console.log(`🌍 Ambiente: ${process.env.NODE_ENV || 'development'}\n`);
  });
}).catch(err => {
  console.error('❌ Falha ao sincronizar banco:', err);
});


// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('👋 SIGTERM recebido. Encerrando servidor...');
  process.exit(0);
});

process.on('SIGINT', () => {
  console.log('\n👋 SIGINT recebido. Encerrando servidor...');
  process.exit(0);
});
