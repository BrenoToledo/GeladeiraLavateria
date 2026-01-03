import express from 'express';
import { authenticateToken } from '../middleware/auth.middleware.js';
import Order from '../models/Order.js';
import Product from '../models/Product.js';
import { Op } from 'sequelize';

const router = express.Router();

// GET /api/dashboard/stats
router.get('/stats', authenticateToken, async (req, res) => {
    try {
        // 1. Total de Vendas (Pago)
        const totalSales = await Order.sum('total', {
            where: { status: 'paid' }
        }) || 0;

        // 2. Número de Pedidos
        const totalOrders = await Order.count({
            where: { status: 'paid' }
        });

        // 3. Número de Produtos
        const totalProducts = await Product.count();

        // 4. Vendas Recentes (últimos 7 dias ou geral) -> Mock por enquanto para o gráfico
        // Aqui poderíamos fazer uma query complexa de Group By Date
        
        res.json({
            success: true,
            data: {
                totalSales,
                totalOrders,
                totalProducts
            }
        });

    } catch (error) {
        console.error('Erro dashboard:', error);
        res.status(500).json({ success: false, error: 'Erro ao buscar estatísticas' });
    }
});

export default router;
