import express from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'super_secret_key_change_in_production';

// POST /api/auth/login
router.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body;
        
        // Buscar usuário
        const user = await User.findOne({ where: { username } });
        
        if (!user) {
            return res.status(401).json({ success: false, error: 'Usuário ou senha inválidos' });
        }

        // Verificar senha
        const isValid = await user.checkPassword(password);
        if (!isValid) {
            return res.status(401).json({ success: false, error: 'Usuário ou senha inválidos' });
        }

        // Gerar Token
        const token = jwt.sign(
            { id: user.id, username: user.username },
            JWT_SECRET,
            { expiresIn: '24h' }
        );

        res.json({
            success: true,
            token,
            user: { id: user.id, username: user.username }
        });

    } catch (error) {
        console.error('Erro no login:', error);
        res.status(500).json({ success: false, error: 'Erro interno no login' });
    }
});

// Setup Inicial (rota para criar o primeiro admin se não existir)
router.post('/setup-admin', async (req, res) => {
    try {
        const count = await User.count();
        if (count > 0) {
            return res.status(403).json({ error: 'Configuração já realizada. Use a interface de admin.' });
        }

        const { username, password } = req.body;
        const user = await User.create({ username, password });
        
        res.json({ success: true, message: 'Admin criado com sucesso!' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

export default router;
