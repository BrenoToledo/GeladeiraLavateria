import express from 'express';
import Product from '../models/Product.js';
import upload from '../config/upload.js';
import { authenticateToken } from '../middleware/auth.middleware.js';
import fs from 'fs';
import path from 'path';

const router = express.Router();

// GET /api/products (Público - Listar todos)
router.get('/', async (req, res) => {
    try {
        const products = await Product.findAll();
        res.json({ success: true, data: products });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// POST /api/products (Privado - Criar Produto)
router.post('/', authenticateToken, upload.single('image'), async (req, res) => {
    try {
        const { name, price, description, category } = req.body;
        
        let imageUrl = null;
        if (req.file) {
            // Salvar caminho relativo para o frontend acessar (/uploads/nome-do-arquivo)
            imageUrl = `/uploads/${req.file.filename}`;
        }

        const product = await Product.create({
            name,
            price: parseFloat(price),
            description,
            category,
            image: imageUrl
        });

        res.status(201).json({ success: true, data: product });
    } catch (error) {
        console.error('Erro ao criar produto:', error);
        res.status(500).json({ success: false, error: 'Erro ao criar produto' });
    }
});

// PUT /api/products/:id (Privado - Editar)
router.put('/:id', authenticateToken, upload.single('image'), async (req, res) => {
    try {
        const { id } = req.params;
        const { name, price, description, category } = req.body;
        
        const product = await Product.findByPk(id);
        if (!product) {
            return res.status(404).json({ success: false, error: 'Produto não encontrado' });
        }

        // Atualizar campos
        if (name) product.name = name;
        if (price) product.price = parseFloat(price);
        if (description) product.description = description;
        if (category) product.category = category;

        // Se enviou nova imagem, atualizar e (opcional) deletar a antiga
        if (req.file) {
            const oldImage = product.image;
            product.image = `/uploads/${req.file.filename}`;
            
            // Tentar deletar imagem antiga se existir
            if (oldImage && !oldImage.startsWith('http')) {
                try {
                    const oldPath = path.join(process.cwd(), '../frontend/public', oldImage);
                    if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
                } catch (err) {
                    console.warn('Falha ao deletar imagem antiga:', err.message);
                }
            }
        }

        await product.save();
        res.json({ success: true, data: product });

    } catch (error) {
        console.error('Erro ao atualizar produto:', error);
        res.status(500).json({ success: false, error: 'Erro ao atualizar produto' });
    }
});

// DELETE /api/products/:id (Privado - Deletar)
router.delete('/:id', authenticateToken, async (req, res) => {
    try {
        const { id } = req.params;
        const product = await Product.findByPk(id);
        
        if (!product) {
            return res.status(404).json({ success: false, error: 'Produto não encontrado' });
        }

        // Deletar imagem associada
        if (product.image && !product.image.startsWith('http')) {
            try {
                const imgPath = path.join(process.cwd(), '../frontend/public', product.image);
                if (fs.existsSync(imgPath)) fs.unlinkSync(imgPath);
            } catch (ignore) {}
        }

        await product.destroy();
        res.json({ success: true, message: 'Produto removido com sucesso' });

    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

export default router;
